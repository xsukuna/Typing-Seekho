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
  const strokeFor = (f: FingerId) => (activeFinger === f ? '#2563eb' : '#94a3b8');
  const widthFor = (f: FingerId) => (activeFinger === f ? 3 : 1.6);
  const fillFor = (f: FingerId) =>
    activeFinger === f ? 'rgba(37, 99, 235, 0.14)' : 'rgba(255, 255, 255, 0.25)';

  return (
    <svg
      viewBox="0 0 640 260"
      className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-full w-full"
      aria-hidden="true"
    >
      {/* LEFT HAND */}
      <g>
        {/* Palm */}
        <path
          d="M 105 255 L 118 175 Q 120 155 135 150 L 245 148 Q 262 152 266 175 L 278 255"
          fill="rgba(255,255,255,0.22)"
          stroke="#94a3b8"
          strokeWidth="1.6"
        />
        {/* Left Pinky (A) */}
        <rect
          x="124"
          y="96"
          width="24"
          height="62"
          rx="12"
          fill={fillFor('l-pinky')}
          stroke={strokeFor('l-pinky')}
          strokeWidth={widthFor('l-pinky')}
        />
        {/* Left Ring (S) */}
        <rect
          x="156"
          y="78"
          width="25"
          height="78"
          rx="12"
          fill={fillFor('l-ring')}
          stroke={strokeFor('l-ring')}
          strokeWidth={widthFor('l-ring')}
        />
        {/* Left Middle (D) */}
        <rect
          x="189"
          y="70"
          width="26"
          height="84"
          rx="13"
          fill={fillFor('l-middle')}
          stroke={strokeFor('l-middle')}
          strokeWidth={widthFor('l-middle')}
        />
        {/* Left Index (F) */}
        <rect
          x="223"
          y="78"
          width="26"
          height="78"
          rx="13"
          fill={fillFor('l-index')}
          stroke={strokeFor('l-index')}
          strokeWidth={widthFor('l-index')}
        />
        {/* Left Thumb */}
        <path
          d="M 255 170 Q 285 176 296 196 Q 288 212 266 205"
          fill="rgba(255,255,255,0.22)"
          stroke="#94a3b8"
          strokeWidth="1.6"
        />
      </g>

      {/* RIGHT HAND */}
      <g>
        {/* Palm */}
        <path
          d="M 362 255 L 374 175 Q 378 152 395 148 L 505 150 Q 520 155 522 175 L 535 255"
          fill="rgba(255,255,255,0.22)"
          stroke="#94a3b8"
          strokeWidth="1.6"
        />
        {/* Right Thumb */}
        <path
          d="M 385 170 Q 355 176 344 196 Q 352 212 374 205"
          fill="rgba(255,255,255,0.22)"
          stroke="#94a3b8"
          strokeWidth="1.6"
        />
        {/* Right Index (J) */}
        <rect
          x="391"
          y="78"
          width="26"
          height="78"
          rx="13"
          fill={fillFor('r-index')}
          stroke={strokeFor('r-index')}
          strokeWidth={widthFor('r-index')}
        />
        {/* Right Middle (K) */}
        <rect
          x="425"
          y="70"
          width="26"
          height="84"
          rx="13"
          fill={fillFor('r-middle')}
          stroke={strokeFor('r-middle')}
          strokeWidth={widthFor('r-middle')}
        />
        {/* Right Ring (L) */}
        <rect
          x="459"
          y="78"
          width="25"
          height="78"
          rx="12"
          fill={fillFor('r-ring')}
          stroke={strokeFor('r-ring')}
          strokeWidth={widthFor('r-ring')}
        />
        {/* Right Pinky (;) */}
        <rect
          x="492"
          y="96"
          width="24"
          height="62"
          rx="12"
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
