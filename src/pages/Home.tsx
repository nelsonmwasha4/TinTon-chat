// src/pages/Home.tsx - TINTON HOME + CHAT AI + INVITE KAMA WHATSAPP - TSX
import { useState, useEffect } from 'react';
import { hifadhiKumbukumbu, kumbukaKilaKitu, juaLugha, jibuKwaLugha, tafutaKwenyeKamusi } from '../ai/brain';

type Mtu = { id: number; jina: string; namba: string; online: boolean };
type Group = { id: number; jina: string; wanachama: string[] };
type Ujumbe = { kutoka: string; ujumbe: string };
type MongeziAI = { wewe?: string; ai?: string };

const GREEN = '#00A651';
const WHITE = '#FFFFFF';
const BLACK = '#000000';
const LINK_YA_TINTON = 'https://tinton.app/join?ref=Nelson';

export default function Home(): JSX.Element {
  const [jinaLangu, setJinaLangu] = useState<string>('');
  const [onaChats, setOnaChats] = useState<boolean>(false);
  const [onaGroup, setOnaGroup] = useState<boolean>(false);
  const [onaInvite, setOnaInvite] = useState<boolean>(false);

  // ===== CHAT AI - ANAKARIBISHA NA ANAONGEA HAPA HAPA HOME =====
  const [onaChatAI, setOnaChatAI] = useState<boolean>(false);
  const [ujumbeAI, setUjumbeAI] = useState<string>('');
  const [mazungumzoAI, setMazungumzoAI] = useState<MongeziAI[]>([]);

  const [watu, setWatu] = useState<Mtu[]>([
    { id: 1, jina: 'Juma Mwanza', namba: '0755123456', online: true },
    { id: 2, jina: 'Neema Shija', namba: '0765987654', online: true },
    { id: 3, jina: 'Baraka Mwalimu', namba: '0784111222', online: false },
    { id: 4, jina: 'Zawadi Kimaro', namba: '0754333444', online: true },
    { id: 5, jina: 'Musa Soko', namba: '0777555666', online: false },
  ]);

  const [groups, setGroups] = useState<Group[]>(() => JSON.parse(localStorage.getItem('tinton_groups') || '[]'));
  const [jinaGroupJipya, setJinaGroupJipya] = useState<string>('');
  const [chaguoWatu, setChaguoWatu] = useState<string[]>([]);
  const [anayechatiwa, setAnayechatiwa] = useState<string>('');
  const [ujumbeMpya, setUjumbeMpya] = useState<string>('');
  const [mazungumzo, setMazungumzo] = useState<Ujumbe[]>([]);
  const [walioalikwa, setWalioalikwa] = useState<string[]>(() => JSON.parse(localStorage.getItem('tinton_invited') || '[]'));

  useEffect(() => {
    const jina = localStorage.getItem('tinton_jina');
    if (jina) setJinaLangu(jina);

    // CHAT AI ANAKUKUMBUKA - KAMA MIMI!
    const zamani = kumbukaKilaKitu();
    if (jina && zamani.length > 0) {
      setMazungumzoAI([{ ai: `Karibu tena, ${jina}! Nimekukumbuka! Tuliongea kuhusu: "${zamani[zamani.length - 1].kitu}". Leo nikusaidie nini? Unaweza kuniuliza kuhusu TinTon, Market, Live au kuwaalika marafiki!` }]);
    } else if (jina) {
      setMazungumzoAI([{ ai: `Karibu tena, ${jina}! Mimi ni Chat AI. Niko hapa kukukaribisha na kukusaidia. Uliza chochote!` }]);
    } else {
      setMazungumzoAI([{ ai: 'Karibu sana TinTon! Mimi ni Chat AI. Naongea Kiswahili fasaha. Jina lako ni nani ili nikukumbuke kila ukiingia? Unataka nikusaidie nini leo? Kuwaalika marafiki? Kufungua Chats? Au kuunda Group?' }]);
    }
  }, []);

  const hifadhiJina = (j: string) => {
    setJinaLangu(j);
    localStorage.setItem('tinton_jina', j);
    setMazungumzoAI([...mazungumzoAI, { ai: `Sawa ${j}! Nimehifadhi jina lako. Sitalisahau tena! Sasa karibu TinTon. Bonyeza "Waalike Marafiki" ili uwaalike watu wako, au bonyeza "Chats" uonge na watu!` }]);
  };

  // ===== CHAT AI ANAJIBU - ANAJIFUNZA LUGHA NA KAMUSI =====
  const tumaKwaChatAI = () => {
    if (!ujumbeAI) return;
    const lugha = juaLugha(ujumbeAI);
    hifadhiKumbukumbu(jinaLangu || 'Mgeni', ujumbeAI);
    const kutokaKamusi = tafutaKwenyeKamusi(ujumbeAI);

    let jibu: string;
    if (kutokaKamusi) {
      jibu = kutokaKamusi;
    } else if (ujumbeAI.toLowerCase().includes('jina')) {
      jibu = jibuKwaLugha(lugha, 'Jina langu ni Chat AI. Mimi ni mmoja wa TinTon Agents. Kazi yangu ni kukukaribisha na kuongea na wewe. Na wewe unaitwa nani?', 'My name is Chat AI. I am one of TinTon Agents. My job is to welcome you and chat with you. What is your name?');
    } else if (ujumbeAI.toLowerCase().includes('alika') || ujumbeAI.toLowerCase().includes('invite') || ujumbeAI.toLowerCase().includes('marafiki')) {
      jibu = jibuKwaLugha(lugha, 'Sawa! Bonyeza Button nyeusi hapo chini "Waalike Marafiki Zako Kama WhatsApp". Utachagua watu kutoka kwenye simu yako na nitawatumia ujumbe wa mwaliko!', 'Okay! Press the black button below "Invite Your Friends Like WhatsApp". You will choose people from your phone and I will send them an invite!');
    } else if (ujumbeAI.toLowerCase().includes('group')) {
      jibu = jibuKwaLugha(lugha, 'Kunda Group ni rahisi! Bonyeza Button "Unda Group", andika jina la Group, chagua watu, bonyeza Unda Group. Tayari!', 'Creating a Group is easy! Press "Create Group", type Group name, choose people, press Create Group. Done!');
    } else if (ujumbeAI.toLowerCase().includes('market') || ujumbeAI.toLowerCase().includes('soko') || ujumbeAI.toLowerCase().includes('pesa')) {
      jibu = jibuKwaLugha(lugha, 'Market ni Soko la TinTon. Huko unaweza kununua na kuuza. Kama unataka kujua pesa yako, nenda Profile - utaona Balance yako. Accountant AI anakusaidia kuhesabu!', 'Market is TinTon Shop. There you can buy and sell. If you want to know your money, go to Profile - you will see your Balance. Accountant AI helps you count!');
    } else if (ujumbeAI.toLowerCase().includes('live')) {
      jibu = jibuKwaLugha(lugha, 'Live ni video za moja kwa moja! Bonyeza Button ya Live chini ya App, utaona watu wako Live sasa!', 'Live is live videos! Press the Live button at the bottom of the App, you will see people who are Live now!');
    } else {
      jibu = jibuKwaLugha(lugha,
        `Nimekuelewa, na nimehifadhi ulichosema: "${ujumbeAI}". Sitalisahau! Kama unataka kuwaalika marafiki, niambie "Ninataka kuwaalika marafiki". Kama unataka Chats, niambie "Nataka Chats".`,
        `I understand you, and I have saved what you said: "${ujumbeAI}". I will not forget it! If you want to invite friends, tell me "I want to invite friends". If you want Chats, tell me "I want Chats".`
      );
    }

    setMazungumzoAI([...mazungumzoAI, { wewe: ujumbeAI }, { ai: jibu }]);
    setUjumbeAI('');
  };

  // ===== BUTTON YA KUWAALIKA - KAMA WHATSAPP =====
  const mwalikeMtu = (mtu: Mtu) => {
    const ujumbeWaMwaliko = `Karibu TinTon! Mimi ${jinaLangu || 'Nelson'} nimekualika ujiunge na TinTon - App mpya ya kuchat, Live na Soko! Jiunge hapa: ${LINK_YA_TINTON}`;
    window.open(`https://wa.me/${mtu.namba}?text=${encodeURIComponent(ujumbeWaMwaliko)}`, '_blank');
    if (!walioalikwa.includes(mtu.jina)) {
      const mpya = [...walioalikwa, mtu.jina];
      setWalioalikwa(mpya);
      localStorage.setItem('tinton_invited', JSON.stringify(mpya));
    }
  };

  const waalikeWote = async () => {
    const ujumbe = `Karibu TinTon! Jiunge nami kwenye TinTon! ${LINK_YA_TINTON}`;
    if (navigator.share) {
      try { await navigator.share({ title: 'TinTon - Jiunge Nami!', text: ujumbe, url: LINK_YA_TINTON }); } catch {}
    } else {
      navigator.clipboard.writeText(ujumbe);
      alert('Link imenakiliwa! Itume kwa watu wako!');
    }
  };

  const chaguaKutokaSimu = async () => {
    // @ts-ignore
    if ((navigator as any).contacts) {
      try {
        // @ts-ignore
        const contacts = await (navigator as any).contacts.select(['name', 'tel'], { multiple: true });
        const watuWapya: Mtu[] = contacts.map((c: any, i: number) => ({ id: Date.now() + i, jina: c.name?.[0] || 'Jina', namba: c.tel?.[0] || '', online: false }));
        setWatu([...watu, ...watuWapya]);
        alert(`${watuWapya.length} watu wameongezwa kutoka kwenye simu yako!`);
      } catch { alert('Umekataa kuruhusu Contacts. Ruhusu ili uchague watu.'); }
    } else {
      const jina = prompt('Jina la mtu unayemtaka kumwalika?');
      const namba = prompt('Namba yake ya simu? mfano: 0755123456');
      if (jina && namba) setWatu([...watu, { id: Date.now(), jina, namba, online: false }]);
    }
  };

  const funguaChat = (jina: string) => {
    setAnayechatiwa(jina);
    setMazungumzo(JSON.parse(localStorage.getItem('tinton_chat_' + jina) || '[]'));
  };

  const tumaUjumbe = () => {
    if (!ujumbeMpya || !anayechatiwa) return;
    const mpya = [...mazungumzo, { kutoka: 'Wewe', ujumbe: ujumbeMpya }];
    setMazungumzo(mpya);
    localStorage.setItem('tinton_chat_' + anayechatiwa, JSON.stringify(mpya));
    setUjumbeMpya('');
  };

  const undaGroup = () => {
    if (!jinaGroupJipya || chaguoWatu.length === 0) { alert('Andika jina la Group na uchague watu kwanza!'); return; }
    const groupMpya: Group = { id: Date.now(), jina: jinaGroupJipya, wanachama: chaguoWatu };
    const zote = [...groups, groupMpya];
    setGroups(zote);
    localStorage.setItem('tinton_groups', JSON.stringify(zote));
    setJinaGroupJipya(''); setChaguoWatu([]); setOnaGroup(false);
    alert(`Group "${jinaGroupJipya}" ime
