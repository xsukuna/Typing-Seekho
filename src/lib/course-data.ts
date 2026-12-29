export interface CoursePhase {
  id: string;
  days: string;
  title: string;
  focus: string;
  exitWpm: number;
  exitAccuracy: number;
  fingerTip: string;
  lessons: {
    id: string;
    title: string;
    prompt: string;
  }[];
}

export const COURSE_PHASES: CoursePhase[] = [
  {
    id: 'phase-1',
    days: '1 to 5',
    title: 'Phase 1: Home Row & Posture',
    focus: 'Posture, home row (ASDF JKL;), Space, Enter',
    exitWpm: 10,
    exitAccuracy: 95,
    fingerTip: 'Rest left fingers on A S D F and right fingers on J K L ;. Use your right thumb for Space.',
    lessons: [
      { id: 'p1-l1', title: 'Left Hand Home Row (A S D F)', prompt: 'asdf fdsa asdf fdsa aass ddff afsd fdas' },
      { id: 'p1-l2', title: 'Right Hand Home Row (J K L ;)', prompt: 'jkl; ;lkj jkl; ;lkj jjkk ll;; j;kl ;lkj' },
      { id: 'p1-l3', title: 'Full Home Row Words', prompt: 'ask dad sad lad fall all salad flask glad half' },
    ],
  },
  {
    id: 'phase-2',
    days: '6 to 10',
    title: 'Phase 2: Top & Bottom Rows',
    focus: 'Top row, bottom row, and combined row reaches',
    exitWpm: 15,
    exitAccuracy: 95,
    fingerTip: 'Reach up or down from the home row and always return your finger to its home key.',
    lessons: [
      { id: 'p2-l1', title: 'Top Row (Q W E R T Y U I O P)', prompt: 'quit we try you our trip power write quiet' },
      { id: 'p2-l2', title: 'Bottom Row (Z X C V B N M)', prompt: 'zinc box cave van ban man zoom calm exam' },
      { id: 'p2-l3', title: 'Combined Top & Bottom Row Words', prompt: 'combine power next write calm export branch' },
    ],
  },
  {
    id: 'phase-3',
    days: '11 to 15',
    title: 'Phase 3: Common Words, Letter Pairs & Shift',
    focus: 'High-frequency words, smooth bigrams, and Shift capitals',
    exitWpm: 20,
    exitAccuracy: 95,
    fingerTip: 'Read one word ahead while your fingers finish the current word.',
    lessons: [
      { id: 'p3-l1', title: 'Top 200 Common Words', prompt: 'the and for that with this from have they will what' },
      { id: 'p3-l2', title: 'Smooth Letter Pairs (th, er, in, an)', prompt: 'there their other water winter inner another' },
      { id: 'p3-l3', title: 'Capital Letters with Shift', prompt: 'India Delhi Mumbai Patna Jaipur Bhopal' },
    ],
  },
  {
    id: 'phase-4',
    days: '16 to 20',
    title: 'Phase 4: Sentences, Punctuation & Numbers',
    focus: 'Sentences, commas, periods, dates, and figures',
    exitWpm: 24,
    exitAccuracy: 95,
    fingerTip: 'Keep your eyes on the screen when typing numbers—use the top number row.',
    lessons: [
      { id: 'p4-l1', title: 'Formal Sentences', prompt: 'The office will remain open from Monday to Friday.' },
      { id: 'p4-l2', title: 'Dates & Numbers', prompt: 'Circular No. 48/2026 dated 27/12/2026 for Rs. 15,000.' },
    ],
  },
  {
    id: 'phase-5',
    days: '21 to 25',
    title: 'Phase 5: Speed Ladder & Rhythm',
    focus: 'Eliminate bursts and pauses with steady rhythm',
    exitWpm: 28,
    exitAccuracy: 95,
    fingerTip: 'Type at a steady beat—slowing down slightly on hard words is faster than fixing mistakes.',
    lessons: [
      { id: 'p5-l1', title: 'Steady Rhythm Passage', prompt: '' },
      { id: 'p5-l2', title: 'Speed Ladder Run', prompt: '' },
    ],
  },
  {
    id: 'phase-6',
    days: '26 to 30',
    title: 'Phase 6: Paragraphs & 5–10 Min Runs',
    focus: 'Multi-sentence paragraphs and sustained focus',
    exitWpm: 32,
    exitAccuracy: 95,
    fingerTip: 'Relax your shoulders and wrists every 2 minutes during longer passages.',
    lessons: [
      { id: 'p6-l1', title: 'Administrative Paragraph Run', prompt: '' },
      { id: 'p6-l2', title: 'Editorial Comprehension Run', prompt: '' },
    ],
  },
  {
    id: 'phase-7',
    days: '31 to 35',
    title: 'Phase 7: Stamina & Exam Editing Rules',
    focus: 'No-backspace discipline and 10–15 minute endurance',
    exitWpm: 35,
    exitAccuracy: 96,
    fingerTip: 'In exams like RRB NTPC, Backspace is blocked—commit to every keystroke.',
    lessons: [
      { id: 'p7-l1', title: 'No-Backspace Precision Run', prompt: '' },
      { id: 'p7-l2', title: '15-Minute Endurance Passage', prompt: '' },
    ],
  },
  {
    id: 'phase-8',
    days: '36 to 40',
    title: 'Phase 8: Daily Exam Mocks & Mistake Repair',
    focus: 'Full-length mocks and targeted weak-key repair',
    exitWpm: 38,
    exitAccuracy: 96,
    fingerTip: 'Review every full and half mistake after each mock and drill those exact words.',
    lessons: [
      { id: 'p8-l1', title: 'Mock Warm-up Passage', prompt: '' },
      { id: 'p8-l2', title: 'Full Mistake-Repair Drill', prompt: '' },
    ],
  },
  {
    id: 'phase-9',
    days: '41 to 45',
    title: 'Phase 9: Final Simulations & Assessment',
    focus: 'Exam-day readiness at 40+ WPM and 96% accuracy',
    exitWpm: 40,
    exitAccuracy: 96,
    fingerTip: 'You are ready for strict Exam Mode—stay calm, breathe evenly, and trust your muscle memory.',
    lessons: [
      { id: 'p9-l1', title: 'Final Readiness Passage', prompt: '' },
      { id: 'p9-l2', title: '45 WPM Exam Simulation', prompt: '' },
    ],
  },
];

