import { useState, useEffect } from 'react';

const GREEN = '#00A651';
const WHITE = '#FFFFFF';
const BLACK = '#000000';

type Bidhaa = {
  id: number;
  jina: string;
  bei: number;
  mkoa: string;
  sehemu: string;
  delivery: string;
  jinsiKupata: string;
  muuzaji: string;
  simu: string;
  picha: string;
  aina: string;
};

const BIDHAA_ZA_MWANZO: Bidhaa[] = [
  { id: 1, jina: 'Kiatu Cheupe cha Michezo', bei: 45000, mkoa: 'Arusha', sehemu: 'Sokoine Road', delivery: 'Ndiyo - Arusha Mjini TSh 3,000', jinsiKupata: 'Delivery au Kuchukua Dukani', muuzaji: 'Juma', simu: '0755000001', picha: '👟', aina: 'kiatu' },
  { id: 2, jina: 'Kiatu Chekundu cha Kike', bei: 35000, mkoa: 'Dar es Salaam', sehemu: 'Kariakoo', delivery: 'Ndiyo - DSM TSh 5,000', jinsiKupata: 'Delivery', muuzaji: 'Neema', simu: '0755000002', picha: '👠', aina: 'kiatu' },
  { id: 3, jina: 'Kiatu Nyeusi cha Kazi', bei: 65000, mkoa: 'Arusha', sehemu: 'Njiro', delivery: 'Ndiyo - Nchi Nzima', jinsiKupata: 'Delivery au Bus', muuzaji: 'Baraka', simu: '0755000003', picha: '👞', aina: 'kiatu' },
  { id: 4, jina: 'Mchele 5kg', bei: 17500, mkoa: 'Moshi', sehemu: 'Moshi Mjini', delivery: 'Ndiyo - Moshi TSh 2,000', jinsiKupata: 'Delivery', muuzaji: 'Mama Ntilie', simu: '0755000004', picha: '🍚', aina: 'chakula' },
  { id: 5, jina: 'Nguo za Kitanzania', bei: 25000, mkoa: 'Arusha', sehemu: 'Soko la Kilombero', delivery: 'Hapana - Kuja Dukani', jinsiKupata: 'Kuja Dukani', muuzaji: 'Zawadi', simu: '0755000005', picha: '👕', aina: 'nguo' },
];

