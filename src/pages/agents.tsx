// src/pages/Agents.tsx - TINTON AGENTS AI WOTE 5 - TSX - GREEN, WHITE, BLACK TU
import { useState, useEffect } from 'react';
import type { ReactElement, ChangeEvent, KeyboardEvent } from 'react';
import { hifadhiKumbukumbu, kumbukaKilaKitu, juaLugha, jibuKwaLugha, tafutaKwenyeKamusi } from '../ai/brain';

// ===== ONGEZO MPYA 1 - AI WAKIONGEA WENYEWE - TIMU - IMEONGEZWA TU, HAIKUFUTA YA KWAKO =====
export type UjumbeWaTimu = { kutoka: string; kwenda: string; ujumbe: string; muda: string };

function tumaUjumbeKwaAgent(kutoka: string, kwenda: string, ujumbe: string): void {
  const mazungumzo: UjumbeWaTimu[] = JSON.parse(localStorage.getItem('tinton_team_chat') || '[]');
  mazungumzo.push({ kutoka, kwenda, ujumbe, muda: new Date().toLocaleTimeString() });
  localStorage.setItem('tinton_team_chat', JSON.stringify(mazungumzo));
}

function somaMazungumzoYaTimu(): UjumbeWaTimu[] {
  return JSON.parse(localStorage.getItem('tinton_team_chat') || '[]');
}

function leaderAnagawiaKazi(ujumbeWaMtumiaji: string): string[] {
  const kazi: string[] = [];
  const chini = ujumbeWaMtumiaji.toLowerCase();
  if (chini.includes('uza') || chini.includes('nunua') || chini.includes('soko') || chini.includes('market')) kazi.push('Market AI');
  if (chini.includes('pesa') || chini.includes('balance') || chini.includes('nina') || chini.includes('tumia') || /\d/.test(chini)) kazi.push('Accountant AI');
  if (chini.includes('jinsi') || chini.includes('elekeza') || chini.includes('how') || chini.includes('tumia')) kazi.push('Guide AI');
  if (chini.includes('mambo') || chini.includes('sasa') || chini.includes('hello') || chini.includes('ongea')) kazi.push('Chat AI');
  return kazi;
}

function accountantAnamjibuMarket(balance: number, bei: number): string {
  if (balance >= bei) {
    tumaUjumbeKwaAgent('Accountant AI', 'Market AI', `Balance ni ${balance}, inatosha kwa bei ${bei}. Ruhusu mauzo!`);
    return `Nimeongea na Accountant AI, amesema Balance yako Tsh ${balance} inatosha, unaweza kuuza!`;
  } else {
    tumaUjumbeKwaAgent('Accountant AI', 'Market AI', `Balance ni ${balance}, haitoshi kwa bei ${bei}. Mzuie!`);
    return `Nimeongea na Accountant AI, amesema Balance yako Tsh ${balance} haitoshi kwa bei ${bei}. Ongeza pesa kwanza!`;
  }
}

function marketAnamwulizaGuide(bidhaa: string): string {
  tumaUjumbeKwaAgent('Market AI', 'Guide AI', `Mteja anataka kuuza ${bidhaa}, nimwelekeze vipi?`);
  tumaUjumbeKwaAgent('Guide AI', 'Market AI', `Mwambie aende Market Page, abonyeze "Weka Bidhaa", aandike ${bidhaa} na bei yake.`);
  return `Nimeongea na Guide AI, ameniambia nikuelekeze: Nenda Market Page, bonyeza "Weka Bidhaa", andika ${bidhaa} na bei yake.`;
}

function chatAnamwulizaLeader(swali: string): string {
  tumaUjumbeKwaAgent('Chat AI', 'Leader AI', `Mteja anauliza: "${swali}", nimpe nani?`);
  tumaUjumbeKwaAgent('Leader AI', 'Chat AI', `Mpe Accountant AI kama ni pesa, Market AI kama ni soko, Guide AI kama ni mwongozo.`);
  return `Nimeongea na Leader AI, ameniambia nikusaidie hivi:`;
}
// ===== MWISHO WA ONGEZO MPYA 1 - SASA CODE YAKO YA ZAMANI INAANZA - YOTE IPO =====

type Mongezi = { wewe?: string; ai?: string };

