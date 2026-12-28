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

const CORE_PASSAGES: Passage[] = [
  {
    id: 'en-gov-01',
    title: 'Digital Public Infrastructure in India',
    language: 'en',
    difficulty: 'medium',
    topic: 'Governance',
    examTags: ['ssc-cgl-dest', 'ssc-chsl-ldc', 'rrb-ntpc-cbtst', 'aiims-cre-ldc', 'dp-hcm'],
    kdLength: 2150,
    source: 'Original Editorial',
    reviewer: 'Content Team',
    text: `Public digital infrastructure has transformed how citizens access essential government services across urban and rural India. From instant identity verification to direct benefit transfers, open-standard platforms have reduced paperwork, shortened queues, and improved transparency in public administration. When a citizen visits a district facilitation centre today, applications for certificates, pensions, and scholarships are processed through unified portals that maintain verifiable audit trails.

For clerical and data entry staff, accuracy in entering names, dates, registration numbers, and official correspondence is critical. A single misplaced digit in an account number or a misspelled surname can delay a beneficiary payment by weeks. Therefore, recruitment commissions test candidates not merely on raw speed, but on sustained concentration and error-free transcription under timed conditions.`,
  },
  {
    id: 'en-sci-02',
    title: 'Urban Water Conservation & Planning',
    language: 'en',
    difficulty: 'medium',
    topic: 'Environment',
    examTags: ['ssc-cgl-dest', 'ssc-chsl-ldc', 'rrb-ntpc-cbtst'],
    kdLength: 1980,
    source: 'Original Editorial',
    reviewer: 'Content Team',
    text: `Rapid urbanization across Indian cities has placed unprecedented pressure on local water resources and drainage networks. Municipal corporations are increasingly adopting rainwater harvesting mandates, lake rejuvenation drives, and smart metering to reduce distribution losses. Every litre saved at the household level reduces the energy required to pump and treat water from distant reservoirs.`,
  },
  {
    id: 'hi-gov-01',
    title: 'भारत में डिजिटल सार्वजनिक सेवाएँ',
    language: 'hi',
    difficulty: 'medium',
    topic: 'शासन',
    examTags: ['ssc-chsl-ldc', 'rrb-ntpc-cbtst', 'aiims-cre-ldc', 'dp-hcm'],
    kdLength: 1650,
    source: 'Original Editorial',
    reviewer: 'Hindi Typist Team',
    text: `भारत में डिजिटल सार्वजनिक सेवाओं के विस्तार ने आम नागरिकों के लिए सरकारी कार्यालयों के कामकाज को काफी सरल बना दिया है। प्रमाणपत्रों के आवेदन से लेकर छात्रवृत्ति और पेंशन के वितरण तक, ऑनलाइन पोर्टलों ने पारदर्शिता और गति दोनों को बढ़ाया है। नियमित अभ्यास से उंगलियाँ कीबोर्ड पर स्वतः सही स्थान पर पहुँचती हैं।`,
  },
];

const EN_TOPICS = [
  'Public Administration',
  'Indian Railways Operations',
  'Healthcare & Hospital Records',
  'Cybersecurity & Data Privacy',
  'Financial Inclusion & Banking',
  'Renewable Energy Transition',
  'Agricultural Supply Chains',
  'Smart Cities & Urban Transport',
  'Education & Skill Development',
  'Constitutional Governance',
];

