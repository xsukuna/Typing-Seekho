'use client';

import { useMemo, useState } from 'react';
import { PASSAGES } from '@/lib/passages';
import { LAUNCH_EXAM_PROFILES } from '@/lib/exam-profiles';
import Link from 'next/link';
import { Search } from 'lucide-react';

const DURATIONS = ['30s', '45s', '1m', '2m', '3m', '5m', '10m', '15m', '20m', '30m', '60m'];
const PAGE_SIZE = 24;

export default function PracticePage() {
  const [duration, setDuration] = useState('5m');
  const [lang, setLang] = useState<'all' | 'en' | 'hi'>('all');
  const [difficulty, setDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [examFilter, setExamFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PASSAGES.filter(
      (p) =>
        (lang === 'all' || p.language === lang) &&
        (difficulty === 'all' || p.difficulty === difficulty) &&
        (examFilter === 'all' || p.examTags.includes(examFilter)) &&
        (!q || p.title.toLowerCase().includes(q) || p.topic.toLowerCase().includes(q))
    );
  }, [lang, difficulty, examFilter, query]);

  const visible = filtered.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Mock Studio
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Browse {PASSAGES.length} full-length English &amp; Hindi mock passages (5,000–8,000 KD). Scores here never count toward exam readiness.
          </p>
        </div>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          Showing {visible.length} of {filtered.length}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search passage title or topic..."
            className="w-full rounded-lg border border-slate-300 py-1.5 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
        <div>
          <label className="mr-1.5 text-xs font-semibold uppercase text-slate-500">Duration</label>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            {DURATIONS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mr-1.5 text-xs font-semibold uppercase text-slate-500">Language</label>
          <select
            value={lang}
            onChange={(e) => {
              setLang(e.target.value as 'all' | 'en' | 'hi');
              setVisibleCount(PAGE_SIZE);
            }}
            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All</option>
            <option value="en">English</option>
            <option value="hi">Hindi</option>
          </select>
        </div>
        <div>
          <label className="mr-1.5 text-xs font-semibold uppercase text-slate-500">Difficulty</label>
          <select
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value as 'all' | 'easy' | 'medium' | 'hard');
              setVisibleCount(PAGE_SIZE);
            }}
            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
        <div>
          <label className="mr-1.5 text-xs font-semibold uppercase text-slate-500">Exam</label>
          <select
            value={examFilter}
            onChange={(e) => {
              setExamFilter(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All Exams</option>
            {LAUNCH_EXAM_PROFILES.map((ex) => (
              <option key={ex.profileId} value={ex.profileId}>
                {ex.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          No passages match your filters. Try clearing your search or selecting All Exams.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => {
            const targetExam =
              examFilter !== 'all' ? examFilter : p.examTags[0] ?? 'ssc-chsl-ldc';
            const href = `/simulator?exam=${targetExam}&lang=${p.language}&duration=${duration}&passageId=${p.id}&mode=training`;
            return (
              <div
                key={p.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="uppercase">{p.language} · {p.difficulty}</span>
                    <span>{p.kdLength.toLocaleString()} KD</span>
                  </div>
                  <h3 className="mt-2 font-bold text-slate-900 dark:text-white">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-xs text-slate-600 dark:text-slate-400">
                    {p.text}
                  </p>
                </div>
                <Link
                  href={href}
                  className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-center text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  Practise ({duration})
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {visibleCount < filtered.length && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
          >
            Load More Passages ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
