'use client';

import { useState } from 'react';
import { PASSAGES } from '@/lib/passages';
import Link from 'next/link';

const DURATIONS = ['30s', '45s', '1m', '2m', '3m', '5m', '10m', '15m', '20m', '30m', '60m'];

export default function PracticePage() {
  const [duration, setDuration] = useState('5m');
  const [lang, setLang] = useState<'all' | 'en' | 'hi'>('all');
  const [difficulty, setDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');

  const filtered = PASSAGES.filter(
    (p) =>
      (lang === 'all' || p.language === lang) &&
      (difficulty === 'all' || p.difficulty === difficulty)
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Practice Centre
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Free-form timed runs, custom durations, and passage filters. Scores here never count toward exam readiness.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <label className="mr-2 text-xs font-semibold uppercase text-slate-500">Duration</label>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            {DURATIONS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mr-2 text-xs font-semibold uppercase text-slate-500">Language</label>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as 'all' | 'en' | 'hi')}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All</option>
            <option value="en">English</option>
            <option value="hi">Hindi</option>
          </select>
        </div>
        <div>
          <label className="mr-2 text-xs font-semibold uppercase text-slate-500">Difficulty</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as 'all' | 'easy' | 'medium' | 'hard')}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="uppercase">{p.language} · {p.difficulty}</span>
                <span>{p.kdLength} KD</span>
              </div>
              <h3 className="mt-2 font-bold text-slate-900 dark:text-white">{p.title}</h3>
              <p className="mt-2 line-clamp-3 text-xs text-slate-600 dark:text-slate-400">
                {p.text}
              </p>
            </div>
            <Link
              href={`/simulator?exam=${p.examTags[0] ?? 'ssc-chsl-ldc'}`}
              className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-center text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Practise ({duration})
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
