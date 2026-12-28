import Link from 'next/link';
import { listRecentAttempts } from '@/lib/store';
import { ArrowRight, Award, Flame, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const attempts = listRecentAttempts();

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Student Dashboard
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Today&apos;s 45-minute plan: 5m warm-up · 10m new skill · 10m weak keys · 15m timed run · 5m review
          </p>
        </div>
        <Link
          href="/learn"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Continue Day 1 <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
            <TrendingUp className="h-4 w-4 text-indigo-600" /> Readiness (Last 5 Mocks)
          </div>
          <p className="mt-2 text-2xl font-bold">Building Baseline</p>
          <p className="mt-1 text-xs text-slate-500">
            &ldquo;Ready&rdquo; = 4 of 5 unseen exam-mode mocks pass with 10% safety margin.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
            <Flame className="h-4 w-4 text-amber-500" /> Course Progress
          </div>
          <p className="mt-2 text-2xl font-bold">Phase 1 · Days 1–5</p>
          <p className="mt-1 text-xs text-slate-500">Exit gate: 10 WPM, 95% accuracy</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
            <Award className="h-4 w-4 text-emerald-600" /> Recent Mocks
          </div>
          <p className="mt-2 text-2xl font-bold">{attempts.length}</p>
          <p className="mt-1 text-xs text-slate-500">Recorded in this session</p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-bold">Recent Attempt History</h2>
        {attempts.length === 0 ? (
          <p className="text-sm text-slate-500">
            No mocks completed yet.{' '}
            <Link href="/simulator" className="font-semibold text-indigo-600 underline">
              Sit your first mock
            </Link>
            .
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800">
                <tr>
                  <th className="px-3 py-2">Exam</th>
                  <th className="px-3 py-2">Mode</th>
                  <th className="px-3 py-2">Net WPM</th>
                  <th className="px-3 py-2">Error %</th>
                  <th className="px-3 py-2">Verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {attempts.map((a) => (
                  <tr key={a.id}>
                    <td className="px-3 py-2 font-medium">{a.profileId}</td>
                    <td className="px-3 py-2 capitalize">{a.mode}</td>
                    <td className="px-3 py-2">{a.result?.netWpm ?? '—'}</td>
                    <td className="px-3 py-2">{a.result?.errorPercent ?? '—'}%</td>
                    <td className="px-3 py-2">
                      {a.result ? (
                        <span
                          className={`font-semibold ${
                            a.result.passed ? 'text-emerald-600' : 'text-red-600'
                          }`}
                        >
                          {a.result.passed ? 'PASS' : 'FAIL'}
                        </span>
                      ) : (
                        a.status
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