export interface TrainingModule {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  whatYouDo: string;
  movesOnWhen: string;
  samplePrompt: string;
}

export const TRAINING_MODULES: TrainingModule[] = [
  {
    id: 'key-lab',
    name: 'Key Lab',
    level: 'Beginner',
    whatYouDo: 'Learn home-row keys two at a time with finger placement focus',
    movesOnWhen: '95% accuracy on the new keys, twice',
    samplePrompt: 'home row',
  },
  {
    id: 'blind-keys',
    name: 'Blind Keys',
    level: 'Beginner',
    whatYouDo: 'Build touch memory without looking down at the keyboard',
    movesOnWhen: '95% accuracy',
    samplePrompt: 'home row',
  },
  {
    id: 'word-builder',
    name: 'Word Builder',
    level: 'Beginner',
    whatYouDo: 'Drill high-frequency English words and smooth letter pairs',
    movesOnWhen: 'Target speed at 96% accuracy',
    samplePrompt: 'common words',
  },
  {
    id: 'rhythm-trainer',
    name: 'Rhythm Trainer',
    level: 'Intermediate',
    whatYouDo: 'Maintain a steady pace across full passages without bursts or stalls',
    movesOnWhen: 'Steady pace for 3 minutes',
    samplePrompt: '',
  },
  {
    id: 'speed-ladder',
    name: 'Speed Ladder',
    level: 'Intermediate',
    whatYouDo: 'Push your speed upward by 2 WPM per clean run on fresh articles',
    movesOnWhen: 'Rung cleared at 95% accuracy',
    samplePrompt: '',
  },
  {
    id: 'accuracy-gate',
    name: 'Accuracy Gate',
    level: 'Intermediate',
    whatYouDo: 'Focus on zero-error phrasing before chasing higher speed',
    movesOnWhen: '5 clean lines in a row',
    samplePrompt: '',
  },
  {
    id: 'weak-key-clinic',
    name: 'Weak-Key Clinic',
    level: 'Intermediate',
    whatYouDo: 'Target tricky letter combinations, punctuation, and rare consonants',
    movesOnWhen: 'Error rate on those keys halves',
    samplePrompt: 'bigrams',
  },
  {
    id: 'no-backspace',
    name: 'No-Backspace Trainer',
    level: 'Advanced',
    whatYouDo: 'Practice with Backspace, Delete, and arrow keys strictly blocked',
    movesOnWhen: 'Mistakes within the exam limit',
    samplePrompt: '',
  },
  {
    id: 'numbers-symbols',
    name: 'Numbers and Symbols',
    level: 'Intermediate',
    whatYouDo: 'Practice official figures, dates, currency amounts, and punctuation',
    movesOnWhen: '95% accuracy',
    samplePrompt: 'numbers symbols',
  },
  {
    id: 'copy-from-paper',
    name: 'Copy from Paper',
    level: 'Advanced',
    whatYouDo: 'Rehearse typing long prose without skipping or repeating lines',
    movesOnWhen: 'No skipped or repeated lines',
    samplePrompt: '',
  },
  {
    id: 'stamina-builder',
    name: 'Stamina Builder',
    level: 'Advanced',
    whatYouDo: 'Build endurance across 10, 15, and 30 minute multi-topic passages',
    movesOnWhen: 'Last-third speed within 10% of the first',
    samplePrompt: '',
  },
];
