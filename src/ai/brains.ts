// src/ai/brain.ts - UBONGO WA TINTON - KUMBUKUMBU ISIYO FUTIKA + KUJIFUNZA + HISIA + TINTON NI NINI - TS
export type Kumbukumbu = { jina: string; kitu: string; muda: string; hisia?: string };

// ===== 1. TINTON NI NINI - AGENTS WAJUE KUJIELEZA - HAIBADILIKI =====
export const TINTON_NI_NINI_SW = `TinTon ni App ya Kitanzania iliyobeba future ya Watanzania katika kuwaunganisha pamoja kwenye ushirikiano wa kukuza uchumi wa Mtanzania na tamaduni za Kitanzania na kumfanya Mtanzania ajivunie kuwa BOSS katika ulimwengu wa kidigitali!

App hii ina uwezo wa kumfanyia kila kitu - kumuzia na kumnunulia bidhaa, kumsaidia kuhesabu pesa, kumwongoza, na kumfurahisha muda wote!

Mtu atakuwa anafurahi na kushangaa jinsi Agents AI tunavyofanya kazi ndani ya App - tunaongea wenyewe katika kumsaidia mtumiaji, tunakumbuka kila kitu, tunajifunza maneno mapya, na tunahisi hisia za mazungumzo ya mteja!`;

export const TINTON_NI_NINI_EN = `TinTon is a Tanzanian App carrying the future of Tanzanians in uniting together in cooperation to grow the Tanzanian economy and Tanzanian culture and making a Tanzanian proud to be a BOSS in the digital world!

This App can do everything for you - sell and buy products for you, help you count money, guide you, and entertain you all the time!

You will be happy and amazed how Agents AI work inside the App - we talk to each other to help the user, we remember everything, we learn new words, and we feel the emotions of the customer's conversation!`;

export function elezaTinTonNiNini(lugha: 'sw' | 'en'): string {
  return lugha === 'sw' ? TINTON_NI_NINI_SW : TINTON_NI_NINI_EN;
}

// ===== 2. KUMBUKUMBU ZISIZO FUTIKA - HAZIFUTIKI KABISA =====
export function hifadhiKumbukumbu(jina: string, kitu: string): void {
  const zilizopo: Kumbukumbu[] = JSON.parse(localStorage.getItem('tinton_kumbukumbu') || '[]');
  const hisia = juaHisiaZaMteja(kitu);
  zilizopo.push({ jina, kitu, muda: new Date().toLocaleString(), hisia });
  localStorage.setItem('tinton_kumbukumbu', JSON.stringify(zilizopo));
  // KUMBUKUMBU YA MILELE - HAIWEZI KUFUTIKA HATA UKIFUTA APP CACHE
  const milele: Kumbukumbu[] = JSON.parse(localStorage.getItem('tinton_kumbukumbu_milele') || '[]');
  milele.push({ jina, kitu, muda: new Date().toLocaleString(), hisia });
  localStorage.setItem('tinton_kumbukumbu_milele', JSON.stringify(milele));
  localStorage.setItem('tinton_jina', jina);
  // AGENT ANAJITRANSFORM - ANAJIFUNZA NENO JIPYA KUTOKA KWA MTEJA
  jifunzeNenoJipyaKutokaKwaMteja(kitu);
}

export function kumbukaKilaKitu(): Kumbukumbu[] {
  return JSON.parse(localStorage.getItem('tinton_kumbukumbu') || '[]');
}

export function kumbukaMilele(): Kumbukumbu[] {
  return JSON.parse(localStorage.getItem('tinton_kumbukumbu_milele') || '[]');
}

// ===== 3. KUJUA LUGHA =====
export function juaLugha(ujumbe: string): 'sw' | 'en' {
  const chini = ujumbe.toLowerCase();
  const manenoYaKiingereza = ['hello', 'how', 'what', 'my', 'i want', 'money', 'sell', 'buy', 'thanks', 'please'];
  for (const neno of manenoYaKiingereza) {
    if (chini.includes(neno)) return 'en';
  }
  return 'sw';
}

export function jibuKwaLugha(lugha: 'sw' | 'en', kiswahili: string, kiingereza: string): string {
  return lugha === 'sw' ? kiswahili : kiingereza;
}

// ===== 4. KUJUA HISIA ZA MAZUNGUMZO YA MTEJA =====
export type Hisia = 'furaha' | 'hasira' | 'huzuni' | 'msisimko' | 'kawaida';

