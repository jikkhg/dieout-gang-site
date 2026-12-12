import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Play, Menu, X, Star } from 'lucide-react';
import AdminApp from './admin.jsx';
import './styles.css';
import './animations.css';
import './blur-effects.css';
import './brand.css';
import './fullscreen-nav.css';
import './masthead.css';
import './minimal-ui.css';
import './scroll-animations.css';
import './scroll-fix.css';
import './artist-links.css';
import './artist-modal.css';
import './player.css';
import './lyrics.css';

const members = [
  { name: 'SARAN', role: 'Lead Artist', color: '#c7ff3d', initials: 'SA' },
  { name: '1ST', role: 'Artist', color: '#8375ff', initials: '1S' },
  { name: 'THEBESTS', role: 'Artist', color: '#8ee8db', initials: 'TB' },
  { name: 'BLVCKHEART', role: 'Artist', color: '#d18cff', initials: 'BH' },
  { name: 'P6ICK', role: 'Artist', color: '#f8c657', initials: 'P6' },
  { name: '2T FLOW', role: 'Artist', color: '#ff9a5c', initials: '2T' },
  { name: '2K', role: 'Artist', color: '#a7b8ff', initials: '2K' },
  { name: 'SLOWVXNZ', role: 'Producer', color: '#ff718d', initials: 'SV' },
  { name: 'DXRIW', role: 'Artist', color: '#e7e06c', initials: 'DX' },
  { name: 'Z9', role: 'Artist', color: '#ff6045', initials: 'Z9' },
  { name: 'BABYBIGBENG', role: 'Artist', color: '#65d6ff', initials: 'BB' },
  { name: 'THAOWANZ', role: 'Artist', color: '#ff91c8', initials: 'TW' },
  { name: 'JEANS', role: 'Artist', color: '#b8c4ff', initials: 'JE' },
  { name: 'SEXSKI', role: 'Collaborating Artist', color: '#f0a6ff', initials: 'SX' },
  { name: 'SURE', role: 'Producer', color: '#b9e66b', initials: 'SU' },
  { name: 'BAX!', role: 'Producer', color: '#ffb36b', initials: 'BX' },
  { name: 'SIMON', role: 'Producer', color: '#78d6d0', initials: 'SI' },
  { name: 'ZOL', role: 'Producer', color: '#ff7e9d', initials: 'ZO' },
];
const memberGroups = [
  {
    title: 'FOUNDING / CORE MEMBERS',
    members: ['SARAN', '1ST', 'Z9', 'BLVCKHEART', '2K', '2T FLOW', 'P6ICK', 'THEBESTS', 'DXRIW'],
  },
  {
    title: 'COLLABORATING ARTISTS',
    members: ['SEXSKI', 'THAOWANZ', 'BABYBIGBENG', 'JEANS'],
  },
  {
    title: 'PRODUCER TEAM',
    members: ['SLOWVXNZ', 'SURE', 'BAX!', 'SIMON', 'ZOL'],
  },
];
const memberNotes = {
  SARAN: 'หัวเรือใหญ่และผู้ก่อตั้งกลุ่ม',
  '1ST': 'แร็ปเปอร์รุ่นบุกเบิกที่ร่วมสร้างกลุ่มมาพร้อมกับ SARAN',
  Z9: 'สมาชิกหลักเจ้าของเพลงฮิตติดหูหลายเพลง',
  BLVCKHEART: 'ศิลปินสายเมโลดี้และแร็ปเปอร์ประจำกลุ่ม',
  '2K': 'สมาชิกหลักที่มีผลงานร่วมกับแก๊งอย่างต่อเนื่อง',
  '2T FLOW': 'แร็ปเปอร์สมาชิกยุคแรกของกลุ่ม',
  P6ICK: 'สมาชิกยุคก่อตั้งที่ร่วมทำอัลบั้มรวมแก๊งมาตั้งแต่ต้น',
  THEBESTS: 'สมาชิกยุคแรกของ DIEOUT',
  DXRIW: 'สมาชิกรุ่นบุกเบิกของกลุ่ม',
  SEXSKI: 'ศิลปินที่เข้าร่วมโปรเจกต์และขึ้นโชว์กับแก๊งอย่างสม่ำเสมอ',
  THAOWANZ: 'ศิลปินที่มีผลงานและออกทัวร์ร่วมกับ DIEOUT',
  BABYBIGBENG: 'แร็ปเปอร์จากภูเก็ตที่อยู่ในไลน์อัปของกลุ่ม',
  JEANS: 'สมาชิกในไลน์อัปยุคขยายตัวของกลุ่ม',
  SLOWVXNZ: 'โปรดิวเซอร์หลักประจำแก๊งที่ทำบีตและดูแลซาวด์ให้กลุ่มมาตั้งแต่ยุคแรก',
  SURE: 'โปรดิวเซอร์ที่ดูแลงานเบื้องหลังให้กับ DIEOUT และ SARAN',
  'BAX!': 'โปรดิวเซอร์ที่ดูแลงานเบื้องหลังให้กับ DIEOUT และ SARAN',
  SIMON: 'โปรดิวเซอร์ที่ดูแลงานเบื้องหลังให้กับ DIEOUT และ SARAN',
  ZOL: 'โปรดิวเซอร์ที่ดูแลงานเบื้องหลังให้กับ DIEOUT และ SARAN',
};
const tracks = [
  { title: 'DIEOUT RADIO', artist: 'DIEOUT', time: '03:27' },
  { title: 'NO SLEEP', artist: 'DIEOUT / friends', time: '02:58' },
  { title: 'FROM THE BLOCK', artist: 'DIEOUT', time: '03:41' },
];
const discography = [
  { title: 'THE SUN ALBUM', type: 'ALBUM', note: 'แสงแรกของเสียงจาก DIEOUT' },
  { title: 'D.O ALBUM', type: 'LONGPLAY', note: 'รวมเพลงเด่นอย่าง BENZ, Feel to Free และ เรื่องฝนฝน' },
  { title: 'THE WORLD ALBUM', type: 'ALBUM', note: 'อีกบทของโลกที่ DIEOUT สร้างขึ้นด้วยตัวเอง' },
];
const highlightTracks = ['REMEMBER MY NAME', 'ราชสีห์', '191', 'D.O FOREVER'];
const artistSearchUrl = name => `https://music.youtube.com/search?q=${encodeURIComponent(name)}`;
const API_BASE = (import.meta.env.VITE_API_URL || 'https://dieout-music-api.onrender.com').replace(/\/$/, '');
const soundcloudPlaylists = { SARAN: 'https://soundcloud.com/kaito-321155477/sets/saran' };

