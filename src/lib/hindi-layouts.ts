export type HindiLayoutId =
  | 'mangal-inscript'
  | 'mangal-remington-gail'
  | 'kruti-dev-010'
  | 'mangal-remington-cbi'
  | 'devlys-010';

export interface HindiLayoutInfo {
  id: HindiLayoutId;
  name: string;
  scriptType: 'Unicode (Mangal)' | 'Legacy Font (Kruti Dev 010)' | 'Legacy Font (DevLys 010)';
  description: string;
  release: 1 | 2;
}

export const HINDI_LAYOUTS: HindiLayoutInfo[] = [
  {
    id: 'mangal-inscript',
    name: 'Mangal (InScript)',
    scriptType: 'Unicode (Mangal)',
    description: 'Standard Government of India InScript Unicode layout.',
    release: 1,
  },
  {
    id: 'mangal-remington-gail',
    name: 'Mangal (Remington GAIL)',
    scriptType: 'Unicode (Mangal)',
    description: 'Remington GAIL layout mapped in-browser to Unicode Devanagari.',
    release: 1,
  },
  {
    id: 'kruti-dev-010',
    name: 'Kruti Dev 010 (Remington)',
    scriptType: 'Legacy Font (Kruti Dev 010)',
    description: 'Remington Kruti Dev 010 layout mapped in-browser to Devanagari.',
    release: 1,
  },
  {
    id: 'mangal-remington-cbi',
    name: 'Mangal (Remington CBI)',
    scriptType: 'Unicode (Mangal)',
    description: 'Remington CBI Unicode layout used in departmental exams.',
    release: 2,
  },
  {
    id: 'devlys-010',
    name: 'DevLys 010 (Remington)',
    scriptType: 'Legacy Font (DevLys 010)',
    description: 'Remington DevLys 010 layout used in Rajasthan and HP state tests.',
    release: 2,
  },
];

// Remington normal + Shift keymap (shared across Remington GAIL, CBI, Kruti Dev 010, DevLys 010)
export const REMINGTON_GAIL_MAP: Record<string, string> = {
  // Lowercase (unshifted)
  a: 'ं',
  s: 'े',
  d: 'क',
  f: 'ि',
  g: 'ह',
  h: 'ी',
  j: 'र',
  k: 'ा',
  l: 'स',
  ';': 'य',
  "'": 'श',
  q: 'ु',
  w: 'ू',
  e: 'म',
  r: 'त',
  t: 'ज',
  y: 'ल',
  u: 'न',
  i: 'प',
  o: 'व',
  p: 'च',
  '[': 'ख',
  ']': ',',
  z: '्र',
  x: 'ग',
  c: 'ब',
  v: 'अ',
  b: 'इ',
  n: 'द',
  m: 'उ',
  ',': 'ए',
  '.': 'ण',
  '/': 'ध',
  '`': '़',
  '-': '-',
  // Uppercase / Shifted keys
  A: '।',
  S: 'ै',
  D: 'क्',
  F: 'थ्',
  G: 'ळ',
  H: 'भ्',
  J: 'श्र',
  K: 'ज्ञ',
  L: 'स्',
  ':': 'रू',
  '"': 'ष्',
  Q: 'फ',
  W: 'ँ',
  E: 'म्',
  R: 'त्',
  T: 'ज्',
  Y: 'ल्',
  U: 'न्',
  I: 'प्',
  O: 'व्',
  P: 'च्',
  '{': 'क्ष्',
  '}': 'द्व',
  Z: 'र्',
  X: 'ग्',
  C: 'ब्',
  V: 'ट',
  B: 'ठ',
  N: 'छ',
  M: 'ड',
  '<': 'ढ',
  '>': 'झ',
  '?': '?',
  '~': '्',
  '_': 'ः',
};

