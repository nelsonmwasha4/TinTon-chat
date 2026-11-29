// src/App.tsx - TINTON KAMILI
import { useState } from 'react';
import type { ReactElement } from 'react';
import Home from './pages/Home';
import Agents from './pages/Agents';
import Market from './pages/Market';
import Live from './pages/Live';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
const GREEN = '#00A651'; const WHITE = '#FFFFFF'; const BLACK = '#000000';
type Page = 'home' | 'agents' | 'market' | 'live' | 'profile' | 'admin';
export default function App(): ReactElement {
  const [page, setPage] = useState<Page>('home');
  const btn = (a: boolean) => ({ backgroundColor: a ? GREEN : WHITE, color: a ? WHITE : BLACK, border: `2px solid ${GREEN}`, padding: '8px 6px', borderRadius: '18px', fontWeight: 'bold' as const, fontSize: '11px', cursor: 'pointer', flex: 1 });
  return (
    <div style={{ backgroundColor: WHITE, color: BLACK, minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <div style={{ backgroundColor: GREEN, padding: '15px', textAlign: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
        <h1 style={{ color: WHITE, margin: 0, fontSize: '24px' }}>🇹🇿 TinTon</h1>
        <p style={{ color: WHITE, margin: '2px 0 0 0', fontSize: '12px' }}>Tanzania + Tone - Uwe BOSS Kidigitali!</p>
      </div>
      <div style={{ paddingBottom: '90px' }}>
        {page === 'home' && <Home />}{page === 'agents' && <Agents />}{page === 'market' && <Market />}{page === 'live' && <Live />}{page === 'profile' && <Profile />}{page === 'admin' && <Admin />}
      </div>
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, backgroundColor: WHITE, borderTop: `3px solid ${GREEN}`, padding: '8px', display: 'flex', gap: '4px' }}>
        <button onClick={() => setPage('home')} style={btn(page === 'home')}>🏠 Home</button>
        <button onClick={() => setPage('agents')} style={btn(page === 'agents')}>🤖 Agents</button>
        <button onClick={() => setPage('market')} style={btn(page === 'market')}>🛒 Market</button>
        <button onClick={() => setPage('live')} style={btn(page === 'live')}>🔴 Live</button>
        <button onClick={() => setPage('profile')} style={btn(page === 'profile')}>👤 Profile</button>
        <button onClick={() => setPage('admin')} style={btn(page === 'admin')}>👑 Admin</button>
      </div>
    </div>
  );
        }