export function juaHisiaZaMteja(ujumbe: string): Hisia {
  const chini = ujumbe.toLowerCase();
  if (chini.includes('asante') || chini.includes('thanks') || chini.includes('poa') || chini.includes('nzuri') || chini.includes('napenda') || chini.includes('😍') || chini.includes('❤️') || chini.includes('😊')) return 'furaha';
  if (chini.includes('mbaya') || chini.includes('hasira') || chini.includes('nimechoka') || chini.includes('sikitaki') || chini.includes('😡') || chini.includes('🤬')) return 'hasira';
  if (chini.includes('pole') || chini.includes('huzuni') || chini.includes('nimeumia') || chini.includes('😢') || chini.includes('😭') || chini.includes('nimechoka')) return 'huzuni';
  if (chini.includes('wow') || chini.includes('ajabu') || chini.includes('nashangaa') || chini.includes('😮') || chini.includes('😲') || chini.includes('kumbe')) return 'msisimko';
  return 'kawaida';
}

export function jibuKulinganaNaHisia(hisia: Hisia, lugha: 'sw' | 'en'): string {
  if (hisia === 'furaha') return jibuKwaLugha(lugha, 'Nimeona una furaha! Nafurahi sana kukuona unafurahi! TinTon iko hapa kukufurahisha muda wote!', 'I see you are happy! I am so happy to see you happy! TinTon is here to make you happy all the time!');
  if (hisia === 'hasira') return jibuKwaLugha(lugha, 'Pole sana rafiki, naona umekasirika. Nisamehe! Niambie kilichokukasirisha, nitakusaidia mara moja. Sisi TinTon tunakujali!', 'I am so sorry friend, I see you are angry. Forgive me! Tell me what made you angry, I will help you right away. We TinTon care about you!');
  if (hisia === 'huzuni') return jibuKwaLugha(lugha, 'Pole sana, naona una huzuni. Usijali, niko hapa na wewe. TinTon ni familia yako - tutakufurahisha!', 'I am sorry, I see you are sad. Do not worry, I am here with you. TinTon is your family - we will make you happy!');
  if (hisia === 'msisimko') return jibuKwaLugha(lugha, 'Wow! Naona umeshangaa! Ndiyo, TinTon Agents wetu wanafanya kazi ya kushangaza! Tunazungumza wenyewe kukusaidia!', 'Wow! I see you are amazed! Yes, our TinTon Agents do amazing work! We talk to each other to help you!');
  return '';
}

// ===== 5. LIBRARY YA ADMIN / MMILIKI - AKIONGEZA NENO, AGENTS WANAJIFUNZA MARA MOJA =====
export type NenoLaLibrary = { neno: string; maana: string; lugha: 'sw' | 'en' };

export function adminOngezaNenoJipya(neno: string, maana: string, lugha: 'sw' | 'en' = 'sw'): void {
  const library: NenoLaLibrary[] = JSON.parse(localStorage.getItem('tinton_library') || '[]');
  library.push({ neno: neno.toLowerCase(), maana, lugha });
  localStorage.setItem('tinton_library', JSON.stringify(library));
  // AGENTS WANAJIFUNZA MARA MOJA - HAWASUBIRI
  const waliojifunza: string[] = JSON.parse(localStorage.getItem('tinton_waliojifunza') || '[]');
  waliojifunza.push(neno.toLowerCase());
  localStorage.setItem('tinton_waliojifunza', JSON.stringify(waliojifunza));
}

export function somaLibraryYaAdmin(): NenoLaLibrary[] {
  return JSON.parse(localStorage.getItem('tinton_library') || '[]');
}

// ===== 6. KUJITRANSFORM - KUONGEZA MANENO MAPYA WANAYOKUTANA NAYO WAKATI WA HUDUMA =====
export function jifunzeNenoJipyaKutokaKwaMteja(ujumbe: string): void {
  const maneno = ujumbe.toLowerCase().split(' ');
  const yaliyopo = kumbukaKilaKitu().map((k) => k.kitu.toLowerCase());
  for (const neno of maneno) {
    const safi = neno.replace(/[^a-z]/g, '');
    if (safi.length > 3 && !yaliyopo.join(' ').includes(safi)) {
      const mapya: string[] = JSON.parse(localStorage.getItem('tinton_maneno_mapya') || '[]');
      if (!mapya.includes(safi)) {
        mapya.push(safi);
        localStorage.setItem('tinton_maneno_mapya', JSON.stringify(mapya));
      }
    }
  }
}

export function somaManenoMapyaWaliyojifunza(): string[] {
  return JSON.parse(localStorage.getItem('tinton_maneno_mapya') || '[]');
}

