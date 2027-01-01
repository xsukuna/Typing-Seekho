'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';

type FingerId =
  | 'l-pinky'
  | 'l-ring'
  | 'l-middle'
  | 'l-index'
  | 'l-thumb'
  | 'r-thumb'
  | 'r-index'
  | 'r-middle'
  | 'r-ring'
  | 'r-pinky';

interface IntroSlide {
  prefix: string;
  highlightKey: string;
  /** Physical QWERTY key to highlight on the keyboard overlay (defaults to highlightKey) */
  keyboardKey?: string;
  suffix: string;
  activeFinger: FingerId;
  /** Visual offset of the active fingertip so it lands directly on the target key */
  reachX?: number;
  reachY?: number;
  subtext: string;
}

const SLIDES_BY_LESSON: Record<string, IntroSlide[]> = {
  'p1-l1': [
    {
      prefix: 'Type the',
      highlightKey: 'f',
      suffix: 'key using your left index finger.',
      activeFinger: 'l-index',
      subtext: 'Feel the small raised bump on F with your left index finger while your other fingers rest lightly on A, S, D.',
    },
    {
      prefix: 'Type the',
      highlightKey: 'j',
      suffix: 'key using your right index finger.',
      activeFinger: 'r-index',
      subtext: 'Feel the raised bump on J with your right index finger while your other fingers rest on K, L, ;.',
    },
    {
      prefix: 'Tap the',
      highlightKey: 'space',
      suffix: 'bar using your right thumb.',
      activeFinger: 'r-thumb',
      subtext: 'Use a gentle downward tap with your right thumb after each word without lifting your wrists.',
    },
  ],
  'p1-l2': [
    {
      prefix: 'Type the',
      highlightKey: 'd',
      suffix: 'key using your left middle finger.',
      activeFinger: 'l-middle',
      subtext: 'Keep your left index anchored on F while your middle finger taps D cleanly.',
    },
    {
      prefix: 'Type the',
      highlightKey: 'k',
      suffix: 'key using your right middle finger.',
      activeFinger: 'r-middle',
      subtext: 'Keep your right index anchored on J while your middle finger taps K cleanly.',
    },
  ],
  'p1-l3': [
    {
      prefix: 'Type the',
      highlightKey: 's',
      suffix: 'key using your left ring finger.',
      activeFinger: 'l-ring',
      subtext: 'Tap S with your left ring finger without lifting your index or middle fingers off D and F.',
    },
    {
      prefix: 'Type the',
      highlightKey: 'l',
      suffix: 'key using your right ring finger.',
      activeFinger: 'r-ring',
      subtext: 'Tap L cleanly with your right ring finger and keep your eyes focused on the screen.',
    },
  ],
  'p1-l4': [
    {
      prefix: 'Type the',
      highlightKey: 'a',
      suffix: 'key using your left pinky finger.',
      activeFinger: 'l-pinky',
      subtext: 'Keep your left hand relaxed and press A with the tip of your left little finger.',
    },
    {
      prefix: 'Type the',
      highlightKey: ';',
      suffix: 'key using your right pinky finger.',
      activeFinger: 'r-pinky',
      subtext: 'Press semicolon (;) with your right little finger, keeping your index finger near J.',
    },
  ],
  'p1-l5': [
    {
      prefix: 'Reach right to',
      highlightKey: 'g',
      suffix: 'using your left index finger, then return to F.',
      activeFinger: 'l-index',
      reachX: 46,
      reachY: 0,
      subtext: 'Slide only your left index finger one key inward to G, tap it, and return right back to F.',
    },
    {
      prefix: 'Reach left to',
      highlightKey: 'h',
      suffix: 'using your right index finger, then return to J.',
      activeFinger: 'r-index',
      reachX: -46,
      reachY: 0,
      subtext: 'Slide only your right index finger inward to H, then bring it immediately back to the J bump.',
    },
    {
      prefix: 'Anchor back on',
      highlightKey: 'f',
      suffix: 'and J after every reach.',
      activeFinger: 'l-index',
      subtext: 'Returning to F and J after G and H keeps your whole hand aligned without looking down.',
    },
  ],
  'p2-l1': [
    {
      prefix: 'Reach up to',
      highlightKey: 'e',
      suffix: 'using your left middle finger, then return to D.',
      activeFinger: 'l-middle',
      reachX: -8,
      reachY: -44,
      subtext: 'Extend your left middle finger upward from D to E, then return it right back to D.',
    },
    {
      prefix: 'Reach up to',
      highlightKey: 'i',
      suffix: 'using your right middle finger, then return to K.',
      activeFinger: 'r-middle',
      reachX: -6,
      reachY: -44,
      subtext: 'Extend your right middle finger upward from K to I while J, L, ; stay relaxed on the home row.',
    },
    {
      prefix: 'Reach up to',
      highlightKey: 'r',
      suffix: 'using your left index finger, then return to F.',
      activeFinger: 'l-index',
      reachX: -8,
      reachY: -44,
      subtext: 'Reach up from F to R cleanly, tap once, and return to the F bump.',
    },
    {
      prefix: 'Reach up to',
      highlightKey: 'u',
      suffix: 'using your right index finger, then return to J.',
      activeFinger: 'r-index',
      reachX: -8,
      reachY: -44,
      subtext: 'Reach up from J to U cleanly and return straight to J.',
    },
  ],
  'p2-l2': [
    {
      prefix: 'Reach up to',
      highlightKey: 'q',
      suffix: 'using your left pinky finger, then return to A.',
      activeFinger: 'l-pinky',
      reachX: -10,
      reachY: -44,
      subtext: 'Left pinky handles Q (up from A); left ring finger handles W (up from S).',
    },
    {
      prefix: 'Reach up to',
      highlightKey: 't',
      suffix: 'using your left index finger, then return to F.',
      activeFinger: 'l-index',
      reachX: 38,
      reachY: -44,
      subtext: 'Left index stretches diagonally up-right to T, while right index reaches up-left to Y.',
    },
    {
      prefix: 'Reach up to',
      highlightKey: 'o',
      suffix: 'using your right ring finger, then return to L.',
      activeFinger: 'r-ring',
      reachX: -8,
      reachY: -44,
      subtext: 'Right ring finger taps O (up from L) and right pinky taps P (up from ;).',
    },
    {
      prefix: 'Reach up to',
      highlightKey: 'p',
      suffix: 'using your right pinky finger, then return to ;.',
      activeFinger: 'r-pinky',
      reachX: -10,
      reachY: -44,
      subtext: 'Always return your pinky to semicolon (;) so your right hand never drifts.',
    },
  ],
  'p2-l3': [
    {
      prefix: 'Reach down to',
      highlightKey: 'c',
      suffix: 'using your left middle finger, then return to D.',
      activeFinger: 'l-middle',
      reachX: 12,
      reachY: 42,
      subtext: 'Curl your left middle finger down-right from D to C while keeping F anchored.',
    },
    {
      prefix: 'Reach down to',
      highlightKey: 'm',
      suffix: 'using your right index finger, then return to J.',
      activeFinger: 'r-index',
      reachX: 16,
      reachY: 42,
      subtext: 'Curl your right index finger down-right from J to M, then return to J.',
    },
    {
      prefix: 'Reach down to',
      highlightKey: 'v',
      suffix: 'using your left index finger, then return to F.',
      activeFinger: 'l-index',
      reachX: 18,
      reachY: 42,
      subtext: 'Left index finger handles V (down from F), while right index handles N (down-left from J).',
    },
    {
      prefix: 'Reach down to',
      highlightKey: 'n',
      suffix: 'using your right index finger, then return to J.',
      activeFinger: 'r-index',
      reachX: -28,
      reachY: 42,
      subtext: 'Move only the index finger to N and return right back to the J bump.',
    },
  ],
  'p2-l4': [
    {
      prefix: 'Reach down to',
      highlightKey: 'z',
      suffix: 'using your left pinky finger, then return to A.',
      activeFinger: 'l-pinky',
      reachX: 12,
      reachY: 42,
      subtext: 'Left pinky reaches down to Z (from A); left ring finger reaches down to X (from S).',
    },
    {
      prefix: 'Reach down to',
      highlightKey: 'x',
      suffix: 'using your left ring finger, then return to S.',
      activeFinger: 'l-ring',
      reachX: 12,
      reachY: 42,
      subtext: 'Keep your wrist steady—curl just the ring finger downward to X.',
    },
    {
      prefix: 'Reach down to',
      highlightKey: 'b',
      suffix: 'using your left index finger, then return to F.',
      activeFinger: 'l-index',
      reachX: 54,
      reachY: 42,
      subtext: 'Left index stretches down-right to B, then returns to F before the next word.',
    },
  ],
  'p2-l5': [
    {
      prefix: 'Reach up to',
      highlightKey: 'e',
      suffix: 'and return smoothly to Home Row.',
      activeFinger: 'l-middle',
      reachX: -8,
      reachY: -44,
      subtext: 'Combined words mix top, home, and bottom rows—return to A S D F / J K L ; after each reach.',
    },
    {
      prefix: 'Reach down to',
      highlightKey: 'c',
      suffix: 'without looking at your hands.',
      activeFinger: 'l-middle',
      reachX: 12,
      reachY: 42,
      subtext: 'Trust the bumps on F and J whenever you transition from top row to bottom row.',
    },
    {
      prefix: 'Keep anchored on',
      highlightKey: 'f',
      suffix: 'and J to hit 15+ WPM cleanly.',
      activeFinger: 'l-index',
      subtext: 'Accuracy above 95% first will naturally build your rhythm across all three rows.',
    },
  ],
  'hi-m1-l1': [
    {
      prefix: 'Type',
      highlightKey: 'ि / ह',
      keyboardKey: 'f',
      suffix: 'using your left index finger (F bump).',
      activeFinger: 'l-index',
      subtext: 'Rest left fingers on ं े क ि (Remington) or ो े ् ि (InScript). Feel the bump on F.',
    },
    {
      prefix: 'Type',
      highlightKey: 'र / ी',
      keyboardKey: 'j',
      suffix: 'using your right index finger (J bump).',
      activeFinger: 'r-index',
      subtext: 'Rest right fingers on ी र ा स (Remington) or र क त च (InScript). Keep your eyes on the screen.',
    },
    {
      prefix: 'Tap',
      highlightKey: 'space',
      keyboardKey: 'space',
      suffix: 'with your right thumb after every Hindi word.',
      activeFinger: 'r-thumb',
      subtext: 'For short ि matra in Remington, type the matra BEFORE the consonant; the engine aligns both.',
    },
  ],
  'hi-m1-l1-inscript': [
    {
      prefix: 'Type',
      highlightKey: 'ि / प',
      keyboardKey: 'f',
      suffix: 'using your left index finger (F bump on InScript).',
      activeFinger: 'l-index',
      subtext: 'Rest left fingers on ो े ् ि (F = ि, G = ु). Feel the raised bump on F.',
    },
    {
      prefix: 'Type',
      highlightKey: 'र',
      keyboardKey: 'j',
      suffix: 'using your right index finger (J bump on InScript).',
      activeFinger: 'r-index',
      subtext: 'Rest right fingers on र क त च (J = र, H = प). Keep your eyes on the screen.',
    },
    {
      prefix: 'Tap',
      highlightKey: 'space',
      keyboardKey: 'space',
      suffix: 'with your right thumb after every Hindi word.',
      activeFinger: 'r-thumb',
      subtext: 'In InScript, consonants are typed BEFORE matras (e.g. प + ि = पि).',
    },
  ],
  'hi-m1-l2': [
    {
      prefix: 'Type',
      highlightKey: 'क',
      keyboardKey: 'd',
      suffix: 'using your left middle finger (D key).',
      activeFinger: 'l-middle',
      subtext: 'Keep your index finger anchored on the F bump while tapping D cleanly.',
    },
    {
      prefix: 'Type',
      highlightKey: 'ा / स',
      keyboardKey: 'k',
      suffix: 'using your right middle finger (K key).',
      activeFinger: 'r-middle',
      subtext: 'Right middle taps ा (K) and right ring taps स (L). Build 92%+ accuracy before speed.',
    },
  ],
  'hi-m1-l2-inscript': [
    {
      prefix: 'Type',
      highlightKey: '् / े',
      keyboardKey: 'd',
      suffix: 'using your left middle finger (D = ्, S = े on InScript).',
      activeFinger: 'l-middle',
      subtext: 'Keep your index finger anchored on F while tapping D or S cleanly.',
    },
    {
      prefix: 'Type',
      highlightKey: 'क / त',
      keyboardKey: 'k',
      suffix: 'using your right middle & ring fingers (K = क, L = त).',
      activeFinger: 'r-middle',
      subtext: 'Build clean muscle memory at 92%+ accuracy before pushing for speed.',
    },
  ],
  'hi-m1-l3': [
    {
      prefix: 'Anchor all 8 fingers on',
      highlightKey: 'f',
      keyboardKey: 'f',
      suffix: 'and J home keys for full Hindi home-row words.',
      activeFinger: 'l-index',
      subtext: 'Combine left & right home-row keys smoothly to type कर, सर, हर, रस, यश, सही, कहा, रहा without looking.',
    },
  ],
  'hi-m1-l3-inscript': [
    {
      prefix: 'Anchor all 8 fingers on',
      highlightKey: 'f',
      keyboardKey: 'f',
      suffix: 'and J home keys for InScript home-row words.',
      activeFinger: 'l-index',
      subtext: 'Combine left & right InScript home-row keys to type पर, कर, तर, चर, टर, कट, पक, रुक without looking.',
    },
  ],
  'hi-m2-l1': [
    {
      prefix: 'Reach up to',
      highlightKey: 'म',
      keyboardKey: 'e',
      suffix: 'using your left middle finger (E key), then return home.',
      activeFinger: 'l-middle',
      reachX: -8,
      reachY: -44,
      subtext: 'Extend only the reaching finger to the top row and snap back to the home row immediately.',
    },
    {
      prefix: 'Reach up to',
      highlightKey: 'न',
      keyboardKey: 'u',
      suffix: 'using your right index finger (U key).',
      activeFinger: 'r-index',
      reachX: -8,
      reachY: -44,
      subtext: 'Keep the rest of your hand relaxed on the home row.',
    },
  ],
  'hi-m2-l2': [
    {
      prefix: 'Practice Consonant + Matra pairs like',
      highlightKey: 'कि / की',
      keyboardKey: 'f',
      suffix: 'without pausing.',
      activeFinger: 'l-index',
      subtext: 'Watch lookalike pairs closely: ि vs ी and ु vs ू. Accuracy first builds 45 WPM cleanly.',
    },
  ],
  'hi-m2-l3': [
    {
      prefix: 'Combine Home & Top rows to type',
      highlightKey: 'कमल',
      keyboardKey: 'y',
      suffix: 'smoothly.',
      activeFinger: 'r-index',
      reachX: -8,
      reachY: -44,
      subtext: 'Return to the home bumps (F & J) after every top-row reach.',
    },
  ],
};

