import React, { useEffect, useState } from 'react';

const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const ADMINS = ['n9official.th@gmail.com', 'sbbdsbshsh334@gmail.com'];
const headers = token => ({ apikey: KEY, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' });

export default function AdminApp() {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState(localStorage.getItem('dieout_admin_token'));
  const [message, setMessage] = useState('');
  const [members, setMembers] = useState([]);
  const [tracks, setTracks] = useState([]);
  const [newMember, setNewMember] = useState({ name: '', role: 'Artist', initials: '', color: '#c7ff3d' });
  const [newTrack, setNewTrack] = useState({ title: '', artist: '', soundcloud_url: '', lyrics: '' });
  useEffect(() => { const hash = new URLSearchParams(location.hash.slice(1)); const access = hash.get('access_token'); if (access) { localStorage.setItem('dieout_admin_token', access); setToken(access); history.replaceState(null, '', '#admin'); } }, []);
  const load = async () => { const [m, t] = await Promise.all([fetch(`${URL}/rest/v1/members?select=*&order=sort_order`, { headers: headers(token) }), fetch(`${URL}/rest/v1/tracks?select=*&order=sort_order`, { headers: headers(token) })]); setMembers(await m.json()); setTracks(await t.json()); };
  useEffect(() => { if (token) load(); }, [token]);
  const login = async e => {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (!ADMINS.includes(normalizedEmail)) return setMessage('อีเมลนี้ไม่ได้รับสิทธิ์แอดมิน');
    try {
      const response = await fetch(`${URL}/auth/v1/otp`, {
        method: 'POST',
        headers: { apikey: KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: normalizedEmail,
          create_user: true,
          email_redirect_to: `${window.location.origin}/#admin`
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.msg || result.message || result.error_description || `HTTP ${response.status}`);
      setMessage('ส่ง Magic Link แล้ว กรุณาเช็ก Inbox และ Spam/Junk');
    } catch (error) {
      setMessage(`ส่งอีเมลไม่สำเร็จ: ${error.message}`);
    }
  };
  const add = async (table, data, reset) => { const r = await fetch(`${URL}/rest/v1/${table}`, { method: 'POST', headers: { ...headers(token), Prefer: 'return=representation' }, body: JSON.stringify(data) }); if (!r.ok) return setMessage(await r.text()); reset(); load(); };
  const remove = async (table, id) => { await fetch(`${URL}/rest/v1/${table}?id=eq.${id}`, { method: 'DELETE', headers: headers(token) }); load(); };
  if (!token) return <main className="admin-page"><div className="admin-card"><div className="section-label">D!EOUT / ADMIN</div><h1>BACKSTAGE</h1><p>ส่งลิงก์เข้า Admin ไปทางอีเมล</p><form onSubmit={login}><input type="email" placeholder="admin email" value={email} onChange={e => setEmail(e.target.value)} required/><button>ส่ง Magic Link</button></form><small>{message}</small></div></main>;
  return <main className="admin-page"><header><div className="logo">D!EOUT <span>ADMIN</span></div><button onClick={() => { localStorage.removeItem('dieout_admin_token'); setToken(null); }}>ออกจากระบบ</button></header><div className="admin-grid"><section className="admin-card"><div className="section-label">MEMBERS / CRUD</div><h2>สมาชิก</h2><form onSubmit={e => { e.preventDefault(); add('members', { ...newMember, sort_order: members.length + 1 }, () => setNewMember({ name: '', role: 'Artist', initials: '', color: '#c7ff3d' })); }}><input placeholder="ชื่อ" value={newMember.name} onChange={e => setNewMember({...newMember, name:e.target.value, initials:e.target.value.slice(0,2).toUpperCase()})} required/><input placeholder="บทบาท" value={newMember.role} onChange={e => setNewMember({...newMember, role:e.target.value})}/><button>เพิ่มสมาชิก</button></form>{members.map(m => <div className="admin-row" key={m.id}><b>{m.name}</b><span>{m.role}</span><button onClick={() => remove('members', m.id)}>ลบ</button></div>)}</section><section className="admin-card"><div className="section-label">MUSIC / SOUNDCLOUD / LYRICS</div><h2>เพลง</h2><form onSubmit={e => { e.preventDefault(); add('tracks', {...newTrack, sort_order:tracks.length+1}, () => setNewTrack({title:'',artist:'',soundcloud_url:'',lyrics:''})); }}><input placeholder="ชื่อเพลง" value={newTrack.title} onChange={e=>setNewTrack({...newTrack,title:e.target.value})} required/><input placeholder="ศิลปิน" value={newTrack.artist} onChange={e=>setNewTrack({...newTrack,artist:e.target.value})} required/><input placeholder="SoundCloud URL" value={newTrack.soundcloud_url} onChange={e=>setNewTrack({...newTrack,soundcloud_url:e.target.value})}/><textarea placeholder="Lyrics" value={newTrack.lyrics} onChange={e=>setNewTrack({...newTrack,lyrics:e.target.value})}/><button>เพิ่มเพลง</button></form>{tracks.map(t=><div className="admin-row" key={t.id}><b>{t.title}</b><span>{t.artist}</span><button onClick={()=>remove('tracks',t.id)}>ลบ</button></div>)}</section></div><p className="admin-message">{message}</p></main>;
}
