'use client';

import { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';

type FingerId =
  | 'l-pinky'
  | 'l-ring'
  | 'l-middle'
  | 'l-index'
  | 'r-index'
  | 'r-middle'
  | 'r-ring'
  | 'r-pinky';

interface IntroSlide {
  prefix: string;
  highlightKey: string;
  suffix: string;
  activeFinger: FingerId;
  subtext: string;
}

const PHASE_1_SLIDES: IntroSlide[] = [
  {
    prefix: 'Type the',
    highlightKey: 'f',
    suffix: 'key using your left index finger.',
    activeFinger: 'l-index',
    subtext: 'Rest your left fingers on A S D F and right fingers on J K L ;. Feel the raised bump on F.',
  },
  {
    prefix: 'Type the',
    highlightKey: 'j',
    suffix: 'key using your right index finger.',
    activeFinger: 'r-index',
    subtext: 'Feel the raised bump on J with your right index finger. Keep both thumbs lightly over Space.',
  },
  {
    prefix: 'Type the',
    highlightKey: 'd',
    suffix: 'key using your left middle finger.',
    activeFinger: 'l-middle',
    subtext: 'Keep your other fingers resting lightly on the home row—never lift your whole hand.',
  },
  {
    prefix: 'Type the',
    highlightKey: 'k',
    suffix: 'key using your right middle finger.',
    activeFinger: 'r-middle',
    subtext: 'Tap lightly and return to the home row. Use your right thumb for Spacebar.',
  },
];

const PHASE_2_SLIDES: IntroSlide[] = [
  {
    prefix: 'Reach up to',
    highlightKey: 'e',
    suffix: 'using your left middle finger, then return to D.',
    activeFinger: 'l-middle',
    subtext: 'Move only the reaching finger upward, then bring it straight back to the home row.',
  },
  {
    prefix: 'Reach down to',
    highlightKey: 'c',
    suffix: 'using your left middle finger, then return to D.',
    activeFinger: 'l-middle',
    subtext: 'Keep your eyes on the screen—never look down at the keyboard.',
  },
  {
    prefix: 'Reach down to',
    highlightKey: 'm',
    suffix: 'using your right index finger, then return to J.',
    activeFinger: 'r-index',
    subtext: 'Accuracy above 95% first will naturally build your speed to 45+ WPM.',
  },
];

const KEYBOARD_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
];