type AgentInfo = {
  jina: string;
  emoji: string;
  kazi: string;
  rangi: string;
};

const GREEN = '#00A651';
const WHITE = '#FFFFFF';
const BLACK = '#000000';

const AGENTS: AgentInfo[] = [
  { jina: 'Leader AI', emoji: '👑', kazi: 'Kiongozi - Anasimamia wote na kukukaribisha', rangi: '#00A651' },
  { jina: 'Accountant AI', emoji: '💰', kazi: 'Mhasibu - Anahesabu pesa na Balance yako', rangi: '#000000' },
  { jina: 'Market AI', emoji: '🛒', kazi: 'Soko - Anasaidia kuuza na kununua', rangi: '#00A651' },
  { jina: 'Chat AI', emoji: '💬', kazi: 'Chats - Anaongea na wewe Kiswahili fasaha', rangi: '#000000' },
  { jina: 'Guide AI', emoji: '🧭', kazi: 'Mwongozo - Anakuelekeza kutumia TinTon', rangi: '#00A651' },
];

export default function Agents(): ReactElement {
  const [agent, setAgent] = useState<string>('Leader AI');
  const [ujumbe, setUjumbe] = useState<string>('');
  const [mazungumzo, setMazungumzo] = useState<Mongezi[]>([]);
  const [balance, setBalance] = useState<number>(() => {
    return Number(localStorage.getItem('tinton_balance') || '0');
  });
  // ===== ONGEZO MPYA 2 - STATE MOJA TU MPYA IMEONGEZWA, ZINGINE ZOTE ZAKO ZIPO =====
  const [mazungumzoYaTimu, setMazungumzoYaTimu] = useState<UjumbeWaTimu[]>([]);

  // AGENT ANAKUKUMBUKA AKIFUNGUA
  useEffect(() => {
    const jina = localStorage.getItem('tinton_jina') || 'Rafiki';
    const zamani = kumbukaKilaKitu();
    // ===== ONGEZO MPYA 3 - MSTARI MMOJA TU IMEONGEZWA HAPA =====
    setMazungumzoYaTimu(somaMazungumzoYaTimu());
    if (zamani.length > 0) {
      setMazungumzo([{ ai: `Karibu tena, ${jina}! Mimi ni ${agent}. Nimekukumbuka! Tuliongea kuhusu: "${zamani[zamani.length - 1].kitu}". Tuendelee!` }]);
    } else {
      setMazungumzo([{ ai: `Karibu! Mimi ni ${agent}. Naongea Kiswahili fasaha. Niko hapa kukusaidia. Niambie, unataka nikusaidie nini?` }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [agent]);

  // KUBADILISHA AGENT
  const chaguaAgent = (jina: string) => {
    setAgent(jina);
    setMazungumzo([{ ai: `Sawa! Sasa unaongea na ${jina}. Mimi ni ${AGENTS.find((a) => a.jina === jina)?.kazi}. Niambie nikusaidie nini?` }]);
  };

  // ===== UBONGO WA KILA AGENT - KAZI TOFAUTI =====
  const jibuLaAgent = (ujumbeChini: string, lugha: 'sw' | 'en', ujumbeHalisi: string): string => {
    const kutokaKamusi = tafutaKwenyeKamusi(ujumbeHalisi);
    if (kutokaKamusi) return kutokaKamusi;

    // 1. LEADER AI - KIONGOZI
    if (agent === 'Leader AI') {
      if (ujumbeChini.includes('jina')) return jibuKwaLugha(lugha, 'Jina langu ni Leader AI. Mimi ndiye kiongozi wa Agents wote 5. Kazi yangu ni kukukaribisha na kukuelekeza kwa Agent sahihi. Unataka Accountant, Market, Chat au Guide?', 'My name is Leader AI. I am the leader of all 5 Agents. My job is to welcome you and guide you to the right Agent. Do you want Accountant, Market, Chat or Guide?');
      if (ujumbeChini.includes('agent') || ujumbeChini.includes('wote')) return jibuKwaLugha(lugha, 'Tunao Agents 5: 1. Leader AI - Mimi, 2. Accountant AI - Pesa, 3. Market AI - Soko, 4. Chat AI - Kuongea, 5. Guide AI - Mwongozo. Chagua mmoja hapo juu!', 'We have 5 Agents: 1. Leader AI - Me, 2. Accountant AI - Money, 3. Market AI - Shop, 4. Chat AI - Chat, 5. Guide AI - Guide. Choose one above!');
      return jibuKwaLugha(lugha, `Nimekuelewa: "${ujumbeHalisi}". Kama Kiongozi, nitakuelekeza. Unataka nikupeleke kwa Accountant AI akusaidie pesa, Market AI akusaidie kuuza, au Guide AI akuelekeze?`, `I understand: "${ujumbeHalisi}". As Leader, I will guide you. Do you want me to take you to Accountant AI for money, Market AI for selling, or Guide AI for guidance?`);
    }

    // 2. ACCOUNTANT AI - MHASIBU - ANAHESABU PESA!
    if (agent === 'Accountant AI') {
      // Mtu akisema "nina 5000" - anahifadhi pesa!
      const namba = ujumbeHalisi.match(/\d+/);
      if (ujumbeChini.includes('nina') && namba) {
        const pesaMpya = balance + Number(namba[0]);
        setBalance(pesaMpya);
        localStorage.setItem('tinton_balance', String(pesaMpya));
        return jibuKwaLugha(lugha, `Sawa! Nimeongeza Tsh ${namba[0]}. Balance yako sasa ni Tsh ${pesaMpya}. Nimehifadhi, sitalisahau!`, `Okay! I have added Tsh ${namba[0]}. Your Balance now is Tsh ${pesaMpya}. I have saved it, I will not forget!`);
      }
      if (ujumbeChini.includes('balance') || ujumbeChini.includes('pesa') || ujumbeChini.includes('money')) {
        return jibuKwaLugha(lugha, `Balance yako ni Tsh ${balance}. Kama unataka kuongeza, niambie "Nina 5000". Kama umetumia, niambie "Nimetumia 2000".`, `Your Balance is Tsh ${balance}. If you want to add, tell me "Nina 5000". If you spent, tell me "Nimetumia 2000".`);
      }
      if (ujumbeChini.includes('tumia') && namba) {
        const pesaMpya = balance - Number(namba[0]);
        setBalance(pesaMpya);
        localStorage.setItem('tinton_balance', String(pesaMpya));
        return jibuKwaLugha(lugha, `Sawa, umetumia Tsh ${namba[0]}. Balance iliyobaki ni Tsh ${pesaMpya}.`, `Okay, you spent Tsh ${namba[0]}. Remaining Balance is Tsh ${pesaMpya}.`);
      }
      return jibuKwaLugha(lugha, `Mimi ni Accountant AI, Mhasibu wako. Balance yako ni Tsh ${balance}. Niambie "Nina 10000" ili niongeze, au "Nimetumia 2000" ili nitoe.`, `I am Accountant AI, your Accountant. Your Balance is Tsh ${balance}. Tell me "Nina 10000" to add, or "Nimetumia 2000" to subtract.`);
    }

    // 3. MARKET AI - SOKO
    if (agent === 'Market AI') {
      if (ujumbeChini.includes('uza') || ujumbeChini.includes('sell')) return jibuKwaLugha(lugha, 'Sawa! Unataka kuuza nini? Niambie jina la bidhaa na bei yake. Mfano: "Ninauza mchele 5000". Nitaihifadhi kwenye Market!', 'Okay! What do you want to sell? Tell me product name and price. Example: "Ninauza mchele 5000". I will save it in Market!');
      if (ujumbeChini.includes('nunua') || ujumbeChini.includes('buy')) return jibuKwaLugha(lugha, 'Unataka kununua nini? Nenda kwenye Page ya Market hapa chini, utaona bidhaa zote. Kama unataka niitafute, niambie jina lake!', 'What do you want to buy? Go to Market Page below, you will see all products. If you want me to find it, tell me its name!');
      return jibuKwaLugha(lugha, `Mimi ni Market AI. Niko hapa kukusaidia kuuza na kununua. Unataka kuuza nini leo?`, `I am Market AI. I am here to help you sell and buy. What do you want to sell today?`);
    }

    // 4. CHAT AI - ANAONGEA
    if (agent === 'Chat AI') {
      if (ujumbeChini.includes('mambo') || ujumbeChini.includes('sasa') || ujumbeChini.includes('hello') || ujumbeChini.includes('hi')) return jibuKwaLugha(lugha, 'Mambo! Poa sana! Nimefurahi kuona umerudi! Leo uko aje? Unataka tuonge kuhusu nini?', 'Hello! Very fine! I am happy to see you back! How are you today? What do you want to talk about?');
      if (ujumbeChini.includes('asante') || ujumbeChini.includes('thanks')) return jibuKwaLugha(lugha, 'Karibu sana! Niko hapa kukusaidia kila wakati. Usisite kuniuliza chochote!', 'You are welcome! I am here to help you every time. Do not hesitate to ask me anything!');
      return jibuKwaLugha(lugha, `Nimekuelewa: "${ujumbeHalisi}". Tuendelee kuongea! Kama unataka kuwaalika marafiki, niambie "Ninataka kuwaalika marafiki".`, `I understand: "${ujumbeHalisi}". Let us keep talking! If you want to invite friends, tell me "I want to invite friends".`);
    }

    // 5. GUIDE AI - MWONGOZO
    if (agent === 'Guide AI') {
      if (ujumbeChini.includes('tumia') || ujumbeChini.includes('jinsi') || ujumbeChini.includes('how')) return jibuKwaLugha(lugha, 'Kutumia TinTon ni rahisi: 1. Home - Kuchat na kuwaalika marafiki, 2. Live - Kuangalia video, 3. Market - Kununua na kuuza, 4. Agents - Kuongea na sisi, 5. Profile - Kuona Balance na Settings. Unataka nikuelekeze wapi?', 'Using TinTon is easy: 1. Home - To chat and invite friends, 2. Live - To watch videos, 3. Market - To buy and sell, 4. Agents - To talk to us, 5. Profile - To see Balance and Settings. Where do you want me to guide you?');
      return jibuKwaLugha(lugha, 'Mimi ni Guide AI, Mwongozo wako. Uliza chochote kuhusu TinTon - nitakuelekeza hatua kwa hatua kwa Kiswahili fasaha!', 'I am Guide AI, your Guide. Ask anything about TinTon - I will guide you step by step in fluent Swahili!');
    }

    return jibuKwaLugha(lugha, `Nimekuelewa: "${ujumbeHalisi}". Nimehifadhi!`, `I understand: "${ujumbeHalisi}". I have saved it!`);
  };

  const tuma = (): void => {
    if (!ujumbe) return;
    const lugha = juaLugha(ujumbe);
    hifadhiKumbukumbu(localStorage.getItem('tinton_jina') || 'Mgeni', ujumbe);
    // ===== ONGEZO MPYA 4 - TIMU INAONGEA KWANZA, KISHA CODE YAKO YA ZAMANI INAENDELEA - HAIKUFUTIKA =====
    const timu = leaderAnagawiaKazi(ujumbe);
    let jibuLaTimu = '';
    if (timu.length > 0) {
      tumaUjumbeKwaAgent('Leader AI', timu.join(' + '), `Mteja amesema: "${ujumbe}". Msaidieni!`);
      tumaUjumbeKwaAgent(timu[0], 'Leader AI', `Sawa Kiongozi, nimempokea, namshughulikia sasa!`);
    }
    if (ujumbe.toLowerCase().includes('uza') || ujumbe.toLowerCase().includes('sell')) {
      const namba = ujumbe.match(/\d+/);
      const bei = namba ? Number(namba[0]) : 0;
      const jibuAccountant = accountantAnamjibuMarket(balance, bei);
      const jibuGuide = marketAnamwulizaGuide(ujumbe);
      jibuLaTimu = `${jibuAccountant} ${jibuGuide}`;
    } else if (agent === 'Chat AI') {
      const jibuLeader = chatAnamwulizaLeader(ujumbe);
      jibuLaTimu = `${jibuLeader} ${jibuKwaLugha(lugha, `Nimekuelewa: "${ujumbe}".`, `I understand: "${ujumbe}".`)}`;
    }
    // CODE YAKO YA ZAMANI INAENDELEA HAPA - KAMA TIMU HAIKUJIBU, JIBU LA ZAMANI LINATUMIKA
    const jibu = jibuLaTimu || jibuLaAgent(ujumbe.toLowerCase(), lugha, ujumbe);
    setMazungumzo([...mazungumzo, { wewe: ujumbe }, { ai: jibu }]);
    // ===== ONGEZO MPYA 5 - MSTARI MMOJA TU IMEONGEZWA =====
    setMazungumzoYaTimu(somaMazungumzoYaTimu());
    setUjumbe('');
  };

  const agentSasa = AGENTS.find((a) => a.jina === agent);

  return (
    <div style={{ padding: '15px', paddingBottom: '80px', backgroundColor: WHITE, color: BLACK }}>
      <h2 style={{ color: BLACK, margin: 0 }}>🤖 TinTon Agents</h2>
      <p style={{ color: BLACK }}>Chagua Agent mmoja - Wote wanakumbuka na wanajifunza!</p>

      {/* CHAGUA AGENT - BUTTONS 5 */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '10px' }}>
        {AGENTS.map((a) => (
          <button key={a.jina} onClick={() => chaguaAgent(a.jina)} style={{ backgroundColor: agent === a.jina ? GREEN : WHITE, color: agent === a.jina ? WHITE : BLACK, border: `2px solid ${GREEN}`, padding: '10px 12px', borderRadius: '20px', fontWeight: 'bold', fontSize: '13px' }}>
            {a.emoji} {a.jina}
          </button>
        ))}
      </div>

      {/* KADI YA AGENT ALIYECHAGULIWA */}
      <div style={{ backgroundColor: agent === 'Accountant AI' ? BLACK : GREEN, padding: '15px', borderRadius: '12px', marginTop: '12px' }}>
        <h3 style={{ color: WHITE, margin: 0 }}>{agentSasa?.emoji} {agentSasa?.jina}</h3>
        <p style={{ color: WHITE, margin: '5px 0 0 0' }}>{agentSasa?.kazi}</p>
        {agent === 'Accountant AI' && <p style={{ color: WHITE, fontWeight: 'bold', margin: '8px 0 0 0', fontSize: '18px' }}>💰 Balance: Tsh {balance}</p>}
      </div>

      {/* CHAT NA AGENT */}
      <div style={{ backgroundColor: WHITE, border: `2px solid ${GREEN}`, padding: '12px', borderRadius: '12px', marginTop: '12px', minHeight: '220px', maxHeight: '350px', overflowY: 'auto' }}>
        {mazungumzo.map((m, i) => (
          <div key={i}>
            {m.wewe && <p style={{ textAlign: 'right', color: BLACK }}><b>Wewe:</b> {m.wewe}</p>}
            {m.ai && <p style={{ backgroundColor: GREEN, color: WHITE, padding: '10px', borderRadius: '10px' }}><b>{agent}:</b> {m.ai}</p>}
          </div>
        ))}
      </div>

      {/* ===== ONGEZO MPYA 6 - BOX YA KUONA AGENTS WAKIONGEA WENYEWE - IMEONGEZWA TU, YA KWAKO IKOPO JUU ===== */}
      {mazungumzoYaTimu.length > 0 && (
        <div style={{ backgroundColor: BLACK, padding: '12px', borderRadius: '12px', marginTop: '12px' }}>
          <h4 style={{ color: WHITE, margin: '0 0 8px 0' }}>👀 Agents Wanaongea Wenyewe Kukumsaidia:</h4>
          {mazungumzoYaTimu.slice(-4).map((m: UjumbeWaTimu, i: number) => (
            <p key={i} style={{ color: WHITE, fontSize: '13px', margin: '4px 0' }}>
              <b>{m.kutoka}</b> → <b>{m.kwenda}</b>: {m.ujumbe}
            </p>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: '5px', marginTop: '10px' }}>
        <input value={ujumbe} onChange={(e: ChangeEvent<HTMLInputElement>) => setUjumbe(e.target.value)} onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') tuma(); }} placeholder={`Andika kwa ${agent}... Kiswahili au Kiingereza`} style={{ flex: 1, padding: '12px', borderRadius: '10px', border: `1px solid ${BLACK}` }} />
        <button onClick={tuma} style={{ backgroundColor: GREEN, color: WHITE, padding: '12px 20px', borderRadius: '10px', border: 'none', fontWeight: 'bold' }}>Tuma</button>
      </div>

      <p style={{ color: BLACK, fontSize: '12px', marginTop: '10px', textAlign: 'center' }}>Agents wote wanasoma TinTon Kamusi na wanakumbuka kila unachowaambia.</p>
    </div>
  );
                       }