// InScript normal + Shift keymap
export const INSCRIPT_MAP: Record<string, string> = {
  // Lowercase (unshifted)
  a: 'ो',
  s: 'े',
  d: '्',
  f: 'ि',
  g: 'ु',
  h: 'प',
  j: 'र',
  k: 'क',
  l: 'त',
  ';': 'च',
  "'": 'ट',
  q: 'ौ',
  w: 'ै',
  e: 'ा',
  r: 'ी',
  t: 'ू',
  y: 'ब',
  u: 'ह',
  i: 'ग',
  o: 'द',
  p: 'ज',
  '[': 'ड',
  ']': '़',
  z: 'ॉ',
  x: 'ं',
  c: 'म',
  v: 'न',
  b: 'व',
  n: 'ल',
  m: 'स',
  ',': ',',
  '.': '.',
  '/': 'य',
  '`': '्',
  '-': '-',
  // Uppercase / Shifted keys
  A: 'ओ',
  S: 'ए',
  D: 'अ',
  F: 'इ',
  G: 'उ',
  H: 'फ',
  J: 'ऱ',
  K: 'ख',
  L: 'थ',
  ':': 'छ',
  '"': 'ठ',
  Q: 'औ',
  W: 'ऐ',
  E: 'आ',
  R: 'ई',
  T: 'ऊ',
  Y: 'भ',
  U: 'ङ',
  I: 'घ',
  O: 'ध',
  P: 'झ',
  '{': 'ढ',
  '}': 'ञ',
  Z: 'ऑ',
  X: 'ँ',
  C: 'ण',
  V: 'ऩ',
  B: 'ऴ',
  N: 'ळ',
  M: 'श',
  '<': 'ष',
  '>': '।',
  '?': '?',
  '_': 'ः',
};

export function isRemingtonLayout(layout: HindiLayoutId): boolean {
  return (
    layout === 'mangal-remington-gail' ||
    layout === 'mangal-remington-cbi' ||
    layout === 'kruti-dev-010' ||
    layout === 'devlys-010'
  );
}

/**
 * Applies a single physical keystroke for the chosen Hindi layout.
 * Handles:
 * 1. InScript, Remington GAIL, Remington CBI, Kruti Dev 010, and DevLys 010.
 * 2. Remington short-i matra (ि) pre-consonant reordering (f + d => कि).
 * 3. Remington halant completion: pressing 'k' (ा) after a half-letter (ending in ्)
 *    completes it into a full consonant (e.g. F + k => थ, H + k => भ).
 * 4. Remington Reph (Z => र्) placement before the preceding consonant (क + म + Z => कर्म).
 */
export function applyHindiLayoutKey(
  prevText: string,
  key: string,
  layout: HindiLayoutId
): string | null {
  const keyMap = layout === 'mangal-inscript' ? INSCRIPT_MAP : REMINGTON_GAIL_MAP;
  const mapped = keyMap[key];
  if (!mapped) return null;

  if (isRemingtonLayout(layout)) {
    // 0. Remington independent vowel compositions (v+k=आ, आ+s=ओ, आ+S=औ, ,+s=ऐ, b+Z=ई, m+w=ऊ)
    if (key === 'k' && prevText.endsWith('\u0905')) {
      return prevText.slice(0, -1) + '\u0906'; // अ + ा => आ
    }
    if (key === 's' && prevText.endsWith('\u0906')) {
      return prevText.slice(0, -1) + '\u0913'; // आ + े => ओ
    }
    if (key === 'S' && prevText.endsWith('\u0906')) {
      return prevText.slice(0, -1) + '\u0914'; // आ + ै => औ
    }
    if (key === 's' && prevText.endsWith('\u090f')) {
      return prevText.slice(0, -1) + '\u0910'; // ए + े => ऐ
    }
    if (key === 'Z' && prevText.endsWith('\u0907')) {
      return prevText.slice(0, -1) + '\u0908'; // इ + र् => ई
    }
    if ((key === 'w' || key === 'q') && prevText.endsWith('\u0909')) {
      return prevText.slice(0, -1) + '\u090a'; // उ + ू => ऊ
    }

    // 1. Halant completion on 'k' (ा = \u093e)
    if (key === 'k' && prevText.endsWith('\u094d')) {
      return prevText.slice(0, -1);
    }

    // 2. Reph (Z = र्) attaches before the last consonant cluster
    if (key === 'Z' && prevText.length > 0) {
      const match = prevText.match(/([\u0915-\u0939\u0958-\u095f][\u093e-\u094c\u0902\u0901]*)$/);
      if (match) {
        const idx = prevText.length - match[0].length;
        return prevText.slice(0, idx) + '\u0930\u094d' + match[0];
      }
    }

    // 3. Short-i matra (ि = \u093f) typed before consonant
    if (
      prevText.endsWith('\u093f') &&
      /^[\u0915-\u0939\u0958-\u095f]/.test(mapped)
    ) {
      return prevText.slice(0, -1) + mapped + '\u093f';
    }
  }

  return prevText + mapped;
}
