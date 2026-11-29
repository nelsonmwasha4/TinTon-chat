// src/ai/admin.ts - LIBRARY YA ADMIN - MMILIKI ANAONGEZA MANENO - AGENTS WANAJIFUNZA MARA MOJA
import { adminOngezaNenoJipya, somaLibraryYaAdmin, somaManenoMapyaWaliyojifunza, kumbukaMilele } from './brain';

export function adminAnaongezaNeno(neno: string, maana: string): string {
  adminOngezaNenoJipya(neno, maana, 'sw');
  return `Sawa Boss! Neno "${neno}" nimeliongeza kwenye Library! Agents wote 5 wamejifunza mara moja! Sasa mteja akisema "${neno}", watamjibu "${maana}"`;
}

export function adminAnaonaLibrary(): string {
  const lib = somaLibraryYaAdmin();
  if (lib.length === 0) return 'Library bado haina maneno mapya. Wewe ongeza ya kwanza!';
  return lib.map((l) => `${l.neno} = ${l.maana}`).join('\n');
}

export function adminAnaonaWaliyojifunza(): string {
  const maneno = somaManenoMapyaWaliyojifunza();
  if (maneno.length === 0) return 'Agents bado hawajajifunza neno jipya kutoka kwa wateja.';
  return `Agents wamejifunza maneno ${maneno.length} mapya kutoka kwa wateja: ${maneno.join(', ')}`;
}

export function adminAnaonaKumbukumbuMilele(): string {
  const k = kumbukaMilele();
  if (k.length === 0) return 'Hakuna kumbukumbu bado.';
  return `Kumbukumbu za milele: ${k.length} - Hazifutiki!`;
}
