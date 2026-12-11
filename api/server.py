import json
import os
import socket
import subprocess
import base64
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlparse, quote
from urllib.request import Request, urlopen
from ytmusicapi import YTMusic

yt = YTMusic()
spotify_token = {'value': None, 'expires_at': 0}

def spotify_access_token():
    client_id = os.getenv('SPOTIFY_CLIENT_ID')
    client_secret = os.getenv('SPOTIFY_CLIENT_SECRET')
    if not client_id or not client_secret:
        raise RuntimeError('Spotify API is not configured on the server')
    import time
    if spotify_token['value'] and spotify_token['expires_at'] > time.time() + 30:
        return spotify_token['value']
    credentials = base64.b64encode(f'{client_id}:{client_secret}'.encode()).decode()
    request = Request('https://accounts.spotify.com/api/token', data=b'grant_type=client_credentials', method='POST')
    request.add_header('Authorization', 'Basic ' + credentials)
    request.add_header('Content-Type', 'application/x-www-form-urlencoded')
    with urlopen(request, timeout=12) as response:
        token = json.loads(response.read().decode())
    spotify_token['value'] = token['access_token']
    spotify_token['expires_at'] = time.time() + token.get('expires_in', 3600)
    return spotify_token['value']

def spotify_artist(name):
    token = spotify_access_token()
    url = 'https://api.spotify.com/v1/search?q=' + quote(name) + '&type=artist&limit=1'
    request = Request(url, headers={'Authorization': 'Bearer ' + token})
    with urlopen(request, timeout=12) as response:
        data = json.loads(response.read().decode())
    item = (data.get('artists', {}).get('items') or [None])[0]
    if not item:
        return {'found': False}
    artist = {'found': True, 'id': item.get('id'), 'name': item.get('name'), 'image': (item.get('images') or [{}])[0].get('url'), 'followers': item.get('followers', {}).get('total'), 'genres': item.get('genres', []), 'popularity': item.get('popularity')}
    tracks_request = Request('https://api.spotify.com/v1/artists/' + quote(item.get('id', '')) + '/top-tracks?market=TH', headers={'Authorization': 'Bearer ' + token})
    with urlopen(tracks_request, timeout=12) as response:
        tracks = json.loads(response.read().decode()).get('tracks', [])
    artist['tracks'] = [{'title': track.get('name'), 'artist': ', '.join(a.get('name', '') for a in track.get('artists', [])), 'thumbnail': (track.get('album', {}).get('images') or [{}])[0].get('url'), 'duration': track.get('duration_ms'), 'spotifyUrl': track.get('external_urls', {}).get('spotify')} for track in tracks]
    return artist

def start_lyrica():
    if os.getenv('LYRICA_URL'):
        return None
    try:
        with socket.create_connection(('127.0.0.1', 9999), timeout=0.3):
            print('Lyrica already running on port 9999')
            return None
    except OSError:
        pass
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'Lyrica-1.5.0'))
    python = os.path.join(root, 'venv', 'Scripts', 'python.exe')
    run_file = os.path.join(root, 'run.py')
    if not (os.path.exists(python) and os.path.exists(run_file)):
        print('Lyrica not auto-started: install dependencies in Lyrica-1.5.0 first')
        return None
    print('Starting Lyrica automatically on port 9999...')
    return subprocess.Popen([python, run_file], cwd=root)

class Handler(BaseHTTPRequestHandler):
    def do_HEAD(self):
        self.send_response(200)
        self.send_header('Content-Type', 'text/plain; charset=utf-8')
        self.end_headers()

    def _send(self, data, status=200):
        body = json.dumps(data, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Headers', '*')
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == '/':
            self.send_response(200)
            self.send_header('Content-Type', 'text/plain; charset=utf-8')
            self.end_headers()
            self.wfile.write(b'DIEOUT music API is live')
            return
        if parsed.path == '/api/spotify':
            name = parse_qs(parsed.query).get('name', [''])[0].strip()
            if not name:
                self._send({'error': 'Missing artist name'}, 400)
                return
            try:
                self._send(spotify_artist(name))
            except Exception as exc:
                self._send({'error': str(exc)}, 503)
            return
        if parsed.path != '/api/artist':
            if parsed.path == '/api/lyrics':
                q = parse_qs(parsed.query); artist = q.get('artist',[''])[0]; song = q.get('song',[''])[0]
                if not artist or not song: self._send({'error': 'Missing artist or song'}, 400); return
                try:
                    lyrica_base = os.getenv('LYRICA_URL', 'http://127.0.0.1:9999').rstrip('/')
                    url = lyrica_base + '/lyrics/?artist=' + quote(artist) + '&song=' + quote(song) + '&timestamps=true'
                    with urlopen(url, timeout=12) as response: self._send(json.loads(response.read().decode()))
                except Exception as exc: self._send({'error': 'Start Lyrica on port 9999 first: ' + str(exc)}, 502)
                return
            self._send({'error': 'Not found'}, 404); return
        name = parse_qs(parsed.query).get('name', [''])[0].strip()
        if not name:
            self._send({'error': 'Missing artist name'}, 400); return
        try:
            results = yt.search(name, filter='songs', limit=8)
            songs = [{'title': x.get('title'), 'artist': ', '.join(a.get('name','') for a in x.get('artists', [])), 'videoId': x.get('videoId'), 'thumbnail': (x.get('thumbnails') or [{}])[-1].get('url')} for x in results]
            self._send({'artist': name, 'songs': songs})
        except Exception as exc:
            self._send({'error': str(exc)}, 500)

if __name__ == '__main__':
    lyrica_process = start_lyrica()
    host = os.getenv('HOST', '0.0.0.0')
    port = int(os.getenv('PORT', '8000'))
    print(f'DIEOUT music API running at http://{host}:{port}')
    try:
        HTTPServer((host, port), Handler).serve_forever()
    finally:
        if lyrica_process and lyrica_process.poll() is None:
            lyrica_process.terminate()