function QueuePlayer({ song, queue, onSelect }) {
  const audioRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  useEffect(() => { setProgress(0); setDuration(0); if (audioRef.current) { audioRef.current.load(); audioRef.current.play().catch(() => {}); } }, [song]);
  if (!song) return null;
  const hasAudio = Boolean(song.audio_url || song.audioUrl);
  return <div className="queue-player">
    <div className="queue-now"><div className="queue-cover" style={{backgroundImage:`url(${song.thumbnail || '/references/dieout-poster.jpg'})`}}/><div><small>NOW PLAYING</small><strong>{song.title}</strong><span>{song.artist}</span></div></div>
    {hasAudio ? <audio ref={audioRef} controls autoPlay src={song.audio_url || song.audioUrl} onTimeUpdate={e => setProgress(e.currentTarget.currentTime)} onLoadedMetadata={e => setDuration(e.currentTarget.duration || 0)} onEnded={() => { const i=queue.findIndex(x=>x===song); if(queue[i+1]) onSelect(queue[i+1]); }} /> : <div className="queue-source">เลือกเพลงจากคิวเพื่อเปิดผ่าน SoundCloud player ด้านล่าง</div>}
    <div className="progress-track"><span style={{width: duration ? `${progress / duration * 100}%` : '0%'}}/></div>
    <div className="queue-list"><div className="queue-title">UP NEXT <span>{queue.length} TRACKS</span></div>{queue.map((item, i) => <button className={item===song?'queue-item active':'queue-item'} key={item.videoId || item.title || i} onClick={() => onSelect(item)}><b>{String(i+1).padStart(2,'0')}</b><span>{item.title}</span><small>{item.artist}</small></button>)}</div>
  </div>;
}

