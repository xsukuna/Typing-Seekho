import Link from 'next/link';
import { LAUNCH_EXAM_PROFILES } from '@/lib/exam-profiles';
import { ArrowRight, CheckCircle2, ShieldCheck, Target } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-12">
      {/* Hero */}
      <section className="text-center">
        <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          Built for Government Job Aspirants · English & Hindi
        </span>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          Rehearse your typing test on a screen that behaves like the real one.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-400">
          Pick your exam, take a free diagnostic, train daily with a 45-day plan aimed at 40–50 WPM, and sit mocks under exact commission rules.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/simulator"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            Pick Your Exam & Start Mock <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            Explore 45-Day Course
          </Link>
        </div>
      </section>

      {/* Pick Your Exam */}
      <section>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Pick Your Exam
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Every profile enforces its own timer, editing-key rules, and mistake formula.
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LAUNCH_EXAM_PROFILES.map((profile) => (
            <div
              key={profile.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                    {profile.durationMinutes} min · {profile.languages.join(' / ').toUpperCase()}
                  </span>
                  <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    {profile.status === 'PROVISIONAL' ? 'Provisional' : 'Signed-off'}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                  {profile.name}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {profile.summaryRuleText}
                </p>
              </div>
              <Link
                href={`/simulator?exam=${profile.profileId}`}
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
              >
                Sit {profile.shortName} Mock <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Value Props */}
      <section className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <Target className="h-6 w-6 text-indigo-600" />
          <h3 className="mt-3 font-bold">Would I Have Passed?</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Clear Pass/Fail verdict for your category with exact margin, full/half mistakes, and drills.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <ShieldCheck className="h-6 w-6 text-emerald-600" />
          <h3 className="mt-3 font-bold">Strict Exam Mode</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            No live WPM, no colour highlights, and blocked Backspace/arrows where the exam blocks them.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <CheckCircle2 className="h-6 w-6 text-amber-600" />
          <h3 className="mt-3 font-bold">45-Day Structured Plan</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Aimed at 40–50 WPM (results vary with practice). Missed days never lock you out.
          </p>
        </div>
      </section>
    </div>
  );
}