function HandOverlaySVG({ activeFinger }: { activeFinger: FingerId }) {
  const strokeFor = (f: FingerId) => (activeFinger === f ? '#2563eb' : '#64748b');
  const widthFor = (f: FingerId) => (activeFinger === f ? 2.6 : 1.5);
  const fillFor = (f: FingerId) =>
    activeFinger === f ? 'rgba(37, 99, 235, 0.16)' : 'rgba(255, 255, 255, 0.18)';

  return (
    <svg
      viewBox="0 0 640 280"
      className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-full w-full"
      aria-hidden="true"
    >
      {/* LEFT HAND — organic anatomical outline */}
      <g>
        {/* Wrist & Palm */}
        <path
          d="M 102 280 C 106 245, 114 210, 118 182 C 120 165, 124 148, 128 138
             C 138 134, 152 134, 162 136
             C 174 132, 188 132, 198 135
             C 210 132, 224 133, 234 138
             C 246 144, 254 156, 258 172
             C 264 166, 278 162, 288 168
             C 298 175, 294 190, 280 202
             C 266 214, 258 228, 256 250
             L 254 280"
          fill="rgba(255, 255, 255, 0.22)"
          stroke="#64748b"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Left Pinky (A) */}
        <path
          d="M 128 140 C 126 116, 128 96, 136 93 C 144 91, 150 108, 150 136"
          fill={fillFor('l-pinky')}
          stroke={strokeFor('l-pinky')}
          strokeWidth={widthFor('l-pinky')}
          strokeLinecap="round"
        />

        {/* Left Ring (S) */}
        <path
          d="M 154 136 C 154 106, 158 80, 168 78 C 177 76, 182 102, 181 134"
          fill={fillFor('l-ring')}
          stroke={strokeFor('l-ring')}
          strokeWidth={widthFor('l-ring')}
          strokeLinecap="round"
        />

        {/* Left Middle (D) */}
        <path
          d="M 185 134 C 186 100, 192 70, 202 69 C 212 68, 216 98, 214 135"
          fill={fillFor('l-middle')}
          stroke={strokeFor('l-middle')}
          strokeWidth={widthFor('l-middle')}
          strokeLinecap="round"
        />

        {/* Left Index (F) */}
        <path
          d="M 218 136 C 221 104, 229 78, 239 79 C 249 80, 251 106, 246 140"
          fill={fillFor('l-index')}
          stroke={strokeFor('l-index')}
          strokeWidth={widthFor('l-index')}
          strokeLinecap="round"
        />
      </g>

      {/* RIGHT HAND — mirrored organic anatomical outline */}
      <g>
        {/* Wrist & Palm */}
        <path
          d="M 538 280 C 534 245, 526 210, 522 182 C 520 165, 516 148, 512 138
             C 502 134, 488 134, 478 136
             C 466 132, 452 132, 442 135
             C 430 132, 416 133, 406 138
             C 394 144, 386 156, 382 172
             C 376 166, 362 162, 352 168
             C 342 175, 346 190, 360 202
             C 374 214, 382 228, 384 250
             L 386 280"
          fill="rgba(255, 255, 255, 0.22)"
          stroke="#64748b"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right Index (J) */}
        <path
          d="M 422 136 C 419 104, 411 78, 401 79 C 391 80, 389 106, 394 140"
          fill={fillFor('r-index')}
          stroke={strokeFor('r-index')}
          strokeWidth={widthFor('r-index')}
          strokeLinecap="round"
        />

        {/* Right Middle (K) */}
        <path
          d="M 455 134 C 454 100, 448 70, 438 69 C 428 68, 424 98, 426 135"
          fill={fillFor('r-middle')}
          stroke={strokeFor('r-middle')}
          strokeWidth={widthFor('r-middle')}
          strokeLinecap="round"
        />

        {/* Right Ring (L) */}
        <path
          d="M 486 136 C 486 106, 482 80, 472 78 C 463 76, 458 102, 459 134"
          fill={fillFor('r-ring')}
          stroke={strokeFor('r-ring')}
          strokeWidth={widthFor('r-ring')}
          strokeLinecap="round"
        />

        {/* Right Pinky (;) */}
        <path
          d="M 512 140 C 514 116, 512 96, 504 93 C 496 91, 490 108, 490 136"
          fill={fillFor('r-pinky')}
          stroke={strokeFor('r-pinky')}
          strokeWidth={widthFor('r-pinky')}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function TypingIntroSlides({
  phase,
  onDone,
}: {
  phase: 1 | 2;
  onDone: () => void;
}) {
  const slides = phase === 1 ? PHASE_1_SLIDES : PHASE_2_SLIDES;
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const isLast = index === slides.length - 1;

  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
          Phase {phase} Finger Guide · Slide {index + 1} of {slides.length}
        </span>
        <button
          type="button"
          onClick={onDone}
          className="font-semibold text-slate-600 hover:text-indigo-600 dark:text-slate-300"
        >
          Skip →
        </button>
      </div>

      {/* Headline matching reference: "Type the [f] key using your left index finger." */}
      <div className="mt-6 text-center">
        <h2 className="flex flex-wrap items-center justify-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <span>{slide.prefix}</span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 font-mono text-lg font-bold text-white shadow-sm">
            {slide.highlightKey}
          </span>
          <span>{slide.suffix}</span>
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
          {slide.subtext}
        </p>
      </div>

      {/* Keyboard + Overlaid Transparent Hands */}
      <div className="relative mx-auto mt-6 max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 px-5 pt-6 pb-20 dark:border-slate-800 dark:bg-slate-950">
        <div className="space-y-2">
          {KEYBOARD_ROWS.map((row, rIdx) => (
            <div key={rIdx} className="flex justify-center gap-1.5">
              {row.map((key) => {
                const active = key === slide.highlightKey;
                const isHome = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'].includes(key);
                return (
                  <div
                    key={key}
                    className={`flex h-11 w-11 items-center justify-center rounded-lg border font-mono text-sm font-bold transition ${
                      active
                        ? 'border-blue-600 bg-blue-600 text-white shadow-md'
                        : isHome
                        ? 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        : 'border-slate-200 bg-white/70 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500'
                    }`}
                  >
                    {isHome || active ? key : ''}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <HandOverlaySVG activeFinger={slide.activeFinger} />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={onDone}
          className="text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400"
        >
          Skip →
        </button>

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
