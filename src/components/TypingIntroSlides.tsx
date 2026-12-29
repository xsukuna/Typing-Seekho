'use client';

import { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';

interface IntroSlide {
  headline: string;
  highlightKey: string;
  fingerLabel: string;
  subtext: string;
}

const PHASE_1_SLIDES: IntroSlide[] = [
  {
    headline: 'Place your fingers on the Home Row',
    highlightKey: 'f',
    fingerLabel: 'Left Index Finger → F (feel the raised bump)',
    subtext: 'Rest your left fingers on A S D F and right fingers on J K L ;. Keep your thumbs lightly over the Spacebar.',
  },
  {
    headline: 'Type the f key using your left index finger.',
    highlightKey: 'f',
    fingerLabel: 'Left Index Finger',
    subtext: 'Press F cleanly with a light tap, then let your finger relax right back onto F.',
  },
  {
    headline: 'Type the j key using your right index finger.',
    highlightKey: 'j',
    fingerLabel: 'Right Index Finger',
    subtext: 'Feel the bump on J with your right index finger. Never look down at the keyboard.',
  },
  {
    headline: 'Middle, Ring & Pinky fingers stay anchored',
    highlightKey: 'd',
    fingerLabel: 'D & K (Middle) · S & L (Ring) · A & ; (Pinky)',
    subtext: 'Each finger owns its column. Tap Space with your right thumb after every word.',
  },
];

const PHASE_2_SLIDES: IntroSlide[] = [
  {
    headline: 'Reach up to the Top Row, then return Home',
    highlightKey: 'e',
    fingerLabel: 'Left Middle Finger: D → E → D',
    subtext: 'Move only the reaching finger upward (e.g. D up to E, or K up to I), then immediately return it to the home row.',
  },
  {
    headline: 'Reach down to the Bottom Row, then return Home',
    highlightKey: 'c',
    fingerLabel: 'Left Middle Finger: D → C → D',
    subtext: 'Keep your other fingers resting lightly on A S D F and J K L ; so you never lose your place.',
  },
  {
    headline: 'Keep your eyes on the screen at all times',
    highlightKey: 'm',
    fingerLabel: 'Right Index Finger: J → M → J',
    subtext: 'Trust your finger memory. Accuracy above 95% first will naturally carry you to 45+ WPM.',
  },
];

const KEYBOARD_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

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

      <div className="mt-6 text-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          {slide.headline}
        </h2>
        <p className="mt-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
          {slide.fingerLabel}
        </p>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
          {slide.subtext}
        </p>
      </div>

      {/* Visual Keyboard Overlay */}
      <div className="mx-auto mt-8 max-w-2xl space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
        {KEYBOARD_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="flex justify-center gap-1.5">
            {row.map((key) => {
              const active = key === slide.highlightKey;
              const isHome = ['a', 's', 'd', 'f', 'j', 'k', 'l', ';'].includes(key);
              return (
                <div
                  key={key}
                  className={`flex h-11 w-11 items-center justify-center rounded-lg border font-mono text-sm font-bold uppercase transition ${
                    active
                      ? 'scale-110 border-indigo-600 bg-indigo-600 text-white shadow-md'
                      : isHome
                      ? 'border-indigo-300 bg-white text-slate-800 dark:border-indigo-800 dark:bg-slate-800 dark:text-slate-100'
                      : 'border-slate-200 bg-white/70 text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  {key}
                </div>
              );
            })}
          </div>
        ))}
        <div className="flex justify-center pt-1">
          <div className="flex h-10 w-64 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            SPACEBAR (Right Thumb)
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={onDone}
          className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Skip Guide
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
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Next <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