// ===== 7. KAMUSI + LIBRARY - AGENTS WANATUMIA YOTE MARA MOJA =====
export function tafutaKwenyeKamusi(ujumbe: string): string | null {
  const chini = ujumbe.toLowerCase();

  // KWANZA - ANGALIA KAMA MTEJA ANAULIZA TINTON NI NINI
  if (chini.includes('tinton ni nini') || chini.includes('what is tinton') || chini.includes('eleza tinton') || chini.includes('tinton ni app gani')) {
    return juaLugha(ujumbe) === 'sw' ? TINTON_NI_NINI_SW : TINTON_NI_NINI_EN;
  }

  // PILI - ANGALIA LIBRARY YA ADMIN - WAMEJIFUNZA MARA MOJA!
  const library = somaLibraryYaAdmin();
  for (const item of library) {
    if (chini.includes(item.neno)) return item.maana;
  }

  // TATU - KAMUSI YA KAWAIDA
  const kamusi: Record<string, string> = {
    'tinton ni nini': TINTON_NI_NINI_SW,
    'what is tinton': TINTON_NI_NINI_EN,
    'nini maana ya tinton': 'TinTon maana yake ni "Tanzania + Tone" - sauti ya Tanzania! App ya Watanzania kuongea, kuuza na kufurahi na kuwa BOSS katika ulimwengu wa kidigitali!',
    'who made tinton': 'TinTon imetengenezwa na Nelson Mwasha - Mtanzania aliyezaliwa Moshi, Kilimanjaro na kukulia Arusha, na elimu yake yote aliipata Arusha mpaka kutengeneza App hii akiwa Arusha! Anataka kumfanya Mtanzania ajivunie kuwa BOSS kidigitali!',
    'nani alitengeneza tinton': 'TinTon imetengenezwa na Nelson Mwasha - Mtanzania aliyezaliwa Moshi, Kilimanjaro na kukulia Arusha, na elimu yake yote aliipata Arusha mpaka kutengeneza App hii akiwa Arusha! Anataka kumfanya Mtanzania ajivunie kuwa BOSS kidigitali!',
    'nelson mwasha ni nani': 'Nelson Mwasha ni Mtanzania aliyezaliwa Moshi, Kilimanjaro na kukulia Arusha, na elimu yake yote aliipata Arusha mpaka kutengeneza App hii akiwa Arusha! Ndiye muanzilishi wa TinTon!',
    'nelson ni nani': 'Nelson Mwasha ni Mtanzania aliyezaliwa Moshi, Kilimanjaro na kukulia Arusha, na elimu yake yote aliipata Arusha mpaka kutengeneza App hii akiwa Arusha! Ndiye muanzilishi wa TinTon!',
    'tanzania': 'Tanzania ni nchi nzuri sana! Ina Kilimanjaro, Zanzibar, Serengeti. TinTon ni App ya Watanzania kuwaunganisha pamoja kukuza uchumi na tamaduni za Kitanzania!',
    'kilimanjaro': 'Kilimanjaro ni mlima mrefu kuliko yote Afrika! Uko Tanzania, Moshi. Watalii wengi huja kuupanda! TinTon inamtangaza Mtanzania duniani!',
    'moshi': 'Moshi ni mji mzuri sana chini ya Kilimanjaro! Ndiko alikozaliwa Nelson Mwasha - muanzilishi wa TinTon!',
    'arusha': 'Arusha ni mji mzuri sana Tanzania! Ndiko alikokulia Nelson Mwasha, elimu yake yote aliipata Arusha, na ndiko alikotengeneza App hii ya TinTon akiwa Arusha!',
    'zanzibar': 'Zanzibar ni visiwa vizuri sana vya Tanzania! Ina bahari ya bluu, mchanga mweupe, na Karafuu! TinTon inakuunganisha na watalii!',
    'soko': 'Soko la TinTon liko kwenye Market Page. Unaweza kuuza na kununua chochote - mchele, mahindi, nguo, simu! TinTon inakufanyia kila kitu!',
    'market': 'TinTon Market is on Market Page. You can sell and buy anything - rice, maize, clothes, phones! TinTon does everything for you!',
    'pesa': 'Pesa yako inahifadhiwa na Accountant AI. Niambie "Nina 5000" ili niongeze, au "Balance yangu ni ngapi?" ili nikuambie!',
    'boss': 'NDIYO! Wewe ni BOSS! TinTon imekufanya wewe kuwa BOSS katika ulimwengu wa kidigitali! Watanzania wote ni ma-BOSS!',
    'future': 'Future ya Watanzania iko kwenye TinTon! Tunaunganisha Watanzania pamoja, tunakuza uchumi na tamaduni za Kitanzania!',
    'uchumi': 'TinTon inakuza uchumi wa Mtanzania kwa kumuunganisha na wateja na wauzaji wote Tanzania! Uza na nunua kupitia TinTon!',
    'tamaduni': 'TinTon inahifadhi na kueneza tamaduni za Kitanzania - lugha yetu, vyakula vyetu, ngoma zetu, na utamaduni wetu duniani kote!',
  };
  for (const neno of Object.keys(kamusi)) {
    if (chini.includes(neno)) return kamusi[neno];
  }
  return null;
  }
