import { PRACTICE_LIBRARY, buildPracticePassage } from './practice-library';

export interface Passage {
  id: string;
  title: string;
  language: 'en' | 'hi';
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  examTags: string[];
  kdLength: number;
  text: string;
  source: string;
  reviewer: string;
}

const ALL_EXAMS = [
  'ssc-cgl-dest',
  'ssc-chsl-ldc',
  'rrb-ntpc-cbtst',
  'aiims-cre-ldc',
  'dp-hcm',
  'ahc-ro-aro',
  'ssc-chsl-deo',
  'upsssc-ja',
  'rssb-ldc',
  'dsssb-ldc',
  'mp-cpct',
  'ssc-chsl-deo-15k',
  'ugc-icmr-ldc',
  'up-police-co',
  'bssc-inter',
  'hssc-psssb-uksssc',
];

const HINDI_EXAMS = [
  'ssc-chsl-ldc',
  'rrb-ntpc-cbtst',
  'aiims-cre-ldc',
  'dp-hcm',
  'ahc-ro-aro',
  'upsssc-ja',
  'rssb-ldc',
  'dsssb-ldc',
  'mp-cpct',
  'ugc-icmr-ldc',
  'up-police-co',
  'bssc-inter',
  'hssc-psssb-uksssc',
];

function buildGeneratedPassages(): Passage[] {
  const list: Passage[] = [];
  const diffs: ('easy' | 'medium' | 'hard')[] = ['easy', 'medium', 'hard'];

  const enEntries = PRACTICE_LIBRARY.filter((e) => e.language === 'en');
  const hiEntries = PRACTICE_LIBRARY.filter((e) => e.language === 'hi');

  // 220 full-length English mock passages (8,000-13,000 KD each) drawn from expanded library
  for (let i = 1; i <= 220; i++) {
    const entry = enEntries[(i - 1) % enEntries.length];
    const diff = diffs[i % 3];
    const targetKd = 8000 + ((i * 233) % 5000); // 8,000 to 13,000 KD
    const text = buildPracticePassage({ entry, targetKd });
    list.push({
      id: `en-gen-${String(i).padStart(3, '0')}`,
      title: `${entry.title} - Mock ${i}`,
      language: 'en',
      difficulty: diff,
      topic: entry.category,
      examTags: [
        ALL_EXAMS[i % ALL_EXAMS.length],
        ALL_EXAMS[(i + 1) % ALL_EXAMS.length],
        ALL_EXAMS[(i + 2) % ALL_EXAMS.length],
      ],
      kdLength: text.length,
      text,
      source: 'Typing Seekho Editorial Bank',
      reviewer: 'Content Team',
    });
  }

  // 100 full-length Hindi mock passages (8,000-12,000 KD each) drawn from expanded Hindi library
  for (let i = 1; i <= 100; i++) {
    const entry = hiEntries[(i - 1) % hiEntries.length];
    const diff = diffs[i % 3];
    const targetKd = 8000 + ((i * 211) % 4000); // 8,000 to 12,000 KD
    const text = buildPracticePassage({ entry, targetKd });
    list.push({
      id: `hi-gen-${String(i).padStart(3, '0')}`,
      title: `${entry.title} - सेट ${i}`,
      language: 'hi',
      difficulty: diff,
      topic: entry.category,
      examTags: HINDI_EXAMS,
      kdLength: text.length,
      text,
      source: 'Typing Seekho Hindi Editorial Bank',
      reviewer: 'Hindi Typist Team',
    });
  }

  return list;
}

export const PASSAGES: Passage[] = buildGeneratedPassages();

export function getPassageById(id: string): Passage | undefined {
  return PASSAGES.find((p) => p.id === id);
}

export function getPassageForExam(
  profileId: string,
  language: 'en' | 'hi',
  seenPassageIds: Set<string> = new Set()
): Passage {
  const matches = PASSAGES.filter(
    (p) => p.language === language && p.examTags.includes(profileId)
  );
  const pool = matches.length > 0 ? matches : PASSAGES.filter((p) => p.language === language);
  const unseen = pool.filter((p) => !seenPassageIds.has(p.id));
  const candidates = unseen.length > 0 ? unseen : pool;
  if (candidates.length > 0) {
    return candidates[Math.floor(Math.random() * candidates.length)];
  }
  return PASSAGES[0];
}