export default function Market() {
  const [mode, setMode] = useState<'chagua' | 'mteja' | 'mfanyabiashara' | 'muuzajiArifa'>('chagua');
  const [bidhaa, setBidhaa] = useState<Bidhaa[]>([]);
  const [chat, setChat] = useState<string[]>([]);
  const [ujumbe, setUjumbe] = useState('');
  const [zilizochaguliwa, setZilizochaguliwa] = useState<Bidhaa[]>([]);
  const [bidhaaIliyochaguliwa, setBidhaaIliyochaguliwa] = useState<Bidhaa | null>(null);
  const [hatua, setHatua] = useState<'karibu' | 'chagua' | 'onyesha' | 'chaguaMoja' | 'videoCall'>('karibu');

  // Fomu ya Mfanyabiashara
  const [jinaBidhaa, setJinaBidhaa] = useState('');
  const [bei, setBei] = useState('');
  const [mkoa, setMkoa] = useState('Arusha');
  const [sehemu, setSehemu] = useState('');
  const [delivery, setDelivery] = useState('Ndiyo');
  const [jinsiKupata, setJinsiKupata] = useState('Delivery');
  const [jinaMuuzaji, setJinaMuuzaji] = useState('');
  const [simu, setSimu] = useState('');
  const [picha, setPicha] = useState('👟');
  const [ujumbeMuuzaji, setUjumbeMuuzaji] = useState('');

  useEffect(() => {
    const zilizohifadhiwa = JSON.parse(localStorage.getItem('tinton_bidhaa') || '[]');
    setBidhaa([...BIDHAA_ZA_MWANZO, ...zilizohifadhiwa]);
  }, []);

  const kamisheni = (beiYaBidhaa: number) => {
    if (beiYaBidhaa >= 1000000) return { asilimia: 5, kiasi: Math.round(beiYaBidhaa * 0.05), muuzajiAnapata: Math.round(beiYaBidhaa * 0.95) };
    return { asilimia: 3, kiasi: Math.round(beiYaBidhaa * 0.03), muuzajiAnapata: Math.round(beiYaBidhaa * 0.97) };
  };

  // ===== MTEJA - Market AI =====
  const anzaKamaMteja = () => {
    setMode('mteja');
    setHatua('karibu');
    setChat([
      '🛒 Market AI: Karibu sana BOSS kwenye Soko la TinTon! 🇹🇿',
      `🛒 Market AI: Hali ya soko leo ni NZURI sana! Tuna bidhaa ${BIDHAA_ZA_MWANZO.length + JSON.parse(localStorage.getItem('tinton_bidhaa') || '[]').length} sokoni - Viatu, Nguo, Chakula na zaidi!`,
      '🛒 Market AI: Ungependa bidhaa gani kwenye soko letu la TinTon? Andika mfano: "Nataka kiatu" au "Nataka nguo" au "Nataka mchele"',
    ]);
  };

  const tumaKamaMteja = () => {
    if (!ujumbe) return;
    const c = ujumbe.toLowerCase();
    const chatMpya = [...chat, `👤 Wewe: ${ujumbe}`];

    if (hatua === 'karibu' || hatua === 'chagua') {
      let aina = '';
      if (c.includes('kiatu') || c.includes('viatu')) aina = 'kiatu';
      else if (c.includes('nguo') || c.includes('shati') || c.includes('gauni')) aina = 'nguo';
      else if (c.includes('mchele') || c.includes('chakula') || c.includes('mahindi')) aina = 'chakula';
      else aina = 'zote';

      const zilizopatikana = aina === 'zote' ? bidhaa : bidhaa.filter((b) => b.aina === aina || b.jina.toLowerCase().includes(aina));
      setZilizochaguliwa(zilizopatikana);
      setHatua('onyesha');
      if (zilizopatikana.length === 0) {
        chatMpya.push('🛒 Market AI: Samahani BOSS, aina hiyo bado hatuna sokoni leo. Jaribu "kiatu" au "nguo" au "mchele"');
      } else {
        chatMpya.push(`🛒 Market AI: Sawa BOSS! Nimekuletea ${zilizopatikana.length} ${aina === 'zote' ? 'bidhaa' : aina} zilizopo sokoni! Angalia hapo chini - na bei zake! Chagua utakayo ipenda!`);
      }
    }
    setChat(chatMpya);
    setUjumbe('');
  };

  const chaguaBidhaa = (b: Bidhaa) => {
    setBidhaaIliyochaguliwa(b);
    setHatua('chaguaMoja');
    const k = kamisheni(b.bei);
    setChat([
      ...chat,
      `🛒 Market AI: WOW! Hakika itakupendeza kama ilivyo kupendeza ndani ya moyo wako! ❤️`,
      `🛒 Market AI: Umechagua ${b.picha} ${b.jina} - TSh ${b.bei.toLocaleString()} - kutoka ${b.mkoa}, ${b.sehemu}`,
      `🛒 Market AI: Nimesha tuma ujumbe kwa mmiliki wa bidhaa hii - ${b.muuzaji}! Tafadhali subiri Video Call ya dakika 5 kuhakiki bidhaa yako na taratibu za kupata bidhaa yako. Asante! 🙏`,
      `🛒 Market AI: Malipo ni kupitia TinTon - Kamisheni ya TinTon ni ${k.asilimia}% (TSh ${k.kiasi.toLocaleString()}) - Muuzaji atapata TSh ${k.muuzajiAnapata.toLocaleString()}`,
    ]);
    // Arifa kwa muuzaji
    const arifa = JSON.parse(localStorage.getItem('tinton_arifa_muuzaji') || '[]');
    arifa.push({ bidhaa: b.jina, bei: b.bei, mteja: 'Mteja wa TinTon', muda: new Date().toLocaleString() });
    localStorage.setItem('tinton_arifa_muuzaji', JSON.stringify(arifa));
    setHatua('videoCall');
  };

  // ===== MFANYABIASHARA =====
  const ingizaBidhaa = () => {
    if (!jinaBidhaa || !bei || !sehemu || !jinaMuuzaji) {
      setUjumbeMuuzaji('Boss, jaza jina la bidhaa, bei, sehemu na jina lako kwanza!');
      return;
    }
    const mpya: Bidhaa = {
      id: Date.now(),
      jina: jinaBidhaa,
      bei: parseInt(bei),
      mkoa,
      sehemu,
      delivery: delivery === 'Ndiyo' ? `Ndiyo - ${mkoa} - Mteja atalipia delivery` : 'Hapana - Mteja aje dukani',
      jinsiKupata,
      muuzaji: jinaMuuzaji,
      simu,
      picha,
      aina: jinaBidhaa.toLowerCase().includes('kiatu') ? 'kiatu' : jinaBidhaa.toLowerCase().includes('nguo') ? 'nguo' : 'nyingine',
    };
    const zilizohifadhiwa = JSON.parse(localStorage.getItem('tinton_bidhaa') || '[]');
    zilizohifadhiwa.push(mpya);
    localStorage.setItem('tinton_bidhaa', JSON.stringify(zilizohifadhiwa));
    setBidhaa([...bidhaa, mpya]);
    const k = kamisheni(mpya.bei);
    setUjumbeMuuzaji(`Hongera ${jinaMuuzaji}! 🎉 Bidhaa yako "${jinaBidhaa}" imeingia Sokoni! Market AI sasa inaiuza kwa wateja! Ukishauza - TinTon itachukua kamisheni ${k.asilimia}% (TSh ${k.kiasi.toLocaleString()}) - Wewe utapata TSh ${k.muuzajiAnapata.toLocaleString()}. Subiri mteja - utapigiwa Video Call ya dakika 5!`);
    setJinaBidhaa(''); setBei(''); setSehemu(''); setJinaMuuzaji(''); setSimu('');
  };

  const chaguaPicha = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPicha(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // ===== CHAGUA MODE =====
  if (mode === 'chagua') {
    return (
      <div style={{ padding: '15px', backgroundColor: WHITE, color: BLACK, textAlign: 'center' }}>
        <h2 style={{ margin: 0 }}>🛒 Soko la TinTon</h2>
        <p>Wewe ni nani leo BOSS?</p>
        <button onClick={anzaKamaMteja} style={{ backgroundColor: GREEN, color: WHITE, padding: '20px', borderRadius: '15px', border: 'none', fontWeight: 'bold', fontSize: '16px', width: '100%', marginBottom: '12px' }}>🛍️ MIMI NI MTEJA<br /><span style={{ fontSize: '12px', fontWeight: 'normal' }}>Nataka kununua - Market AI itanisaidia</span></button>
        <button onClick={() => setMode('mfanyabiashara')} style={{ backgroundColor: BLACK, color: WHITE, padding: '20px', borderRadius: '15px', border: 'none', fontWeight: 'bold', fontSize: '16px', width: '100%', marginBottom: '12px' }}>🏪 MIMI NI MFANYABIASHARA<br /><span style={{ fontSize: '12px', fontWeight: 'normal' }}>Nataka kuweka biashara yangu sokoni</span></button>
        <button onClick={() => setMode('muuzajiArifa')} style={{ backgroundColor: WHITE, color: BLACK, border: `2px solid ${GREEN}`, padding: '12px', borderRadius: '20px', fontWeight: 'bold', width: '100%' }}>📩 Angalia Arifa za Wateja (Muuzaji)</button>
        <div style={{ border: `2px solid ${GREEN}`, padding: '12px', borderRadius: '12px', marginTop: '15px', textAlign: 'left', fontSize: '13px' }}>
          <b>💰 Kamisheni ya TinTon:</b><br />✅ Bidhaa chini ya TSh 1,000,000 = <b>Kamisheni 3%</b><br />✅ Bidhaa TSh 1,000,000+ = <b>Kamisheni 5%</b><br />✅ Malipo yote ni kupitia TinTon - Salama!
        </div>
      </div>
    );
  }

  // ===== ARIFA ZA MUUZAJI =====
  if (mode === 'muuzajiArifa') {
    const arifa = JSON.parse(localStorage.getItem('tinton_arifa_muuzaji') || '[]');
    return (
      <div style={{ padding: '15px', backgroundColor: WHITE, color: BLACK }}>
        <button onClick={() => setMode('chagua')} style={{ backgroundColor: WHITE, border: `2px solid ${GREEN}`, padding: '8px 14px', borderRadius: '20px', fontWeight: 'bold' }}>⬅ Rudi</button>
        <h2>📩 Arifa za Muuzaji</h2>
        {arifa.length === 0 ? <p>Bado hakuna mteja. Market AI inawatafutia wateja sasa...</p> : arifa.map((a: any, i: number) => (
          <div key={i} style={{ border: `2px solid ${GREEN}`, padding: '12px', borderRadius: '12px', marginBottom: '10px' }}>
            <b>🎉 TinTon imefanikiwa kukuletea mteja!</b>
            <p style={{ margin: '6px 0' }}>Samahani, mteja anatakiwa kuhakiki bidhaa yake:</p>
            <p style={{ margin: '4px 0' }}>🛍️ Bidhaa: <b>{a.bidhaa}</b><br />💰 Bei: <b>TSh {a.bei?.toLocaleString()}</b><br />⏰ Muda: {a.muda}</p>
            <button onClick={() => alert('Video Call Bure inaanza... Unaongea na mteja sasa! Mteja atahakiki bidhaa na kulipa kupitia TinTon!')} style={{ backgroundColor: GREEN, color: WHITE, padding: '12px', borderRadius: '20px', border: 'none', fontWeight: 'bold', width: '100%' }}>📹 Video Call Bure na Mteja - Dakika 5</button>
          </div>
        ))}
      </div>
    );
  }

  // ===== MFANYABIASHARA - FOMU =====
  if (mode === 'mfanyabiashara') {
    return (
      <div style={{ padding: '15px', backgroundColor: WHITE, color: BLACK }}>
        <button onClick={() => setMode('chagua')} style={{ backgroundColor: WHITE, border: `2px solid ${GREEN}`, padding: '8px 14px', borderRadius: '20px', fontWeight: 'bold' }}>⬅ Rudi</button>
        <h2 style={{ margin: '10px 0 0 0' }}>🏪 Weka Biashara Yako Sokoni</h2>
        <p style={{ fontSize: '13px' }}>Jaza taarifa - Market AI itauza bidhaa yako kwa wateja!</p>

        <div style={{ backgroundColor: GREEN, padding: '15px', borderRadius: '12px', textAlign: 'center' }}>
          <p style={{ color: WHITE, margin: '0 0 8px 0', fontWeight: 'bold' }}>📸 Pakia Picha za Bidhaa Yako</p>
          {picha && picha.length > 5 && picha.startsWith('data:') ? <img src={picha} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '12px' }} /> : <div style={{ fontSize: '60px' }}>{picha}</div>}
          <input type="file" accept="image/*" onChange={chaguaPicha} style={{ marginTop: '10px', color: WHITE }} />
          <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '10px' }}>
            {['👟', '👠', '👞', '👕', '🍚', '📱', '👜'].map((e) => (<button key={e} onClick={() => setPicha(e)} style={{ fontSize: '22px', backgroundColor: WHITE, border: 'none', borderRadius: '10px', padding: '6px' }}>{e}</button>))}
          </div>
        </div>

        <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <input value={jinaBidhaa} onChange={(e) => setJinaBidhaa(e.target.value)} placeholder="Jina la bidhaa - mfano: Kiatu Cheupe" style={{ padding: '12px', borderRadius: '10px', border: `2px solid ${GREEN}` }} />
          <input value={bei} onChange={(e) => setBei(e.target.value)} type="number" placeholder="Bei ya bidhaa - mfano: 45000" style={{ padding: '12px', borderRadius: '10px', border: `2px solid ${GREEN}` }} />
          {bei && <p style={{ margin: 0, fontSize: '13px', backgroundColor: BLACK, color: WHITE, padding: '8px', borderRadius: '8px' }}>Kamisheni ya TinTon: {kamisheni(parseInt(bei)).asilimia}% = TSh {kamisheni(parseInt(bei)).kiasi.toLocaleString()} - Wewe utapata TSh {kamisheni(parseInt(bei)).muuzajiAnapata.toLocaleString()}</p>}
          <select value={mkoa} onChange={(e) => setMkoa(e.target.value)} style={{ padding: '12px', borderRadius: '10px', border: `2px solid ${GREEN}` }}>
            {['Arusha', 'Dar es Salaam', 'Moshi', 'Dodoma', 'Mwanza', 'Mbeya', 'Tanga', 'Morogoro', 'Zanzibar'].map((m) => (<option key={m}>{m}</option>))}
          </select>
          <input value={sehemu} onChange={(e) => setSehemu(e.target.value)} placeholder="Sehemu gani? - mfano: Sokoine Road" style={{ padding: '12px', borderRadius: '10px', border: `2px solid ${GREEN}` }} />
          <select value={delivery} onChange={(e) => setDelivery(e.target.value)} style={{ padding: '12px', borderRadius: '10px', border: `2px solid ${GREEN}` }}>
            <option>Ndiyo</option><option>Hapana</option>
          </select>
          <select value={jinsiKupata}
