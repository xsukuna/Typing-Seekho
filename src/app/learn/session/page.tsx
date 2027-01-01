'use client';

import { Suspense, useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { COURSE_PHASES } from '@/lib/course-data';
import { buildVariedSessionText } from '@/lib/content-library';
import {
  HINDI_LAYOUTS,
  HindiLayoutId,
  INSCRIPT_MAP,
  REMINGTON_GAIL_MAP,
} from '@/lib/hindi-layouts';
import { TypingIntroSlides } from '@/components/TypingIntroSlides';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Send,
  Shuffle,
} from 'lucide-react';

function parseCustomDuration(val: string): number | null {
  const trimmed = val.trim().toLowerCase().replace('min', '').trim();
  if (/^\d+$/.test(trimmed)) {
    const mins = parseInt(trimmed, 10);
    return mins > 0 && mins <= 60 ? mins * 60 : null;
  }
  const match = trimmed.match(/^(\d{1,2}):(\d{1,2})$/);
  if (match) {
    const m = parseInt(match[1], 10);
    const s = parseInt(match[2], 10);
    if (s < 60 && m * 60 + s > 0 && m * 60 + s <= 3600) {
      return m * 60 + s;
    }
  }
  return null;
}

function LearnSessionInner() {
  const sp = useSearchParams();
  const titleParam = sp.get('title') ?? `${COURSE_PHASES[0].title} — ${COURSE_PHASES[0].lessons[0].title}`;
  const promptParam = sp.get('prompt') ?? COURSE_PHASES[0].lessons[0].prompt;
  const tipParam = sp.get('tip') ?? COURSE_PHASES[0].fingerTip;
  const langParam = sp.get('lang') === 'hi' ? 'hi' : 'en';
  const layoutParam = (sp.get('layout') as HindiLayoutId) ?? 'mangal-remington-gail';
  const durParam = Number(sp.get('duration') ?? '300');
  const lessonKey = sp.get('key') ?? titleParam;

  const [totalSeconds, setTotalSeconds] = useState<number>(
    Number.isFinite(durParam) && durParam > 0 ? durParam : 300
  );
  const [customInput, setCustomInput] = useState('');
  const [customError, setCustomError] = useState('');
  const [hindiLayout, setHindiLayout] = useState<HindiLayoutId>(layoutParam);
  const [seed, setSeed] = useState<number>(0);

  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(totalSeconds);
  const [submitted, setSubmitted] = useState(false);

  const introPhase: 1 | 2 | null =
    titleParam.startsWith('Phase 1:') || titleParam.startsWith('M1:')
      ? 1
      : titleParam.startsWith('Phase 2:') || titleParam.startsWith('M2:')
      ? 2
      : null;
  const [showIntro, setShowIntro] = useState<boolean>(introPhase !== null);

  const activeCharRef = useRef<HTMLSpanElement | null>(null);

  const { text: prompt, articleTitles } = useMemo(
    () =>
      buildVariedSessionText({
        title: titleParam,
        basePrompt: promptParam,
        lang: langParam,
        totalSeconds,
        seed,
        lessonKey,
      }),
    [titleParam, promptParam, langParam, totalSeconds, seed, lessonKey]
  );

  // Auto-scroll the passage pane smoothly as the candidate types
  useEffect(() => {
    if (activeCharRef.current) {
      activeCharRef.current.scrollIntoView({
        block: 'center',
        behavior: 'smooth',
      });
    }
  }, [typed.length]);

  const handleSubmit = useCallback(() => {
    setSubmitted(true);
    try {
      const raw = localStorage.getItem('ts_completed_lessons');
      const arr: string[] = raw ? JSON.parse(raw) : [];
      if (!arr.includes(lessonKey)) {
        arr.push(lessonKey);
        localStorage.setItem('ts_completed_lessons', JSON.stringify(arr));
      }
    } catch {
      // ignore storage errors
    }
  }, [lessonKey]);

  useEffect(() => {
    if (!startedAt || paused || submitted) return;
    if (secondsLeft <= 0) {
      handleSubmit();
      return;
    }
    const t = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [startedAt, paused, secondsLeft, submitted, handleSubmit]);

  // Auto-submit when entire passage is completed
  useEffect(() => {
    if (!submitted && startedAt && typed.length >= prompt.length && prompt.length > 0) {
      handleSubmit();
    }
  }, [typed.length, prompt.length, startedAt, submitted, handleSubmit]);

  function resetWithDuration(secs: number, newSeed?: number) {
    setTotalSeconds(secs);
    setSecondsLeft(secs);
    setTyped('');
    setStartedAt(null);
    setPaused(false);
    setSubmitted(false);
    if (newSeed !== undefined) setSeed(newSeed);
  }

  function applyCustomDuration() {
    const parsed = parseCustomDuration(customInput);
    if (parsed) {
      setCustomError('');
      resetWithDuration(parsed);
    } else {
      setCustomError('Enter 1–60 or mm:ss (e.g. 4:30)');
    }
  }

  const editingBlocked = titleParam.toLowerCase().includes('no-backspace');

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (editingBlocked) {
      const blocked = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
      if (blocked.includes(e.key) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z')) {
        e.preventDefault();
        return;
      }
    }
    if ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x'].includes(e.key.toLowerCase())) {
      e.preventDefault();
      return;
    }
    if (
      langParam === 'hi' &&
      e.key.length === 1 &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      const keyMap =
        hindiLayout === 'mangal-inscript'
          ? INSCRIPT_MAP
          : hindiLayout === 'mangal-remington-gail' || hindiLayout === 'mangal-remington-cbi'
          ? REMINGTON_GAIL_MAP
          : null;
      const mapped = keyMap?.[e.key.toLowerCase()];
      if (mapped) {
        e.preventDefault();
        if (!startedAt) setStartedAt(Date.now());
        setTyped((prev) => prev + mapped);
      }
    }
  }

  let correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === prompt[i]) correctChars++;
  }
  const errorChars = Math.max(0, typed.length - correctChars);
  const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
  const elapsedSecs = Math.max(1, totalSeconds - secondsLeft);
  const elapsedMins = elapsedSecs / 60;
  const grossWpm = startedAt ? Math.round(typed.length / 5 / elapsedMins) : 0;
  const netWpm = startedAt ? Math.max(0, Math.round(correctChars / 5 / elapsedMins)) : 0;
  const progressPct = prompt.length > 0 ? Math.min(100, Math.round((typed.length / prompt.length) * 100)) : 0;

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  if (showIntro && introPhase !== null) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8">
        <TypingIntroSlides
          phase={introPhase}
          lessonKey={lessonKey}
          onDone={() => setShowIntro(false)}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" /> Back to 45-Day Course
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {[5, 10, 15, 20, 30].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => resetWithDuration(m * 60)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                totalSeconds === m * 60
                  ? 'bg-slate-900 text-white dark:bg-indigo-600'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {m}m
            </button>
          ))}
          <div className="flex items-center gap-1">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') applyCustomDuration();
              }}
              placeholder="e.g. 4:30"
              className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              type="button"
              onClick={applyCustomDuration}
              className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Set
            </button>
          </div>
          {langParam === 'hi' && (
            <select
              value={hindiLayout}
              onChange={(e) => setHindiLayout(e.target.value as HindiLayoutId)}
              className="rounded-lg border border-slate-300 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
            >
              {HINDI_LAYOUTS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {customError && (
        <p className="text-right text-xs font-medium text-red-600">{customError}</p>
      )}

      <div className="rounded-2xl border-2 border-indigo-500 bg-white p-6 shadow-md dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
              Dedicated Practice Session ({formatTime(totalSeconds)}) · {prompt.length.toLocaleString()} chars
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{titleParam}</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1 font-mono text-white">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              {formatTime(secondsLeft)}
            </span>
            <span className="text-indigo-600 dark:text-indigo-400">{netWpm} WPM</span>
            <span className={accuracy >= 95 ? 'text-emerald-600' : 'text-amber-600'}>
              {accuracy}%
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              disabled={!startedAt || submitted}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={() => resetWithDuration(totalSeconds, Math.floor(Math.random() * 1_000_000))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <Shuffle className="h-3.5 w-3.5" /> New Text
            </button>
            <button
              type="button"
              onClick={() => resetWithDuration(totalSeconds)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Restart
            </button>
            {introPhase !== null && (
              <button
                type="button"
                onClick={() => setShowIntro(true)}
                className="inline-flex items-center gap-1 rounded-lg border border-blue-300 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300"
              >
                Finger Guide
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full bg-indigo-600 transition-all duration-150"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <span>
            <strong>Tip:</strong> {tipParam}
            {editingBlocked && (
              <span className="ml-2 rounded bg-red-100 px-2 py-0.5 font-semibold text-red-700 dark:bg-red-950 dark:text-red-300">
                Editing Keys Blocked
              </span>
            )}
          </span>
          {articleTitles.length > 1 && (
            <span className="font-medium text-amber-800 dark:text-amber-300">
              {articleTitles.length} varied topics queued
            </span>
          )}
        </div>

        <div
          onCopy={(e) => e.preventDefault()}
          onCut={(e) => e.preventDefault()}
          onContextMenu={(e) => e.preventDefault()}
          className="mt-4 max-h-60 select-none overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-base leading-relaxed tracking-wide dark:border-slate-800 dark:bg-slate-950"
        >
          {prompt.split('').map((char, idx) => {
            const isCurrent = idx === typed.length;
            let cls = 'text-slate-400 dark:text-slate-500';
            if (idx < typed.length) {
              cls =
                typed[idx] === char
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300';
            } else if (isCurrent) {
              cls = 'bg-indigo-600 text-white rounded px-0.5';
            }
            return (
              <span
                key={idx}
                ref={isCurrent ? activeCharRef : undefined}
                className={cls}
              >
                {char}
              </span>
            );
          })}
        </div>

        <textarea
          rows={5}
          value={typed}
          disabled={submitted || paused}
          onChange={(e) => {
            if (!startedAt && e.target.value.length > 0) setStartedAt(Date.now());
            setTyped(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          onPaste={(e) => e.preventDefault()}
          onCopy={(e) => e.preventDefault()}
          onCut={(e) => e.preventDefault()}
          onDrop={(e) => e.preventDefault()}
          onContextMenu={(e) => e.preventDefault()}
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="off"
          placeholder={
            paused
              ? 'Session paused — click Resume to continue typing...'
              : 'Click here and start typing (timer begins automatically on first keystroke)...'
          }
          className="mt-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-base focus:border-indigo-500 focus:outline-none disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:disabled:bg-slate-900"
        />

        {!submitted ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-500">
              {typed.length.toLocaleString()} / {prompt.length.toLocaleString()} chars · {errorChars} errors · Auto-submits at 00:00 or completion
            </span>
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Send className="h-4 w-4" /> Submit Session
            </button>
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-emerald-950/40">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-lg font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-5 w-5" /> Session Submitted & Saved!
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    resetWithDuration(totalSeconds, Math.floor(Math.random() * 1_000_000))
                  }
                  className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  Practice Fresh Passage
                </button>
                <Link
                  href="/learn"
                  className="rounded-lg border border-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:text-emerald-200 dark:hover:bg-emerald-900"
                >
                  Choose Next Lesson
                </Link>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
              <div>
                <div className="text-xs text-slate-500">Net WPM</div>
                <div className="text-xl font-bold">{netWpm} WPM</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Gross WPM</div>
                <div className="text-xl font-bold">{grossWpm} WPM</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Accuracy</div>
                <div className="text-xl font-bold">{accuracy}%</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Characters / Errors</div>
                <div className="text-xl font-bold">
                  {typed.length} / {errorChars}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function LearnSessionPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-slate-500">
          Loading typing session...
        </div>
      }
    >
      <LearnSessionInner />
    </Suspense>
  );
}
