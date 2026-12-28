'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { COURSE_PHASES, TRAINING_MODULES } from '@/lib/course-data';
import { CheckCircle2, EyeOff, Gauge, Play, ShieldCheck, Sparkles } from 'lucide-react';

const HINDI_LESSONS = [
  {
    id: 'hi-1',
    title: 'Mangal Home Row & Matras',
    prompt: 'कर सर हर पर मर नर तर वर बर घर दर',
    tip: 'Use Remington GAIL or InScript; keep fingers anchored on the home row.',
  },
  {
    id: 'hi-2',
    title: 'Hindi Governance & Clerical Words',
    prompt: 'भारत सरकार कार्यालय आवेदन पत्र प्रमाणपत्र छात्रवृत्ति पेंशन वितरण',
    tip: 'Focus on accurate matras (ि, ी, ु, ू) and anusvara (ं).',
  },
  {
    id: 'hi-3',
    title: 'Full Hindi Exam Paragraph',
    prompt:
      'भारत में डिजिटल सार्वजनिक सेवाओं के विस्तार ने आम नागरिकों के लिए सरकारी कार्यालयों के कामकाज को काफी सरल बना दिया है। नियमित अभ्यास से गति और शुद्धता दोनों बढ़ती हैं।',
    tip: 'Maintain steady rhythm; aim for 30+ WPM in Hindi with 95%+ accuracy.',
  },
];

const MASTERY_TIPS = [
  {
    icon: EyeOff,
    title: 'Stop Looking at the Keyboard',
    points: [
      'Feel the small raised bumps on F and J with your index fingers.',
      'Cover your hands with a light cloth for 5 minutes a day in Blind Keys mode.',
      'If you hit a wrong key, glance at the screen—never down at the keys.',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Avoid Mistakes & Half-Mistakes',
    points: [
      'Slow down by 10% on capital letters, numbers, and punctuation.',
      'Never rush the spacebar—extra spaces count as half-mistakes in SSC.',
      'Use Accuracy Gate to force clean lines before chasing higher WPM.',
    ],
  },
  {
    icon: Gauge,
    title: 'Build 45+ WPM in 30–45 Days',
    points: [
      'Read one word ahead while your fingers finish the current word.',
      'Type at a steady rhythm instead of fast bursts followed by pauses.',
      'Practice 45 minutes daily: 5m warm-up, 10m skill, 10m weak keys, 15m timed run, 5m review.',
    ],
  },
];

function parseCustomSeconds(val: string): number | null {
  const trimmed = val.trim().toLowerCase().replace('min', '').trim();
  if (/^\d+$/.test(trimmed)) {
    const m = parseInt(trimmed, 10);
    return m > 0 && m <= 60 ? m * 60 : null;
  }
  const match = trimmed.match(/^(\d{1,2}):(\d{1,2})$/);
  if (match) {
    const m = parseInt(match[1], 10);
    const s = parseInt(match[2], 10);
    if (s < 60 && m * 60 + s > 0 && m * 60 + s <= 3600) return m * 60 + s;
  }
  return null;
}

export default function LearnPage() {
  const router = useRouter();
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [durationSeconds, setDurationSeconds] = useState<number>(300);
  const [customDuration, setCustomDuration] = useState<string>('');

  function openSession(title: string, prompt: string, tip: string, lessonLang: 'en' | 'hi') {
    const params = new URLSearchParams({
      title,
      prompt,
      tip,
      lang: lessonLang,
      duration: String(durationSeconds),
    });
    router.push(`/learn/session?${params.toString()}`);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            45-Day Touch Typing Course (All Modules Open)
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Select your language and duration (5–20m or custom like 4:30), then click any lesson to open the dedicated typing screen.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" /> All 9 Phases & 11 Tools Unlocked
        </span>
      </div>

      {/* Language & Duration Selector */}
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase text-slate-500">Language:</span>
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              lang === 'en'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              lang === 'hi'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Hindi (हिंदी)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase text-slate-500">Duration:</span>
          {[5, 10, 15, 20].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setDurationSeconds(m * 60)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                durationSeconds === m * 60
                  ? 'bg-slate-900 text-white dark:bg-indigo-600'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {m} min
            </button>
          ))}
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={customDuration}
              onChange={(e) => setCustomDuration(e.target.value)}
              placeholder="Custom e.g. 4:30"
              className="w-32 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              type="button"
              onClick={() => {
                const secs = parseCustomSeconds(customDuration);
                if (secs) setDurationSeconds(secs);
              }}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Apply
            </button>
          </div>
        </div>
      </div>

      {/* Speed & Accuracy Mastery Tips */}
      <div>
        <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
          How to Type Faster & Avoid Mistakes
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {MASTERY_TIPS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <Icon className="h-5 w-5 text-indigo-600" />
                  {card.title}
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs text-slate-600 dark:text-slate-400">
                  {card.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hindi Lessons */}
      {lang === 'hi' && (
        <div>
          <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
            Hindi Typing Lessons (Mangal & Kruti Dev)
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {HINDI_LESSONS.map((hl) => (
              <div
                key={hl.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{hl.title}</h3>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{hl.tip}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openSession(hl.title, hl.prompt, hl.tip, 'hi')}
                  className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  <Play className="h-3.5 w-3.5" /> Open Hindi Session
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All 9 Phases (Basic to Advanced) */}
      <div>
        <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
          45-Day Curriculum (Basic → Advanced)
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COURSE_PHASES.map((phase) => (
            <div
              key={phase.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    Days {phase.days}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Open
                  </span>
                </div>
                <h3 className="mt-1.5 font-bold text-slate-900 dark:text-white">
                  {phase.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {phase.focus} · Gate: {phase.exitWpm} WPM, {phase.exitAccuracy}%
                </p>
              </div>
              <div className="mt-4 space-y-1.5">
                {phase.lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() =>
                      openSession(
                        `${phase.title} — ${lesson.title}`,
                        lesson.prompt,
                        phase.fingerTip,
                        'en'
                      )
                    }
                    className="flex w-full items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-left text-xs font-medium text-slate-800 hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-indigo-950"
                  >
                    <span>{lesson.title}</span>
                    <Play className="h-3 w-3 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All 11 Practical Training Tools */}
      <div>
        <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
          11 Practical Training Tools (All Open)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINING_MODULES.map((mod) => (
            <div
              key={mod.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 dark:text-white">{mod.name}</h3>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {mod.level}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {mod.whatYouDo}
                </p>
                <p className="mt-2 text-xs text-indigo-600 dark:text-indigo-400">
                  Goal: {mod.movesOnWhen}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  openSession(`${mod.name} (${mod.level})`, mod.samplePrompt, mod.whatYouDo, 'en')
                }
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
              >
                <Play className="h-3.5 w-3.5" /> Start {mod.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