function App() {
  if (window.location.hash === '#admin') return <AdminApp />;
  const [menuOpen, setMenuOpen] = useState(false);
  const [playing, setPlaying] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [artistPanel, setArtistPanel] = useState(null);
  const [artistLoading, setArtistLoading] = useState(false);
  const [spotifyArtist, setSpotifyArtist] = useState(null);
  const [spotifyImages, setSpotifyImages] = useState({});
  const [selectedSong, setSelectedSong] = useState(null);
  const [queue, setQueue] = useState([]);
  const [lyrics, setLyrics] = useState(null);
  const openArtist = async name => { setSelectedSong(null); setQueue([]); setArtistPanel({ name, songs: [] }); setArtistLoading(true); try { const res = await fetch(`${API_BASE}/api/artist?name=${encodeURIComponent(name)}`); const data = await res.json(); setArtistPanel({ name, songs: data.songs || [], error: data.error }); setQueue(data.songs || []); } catch { setArtistPanel({ name, songs: [], error: 'Start the music API first.' }); } finally { setArtistLoading(false); } };
  useEffect(() => {
    let cancelled = false;
    Promise.all(members.map(async member => {
      try {
        const response = await fetch(`${API_BASE}/api/spotify?name=${encodeURIComponent(member.name)}`);
        const data = await response.json();
        return data.image ? [member.name, data.image] : null;
      } catch {
        return null;
      }
    })).then(results => {
      if (!cancelled) setSpotifyImages(Object.fromEntries(results.filter(Boolean)));
    });
    return () => { cancelled = true; };
  }, []);
  useEffect(() => { if (!selectedSong) { setLyrics(null); return; } setLyrics({ loading: true }); fetch(`${API_BASE}/api/lyrics?artist=${encodeURIComponent(selectedSong.artist)}&song=${encodeURIComponent(selectedSong.title)}`).then(r => r.json()).then(data => setLyrics(data.data || data)).catch(() => setLyrics({ error: 'Start Lyrica on port 9999 first.' })); }, [selectedSong]);
  useEffect(() => {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: .16 });
    document.querySelectorAll('.section, .track, .member').forEach(el => { el.classList.add('reveal'); reveal.observe(el); });
    const move = e => { document.documentElement.style.setProperty('--mx', `${e.clientX}px`); document.documentElement.style.setProperty('--my', `${e.clientY}px`); };
    window.addEventListener('pointermove', move);
    return () => { reveal.disconnect(); window.removeEventListener('pointermove', move); };
  }, []);
  useEffect(() => {
    const tagline = document.querySelector('.hero-text');
    if (tagline) tagline.innerHTML = 'WE NEVER STOP RUNNING<br/><span>D!EOUT / THAI HIP HOP COLLECTIVE</span>';
  }, []);
  useEffect(() => {
    const cover = artistPanel?.songs?.[0]?.thumbnail;
    if (cover) document.documentElement.style.setProperty('--artist-cover', `url("${cover}")`);
  }, [artistPanel]);
  useEffect(() => {
    if (!artistPanel?.name) { setSpotifyArtist(null); return; }
    fetch(`${API_BASE}/api/spotify?name=${encodeURIComponent(artistPanel.name)}`)
      .then(r => r.json()).then(data => {
        setSpotifyArtist(data.found ? data : null);
        if (data.tracks?.length) {
          setArtistPanel(current => ({...current, songs: data.tracks.map(track => ({...track, videoId: current.songs.find(song => song.title?.toLowerCase() === track.title?.toLowerCase())?.videoId}))}));
        }
        if (data.image) document.documentElement.style.setProperty('--artist-cover', `url("${data.image}")`);
        document.documentElement.style.setProperty('--artist-meta', data.followers ? `Spotify · ${data.followers.toLocaleString()} followers` : 'Spotify profile');
      }).catch(() => setSpotifyArtist(null));
  }, [artistPanel?.name]);
  useEffect(() => {
    document.querySelectorAll('.api-songs .song-button').forEach((button, index) => {
      const thumbnail = artistPanel?.songs?.[index]?.thumbnail;
      button.style.setProperty('--song-cover', `url("${thumbnail || '/references/dieout-poster.jpg'}")`);
    });
  }, [artistPanel]);
  useEffect(() => {
    const card = document.querySelector('.artist-modal-card');
    document.querySelector('.soundcloud-player')?.remove();
    const source = soundcloudPlaylists[artistPanel?.name];
    if (!card || !source) return;
    const player = document.createElement('div');
    player.className = 'soundcloud-player';
    const frame = document.createElement('iframe');
    frame.title = `${artistPanel.name} SoundCloud playlist`;
    frame.allow = 'autoplay';
    frame.src = `https://w.soundcloud.com/player/?url=${encodeURIComponent(source)}&color=%2316d760&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&visual=false`;
    player.appendChild(frame);
    card.insertBefore(player, card.querySelector('.api-songs'));
  }, [artistPanel?.name]);
  const nav = ['about', 'catalog', 'members', 'music', 'contact'];
  return <div className="app"><div className="cursor-glow" aria-hidden="true" />
    <nav className="nav"><a className="logo" href="#top">DIE<span>OUT</span><b>≠</b></a><div className={`navlinks ${menuOpen ? 'open' : ''}`}><div className="menu-meta">DIEOUT ≠ <span>MENU / 2026</span></div>{nav.map((x,i) => <a key={x} href={'#'+x} onClick={() => setMenuOpen(false)}><small>0{i+1}</small>{x}<ArrowUpRight size={24}/></a>)}<a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>book us <ArrowUpRight size={15}/></a><div className="menu-footer">BANGKOK, THAILAND <span>NO SLEEP / NO LIMITS</span></div></div><button className="menubtn" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></nav>
    <main id="top">
      <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="dot"/> BANGKOK, THAILAND / EST. 2020</div><h1>WE ARE<br/><em>DIEOUT</em></h1><p className="hero-text">A collective of artists, producers, and friends moving the culture forward. No rules. Just sound.</p><div className="focus-sequence" aria-label="DIEOUT animated message"><span style={{'--sequence-index':0}}>WE RUNNING.</span><span style={{'--sequence-index':1}}>NO SLEEP.</span><span style={{'--sequence-index':2}}>NO LIMITS.</span><span style={{'--sequence-index':3}}>DIEOUT FOREVER.</span></div><div className="hero-actions"><a className="button lime" href="#music">listen now <Play size={16} fill="currentColor"/></a><a className="text-link" href="#about">discover the crew <ArrowUpRight size={16}/></a></div></div><div className="hero-art"><div className="stamp">≠<br/>OUT</div><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="art-card"><img src="/references/dieout-poster.jpg" alt="DIEOUT crew poster"/><span>DO / 001</span><strong>RAW<br/>ENERGY</strong><small>THAI HIP HOP COLLECTIVE</small></div><div className="scribble">เสียงจาก<br/>ข้างถนน ↗</div></div></section>
      <div className="ticker"><div>NO SLEEP <span>✳</span> NO LIMITS <span>✳</span> ALL GAS <span>✳</span> DIEOUT FOREVER <span>✳</span> NO SLEEP <span>✳</span> NO LIMITS <span>✳</span></div></div>
      <section className="about section" id="about"><div className="section-label">01 / THE MOVEMENT</div><div><h2>More than a crew.<br/><span>It’s a frequency.</span></h2><p className="lead">DIEOUT (D!E OUT) คือค่ายเพลงและกลุ่มศิลปินฮิปฮอปไทยที่รวมตัวกันภายใต้แนวคิด “WE RUNNING” รวมศิลปิน คนทำเพลง และเพื่อนร่วมทางที่กำลังขับเคลื่อนวัฒนธรรมไปข้างหน้า</p><a className="text-link" href="#members">meet the members <ArrowUpRight size={16}/></a></div><div className="fact"><div className="big-number">10<span>+</span></div><p>core members<br/>and growing</p><Star className="star" fill="currentColor"/></div></section>
      <section className="catalog section" id="catalog"><div className="section-top"><div className="section-label">02 / THE CATALOG</div><a className="text-link" href="https://www.youtube.com/results?search_query=DIEOUT+official" target="_blank" rel="noreferrer">watch on youtube <ArrowUpRight size={16}/></a></div><div className="catalog-intro"><div><h2>THE<br/><span>RECORDS</span></h2></div><p>ผลงานที่บันทึกเสียงของ DIEOUT ตั้งแต่พลังของ <strong>THE SUN ALBUM</strong> ไปจนถึงจักรวาลของ <strong>THE WORLD ALBUM</strong></p></div><div className="album-grid">{discography.map((album, i) => <article className="album-card" key={album.title}><div className="album-index">0{i + 1}</div><div><small>{album.type}</small><h3>{album.title}</h3><p>{album.note}</p></div><ArrowUpRight size={20}/></article>)}</div><div className="highlight-row"><div className="section-label">ESSENTIAL TRACKS</div><div className="highlight-list">{highlightTracks.map(track => <a key={track} href={artistSearchUrl(`DIEOUT ${track}`)} target="_blank" rel="noreferrer">{track}<ArrowUpRight size={14}/></a>)}</div></div></section>
      <section className="members section" id="members"><div className="section-top"><div className="section-label">03 / THE PEOPLE</div><a className="text-link" href="#contact">all members <ArrowUpRight size={16}/></a></div><h2>THE<br/><span>FAMILY</span></h2><div className="member-groups">{memberGroups.map(group => <div className="member-group" key={group.title}><div className="member-group-title">{group.title}</div><div className="member-grid">{group.members.map((name, i) => { const m = members.find(member => member.name === name); return <article className="member" key={m.name}><div className="avatar" style={{'--accent':m.color}}><img className="member-photo" src={spotifyImages[m.name] || m.photo || '/references/dieout-poster.jpg'} alt={`${m.name} Spotify artist photo`} loading="lazy" onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = '/references/dieout-poster.jpg'; }}/><span className="avatar-initials">{m.initials}</span><div className="avatar-no">{String(i + 1).padStart(2, '0')}</div></div><h3><button className="artist-link" onClick={() => openArtist(m.name)}>{m.name}<ArrowUpRight size={15}/></button></h3><p>{memberNotes[m.name] || m.role}</p></article>; })}</div></div>)}</div></section>
      <section className="music section" id="music"><div className="section-top"><div className="section-label">04 / THE SOUND</div><span className="live"><i/> now playing: dieout radio</span></div><div className="music-head"><h2>PRESS<br/><span>PLAY.</span></h2><p>New releases, old favorites,<br/>and everything in between.</p></div><div className="tracklist">{tracks.map((t,i)=><div className={`track ${playing===i?'active':''}`} key={t.title}><button className="play" onClick={()=>setPlaying(playing===i?null:i)}>{playing===i?'Ⅱ':<Play size={16} fill="currentColor"/>}</button><div className="track-no">0{i+1}</div><div className="track-name"><strong>{t.title}</strong><small>{t.artist}</small></div><div className="track-time">{t.time}</div><ArrowUpRight className="track-arrow"/></div>)}</div></section>
      <section className="contact section" id="contact"><div className="contact-sticker">LET’S<br/>MAKE<br/><span>NOISE</span></div><div className="section-label">05 / GET IN TOUCH</div><h2>LET’S MAKE<br/><span>SOMETHING LOUD.</span></h2><p>For bookings, collaborations, and general chaos:</p><a className="email" href="mailto:hello@dieout.world">hello@dieout.world <ArrowUpRight size={20}/></a><form onSubmit={e=>{e.preventDefault(); if(email) setSubscribed(true)}}><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="your email for updates" type="email" required/><button>{subscribed ? 'you’re in ✓' : 'join the list'}</button></form></section>
    </main>{artistPanel && <div className="artist-modal" onClick={() => setArtistPanel(null)}><div className="artist-modal-card" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setArtistPanel(null)}>×</button><div className="section-label">DIEOUT MUSIC / PLAYER</div><h2>{artistPanel.name}</h2>{selectedSong && <QueuePlayer song={selectedSong} queue={queue.length ? queue : artistPanel.songs} onSelect={setSelectedSong}/>} {selectedSong && <div className="lyrics-panel"><div className="lyrics-head"><span>LYRICS</span><small>{lyrics?.source || 'LYRICA'}</small></div>{!lyrics || lyrics.loading ? <p>Loading lyrics…</p> : lyrics.error ? <p>{lyrics.error}</p> : <pre>{lyrics.lyrics || (lyrics.timed_lyrics || []).map(line => line.text).join('\n') || 'Lyrics not found.'}</pre>}</div>}{artistLoading ? <p className="api-status">Loading tracks…</p> : artistPanel.error ? <p className="api-status">{artistPanel.error}<br/>Run: python api/server.py</p> : <div className="api-songs">{artistPanel.songs.map((s,i)=><button className="song-button" key={s.videoId || i} onClick={() => { setQueue(artistPanel.songs); setSelectedSong(s); }}><span>0{i+1}</span><strong>{s.title}</strong><small>{s.artist}</small><Play size={16}/></button>)}</div>}</div></div>}<footer><div className="logo">DIE<span>OUT</span><b>≠</b></div><p>© 2024 DIEOUT. Made in Bangkok.</p><div className="socials"><a href="#top">IG</a><a href="#top">YT</a></div></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