const KEYBOARD_ROWS = [
  { offset: 'pl-0', keys: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'] },
  { offset: 'pl-4', keys: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'] },
  { offset: 'pl-10', keys: ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'] },
];

const HOME_KEYS = new Set(['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';']);

function HandOverlaySVG({
  activeFinger,
  reachX = 0,
  reachY = 0,
}: {
  activeFinger: FingerId;
  reachX?: number;
  reachY?: number;
}) {
  const is = (f: FingerId) => activeFinger === f;
  const strokeFor = (f: FingerId) => (is(f) ? '#0284c7' : '#64748b');
  const widthFor = (f: FingerId) => (is(f) ? 2.8 : 1.45);
  const fillFor = (f: FingerId) => (is(f) ? 'rgba(14, 165, 233, 0.16)' : 'transparent');
  const transformFor = (f: FingerId) =>
    is(f) && (reachX !== 0 || reachY !== 0)
      ? `translate(${reachX * 0.65}px, ${reachY * 0.65}px)`
      : undefined;

  return (
    <svg
      viewBox="0 0 640 285"
      className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-full w-full"
      aria-hidden="true"
    >
      {/* LEFT HAND — continuous realistic line-art matching reference */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Wrist, outer pinky side, thumb & inner palm */}
        <path
          d="M 86 285
             C 96 248, 108 212, 114 178
             C 117 162, 120 144, 124 130"
          stroke="#64748b"
          strokeWidth="1.45"
        />
        <path
          d="M 234 166
             C 242 152, 254 140, 264 142
             C 272 144, 272 162, 264 184
             C 256 206, 246 228, 224 248
             L 196 285"
          stroke="#64748b"
          strokeWidth="1.45"
        />
        {/* Left Thumb highlight if active */}
        {is('l-thumb') && (
          <path
            d="M 234 166 C 242 152, 254 140, 264 142 C 272 144, 272 162, 264 184"
            fill="rgba(14, 165, 233, 0.16)"
            stroke="#0284c7"
            strokeWidth="2.8"
          />
        )}

        {/* Left Pinky (A) */}
        <path
          d="M 124 130 C 128 110, 134 96, 140 90 C 148 84, 158 86, 160 100 L 146 164"
          style={{ transform: transformFor('l-pinky'), transition: 'transform 220ms ease' }}
          fill={fillFor('l-pinky')}
          stroke={strokeFor('l-pinky')}
          strokeWidth={widthFor('l-pinky')}
        />

        {/* Left Ring (S) */}
        <path
          d="M 146 164 L 160 100 C 164 82, 180 78, 188 92 L 172 166"
          style={{ transform: transformFor('l-ring'), transition: 'transform 220ms ease' }}
          fill={fillFor('l-ring')}
          stroke={strokeFor('l-ring')}
          strokeWidth={widthFor('l-ring')}
        />

        {/* Left Middle (D) */}
        <path
          d="M 172 166 L 188 92 C 194 74, 212 72, 218 90 L 198 172"
          style={{ transform: transformFor('l-middle'), transition: 'transform 220ms ease' }}
          fill={fillFor('l-middle')}
          stroke={strokeFor('l-middle')}
          strokeWidth={widthFor('l-middle')}
        />

        {/* Left Index (F) */}
        <path
          d="M 198 172 L 218 90 C 226 76, 244 80, 246 98 C 248 118, 240 148, 232 170"
          style={{ transform: transformFor('l-index'), transition: 'transform 220ms ease' }}
          fill={fillFor('l-index')}
          stroke={strokeFor('l-index')}
          strokeWidth={widthFor('l-index')}
        />
      </g>

      {/* RIGHT HAND — mirrored continuous realistic line-art */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Wrist, outer pinky side, thumb & inner palm */}
        <path
          d="M 554 285
             C 544 248, 532 212, 526 178
             C 523 162, 520 144, 516 130"
          stroke="#64748b"
          strokeWidth="1.45"
        />
        <path
          d="M 406 166
             C 398 152, 386 140, 376 142
             C 368 144, 368 162, 376 184
             C 384 206, 394 228, 416 248
             L 444 285"
          stroke="#64748b"
          strokeWidth="1.45"
        />
        {/* Right Thumb highlight if active (Spacebar) */}
        {is('r-thumb') && (
          <path
            d="M 406 166 C 398 152, 386 140, 376 142 C 368 144, 368 162, 376 184 C 382 198, 388 212, 400 226"
            fill="rgba(14, 165, 233, 0.18)"
            stroke="#0284c7"
            strokeWidth="2.8"
          />
        )}

        {/* Right Index (J) */}
        <path
          d="M 442 172 L 422 90 C 414 76, 396 80, 394 98 C 392 118, 400 148, 408 170"
          style={{ transform: transformFor('r-index'), transition: 'transform 220ms ease' }}
          fill={fillFor('r-index')}
          stroke={strokeFor('r-index')}
          strokeWidth={widthFor('r-index')}
        />

        {/* Right Middle (K) */}
        <path
          d="M 468 166 L 452 92 C 446 74, 428 72, 422 90 L 442 172"
          style={{ transform: transformFor('r-middle'), transition: 'transform 220ms ease' }}
          fill={fillFor('r-middle')}
          stroke={strokeFor('r-middle')}
          strokeWidth={widthFor('r-middle')}
        />

        {/* Right Ring (L) */}
        <path
          d="M 494 164 L 480 100 C 476 82, 460 78, 452 92 L 468 166"
          style={{ transform: transformFor('r-ring'), transition: 'transform 220ms ease' }}
          fill={fillFor('r-ring')}
          stroke={strokeFor('r-ring')}
          strokeWidth={widthFor('r-ring')}
        />

        {/* Right Pinky (;) */}
        <path
          d="M 516 130 C 512 110, 506 96, 500 90 C 492 84, 482 86, 480 100 L 494 164"
          style={{ transform: transformFor('r-pinky'), transition: 'transform 220ms ease' }}
          fill={fillFor('r-pinky')}
          stroke={strokeFor('r-pinky')}
          strokeWidth={widthFor('r-pinky')}
        />
      </g>
    </svg>
  );
}

export function TypingIntroSlides({
  phase,
  lessonKey,
  hindiLayout,
  onDone,
}: {
  phase: 1 | 2;
  lessonKey: string;
  hindiLayout?: string;
  onDone: () => void;
}) {
  const defaultSlides = phase === 1 ? SLIDES_BY_LESSON['p1-l1'] : SLIDES_BY_LESSON['p2-l1'];
  const inscriptKey = `${lessonKey}-inscript`;
  const resolvedKey =
    hindiLayout === 'mangal-inscript' && SLIDES_BY_LESSON[inscriptKey]
      ? inscriptKey
      : lessonKey;
  const slides = SLIDES_BY_LESSON[resolvedKey] ?? defaultSlides;
  const [index, setIndex] = useState(0);
  const slide = slides[Math.min(index, slides.length - 1)];
  const isLast = index >= slides.length - 1;
  const targetKey = (slide.keyboardKey ?? slide.highlightKey).toLowerCase();

  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
          Phase {phase} Finger Guide · Slide {index + 1} of {slides.length}
        </span>
        <button
          type="button"
          onClick={onDone}
          className="font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300"
        >
          Skip →
        </button>
      </div>

      {/* Headline matching reference: "Type the [f] key using your left index finger." */}
      <div className="mt-6 text-center">
        <h2 className="flex flex-wrap items-center justify-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <span>{slide.prefix}</span>
          <span className="inline-flex min-w-[2.25rem] items-center justify-center rounded-lg bg-blue-600 px-2.5 py-1 font-mono text-lg font-bold text-white shadow-sm">
            {slide.highlightKey}
          </span>
          <span>{slide.suffix}</span>
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
          {slide.subtext}
        </p>
      </div>

      {/* Keyboard + Overlaid Transparent Hands */}
      <div className="relative mx-auto mt-6 max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-100/70 px-5 pt-6 pb-20 dark:border-slate-800 dark:bg-slate-950">
        <div className="space-y-1.5">
          {/* Subtle Number Row (like reference background keyboard) */}
          <div className="flex justify-center gap-1.5">
            {Array.from({ length: 11 }).map((_, i) => (
              <div
                key={i}
                className="h-9 w-10 rounded-md border border-slate-200/80 bg-white/50 dark:border-slate-800 dark:bg-slate-900/50"
              />
            ))}
          </div>

          {/* Letter Rows */}
          {KEYBOARD_ROWS.map((row, rIdx) => (
            <div key={rIdx} className={`flex justify-center gap-1.5 ${row.offset}`}>
              {row.keys.map((key) => {
                const active = key === targetKey;
                const isHome = HOME_KEYS.has(key);
                return (
                  <div
                    key={key}
                    className={`flex h-10 w-10 items-center justify-center rounded-md border font-mono text-sm font-semibold transition ${
                      active
                        ? 'border-blue-600 bg-blue-600 text-white shadow-md'
                        : isHome
                        ? 'border-slate-300 bg-white/80 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        : 'border-slate-200/80 bg-white/50 text-slate-400 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-500'
                    }`}
                  >
                    {isHome || active ? key : ''}
                  </div>
                );
              })}
            </div>
          ))}

          {/* Spacebar Row */}
          <div className="flex justify-center pt-0.5">
            <div
              className={`flex h-9 w-64 items-center justify-center rounded-md border font-mono text-xs font-semibold transition ${
                targetKey === 'space'
                  ? 'border-blue-600 bg-blue-600 text-white shadow-md'
                  : 'border-slate-200/80 bg-white/60 text-slate-400 dark:border-slate-800 dark:bg-slate-900/60'
              }`}
            >
              {targetKey === 'space' ? 'SPACE' : ''}
            </div>
          </div>
        </div>

        <HandOverlaySVG
          activeFinger={slide.activeFinger}
          reachX={slide.reachX}
          reachY={slide.reachY}
        />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {index > 0 && (
            <button
              type="button"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Prev
            </button>
          )}
          <button
            type="button"
            onClick={onDone}
            className="text-xs font-semibold text-slate-500 hover:text-blue-600 dark:text-slate-400"
          >
            Skip →
          </button>
        </div>

        {isLast ? (
          <button
            type="button"
            onClick={onDone}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Play className="h-4 w-4" /> Start Lesson
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIndex((i) => i + 1)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Next <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
