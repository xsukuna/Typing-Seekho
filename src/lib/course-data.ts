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
    focus: 'Finger-by-finger home row mastery (F/J → D/K → S/L → A/; → G/H)',
    exitWpm: 10,
    exitAccuracy: 95,
    fingerTip: 'Rest left fingers on A S D F and right fingers on J K L ;. Feel the bumps on F and J; use your right thumb for Space.',
    lessons: [
      { id: 'p1-l1', title: '1. Index Fingers (F & J + Space)', prompt: 'fff jjj fjf jfj ff jj fj jf' },
      { id: 'p1-l2', title: '2. Middle Fingers (D & K)', prompt: 'ddd kkk fjdk dkjf df jk fd kj' },
      { id: 'p1-l3', title: '3. Ring Fingers (S & L)', prompt: 'sss lll sldf lkjf sad lad fad' },
      { id: 'p1-l4', title: '4. Pinky Fingers (A & ;)', prompt: 'aaa ;;; asdf jkl; ask all alas' },
      { id: 'p1-l5', title: '5. Full Home Row + G & H Reach', prompt: 'glad half dash gash lash shall flash glass' },
    ],
  },
  {
    id: 'phase-2',
    days: '6 to 10',
    title: 'Phase 2: Top & Bottom Rows',
    focus: 'Step-by-step upper and lower row reaches from home row',
    exitWpm: 15,
    exitAccuracy: 95,
    fingerTip: 'Reach up or down from the home row and always return your finger to its home key.',
    lessons: [
      { id: 'p2-l1', title: '1. Top Row Core (E, I, R, U)', prompt: 'fire ride like side kid red led fed' },
      { id: 'p2-l2', title: '2. Full Top Row (Q W E R T Y U I O P)', prompt: 'quit we try you our trip power write quiet' },
      { id: 'p2-l3', title: '3. Bottom Row Core (C, M, V, N)', prompt: 'can man van came name same line mine' },
      { id: 'p2-l4', title: '4. Full Bottom Row (Z X C V B N M)', prompt: 'zinc box cave van ban man zoom calm exam' },
      { id: 'p2-l5', title: '5. Combined Home, Top & Bottom Words', prompt: 'combine power next write calm export branch' },
    ],
  },
  {
    id: 'phase-3',
    days: '11 to 15',
    title: 'Phase 3: Common Words, Letter Pairs & Shift',
    focus: 'High-frequency words, smooth bigrams, Shift capitals, and phrases',
    exitWpm: 20,
    exitAccuracy: 95,
    fingerTip: 'Read one word ahead while your fingers finish the current word.',
    lessons: [
      { id: 'p3-l1', title: '1. Top 200 Common Words', prompt: 'the and for that with this from have they will what' },
      { id: 'p3-l2', title: '2. Smooth Letter Pairs (th, er, in, an)', prompt: 'there their other water winter inner another' },
      { id: 'p3-l3', title: '3. Capital Letters with Shift', prompt: 'India Delhi Mumbai Patna Jaipur Bhopal' },
      { id: 'p3-l4', title: '4. Short Everyday Phrases', prompt: 'in the morning, on the table, with a smile' },
    ],
  },
  {
    id: 'phase-4',
    days: '16 to 20',
    title: 'Phase 4: Sentences, Punctuation & Numbers',
    focus: 'Sentences, commas, periods, dates, and figures',
    exitWpm: 24,
    exitAccuracy: 95,
    fingerTip: 'Keep your eyes on the screen when typing numbers-use the top number row.',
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
    fingerTip: 'Type at a steady beat-slowing down slightly on hard words is faster than fixing mistakes.',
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
    fingerTip: 'In exams like RRB NTPC, Backspace is blocked-commit to every keystroke.',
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
    fingerTip: 'You are ready for strict Exam Mode-stay calm, breathe evenly, and trust your muscle memory.',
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

export const HINDI_COURSE_PHASES: CoursePhase[] = [
  {
    id: 'hi-m1',
    days: '1 to 6',
    title: 'M1: Home Row (होम रो)',
    focus: 'Index, middle, ring, pinky fingers on Hindi home row without looking',
    exitWpm: 8,
    exitAccuracy: 92,
    fingerTip: 'InScript: ो े ् ि ु प र क त च ट | Remington: ं े क ि ह ी र ा स य',
    lessons: [
      { id: 'hi-m1-l1', title: '1. Index Fingers (ह/ि/ी/र)', prompt: 'हर कर रह रहा कहा हरि हीरा' },
      { id: 'hi-m1-l2', title: '2. Middle & Ring Fingers (क/स/े/ा)', prompt: 'कर सर हर सही कसा रस किस सिर रेस' },
      { id: 'hi-m1-l3', title: '3. Full Home Row Words', prompt: 'कर सर हर रस यश सही कहा रहा हंस किया' },
    ],
  },
  {
    id: 'hi-m2',
    days: '7 to 11',
    title: 'M2: Top Row & Matras (टॉप रो और मात्राएँ)',
    focus: 'Form simple Hindi words with basic matras (ा, ि, ी, ु, ू)',
    exitWpm: 11,
    exitAccuracy: 92,
    fingerTip: 'Practice Consonant + Matra grids: क का कि की कु कू।',
    lessons: [
      { id: 'hi-m2-l1', title: '1. Left & Right Hand Top Row', prompt: 'काम नाम राम ताला माला जल नल चल कल' },
      { id: 'hi-m2-l2', title: '2. Matra Pairs (ि / ी, ु / ू)', prompt: 'कुल कूल मिल मील सिर सीर रवि कवि सुमन' },
      { id: 'hi-m2-l3', title: '3. Mixed Row Simple Words', prompt: 'कमल नमन चमन सुमन पवन रमन सरिता कविता' },
    ],
  },
  {
    id: 'hi-m3',
    days: '12 to 16',
    title: 'M3: Bottom Row & Punctuation',
    focus: 'All unshifted keys, anusvara, and Hindi punctuation (। , ?)',
    exitWpm: 14,
    exitAccuracy: 93,
    fingerTip: 'Keep your wrists steady when reaching down for म, न, व, ल, स।',
    lessons: [
      { id: 'hi-m3-l1', title: '1. Bottom Row Consonants', prompt: 'मन वन धन जन गम नम दम सम' },
      { id: 'hi-m3-l2', title: '2. Punctuation & Purna Viram (।)', prompt: 'राम घर गया। सीता ने फल खाया।' },
    ],
  },
  {
    id: 'hi-m4',
    days: '17 to 22',
    title: 'M4: Shift Layer, Vowels & Nukta',
    focus: 'Independent vowels (अ आ इ ई उ), nasal marks (ं ँ), nukta, numerals',
    exitWpm: 18,
    exitAccuracy: 93,
    fingerTip: 'Master lookalike pairs: ि/ी, ु/ू, ं/ँ.',
    lessons: [
      { id: 'hi-m4-l1', title: '1. Independent Vowels & Long Matras', prompt: 'आकाश ईमानदारी ऊँचाई एकता औरत' },
      { id: 'hi-m4-l2', title: '2. Nasal Marks (ं / ँ) & Nukta', prompt: 'चाँद गाँव हँसी ज़मीन फ़ैसला क़लम' },
    ],
  },
  {
    id: 'hi-m5',
    days: '23 to 28',
    title: 'M5: Conjuncts (संयुक्ताक्षर, रेफ, रकार)',
    focus: 'Halant (्), half letters, reph (र्), rakar (्र), and special conjuncts (क्ष त्र ज्ञ श्र)',
    exitWpm: 22,
    exitAccuracy: 94,
    fingerTip: 'Build each conjunct from its parts: क + ् + ष = क्ष।',
    lessons: [
      { id: 'hi-m5-l1', title: '1. Halant & Half Letters', prompt: 'सत्य न्याय स्थान राज्य स्वास्थ्य मुख्य' },
      { id: 'hi-m5-l2', title: '2. Reph, Rakar & Special Conjuncts', prompt: 'कर्म धर्म कार्य प्रकाश क्रम क्षेत्र पत्र ज्ञान श्रम' },
    ],
  },
  {
    id: 'hi-m6',
    days: '29 to 34',
    title: 'M6: Official Vocabulary & Sentences',
    focus: 'Top 500 Hindi words, clerical/office terms, names and places',
    exitWpm: 27,
    exitAccuracy: 94,
    fingerTip: 'Type official vocabulary in steady rhythm without pausing on matras.',
    lessons: [
      { id: 'hi-m6-l1', title: '1. Clerical & Governance Terms', prompt: 'आवेदन पत्र प्रमाणपत्र छात्रवृत्ति पेंशन वितरण कार्यालय' },
      { id: 'hi-m6-l2', title: '2. Formal Hindi Sentences', prompt: 'कार्यालय के सभी अभिलेख समय पर सत्यापित किए जाते हैं।' },
    ],
  },
  {
    id: 'hi-m7',
    days: '35 to 40',
    title: 'M7: Passage Speed & Stamina',
    focus: 'Hold 33+ WPM across 5 and 10 minute Hindi passages',
    exitWpm: 33,
    exitAccuracy: 95,
    fingerTip: 'Maintain 95%+ accuracy; avoid frantic backspacing on long paragraphs.',
    lessons: [
      { id: 'hi-m7-l1', title: '1. 5-Minute Hindi Stamina Run', prompt: '' },
      { id: 'hi-m7-l2', title: '2. 10-Minute Hindi Endurance Run', prompt: '' },
    ],
  },
  {
    id: 'hi-m8',
    days: '41 to 45',
    title: 'M8: Exam Mastery (45 WPM Stretch)',
    focus: 'Pass SSC CHSL / UPSSSC / RRB / High Court Hindi mocks under exam rules',
    exitWpm: 45,
    exitAccuracy: 95,
    fingerTip: 'Aim for 45 net WPM at 95%+ accuracy with zero looking at the keyboard.',
    lessons: [
      { id: 'hi-m8-l1', title: '1. Full Hindi Exam Simulation', prompt: '' },
      { id: 'hi-m8-l2', title: '2. 45 WPM Hindi Stretch Test', prompt: '' },
    ],
  },
];

export const HINDI_TRAINING_MODULES: TrainingModule[] = [
  {
    id: 'hi-key-lab',
    name: 'कुंजी अभ्यास (Key Lab)',
    level: 'Beginner',
    whatYouDo: 'होम रो की कुंजियाँ दो-दो करके उंगली मार्गदर्शन के साथ सीखें',
    movesOnWhen: 'नई कुंजियों पर दो बार 95% शुद्धता',
    samplePrompt: 'कर सर हर पर मर नर तर वर घर दर',
  },
  {
    id: 'hi-blind-keys',
    name: 'ब्लाइंड कीज़ (Blind Keys)',
    level: 'Beginner',
    whatYouDo: 'बिना कीबोर्ड देखे स्पर्श स्मृति से हिंदी टाइपिंग का अभ्यास करें',
    movesOnWhen: '95% शुद्धता',
    samplePrompt: 'कमल नमन सुमन किरण कुमार मीरा',
  },
  {
    id: 'hi-word-builder',
    name: 'शब्द निर्माण (Word Builder)',
    level: 'Beginner',
    whatYouDo: 'सामान्य हिंदी शब्दों और मात्राओं (ि, ी, ु, ू) का अभ्यास करें',
    movesOnWhen: '96% शुद्धता पर लक्ष्य गति',
    samplePrompt: 'भारत सरकार कार्यालय आवेदन पत्र प्रमाणपत्र',
  },
  {
    id: 'hi-rhythm-trainer',
    name: 'लय प्रशिक्षक (Rhythm Trainer)',
    level: 'Intermediate',
    whatYouDo: 'बिना रुके और बिना हड़बड़ी के एकसमान लय में गद्यांश टाइप करें',
    movesOnWhen: '3 मिनट तक स्थिर गति',
    samplePrompt: '',
  },
  {
    id: 'hi-speed-ladder',
    name: 'स्पीड लैडर (Speed Ladder)',
    level: 'Intermediate',
    whatYouDo: 'हर शुद्ध प्रयास के साथ अपनी हिंदी गति 2 WPM बढ़ाएँ',
    movesOnWhen: '95% शुद्धता पर स्तर पूर्ण',
    samplePrompt: '',
  },
  {
    id: 'hi-accuracy-gate',
    name: 'शुद्धता द्वार (Accuracy Gate)',
    level: 'Intermediate',
    whatYouDo: 'गति से पहले बिना त्रुटि के शुद्ध मात्रा और संयुक्ताक्षर लिखें',
    movesOnWhen: 'लगातार 5 शुद्ध पंक्तियाँ',
    samplePrompt: '',
  },
  {
    id: 'hi-weak-key-clinic',
    name: 'कमज़ोर कुंजी क्लिनिक (Weak-Key Clinic)',
    level: 'Intermediate',
    whatYouDo: 'कठिन संयुक्ताक्षर (क्ष, त्र, ज्ञ, श्र), रेफ और नुक्ता का अभ्यास करें',
    movesOnWhen: 'कठिन कुंजियों की त्रुटि आधी हो जाए',
    samplePrompt: 'कर्म धर्म कार्य प्रकाश क्रम क्षेत्र पत्र ज्ञान श्रम',
  },
  {
    id: 'hi-no-backspace',
    name: 'नो-बैकस्पेस ट्रेनर (No-Backspace)',
    level: 'Advanced',
    whatYouDo: 'Backspace, Delete और Arrow कुंजियाँ बंद रखकर परीक्षा अभ्यास करें',
    movesOnWhen: 'त्रुटियाँ परीक्षा सीमा के भीतर',
    samplePrompt: '',
  },
  {
    id: 'hi-numbers-symbols',
    name: 'अंक और विराम चिह्न (Numbers & Symbols)',
    level: 'Intermediate',
    whatYouDo: 'दिनांक, परिपत्र संख्या, पूर्ण विराम (।) और कोष्ठक का अभ्यास करें',
    movesOnWhen: '95% शुद्धता',
    samplePrompt: 'परिपत्र संख्या 48/2026 दिनांक 29/12/2026 — राशि रु. 14,500.00।',
  },
  {
    id: 'hi-copy-from-paper',
    name: 'पेपर से टाइपिंग (Copy from Paper)',
    level: 'Advanced',
    whatYouDo: 'बिना पंक्ति छोड़े या दोहराए लंबे हिंदी गद्यांश टाइप करें',
    movesOnWhen: 'कोई पंक्ति छूटे या दोहराई न जाए',
    samplePrompt: '',
  },
  {
    id: 'hi-stamina-builder',
    name: 'स्टैमिना बिल्डर (Stamina Builder)',
    level: 'Advanced',
    whatYouDo: '10, 15 और 30 मिनट के लंबे हिंदी गद्यांशों पर सहनशक्ति बढ़ाएँ',
    movesOnWhen: 'अंतिम तिहाई गति प्रारंभिक गति के 10% के भीतर',
    samplePrompt: '',
  },
];
