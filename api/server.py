import json
import os
import socket
import subprocess
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlparse, quote
from urllib.request import urlopen
from ytmusicapi import YTMusic

yt = YTMusic()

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
