'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  COURSE_PHASES,
  HINDI_COURSE_PHASES,
  HINDI_TRAINING_MODULES,
  TRAINING_MODULES,
} from '@/lib/course-data';
import { HINDI_LAYOUTS, HindiLayoutId } from '@/lib/hindi-layouts';
import {
  CheckCircle2,
  Clock,
  EyeOff,
  Gauge,
  GraduationCap,
  Play,
  ShieldCheck,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';

const HINDI_LESSONS = [
  {
    id: 'hi-bridge-1',
    title: 'Day 1 Bridge: Remington -> Mangal Behaviour',
    prompt: 'कर सर हर रस यश सही कहा रहा हंस किया',
    tip: 'Learn how Unicode Mangal stores halant (्), matras, and word boundaries compared to legacy Kruti Dev.',
  },
  {
    id: 'hi-bridge-2',
    title: 'Day 2 Bridge: Short ि & Reph (र्) Order',
    prompt: 'दिन मिल रवि कवि कर्म धर्म कार्य सूर्य',
    tip: 'In Remington, type short ि BEFORE the consonant and Reph (Z) AFTER the consonant.',
  },
  {
    id: 'hi-bridge-3',
    title: 'Day 3 Bridge: Conjuncts & Placement Run',
    prompt: 'सत्य न्याय स्थान क्षेत्र पत्र ज्ञान श्रम प्रशासन',
    tip: 'Test full Kruti Dev -> Mangal fluency across halant, rakar, nukta, and official terms.',
  },
];

const MASTERY_TIPS_HI = [
  {
    icon: EyeOff,
    title: 'बिना कीबोर्ड देखे हिंदी टाइप करें',
    points: [
      'F और J कुंजियों पर बने उभार को अपनी तर्जनी उंगलियों से महसूस करें।',
      'InScript में ो े ् ि और Remington में ं े क ि पर उंगलियाँ टिकाएँ।',
      'यदि गलत कुंजी दब जाए तो स्क्रीन पर देखें—नीचे कीबोर्ड की ओर नहीं।',
      'प्रत्येक शब्द के बाद दाएँ अंगूठे से Space दबाएँ और उंगलियाँ होम रो पर लाएँ।',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'मात्रा और संयुक्ताक्षर की त्रुटियाँ रोकें',
    points: [
      'मिलती-जुलती मात्राओं (ि / ी, ु / ू, ं / ँ) पर गति 10% धीमी रखें।',
      'Remington GAIL/Kruti Dev में छोटी ि की मात्रा व्यंजन से पहले टाइप करें।',
      'संयुक्ताक्षर (क्ष, त्र, ज्ञ, श्र) को हलंत (्) से जोड़कर शांत लय में लिखें।',
      'दोहरी स्पेस या गलत पूर्ण विराम (।) से बचें—परीक्षा में आधे अंक कटते हैं।',
    ],
  },
  {
    icon: Gauge,
    title: '45 दिनों में 45 WPM हिंदी गति',
    points: [
      'पहले 95% शुद्धता पर ध्यान दें; साफ़ टाइपिंग से गति स्वतः 40–45 WPM पहुँचती है।',
      'रोज़ 60 मिनट अभ्यास: 10m कमज़ोर कुंजी, 20m नया पाठ, 15m टाइमर, 15m सुधार।',
      'एक शब्द आगे पढ़ते हुए वर्तमान शब्द टाइप करने की आदत डालें।',
      'M7–M8 में बिना बैकस्पेस (RRB NTPC नियम) के अभ्यास अवश्य करें।',
    ],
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
      'Say each letter silently as you press it in Week 1 to lock finger memory faster.',
      'Return every finger to the home row immediately after pressing any top or bottom key.',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Avoid Mistakes & Half-Mistakes',
    points: [
      'Slow down by 10% on capital letters, numbers, and punctuation.',
      'Never rush the spacebar—extra spaces count as half-mistakes in SSC.',
      'Use Accuracy Gate to force clean lines before chasing higher WPM.',
      'Use the opposite hand’s Shift key so your wrist never twists off the home row.',
      'Skip frantic Backspacing; in blocked exams like RRB NTPC, one clean word beats five hurried fixes.',
    ],
  },
  {
    icon: Gauge,
    title: 'Build 45+ WPM in 30–45 Days',
    points: [
      'Read one word ahead while your fingers finish the current word.',
      'Type at a steady rhythm instead of fast bursts followed by pauses.',
      'Practice 45 minutes daily: 5m warm-up, 10m skill, 10m weak keys, 15m timed run, 5m review.',
      'Sit upright with relaxed shoulders and light key taps to keep stamina strong for 15-min mocks.',
      'Review your top 3 missed words after every run and drill them before starting the next test.',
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
  const [hindiLayout, setHindiLayout] = useState<HindiLayoutId>('mangal-remington-gail');
  const [durationSeconds, setDurationSeconds] = useState<number>(600);
  const [customDuration, setCustomDuration] = useState<string>('');
  const [toolLevel, setToolLevel] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [guideTab, setGuideTab] = useState<'tips' | 'dos' | 'coaching'>('tips');
  const [completedKeys, setCompletedKeys] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('ts_completed_lessons');
      if (raw) setCompletedKeys(JSON.parse(raw));
      const savedLang = localStorage.getItem('ts_lang');
      if (savedLang === 'hi') setLang('hi');
    } catch {
      // ignore storage errors
    }
    const onLangChange = (e: Event) => {
      const detail = (e as CustomEvent<'en' | 'hi'>).detail;
      if (detail === 'en' || detail === 'hi') setLang(detail);
    };
    window.addEventListener('ts-lang-change', onLangChange);
    return () => window.removeEventListener('ts-lang-change', onLangChange);
  }, []);

  function openSession(
    title: string,
    prompt: string,
    tip: string,
    lessonLang: 'en' | 'hi',
    key?: string
  ) {
    const params = new URLSearchParams({
      title,
      prompt,
      tip,
      lang: lessonLang,
      layout: hindiLayout,
      duration: String(durationSeconds),
      key: key ?? title,
    });
    router.push(`/learn/session?${params.toString()}`);
  }

  const toolsSource = lang === 'hi' ? HINDI_TRAINING_MODULES : TRAINING_MODULES;
  const filteredTools = toolsSource.filter(
    (m) => toolLevel === 'All' || m.level === toolLevel
  );

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            45-Day Touch Typing Course
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Varied, non-repeating passages and structured drills from Home Row to 45+ WPM in English & Hindi.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="#typing-guide"
            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300"
          >
            <GraduationCap className="h-3.5 w-3.5" /> Tips & Do&apos;s / Don&apos;ts
          </a>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" /> {completedKeys.length} Completed
          </span>
        </div>
      </div>

      {/* Daily Routine Banner (English 45m / Hindi 60-90m per PRD) */}
      <div className="grid gap-3 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-emerald-50 p-5 sm:grid-cols-5 dark:border-indigo-900 dark:from-indigo-950/60 dark:via-slate-900 dark:to-emerald-950/30">
        {(lang === 'hi'
          ? [
              { min: '10 min', label: 'कमज़ोर कुंजियाँ', desc: 'कल की त्रुटियाँ' },
              { min: '15 min', label: 'नया कौशल', desc: 'होम/टॉप/मात्रा' },
              { min: '20 min', label: 'सिग्नेचर ड्रिल', desc: 'संयुक्ताक्षर लय' },
              { min: '15 min', label: 'टाइमर टेस्ट', desc: 'बिना गाइडेंस' },
              { min: '15 min', label: 'सुधार अभ्यास', desc: 'त्रुटि विश्लेषण' },
            ]
          : [
              { min: '5 min', label: 'Warm-up', desc: 'Home row flow' },
              { min: '10 min', label: 'New Skill', desc: 'Current phase' },
              { min: '10 min', label: 'Weak Keys', desc: 'Fix slip-ups' },
              { min: '15 min', label: 'Timed Run', desc: 'Varied essays' },
              { min: '5 min', label: 'Review', desc: 'Check errors' },
            ]
        ).map((step) => (
          <div key={step.label} className="rounded-xl bg-white/80 p-3 text-center shadow-sm dark:bg-slate-900/70">
            <div className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <Clock className="h-3 w-3" /> {step.min}
            </div>
            <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">{step.label}</div>
            <div className="text-[11px] text-slate-500">{step.desc}</div>
          </div>
        ))}
      </div>

      {/* Language & Duration Selector */}
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase text-slate-500">Language:</span>
          <button
            type="button"
            onClick={() => {
              setLang('en');
              localStorage.setItem('ts_lang', 'en');
              window.dispatchEvent(new CustomEvent('ts-lang-change', { detail: 'en' }));
            }}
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
            onClick={() => {
              setLang('hi');
              localStorage.setItem('ts_lang', 'hi');
              window.dispatchEvent(new CustomEvent('ts-lang-change', { detail: 'hi' }));
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              lang === 'hi'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Hindi (हिंदी)
          </button>
        </div>

        {lang === 'hi' && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase text-slate-500">Font / Layout:</span>
            <select
              value={hindiLayout}
              onChange={(e) => setHindiLayout(e.target.value as HindiLayoutId)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
            >
              {HINDI_LAYOUTS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase text-slate-500">Duration:</span>
          {[5, 10, 15, 20, 30].map((m) => (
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

      {/* Unified Touch Typing Guide (Tips, Do's & Don'ts, Coaching Roadmap) */}
      <div
        id="typing-guide"
        className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Touch Typing Guide &amp; Coaching Handbook
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Everything candidates and instructors need to reach 45+ WPM cleanly.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            {[
              { id: 'tips', label: 'Speed & Accuracy Tips' },
              { id: 'dos', label: "Do's & Don'ts" },
              { id: 'coaching', label: 'Coaching Roadmap' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGuideTab(tab.id as 'tips' | 'dos' | 'coaching')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  guideTab === tab.id
                    ? 'bg-white text-indigo-700 shadow-sm dark:bg-slate-950 dark:text-indigo-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          {guideTab === 'tips' && (
            <div className="grid gap-4 md:grid-cols-3">
              {(lang === 'hi' ? MASTERY_TIPS_HI : MASTERY_TIPS).map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                      <Icon className="h-4 w-4 text-indigo-600" />
                      {card.title}
                    </div>
                    <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs text-slate-600 dark:text-slate-300">
                      {card.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}

          {guideTab === 'dos' && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  <ThumbsUp className="h-4 w-4" /> Do&apos;s (Build Speed &amp; Accuracy)
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-emerald-950 dark:text-emerald-100">
                  <li>• Place left fingers on <strong>A S D F</strong> and right fingers on <strong>J K L ;</strong> (feel the bumps on F &amp; J).</li>
                  <li>• Sit upright with elbows at ~90°, wrists relaxed and hovering lightly above the desk.</li>
                  <li>• Return every finger back to the home row immediately after pressing a top or bottom row key.</li>
                  <li>• Use the opposite hand&apos;s <strong>Shift</strong> key for capital letters (left Shift for right-hand keys and vice versa).</li>
                  <li>• Aim for <strong>95–98% accuracy first</strong>; speed naturally climbs once errors drop.</li>
                  <li>• Practice at the same time daily for 30–45 minutes instead of long, exhausting sessions once a week.</li>
                </ul>
              </div>

              <div className="rounded-xl border border-red-200 bg-red-50/60 p-4 dark:border-red-900 dark:bg-red-950/30">
                <div className="flex items-center gap-2 text-sm font-bold text-red-800 dark:text-red-300">
                  <ThumbsDown className="h-4 w-4" /> Don&apos;ts (Habits That Cost Marks)
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-red-950 dark:text-red-100">
                  <li>• <strong>Never look down</strong> at the keyboard while typing—it resets your muscle memory.</li>
                  <li>• Don&apos;t use only two or three fingers (&ldquo;hunt and peck&rdquo;); it caps your speed around 25 WPM.</li>
                  <li>• Don&apos;t smash keys hard or tense your shoulders—light, quick taps prevent fatigue in 15-min exams.</li>
                  <li>• Don&apos;t rely on Backspace during practice; exams like RRB NTPC block all editing keys.</li>
                  <li>• Don&apos;t press Space twice or skip punctuation—SSC treats these as half-mistakes.</li>
                  <li>• Don&apos;t chase raw WPM during warm-up; always take the first 2 minutes steadily.</li>
                </ul>
              </div>
            </div>
          )}

          {guideTab === 'coaching' && (
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex items-center gap-2 text-sm font-bold text-indigo-700 dark:text-indigo-300">
                  <GraduationCap className="h-4 w-4" /> Week 1–2: Form First
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                  Prioritize finger zones and posture over speed. Cover keyboards lightly for 5 minutes daily so learners trust touch memory.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex items-center gap-2 text-sm font-bold text-indigo-700 dark:text-indigo-300">
                  <GraduationCap className="h-4 w-4" /> Week 3–4: Rhythm &amp; Errors
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                  Track each learner&apos;s top 3 recurring mistakes (omitted words, capitals, spacing) and assign Weak-Key Clinic drills.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex items-center gap-2 text-sm font-bold text-indigo-700 dark:text-indigo-300">
                  <GraduationCap className="h-4 w-4" /> Week 5–6: Exam Conditions
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                  Switch exclusively to strict Exam Mode (no live WPM, no highlights) so students stay calm under the real countdown clock.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3-Day Bridge for Kruti Dev <-> Mangal Typists */}
      {lang === 'hi' && (
        <div>
          <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
            3-Day Bridge: Kruti Dev ↔ Mangal ({HINDI_LAYOUTS.find((l) => l.id === hindiLayout)?.name})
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
                  onClick={() => openSession(hl.title, hl.prompt, hl.tip, 'hi', hl.id)}
                  className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  <Play className="h-3.5 w-3.5" /> Open Hindi Session
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Phases (Basic to Advanced) — switches dynamically between English & Hindi */}
      <div>
        <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
          {lang === 'hi'
            ? '45-Day Hindi Curriculum (M1 → M8 · Basic to 45 WPM)'
            : '45-Day Curriculum (Basic → Advanced)'}
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(lang === 'hi' ? HINDI_COURSE_PHASES : COURSE_PHASES).map((phase) => (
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
                {phase.lessons.map((lesson) => {
                  const done = completedKeys.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() =>
                        openSession(
                          `${phase.title} — ${lesson.title}`,
                          lesson.prompt,
                          phase.fingerTip,
                          lang,
                          lesson.id
                        )
                      }
                      className="flex w-full items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-left text-xs font-medium text-slate-800 hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-indigo-950"
                    >
                      <span className="flex items-center gap-1.5">
                        {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                        {lesson.title}
                      </span>
                      <Play className="h-3 w-3 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All 11 Practical Training Tools */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            11 Practical Training Tools
          </h2>
          <div className="flex gap-1.5">
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setToolLevel(lvl)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                  toolLevel === lvl
                    ? 'bg-slate-900 text-white dark:bg-indigo-600'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((mod) => (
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
                  openSession(
                    `${mod.name} (${mod.level})`,
                    mod.samplePrompt,
                    mod.whatYouDo,
                    lang,
                    `mod-${mod.id}`
                  )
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
