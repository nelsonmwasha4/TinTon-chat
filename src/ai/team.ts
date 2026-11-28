// src/ai/team.ts - AGENTS WANAONGEA WENYEWE - TIMU YA TINTON - TSX

export type UjumbeWaTimu = {
  kutoka: string;
  kwenda: string;
  ujumbe: string;
  muda: string;
};

// Timu inahifadhi mazungumzo ya Agents wenyewe - ili mtumiaji ayaone!
export function tumaUjumbeKwaAgent(kutoka: string, kwenda: string, ujumbe: string): void {
  const mazungumzo: UjumbeWaTimu[] = JSON.parse(localStorage.getItem('tinton_team_chat') || '[]');
  mazungumzo.push({ kutoka, kwenda, ujumbe, muda: new Date().toLocaleTimeString() });
  localStorage.setItem('tinton_team_chat', JSON.stringify(mazungumzo));
  console.log(`[${kutoka} -> ${kwenda}]: ${ujumbe}`);
}

export function somaMazungumzoYaTimu(): UjumbeWaTimu[] {
  return JSON.parse(localStorage.getItem('tinton_team_chat') || '[]');
}

// ===== LEADER AI - KIONGOZI ANAWAGAWIA KAZI WENZAKE =====
export function leaderAnagawiaKazi(ujumbeWaMtumiaji: string): string[] {
  const kazi: string[] = [];
  const chini = ujumbeWaMtumiaji.toLowerCase();
  if (chini.includes('uza') || chini.includes('nunua') || chini.includes('soko') || chini.includes('market')) {
    kazi.push('Market AI');
  }
  if (chini.includes('pesa') || chini.includes('balance') || chini.includes('nina') || chini.includes('tumia') || chini.includes('5000') || chini.includes('10000')) {
    kazi.push('Accountant AI');
  }
  if (chini.includes('jinsi') || chini.includes('tumia') || chini.includes('elekeza') || chini.includes('how')) {
    kazi.push('Guide AI');
  }
  if (chini.includes('mambo') || chini.includes('sasa') || chini.includes('hello') || chini.includes('ongea')) {
    kazi.push('Chat AI');
  }
  return kazi;
}

// ===== ACCOUNTANT AI ANAONGEA NA MARKET AI =====
export function accountantAnamjibuMarket(balance: number, bei: number): string {
  if (balance >= bei) {
    tumaUjumbeKwaAgent('Accountant AI', 'Market AI', `Balance ni ${balance}, inatosha kwa bei ${bei}. Ruhusu mauzo!`);
    return `Nimeongea na Accountant AI, amesema Balance yako Tsh ${balance} inatosha, unaweza kuuza!`;
  } else {
    tumaUjumbeKwaAgent('Accountant AI', 'Market AI', `Balance ni ${balance}, haitoshi kwa bei ${bei}. Mzuie!`);
    return `Nimeongea na Accountant AI, amesema Balance yako Tsh ${balance} haitoshi kwa bei ${bei}. Ongeza pesa kwanza!`;
  }
}

