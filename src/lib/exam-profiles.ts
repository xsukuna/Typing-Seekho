import { ScoringScheme } from './scoring';

export type CategoryCode = 'UR' | 'OBC_EWS' | 'OTHERS';

export interface ExamProfileVersion {
  id: string;
  profileId: string;
  version: number;
  name: string;
  shortName: string;
  post: string;
  status: 'PROVISIONAL' | 'SIGNED_OFF';
  durationMinutes: number;
  scheme: ScoringScheme;
  editingKeysAllowed: boolean;
  allowFontSizeControl: boolean;
  allowRetypeFromStart: boolean;
  printedPassageMode: boolean;
  hasWarmupPassage: boolean;
  languages: ('en' | 'hi')[];
  baseWords?: number;
  passRulesByCategory: Record<
    CategoryCode,
    {
      minWpmEn?: number;
      minWpmHi?: number;
      maxErrorPercent?: number;
      minKd?: number;
    }
  >;
  summaryRuleText: string;
  signOffBasis: string;
  whatToConfirm: string;
  signedOffBy?: string;
  signedOffAt?: string;
}

export const LAUNCH_EXAM_PROFILES: ExamProfileVersion[] = [
  {
    id: 'ssc-cgl-dest-v1',
    profileId: 'ssc-cgl-dest',
    version: 1,
    name: 'SSC CGL DEST',
    shortName: 'SSC CGL',
    post: 'Data Entry Speed Test (DEST)',
    status: 'PROVISIONAL',
    durationMinutes: 15,
    scheme: 'SSC',
    editingKeysAllowed: true,
    allowFontSizeControl: true,
    allowRetypeFromStart: false,
    printedPassageMode: false,
    hasWarmupPassage: true,
    languages: ['en'],
    baseWords: 400,
    passRulesByCategory: {
      UR: { minKd: 2000, maxErrorPercent: 20 },
      OBC_EWS: { minKd: 2000, maxErrorPercent: 25 },
      OTHERS: { minKd: 2000, maxErrorPercent: 30 },
    },
    summaryRuleText: '15 min · ~2,000 KD · Error limit: 20% UR, 25% OBC/EWS, 30% others · Editing allowed',
    signOffBasis: 'Third-party summary of the 2026 notice',
    whatToConfirm: 'Editing keys, error % denominator',
  },
  {
    id: 'ssc-chsl-ldc-v1',
    profileId: 'ssc-chsl-ldc',
    version: 1,
    name: 'SSC CHSL LDC/JSA',
    shortName: 'SSC CHSL',
    post: 'Lower Division Clerk / Junior Secretariat Assistant',
    status: 'PROVISIONAL',
    durationMinutes: 10,
    scheme: 'SSC',
    editingKeysAllowed: true,
    allowFontSizeControl: true,
    allowRetypeFromStart: false,
    printedPassageMode: false,
    hasWarmupPassage: true,
    languages: ['en', 'hi'],
    baseWords: 350,
    passRulesByCategory: {
      UR: { minWpmEn: 35, minWpmHi: 30, maxErrorPercent: 7 },
      OBC_EWS: { minWpmEn: 35, minWpmHi: 30, maxErrorPercent: 10 },
      OTHERS: { minWpmEn: 35, minWpmHi: 30, maxErrorPercent: 10 },
    },
    summaryRuleText: '10 min · 35 WPM En / 30 WPM Hi · Error limit: 7% UR, 10% others · Editing allowed',
    signOffBasis: 'Third-party summary of the 2026 notice',
    whatToConfirm: '2026 error limits, denominator',
  },
  {
    id: 'rrb-ntpc-cbtst-v1',
    profileId: 'rrb-ntpc-cbtst',
    version: 1,
    name: 'RRB NTPC CBTST',
    shortName: 'RRB NTPC',
    post: 'Computer Based Typing Skill Test',
    status: 'PROVISIONAL',
    durationMinutes: 10,
    scheme: 'RRB',
    editingKeysAllowed: false,
    allowFontSizeControl: false,
    allowRetypeFromStart: true,
    printedPassageMode: false,
    hasWarmupPassage: true,
    languages: ['en', 'hi'],
    passRulesByCategory: {
      UR: { minWpmEn: 30, minWpmHi: 25 },
      OBC_EWS: { minWpmEn: 30, minWpmHi: 25 },
      OTHERS: { minWpmEn: 30, minWpmHi: 25 },
    },
    summaryRuleText: '10 min · 30 WPM En / 25 WPM Hi · Editing BLOCKED · 5% forgiven, then -10 words/mistake',
    signOffBasis: 'Practice site citing CEN 06/2024 instructions',
    whatToConfirm: 'Rules for the current CEN',
  },
  {
    id: 'aiims-cre-ldc-v1',
    profileId: 'aiims-cre-ldc',
    version: 1,
    name: 'AIIMS CRE LDC/UDC',
    shortName: 'AIIMS CRE',
    post: 'Lower / Upper Division Clerk',
    status: 'PROVISIONAL',
    durationMinutes: 10,
    scheme: 'AIIMS',
    editingKeysAllowed: true,
    allowFontSizeControl: true,
    allowRetypeFromStart: false,
    printedPassageMode: false,
    hasWarmupPassage: false,
    languages: ['en', 'hi'],
    passRulesByCategory: {
      UR: { minWpmEn: 35, minWpmHi: 30 },
      OBC_EWS: { minWpmEn: 35, minWpmHi: 30 },
      OTHERS: { minWpmEn: 35, minWpmHi: 30 },
    },
    summaryRuleText: '10 min · 35 WPM En / 30 WPM Hi · Each mistake removes 50 KD · Editing allowed',
    signOffBasis: 'Copy of the CRE-5 notice (post tables give 35/30 WPM and 10 min)',
    whatToConfirm: 'Annexure V (15 min vs 10 min), editing keys and penalty',
  },
  {
    id: 'dp-hcm-v1',
    profileId: 'dp-hcm',
    version: 1,
    name: 'Delhi Police Head Constable (Ministerial)',
    shortName: 'Delhi Police HCM',
    post: 'Head Constable (Ministerial)',
    status: 'PROVISIONAL',
    durationMinutes: 10,
    scheme: 'DELHI_POLICE_HCM',
    editingKeysAllowed: true,
    allowFontSizeControl: false,
    allowRetypeFromStart: false,
    printedPassageMode: true,
    hasWarmupPassage: false,
    languages: ['en', 'hi'],
    passRulesByCategory: {
      UR: { minWpmEn: 30, minWpmHi: 25 },
      OBC_EWS: { minWpmEn: 30, minWpmHi: 25 },
      OTHERS: { minWpmEn: 30, minWpmHi: 25 },
    },
    summaryRuleText: '10 min · 30 WPM En / 25 WPM Hi · -1 word/mistake · Up to 25 marks · Printed passage mode',
    signOffBasis: 'Practice site summary',
    whatToConfirm: 'Marks slabs, mistake rule, Backspace',
  },
];

export function getProfileById(id: string): ExamProfileVersion | undefined {
  return LAUNCH_EXAM_PROFILES.find((p) => p.id === id || p.profileId === id);
}
