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
    description: 'Legacy ASCII-mapped Hindi font used in state and railway exams.',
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
    description: 'Legacy Remington font used in Rajasthan and HP state tests.',
    release: 2,
  },
];

// Core Remington GAIL in-browser key mapping (common consonants & matras)
export const REMINGTON_GAIL_MAP: Record<string, string> = {
  a: 'ं',
  s: 'े',
  d: 'क',
  f: 'ि',
  g: 'ह',
  h: 'ी',
  j: 'र',
  k: 'ा',
  l: 'स',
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
  z: '्र',
  x: 'ग',
  c: 'ब',
  v: 'अ',
  b: 'इ',
  n: 'द',
  m: 'उ',
};

// Core InScript in-browser key mapping
export const INSCRIPT_MAP: Record<string, string> = {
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
  z: 'ॉ',
  x: 'ं',
  c: 'म',
  v: 'न',
  b: 'व',
  n: 'ल',
  m: 'स',
};
