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
    activeFinger === f ? 'rgba(37, 99, 235, 0.14)' : 'transparent';

  return (
    <svg
      viewBox="0 0 640 280"
      className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-full w-full"
      aria-hidden="true"
    >
      {/* LEFT HAND — continuous realistic line-art matching reference */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer hand & wrist silhouette */}
        <path
          d="M 86 280
             C 96 244, 108 208, 114 176
             C 118 152, 126 118, 136 96
             C 142 84, 156 84, 160 98
             C 164 82, 180 78, 188 92
             C 194 74, 212 72, 218 90
             C 226 76, 244 80, 246 98
             C 248 118, 240 148, 234 166
             C 242 152, 254 140, 264 142
             C 272 144, 272 162, 264 184
             C 256 206, 246 226, 224 246
             L 196 280"
          stroke="#64748b"
          strokeWidth="1.5"
        />
        {/* Inner finger separation lines */}
        <path d="M 160 98 C 156 122, 150 144, 146 164" stroke="#64748b" strokeWidth="1.4" />
        <path d="M 188 92 C 184 118, 178 144, 172 166" stroke="#64748b" strokeWidth="1.4" />
        <path d="M 218 90 C 214 118, 206 146, 198 172" stroke="#64748b" strokeWidth="1.4" />

        {/* Active finger highlight overlays */}
        <path
          d="M 122 152 C 128 124, 134 102, 138 94 C 144 84, 156 86, 158 100 L 146 164"
          fill={fillFor('l-pinky')}
          stroke={strokeFor('l-pinky')}
          strokeWidth={widthFor('l-pinky')}
          opacity={activeFinger === 'l-pinky' ? 1 : 0}
        />
        <path
          d="M 146 164 L 160 98 C 164 82, 180 78, 188 92 L 172 166"
          fill={fillFor('l-ring')}
          stroke={strokeFor('l-ring')}
          strokeWidth={widthFor('l-ring')}
          opacity={activeFinger === 'l-ring' ? 1 : 0}
        />
        <path
          d="M 172 166 L 188 92 C 194 74, 212 72, 218 90 L 198 172"
          fill={fillFor('l-middle')}
          stroke={strokeFor('l-middle')}
          strokeWidth={widthFor('l-middle')}
          opacity={activeFinger === 'l-middle' ? 1 : 0}
        />
        <path
          d="M 198 172 L 218 90 C 226 76, 244 80, 246 98 C 248 118, 240 148, 232 170"
          fill={fillFor('l-index')}
          stroke={strokeFor('l-index')}
          strokeWidth={widthFor('l-index')}
          opacity={activeFinger === 'l-index' ? 1 : 0}
        />
      </g>

      {/* RIGHT HAND — mirrored continuous realistic line-art */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer hand & wrist silhouette */}
        <path
          d="M 554 280
             C 544 244, 532 208, 526 176
             C 522 152, 514 118, 504 96
             C 498 84, 484 84, 480 98
             C 476 82, 460 78, 452 92
             C 446 74, 428 72, 422 90
             C 414 76, 396 80, 394 98
             C 392 118, 400 148, 406 166
             C 398 152, 386 140, 376 142
             C 368 144, 368 162, 376 184
             C 384 206, 394 226, 416 246
             L 444 280"
          stroke="#64748b"
          strokeWidth="1.5"
        />
        {/* Inner finger separation lines */}
        <path d="M 480 98 C 484 122, 490 144, 494 164" stroke="#64748b" strokeWidth="1.4" />
        <path d="M 452 92 C 456 118, 462 144, 468 166" stroke="#64748b" strokeWidth="1.4" />
        <path d="M 422 90 C 426 118, 434 146, 442 172" stroke="#64748b" strokeWidth="1.4" />

        {/* Active finger highlight overlays */}
        <path
          d="M 442 172 L 422 90 C 414 76, 396 80, 394 98 C 392 118, 400 148, 408 170"
          fill={fillFor('r-index')}
          stroke={strokeFor('r-index')}
          strokeWidth={widthFor('r-index')}
          opacity={activeFinger === 'r-index' ? 1 : 0}
        />
        <path
          d="M 468 166 L 452 92 C 446 74, 428 72, 422 90 L 442 172"
          fill={fillFor('r-middle')}
          stroke={strokeFor('r-middle')}
          strokeWidth={widthFor('r-middle')}
          opacity={activeFinger === 'r-middle' ? 1 : 0}
        />
        <path
          d="M 494 164 L 480 98 C 476 82, 460 78, 452 92 L 468 166"
          fill={fillFor('r-ring')}
          stroke={strokeFor('r-ring')}
          strokeWidth={widthFor('r-ring')}
          opacity={activeFinger === 'r-ring' ? 1 : 0}
        />
        <path
          d="M 518 152 C 512 124, 506 102, 502 94 C 496 84, 484 86, 482 100 L 494 164"
          fill={fillFor('r-pinky')}
          stroke={strokeFor('r-pinky')}
          strokeWidth={widthFor('r-pinky')}
          opacity={activeFinger === 'r-pinky' ? 1 : 0}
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
