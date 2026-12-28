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
    title: 'Phase 2: Top & Bottom Rows + Shift',
    focus: 'Top and bottom rows, Shift key for capitals',
    exitWpm: 15,
    exitAccuracy: 95,
    fingerTip: 'Reach up or down from the home row and always return your finger to its home key.',
    lessons: [
      { id: 'p2-l1', title: 'Top Row (Q W E R T Y U I O P)', prompt: 'quit we try you our trip power write quiet' },
      { id: 'p2-l2', title: 'Bottom Row (Z X C V B N M)', prompt: 'zinc box cave van ban man zoom calm exam' },
      { id: 'p2-l3', title: 'Capital Letters with Shift', prompt: 'India Delhi Mumbai Patna Jaipur Bhopal' },
    ],
  },
  {
    id: 'phase-3',
    days: '11 to 15',
    title: 'Phase 3: Common Words & Letter Pairs',
    focus: 'High-frequency words and smooth bigrams',
    exitWpm: 20,
    exitAccuracy: 95,
    fingerTip: 'Read one word ahead while your fingers finish the current word.',
    lessons: [
      { id: 'p3-l1', title: 'Top 200 Common Words', prompt: 'the and for that with this from have they will what' },
      { id: 'p3-l2', title: 'Smooth Letter Pairs (th, er, in, an)', prompt: 'there their other water winter inner another' },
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
      { id: 'p5-l1', title: 'Rhythm Flow Paragraph', prompt: 'Every athlete who steps onto a running track knows that races are won months earlier during quiet morning practice sessions.' },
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
      { id: 'p6-l1', title: 'Administrative Paragraph', prompt: 'Every morning before sunrise, thousands of stations across the Indian subcontinent stir to life as passenger expresses, suburban locals, and long-haul freight rakes glide along an immense network of steel tracks.' },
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
      { id: 'p7-l1', title: 'No-Backspace Precision', prompt: 'Many historic Indian towns grew up around carefully engineered tanks, stepwells, and cascading lakes that captured brief monsoon downpours and sustained communities through dry summers.' },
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
      { id: 'p8-l1', title: 'Mock Warm-up Passage', prompt: 'India began its space journey with modest equipment, bicycles carrying sounding-rocket parts, and a small coastal launch site chosen for its proximity to the magnetic equator.' },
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
      { id: 'p9-l1', title: 'Final Readiness Check', prompt: 'Drafting crisp official letters requires stripping away vague phrasing. Reference numbers such as TS-2026/HR/049-Rev.2 and precise dates in DD/MM/YYYY format keep files moving smoothly.' },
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
    whatYouDo: 'Learns two new keys at a time with hand and finger guides',
    movesOnWhen: '95% accuracy on the new keys, twice',
    samplePrompt: 'asdf jkl; asdf jkl; fjdk slaj dksl ajfk',
  },
  {
    id: 'blind-keys',
    name: 'Blind Keys',
    level: 'Beginner',
    whatYouDo: 'Types with the on-screen keyboard hidden',
    movesOnWhen: '95% accuracy',
    samplePrompt: 'fall sad lad ask flask dad glad half',
  },
  {
    id: 'word-builder',
    name: 'Word Builder',
    level: 'Beginner',
    whatYouDo: 'Drills common words and letter pairs',
    movesOnWhen: 'Target speed at 96% accuracy',
    samplePrompt: 'the and for that with this from have they',
  },
  {
    id: 'rhythm-trainer',
    name: 'Rhythm Trainer',
    level: 'Intermediate',
    whatYouDo: 'Types to an adjustable beat to stop bursts and stalls',
    movesOnWhen: 'Steady pace for 3 minutes',
    samplePrompt: 'steady rhythm builds clean speed without sudden pauses',
  },
  {
    id: 'speed-ladder',
    name: 'Speed Ladder',
    level: 'Intermediate',
    whatYouDo: 'Repeats a passage, target rising 2 WPM each rung',
    movesOnWhen: 'Rung cleared at 95% accuracy',
    samplePrompt: 'Consistent practice turns effort into effortless speed.',
  },
  {
    id: 'accuracy-gate',
    name: 'Accuracy Gate',
    level: 'Intermediate',
    whatYouDo: 'Restarts a line after 2 mistakes',
    movesOnWhen: '5 clean lines in a row',
    samplePrompt: 'Precision first; speed follows naturally when errors drop.',
  },
  {
    id: 'weak-key-clinic',
    name: 'Weak-Key Clinic',
    level: 'Intermediate',
    whatYouDo: 'Gets drills built from their own mistakes (min 30 attempts)',
    movesOnWhen: 'Error rate on those keys halves',
    samplePrompt: 'quartz sphinx judge quick brown fox',
  },
  {
    id: 'no-backspace',
    name: 'No-Backspace Trainer',
    level: 'Advanced',
    whatYouDo: 'Practises with editing keys blocked',
    movesOnWhen: 'Mistakes within the exam limit',
    samplePrompt: 'Commit to every keystroke and keep your eyes on the passage.',
  },
  {
    id: 'numbers-symbols',
    name: 'Numbers and Symbols',
    level: 'Intermediate',
    whatYouDo: 'Types figures, dates, amounts and punctuation',
    movesOnWhen: '95% accuracy',
    samplePrompt: 'Order #4821 dated 27/12/2026: Rs. 14,500.00 (approved).',
  },
  {
    id: 'copy-from-paper',
    name: 'Copy from Paper',
    level: 'Advanced',
    whatYouDo: 'Types from a printed sheet without losing the line',
    movesOnWhen: 'No skipped or repeated lines',
    samplePrompt: 'Use a physical sheet beside your monitor for Delhi Police HCM.',
  },
  {
    id: 'stamina-builder',
    name: 'Stamina Builder',
    level: 'Advanced',
    whatYouDo: 'Grows runs from 3 to 5, 10 and 15 minutes',
    movesOnWhen: 'Last-third speed within 10% of the first',
    samplePrompt: 'Maintain relaxed shoulders and even breathing across 15 minutes.',
  },
];