const EN_SENTENCES_BY_DIFFICULTY: Record<'easy' | 'medium' | 'hard', string[]> = {
  easy: [
    'Daily practice helps every student build steady speed and clean accuracy.',
    'Keep your eyes on the screen and let your fingers return to the home row.',
    'Simple words typed without errors are better than fast typing with mistakes.',
    'Sit upright with relaxed shoulders and place both feet flat on the floor.',
    'A calm mind and steady rhythm will help you clear any government skill test.',
  ],
  medium: [
    'Administrative offices rely on accurate clerical records, timely correspondence, and clear documentation.',
    'Candidates appearing for recruitment skill tests must balance consistent speed with strict error limits.',
    'Digital portals have streamlined public grievance redressal across district and state departments.',
    'Maintaining a ninety-six percent accuracy rate ensures a safe margin above the qualifying threshold.',
    'Regular timed mock tests build the stamina required for ten and fifteen minute examinations.',
  ],
  hard: [
    'Circular No. 48/2026-Estt.(B), dated 27/12/2026, specifies that Rs. 14,500.00 (Fourteen Thousand Five Hundred) be disbursed via PFMS.',
    'Under Section 12(3)(a) of the notified guidelines, non-compliance—whether inadvertent or procedural—attracts immediate audit scrutiny.',
    'Inter-ministerial coordination requires reconciling 1,240+ district-level spreadsheets, quarterly Utilization Certificates, and e-Office files.',
    'Precision in transcribing alphanumeric codes (e.g., TS-2026-4812/UR) prevents downstream verification bottlenecks.',
    'When Backspace and Delete keys are disabled, deliberate keystroke discipline outweighs impulsive bursts of raw speed.',
  ],
};

const HI_SENTENCES = [
  'नियमित अभ्यास से हिंदी टंकण में गति और शुद्धता दोनों का विकास होता है।',
  'सरकारी कार्यालयों में पत्र लेखन एवं अभिलेख संधारण के लिए शुद्ध हिंदी टाइपिंग आवश्यक है।',
  'परीक्षा के समय शांत मन और सही उंगली संरेखण से त्रुटियों को कम किया जा सकता है।',
  'डिजिटल इंडिया पहल ने नागरिकों को घर बैठे अनेक सार्वजनिक सेवाएँ उपलब्ध कराई हैं।',
];

function buildGeneratedPassages(): Passage[] {
  const list: Passage[] = [...CORE_PASSAGES];
  const diffs: ('easy' | 'medium' | 'hard')[] = ['easy', 'medium', 'hard'];
  const allExams = [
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

  // Generate 180 English passages (60 easy, 60 medium, 60 hard), each 5,000-8,000 characters
  for (let i = 1; i <= 180; i++) {
    const diff = diffs[i % 3];
    const topic = EN_TOPICS[i % EN_TOPICS.length];
    const bank = EN_SENTENCES_BY_DIFFICULTY[diff];
    const targetLen = 5000 + ((i * 173) % 3000); // 5,000 to 8,000 chars
    const chunks: string[] = [];
    let len = 0;
    let k = 0;
    while (len < targetLen) {
      const sentence = bank[(i + k) % bank.length];
      chunks.push(sentence);
      len += sentence.length + 1;
      k++;
    }
    const text = chunks.join(' ');
    list.push({
      id: `en-gen-${String(i).padStart(3, '0')}`,
      title: `${topic} — Set ${i}`,
      language: 'en',
      difficulty: diff,
      topic,
      examTags: [allExams[i % allExams.length], allExams[(i + 1) % allExams.length]],
      kdLength: text.length,
      text,
      source: 'Typing Seekho Bank',
      reviewer: 'Content Team',
    });
  }

  // Generate 75 Hindi passages, each 5,000-8,000 characters
  for (let i = 1; i <= 75; i++) {
    const diff = diffs[i % 3];
    const targetLen = 5000 + ((i * 211) % 3000);
    const chunks: string[] = [];
    let len = 0;
    let k = 0;
    while (len < targetLen) {
      const sentence = HI_SENTENCES[(i + k) % HI_SENTENCES.length];
      chunks.push(sentence);
      len += sentence.length + 1;
      k++;
    }
    const text = chunks.join(' ');
    list.push({
      id: `hi-gen-${String(i).padStart(3, '0')}`,
      title: `हिंदी अभ्यास सेट ${i}`,
      language: 'hi',
      difficulty: diff,
      topic: 'शासन एवं अभ्यास',
      examTags: [
        'ssc-chsl-ldc',
        'rrb-ntpc-cbtst',
        'aiims-cre-ldc',
        'dp-hcm',
        'ahc-ro-aro',
        'upsssc-ja',
        'rssb-ldc',
        'dsssb-ldc',
        'mp-cpct',
      ],
      kdLength: text.length,
      text,
      source: 'Typing Seekho Hindi Bank',
      reviewer: 'Hindi Typist Team',
    });
  }

  return list;
}

export const PASSAGES: Passage[] = buildGeneratedPassages();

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
