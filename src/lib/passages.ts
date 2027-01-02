import { ENGLISH_ARTICLES, HINDI_ARTICLES } from './content-library';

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

  // Flatten all unique English paragraphs grouped by difficulty so mock passages
  // read like cohesive multi-topic articles instead of repeating 5 short sentences.
  const enByDiff: Record<'easy' | 'medium' | 'hard', string[]> = {
    easy: [],
    medium: [],
    hard: [],
  };
  for (const art of ENGLISH_ARTICLES) {
    enByDiff[art.difficulty].push(...art.paragraphs);
  }
  const allEnParagraphs = ENGLISH_ARTICLES.flatMap((a) => a.paragraphs);

  // 180 English mock passages (60 easy, 60 medium, 60 hard), each 5,000-8,000 chars
  const diffs: ('easy' | 'medium' | 'hard')[] = ['easy', 'medium', 'hard'];
  for (let i = 1; i <= 180; i++) {
    const diff = diffs[i % 3];
    const leadArticle = ENGLISH_ARTICLES[i % ENGLISH_ARTICLES.length];
    const pool = enByDiff[diff].length > 0 ? enByDiff[diff] : allEnParagraphs;
    const targetLen = 5000 + ((i * 173) % 3000);
    const chunks: string[] = [...leadArticle.paragraphs];
    let len = chunks.join(' ').length;
    let k = i * 3;
    let safety = 0;
    while (len < targetLen && safety < 200) {
      const para = pool[k % pool.length] ?? allEnParagraphs[k % allEnParagraphs.length];
      if (!chunks.includes(para) || safety > pool.length) {
        chunks.push(para);
        len += para.length + 1;
      }
      k++;
      safety++;
    }
    const text = chunks.join(' ');
    list.push({
      id: `en-gen-${String(i).padStart(3, '0')}`,
      title: `${leadArticle.title} - Mock ${i}`,
      language: 'en',
      difficulty: diff,
      topic: leadArticle.category,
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

  // 75 Hindi mock passages, each 5,000-8,000 chars using full unique Hindi articles
  const allHiParagraphs = HINDI_ARTICLES.flatMap((a) => a.paragraphs);
  for (let i = 1; i <= 75; i++) {
    const diff = diffs[i % 3];
    const leadArticle = HINDI_ARTICLES[i % HINDI_ARTICLES.length];
    const targetLen = 5000 + ((i * 211) % 3000);
    const chunks: string[] = [...leadArticle.paragraphs];
    let len = chunks.join(' ').length;
    let k = i * 2;
    let safety = 0;
    while (len < targetLen && safety < 200) {
      const para = allHiParagraphs[k % allHiParagraphs.length];
      chunks.push(para);
      len += para.length + 1;
      k++;
      safety++;
    }
    const text = chunks.join(' ');
    list.push({
      id: `hi-gen-${String(i).padStart(3, '0')}`,
      title: `${leadArticle.title} - सेट ${i}`,
      language: 'hi',
      difficulty: diff,
      topic: leadArticle.category,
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