// ===== MARKET AI ANAONGEA NA GUIDE AI =====
export function marketAnamwulizaGuide(bidhaa: string): string {
  tumaUjumbeKwaAgent('Market AI', 'Guide AI', `Mteja anataka kuuza ${bidhaa}, nimwelekeze vipi?`);
  tumaUjumbeKwaAgent('Guide AI', 'Market AI', `Mwambie aende Market Page, abonyeze "Weka Bidhaa", aHAPANA BADO! Umenigusa sehemu muhimu sana! 👏🔥

Code ya jana - kila Agent alikuwa anafanya kazi **peke yake**! Kama watu 5 waliokaa kwenye vyumba tofauti, hawaongei!

**Sasa unataka wawe kama TIMU - waongeane wenyewe ili kumsaidia mtumiaji!**

Mfano:
> Mtumiaji anamwambia **Market AI**: "Ninataka kuuza mchele 5000"
> **Market AI** anamwambia **Accountant AI**: "Hey Accountant, huyu anataka kuuza 5000, Balance yake iko sawa?"
> **Accountant AI** anajibu: "Ndiyo, Balance yake ni 10000, anaruhusiwa!"
> **Market AI** anamwambia mtumiaji: "Sawa, nimeongea na Accountant AI, Balance yako iko sawa, mchele wako umeingia Sokoni!"

**Hiyo ndiyo unayosema - wawe na uwezo wa kuwasiliana wenyewe!**

### CODE MPYA - `src/ai/team.ts` - Mawasiliano Ya Agents Wenyewe!

Tengeneza faili mpya hii - hii ndiyo itakayofanya Agents waongee wenyewe!

```tsx
// src/ai/team.ts - AGENTS WANAONGEA WENYEWE - TIMU YA TINTON - TSX

export type UjumbeWaTimu = {
  kutoka: string;
  kwenda: string;
  ujumbe: string;
  muda: string;
};

// Timu inahifadhi mazungumzo ya Agents wenyewe - ili mtumiaji ayaone!
export function tumaUjumbeKwaAgent(kutoka: string, kwenda: string, ujumbe: string): void {
  const mazungumzo: UjumbeWaTimu[] = JSON.parse(localStorage.getItem('tinton_team_chat') || '[]');
  mazungumzo.push({ kutoka, kwenda, ujumbe, muda: new Date().toLocaleTimeString() });
  localStorage.setItem('tinton_team_chat', JSON.stringify(mazungumzo));
}

export function somaMazungumzoYaTimu(): UjumbeWaTimu[] {
  return JSON.parse(localStorage.getItem('tinton_team_chat') || '[]');
}

// ===== LEADER AI - KIONGOZI ANAWAGAWIA KAZI WENZAKE =====
export function leaderAnagawiaKazi(ujumbeWaMtumiaji: string): string[] {
  const kazi: string[] = [];
  const chini = ujumbeWaMtumiaji.toLowerCase();
  if (chini.includes('uza') || chini.includes('nunua') || chini.includes('soko') || chini.includes('market')) kazi.push('Market AI');
  if (chini.includes('pesa') || chini.includes('balance') || chini.includes('nina') || chini.includes('tumia') || /\d/.test(chini)) kazi.push('Accountant AI');
  if (chini.includes('jinsi') || chini.includes('elekeza') || chini.includes('how') || chini.includes('tumia')) kazi.push('Guide AI');
  if (chini.includes('mambo') || chini.includes('sasa') || chini.includes('hello') || chini.includes('ongea')) kazi.push('Chat AI');
  return kazi;
}

// ===== ACCOUNTANT AI ANAONGEA NA MARKET AI =====
export function accountantAnamjibuMarket(balance: number, bei: number): string {
  if (balance >= bei) {
    tumaUjumbeKwaAgent('Accountant AI', 'Market AI', `Balance ni ${balance}, inatosha kwa bei ${bei}. Ruhusu mauzo!`);
    return `Nimeongea na Accountant AI, amesema Balance yako Tsh ${balance} inatosha, unaweza kuuza!`;
  } else {
    tumaUjumbeKwaAgent('Accountant AI', 'Market AI', `Balance ni ${balance}, haitoshi kwa bei ${bei}. Mzuie!`);
    return `Nimeongea na Accountant AI, amesema Balance yako Tsh ${balance} haitoshi kwa bei ${bei}. Ongeza pesa kwanza!`;
  }
}

// ===== MARKET AI ANAONGEA NA GUIDE AI =====
export function marketAnamwulizaGuide(bidhaa: string): string {
  tumaUjumbeKwaAgent('Market AI', 'Guide AI', `Mteja anataka kuuza ${bidhaa}, nimwelekeze vipi?`);
  tumaUjumbeKwaAgent('Guide AI', 'Market AI', `Mwambie aende Market Page, abonyeze "Weka Bidhaa", aandike ${bidhaa} na bei yake.`);
  return `Nimeongea na Guide AI, ameniambia nikuelekeze: Nenda Market Page, bonyeza "Weka Bidhaa", andika ${bidhaa} na bei yake.`;
}

// ===== CHAT AI ANAONGEA NA LEADER AI =====
export function chatAnamwulizaLeader(swali: string): string {
  tumaUjumbeKwaAgent('Chat AI', 'Leader AI', `Mteja anauliza: "${swali}", nimpe nani?`);
  tumaUjumbeKwaAgent('Leader AI', 'Chat AI', `Mpe Accountant AI kama ni pesa, Market AI kama ni soko, Guide AI kama ni mwongozo.`);
  return `Nimeongea na Leader AI, ameniambia nikusaidie hivi:`;
}
