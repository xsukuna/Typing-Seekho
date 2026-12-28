'use client';

import { Suspense, useEffect, useMemo, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { COURSE_PHASES, TRAINING_MODULES } from '@/lib/course-data';
import { HINDI_LAYOUTS, HindiLayoutId, REMINGTON_GAIL_MAP } from '@/lib/hindi-layouts';
import { ArrowLeft, CheckCircle2, Clock, RotateCcw, Send } from 'lucide-react';

function expandPromptForSeconds(base: string, totalSeconds: number): string {
  // 450 chars/min (~90 WPM) ensures even fast typists never run out of text
  const targetChars = Math.max(base.length, Math.round((totalSeconds / 60) * 450));
  const parts: string[] = [];
  let total = 0;
  while (total < targetChars) {
    parts.push(base);
    total += base.length + 1;
  }
  return parts.join(' ');
}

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
  const titleParam = sp.get('title') ?? 'Typing Practice Session';
  const promptParam = sp.get('prompt') ?? COURSE_PHASES[0].lessons[0].prompt;
  const tipParam = sp.get('tip') ?? COURSE_PHASES[0].fingerTip;
  const langParam = sp.get('lang') === 'hi' ? 'hi' : 'en';
  const durParam = Number(sp.get('duration') ?? '300');

  const [totalSeconds, setTotalSeconds] = useState<number>(
    Number.isFinite(durParam) && durParam > 0 ? durParam : 300
  );
  const [customInput, setCustomInput] = useState('');
  const [hindiLayout, setHindiLayout] = useState<HindiLayoutId>('mangal-remington-gail');
  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(totalSeconds);
  const [submitted, setSubmitted] = useState(false);

  const prompt = useMemo(
    () => expandPromptForSeconds(promptParam, totalSeconds),
    [promptParam, totalSeconds]
  );

  const handleSubmit = useCallback(() => {
    setSubmitted(true);
  }, []);

  useEffect(() => {
    if (!startedAt || submitted) return;
    if (secondsLeft <= 0) {
      handleSubmit();
      return;
    }
    const t = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [startedAt, secondsLeft, submitted, handleSubmit]);

  // Auto-submit when entire passage is completed
  useEffect(() => {
    if (!submitted && startedAt && typed.length >= prompt.length && prompt.length > 0) {
      handleSubmit();
    }
  }, [typed, prompt.length, startedAt, submitted, handleSubmit]);

  function resetWithDuration(secs: number) {
    setTotalSeconds(secs);
    setSecondsLeft(secs);
    setTyped('');
    setStartedAt(null);
    setSubmitted(false);
  }

  function applyCustomDuration() {
    const parsed = parseCustomDuration(customInput);
    if (parsed) {
      resetWithDuration(parsed);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (
      langParam === 'hi' &&
      hindiLayout === 'mangal-remington-gail' &&
      e.key.length === 1 &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      const mapped = REMINGTON_GAIL_MAP[e.key.toLowerCase()];
      if (mapped) {
        e.preventDefault();
        if (!startedAt) setStartedAt(Date.now());
        setTyped((prev) => prev + mapped);
      }
    }
  }

  const correctChars = typed.split('').filter((ch, i) => ch === prompt[i]).length;
  const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
  const elapsedSecs = Math.max(1, totalSeconds - secondsLeft);
  const wpm = startedAt ? Math.round(typed.length / 5 / (elapsedSecs / 60)) : 0;

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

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
          {[5, 10, 15, 20].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => resetWithDuration(m * 60)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                totalSeconds === m * 60
                  ? 'bg-slate-900 text-white dark:bg-indigo-600'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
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

      <div className="rounded-2xl border-2 border-indigo-500 bg-white p-6 shadow-md dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
              Dedicated Practice Session ({formatTime(totalSeconds)})
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{titleParam}</h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-semibold">
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1 font-mono text-white">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              {formatTime(secondsLeft)}
            </span>
            <span className="text-indigo-600 dark:text-indigo-400">{wpm} WPM</span>
            <span className={accuracy >= 95 ? 'text-emerald-600' : 'text-amber-600'}>
              {accuracy}% Accuracy
            </span>
            <button
              type="button"
              onClick={() => resetWithDuration(totalSeconds)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Restart
            </button>
          </div>
        </div>

        <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <strong>Tip:</strong> {tipParam}
        </p>

        <div className="mt-4 max-h-56 overflow-y-auto rounded-xl bg-slate-50 p-4 font-mono text-base leading-relaxed tracking-wide dark:bg-slate-950">
          {prompt.split('').map((char, idx) => {
            let cls = 'text-slate-400 dark:text-slate-500';
            if (idx < typed.length) {
              cls =
                typed[idx] === char
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300';
            } else if (idx === typed.length) {
              cls = 'bg-indigo-600 text-white rounded px-0.5';
            }
            return (
              <span key={idx} className={cls}>
                {char}
              </span>
            );
          })}
        </div>

        <textarea
          rows={5}
          value={typed}
          disabled={submitted}
          onChange={(e) => {
            if (!startedAt && e.target.value.length > 0) setStartedAt(Date.now());
            setTyped(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Click here and start typing..."
          className="mt-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-base focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
        />

        {!submitted ? (
          <div className="mt-4 flex justify-end">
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
            <div className="flex items-center gap-2 text-lg font-bold text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-5 w-5" /> Session Submitted!
            </div>
            <div className="mt-3 grid grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-xs text-slate-500">Speed</div>
                <div className="text-xl font-bold">{wpm} WPM</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Accuracy</div>
                <div className="text-xl font-bold">{accuracy}%</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Characters Typed</div>
                <div className="text-xl font-bold">{typed.length}</div>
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
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Loading typing session...</div>}>
      <LearnSessionInner />
    </Suspense>
  );
}
