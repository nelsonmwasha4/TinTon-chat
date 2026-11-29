// src/pages/Admin.tsx - UKURASA WA BOSS - NELSON MWASHA PEKE YAKE - GREEN, WHITE, BLACK TU
import { useState } from 'react';
import type { ReactElement, ChangeEvent } from 'react';
import { adminAnaongezaNeno, adminAnaonaLibrary, adminAnaonaWaliyojifunza, adminAnaonaKumbukumbuMilele } from '../ai/admin';

const GREEN = '#00A651';
const WHITE = '#FFFFFF';
const BLACK = '#000000';

export default function Admin(): ReactElement {
  const [neno, setNeno] = useState<string>('');
  const [maana, setMaana] = useState<string>('');
  const [jibu, setJibu] = useState<string>('');
  const [inaonyesha, setInaonyesha] = useState<string>('');

  const ongeza = (): void => {
    if (!neno || !maana) {
      setJibu('Boss, andika neno na maana yake kwanza!');
      return;
    }
    const majibu = adminAnaongezaNeno(neno, maana);
    setJibu(majibu);
    setNeno('');
    setMaana('');
  };

  return (
    <div style={{ padding: '15px', paddingBottom: '80px', backgroundColor: WHITE, color: BLACK }}>
      <h2 style={{ color: BLACK, margin: 0 }}>👑 Admin - Boss wa TinTon</h2>
      <p style={{ color: BLACK }}>Karibu Boss Nelson Mwasha! Hapa ndipo unapofundisha Agents maneno mapya!</p>

      <div style={{ backgroundColor: GREEN, padding: '15px', borderRadius: '12px', marginTop: '12px' }}>
        <h3 style={{ color: WHITE, margin: 0 }}>📚 Fundisha Agents Neno Jipya</h3>
        <p style={{ color: WHITE, fontSize: '13px' }}>Ukiongeza hapa, Agents wote 5 wanajifunza mara moja!</p>
        <input value={neno} onChange={(e: ChangeEvent<HTMLInputElement>) => setNeno(e.target.value)} placeholder="Neno jipya - mfano: chapati" style={{ width: '100%', padding: '12px', borderRadius: '10px', border: 'none', marginTop: '10px', boxSizing: 'border-box' }} />
        <input value={maana} onChange={(e: ChangeEvent<HTMLInputElement>) => setMaana(e.target.value)} placeholder="Maana yake - mfano: Chapati ni chakula kitamu cha Kitanzania!" style={{ width: '100%', padding: '12px', borderRadius: '10px', border: 'none', marginTop: '8px', boxSizing: 'border-box' }} />
        <button onClick={ongeza} style={{ backgroundColor: BLACK, color: WHITE, padding: '12px 20px', borderRadius: '10px', border: 'none', fontWeight: 'bold', marginTop: '10px', width: '100%' }}>Fundisha Agents Sasa!</button>
        {jibu && <p style={{ color: WHITE, backgroundColor: BLACK, padding: '10px', borderRadius: '10px', marginTop: '10px' }}>{jibu}</p>}
      </div>

      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '12px' }}>
        <button onClick={() => setInaonyesha(adminAnaonaLibrary())} style={{ backgroundColor: WHITE, color: BLACK, border: `2px solid ${GREEN}`, padding: '10px 12px', borderRadius: '20px', fontWeight: 'bold' }}>📚 Ona Library</button>
        <button onClick={() => setInaonyesha(adminAnaonaWaliyojifunza())} style={{ backgroundColor: WHITE, color: BLACK, border: `2px solid ${GREEN}`, padding: '10px 12px', borderRadius: '20px', fontWeight: 'bold' }}>🧠 Waliyojifunza</button>
        <button onClick={() => setInaonyesha(adminAnaonaKumbukumbuMilele())} style={{ backgroundColor: WHITE, color: BLACK, border: `2px solid ${GREEN}`, padding: '10px 12px', borderRadius: '20px', fontWeight: 'bold' }}>♾️ Kumbukumbu Milele</button>
      </div>

      {inaonyesha && (
        <div style={{ backgroundColor: WHITE, border: `2px solid ${GREEN}`, padding: '12px', borderRadius: '12px', marginTop: '12px', whiteSpace: 'pre-wrap' }}>
          <p style={{ color: BLACK, margin: 0 }}>{inaonyesha}</p>
        </div>
      )}

      <p style={{ color: BLACK, fontSize: '12px', marginTop: '12px', textAlign: 'center' }}>Nelson Mwasha - Moshi, Kilimanjaro - Kukulia Arusha - App imetengenezwa Arusha</p>
    </div>
  );
}
