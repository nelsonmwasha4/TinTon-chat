// src/App.tsx - TINTON KAMILI
import { useState } from 'react';
import Home from './pages/Home';
import Agents from './pages/Agents';
import Market from './pages/Market';
import Live from './pages/Live';
import Profile from './pages/Profile';

const GREEN = '#00A651';
const WHITE = '#fff';

type Page = 'home' | 'chats' | 'groups' | 'agents' | 'market' | 'live' | 'profile' | 'settings' | 'balance';

export default function App() {
  const [page, setPage] = useState<Page>('home');

  const btn = (a: boolean) => ({ background: a ? GREEN : '#eee', color: a ? WHITE : '#333', border: 'none', padding: '10px', borderRadius: '10px', flex: 1, cursor: 'pointer', fontWeight: 'bold' as const });

  const Chats = () => (
    <div style={{ padding: 16 }}>
      <h2>Chats 💬</h2>
      {['Nelson Mwasha', 'TinTon Group', 'Mama Ntilie', 'Juma K.'].map((n, i) => (
        <div key={i} style={{ background: WHITE, padding: 14, borderRadius: 12, marginBottom: 10, boxShadow: '0 1px 5px #ddd', display: 'flex', justifyContent: 'space-between' }}>
          <b>{n}</b><span style={{ color: GREEN }}>● Online</span>
        </div>
      ))}
      <button onClick={() => setPage('agents')} style={{ ...btn(true), width: '100%', marginTop: 10 }}>Chat na AI 🤖</button>
    </div>
  );

  const Groups = () => (
    <div style={{ padding: 16 }}>
      <h2>Groups 👥</h2>
      {['Wajasiriamali Arusha', 'Wakulima Tanzania', 'Michezo Leo', 'Biashara Mtandaoni'].map((g, i) => (
        <div key={i} style={{ background: WHITE, padding: 14, borderRadius: 12, marginBottom: 10, boxShadow: '0 1px 5px #ddd' }}>
          <b>{g}</b><p style={{ margin: '4px 0', color: '#666' }}>{120 + i * 45} Members • Active leo</p>
          <button onClick={() => setPage('chats')} style={btn(true)}>Jiunge / Ingia</button>
        </div>
      ))}
    </div>
  );

  const SettingsPage = () => (
    <div style={{ padding: 16 }}>
      <h2>Settings ⚙️</h2>
      {['Lugha: Kiswahili / English', 'Notifications: ON', 'Namba: +255 ...', 'Kujiondoa / Logout'].map((s, i) => (
        <div key={i} style={{ background: WHITE, padding: 14, borderRadius: 12, marginBottom: 10 }}>{s}</div>
      ))}
      <button onClick={() => setPage('profile')} style={{ ...btn(true), width: '100%' }}>Rudi Profile</button>
    </div>
  );

  const BalancePage = () => (
    <div style={{ padding: 16, textAlign: 'center' }}>
      <h2>Balance 💰</h2>
      <div style={{ background: GREEN, color: WHITE, padding: 24, borderRadius: 16 }}><h1 style={{ margin: 0 }}>TSh 12,500</h1><p>Balance Yako</p></div>
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}><button style={btn(true)}>Weka Pesa</button><button style={btn(true)}>Toa Pesa</button></div>
      <p style={{ color: '#666' }}>Rewards: 250 Points • Level: Gold</p>
    </div>
  );

  return (
    <div style={{ backgroundColor: '#f5f5f5', minHeight: '100vh', paddingBottom: 90, fontFamily: 'sans-serif' }}>
      <div style={{ backgroundColor: GREEN, padding: 16, color: WHITE }}>
        <h1 style={{ margin: 0 }}>TinTon 🇹🇿</h1>
        <p style={{ margin: '4px 0' }}>Karibu TinTon, Nelson! 👋</p>
        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
          <button onClick={() => setPage('market')} style={btn(page === 'market')}>Market 🛒</button>
          <button onClick={() => setPage('live')} style={btn(page === 'live')}>Live 🔴</button>
          <button onClick={() => setPage('balance')} style={btn(page === 'balance')}>Balance 💰</button>
          <button onClick={() => setPage('profile')} style={btn(page === 'profile')}>Profile 👤</button>
        </div>
      </div>

      {page === 'home' && <Home />}
      {page === 'chats' && <Chats />}
      {page === 'groups' && <Groups />}
      {page === 'agents' && <Agents />}
      {page === 'market' && <Market />}
      {page === 'live' && <Live />}
      {page === 'profile' && <Profile />}
      {page === 'settings' && <SettingsPage />}
      {page === 'balance' && <BalancePage />}

      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: WHITE, display: 'flex', padding: 10, borderTop: '1px solid #ddd', gap: 6 }}>
        <button onClick={() => setPage('home')} style={btn(page === 'home')}>🏠 Home</button>
        <button onClick={() => setPage('chats')} style={btn(page === 'chats')}>💬 Chats</button>
        <button onClick={() => setPage('groups')} style={btn(page === 'groups')}>👥 Groups</button>
        <button onClick={() => setPage('agents')} style={btn(page === 'agents')}>🤖 AI</button>
        <button onClick={() => setPage('settings')} style={btn(page === 'settings')}>⚙️</button>
      </div>
    </div>
  );
      }
