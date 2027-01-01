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
  // Uppercase / Shifted keys (half-letters, long vowels, special chars)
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
  W: 'ॅ',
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
  '?': 'घ्',
  '~': '्',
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
  '/': 'य',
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
  X: 'ँ',
  C: 'ण',
  V: 'ऩ',
  B: 'ऴ',
  N: 'ळ',
  M: 'श',
  '<': 'ष',
  '>': '।',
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
 * Handles InScript, Remington GAIL/CBI, Kruti Dev 010, and DevLys 010,
 * including Remington short-i matra (ि) pre-consonant reordering.
 */
export function applyHindiLayoutKey(
  prevText: string,
  key: string,
  layout: HindiLayoutId
): string | null {
  const keyMap = layout === 'mangal-inscript' ? INSCRIPT_MAP : REMINGTON_GAIL_MAP;
  const mapped = keyMap[key];
  if (!mapped) return null;

  // Remington rule: short-i matra (ि = \u093f) is typed before the consonant,
  // but stored after the consonant in Unicode.
  if (
    isRemingtonLayout(layout) &&
    prevText.endsWith('\u093f') &&
    /^[\u0915-\u0939\u0958-\u095f]/.test(mapped)
  ) {
    return prevText.slice(0, -1) + mapped + '\u093f';
  }

  return prevText + mapped;
}
