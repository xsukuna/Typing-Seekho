'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  CategoryCode,
  ExamProfileVersion,
  LAUNCH_EXAM_PROFILES,
} from '@/lib/exam-profiles';
import { HINDI_LAYOUTS, HindiLayoutId, applyHindiLayoutKey } from '@/lib/hindi-layouts';
import { scoreAttempt, ScoringResult } from '@/lib/scoring';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Printer,
  ShieldAlert,
  XCircle,
  Pause,
  Play,
} from 'lucide-react';

type SimStep = 'setup' | 'login' | 'keyboard' | 'instructions' | 'warmup' | 'test' | 'result';

export function ExamSimulator({
  initialProfileId,
  initialLanguage,
  initialMode,
  initialDurationMinutes,
  initialPassageId,
}: {
  initialProfileId?: string;
  initialLanguage?: 'en' | 'hi';
  initialMode?: 'exam' | 'training';
  initialDurationMinutes?: number;
  initialPassageId?: string;
}) {
  const [step, setStep] = useState<SimStep>('setup');
  const [profileId, setProfileId] = useState<string>(
    initialProfileId && LAUNCH_EXAM_PROFILES.some((p) => p.profileId === initialProfileId)
      ? initialProfileId
      : LAUNCH_EXAM_PROFILES[1].profileId
  );

  useEffect(() => {
    if (
      initialProfileId &&
      LAUNCH_EXAM_PROFILES.some((p) => p.profileId === initialProfileId)
    ) {
      setProfileId(initialProfileId);
      setStep('setup');
    }
  }, [initialProfileId]);
  const [category, setCategory] = useState<CategoryCode>('UR');
  const [language, setLanguage] = useState<'en' | 'hi'>(initialLanguage ?? 'en');
  const [hindiLayout, setHindiLayout] = useState<HindiLayoutId>('mangal-inscript');
  const [mode, setMode] = useState<'exam' | 'training'>(initialMode ?? 'exam');
  const [customMinutes, setCustomMinutes] = useState<number>(initialDurationMinutes ?? 5);
  const [selectedPassageId, setSelectedPassageId] = useState<string | undefined>(initialPassageId);

  useEffect(() => {
    if (initialLanguage) setLanguage(initialLanguage);
    if (initialMode) setMode(initialMode);
    if (initialDurationMinutes && initialDurationMinutes > 0) {
      setCustomMinutes(initialDurationMinutes);
    }
    setSelectedPassageId(initialPassageId);
  }, [initialLanguage, initialMode, initialDurationMinutes, initialPassageId]);

  const [candidateName, setCandidateName] = useState('Aarav Sharma');
  const [rollNumber, setRollNumber] = useState('TS-2026-4812');
  const [capsLockOn, setCapsLockOn] = useState(false);
  const [declarationAccepted, setDeclarationAccepted] = useState(false);

  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [startedAt, setStartedAt] = useState<string | null>(null);
  const [passageText, setPassageText] = useState<string>('');
  const [typedText, setTypedText] = useState<string>('');
  const [warmupText, setWarmupText] = useState<string>('');
  const [secondsLeft, setSecondsLeft] = useState<number>(600);
  const [paused, setPaused] = useState(false);
  const [fontSize, setFontSize] = useState<number>(16);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ScoringResult | null>(null);

  const seqRef = useRef(0);
  const typedRef = useRef('');
  typedRef.current = typedText;

  const profile: ExamProfileVersion =
    LAUNCH_EXAM_PROFILES.find((p) => p.profileId === profileId) ??
    LAUNCH_EXAM_PROFILES[0];

  const editingBlocked = mode === 'exam' && !profile.editingKeysAllowed;

  // Detect Caps Lock during keyboard check
  useEffect(() => {
    if (step !== 'keyboard') return;
    const onKey = (e: KeyboardEvent) => {
      setCapsLockOn(e.getModifierState('CapsLock'));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  const computeLocalFallbackResult = useCallback((): ScoringResult => {
    const catRule = profile.passRulesByCategory[category];
    const minWpm = language === 'hi' ? catRule.minWpmHi : catRule.minWpmEn;
    const totalSecs = (mode === 'training' ? customMinutes : profile.durationMinutes) * 60;
    const elapsedSecs = Math.max(1, totalSecs - secondsLeft);
    const durationForScoring =
      mode === 'exam' ? profile.durationMinutes : Math.max(elapsedSecs / 60, 0.05);

    return scoreAttempt(passageText, typedRef.current, {
      scheme: mode === 'training' ? 'PRACTICE' : profile.scheme,
      durationMinutes: durationForScoring,
      language,
      baseWords:
        language === 'hi'
          ? profile.baseWordsHi ?? profile.baseWords
          : profile.baseWords,
      passRules:
        mode === 'exam'
          ? {
              minWpm,
              maxErrorPercent: catRule.maxErrorPercent,
              minKd: catRule.minKd,
            }
          : undefined,
    });
  }, [profile, category, language, mode, customMinutes, secondsLeft, passageText]);

  const handleSubmitTest = useCallback(async () => {
    if (!attemptId || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/attempts/${attemptId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          finalText: typedRef.current,
          profileId: profile.profileId,
          category,
          language,
          mode,
          passageText,
          startedAt,
          customDurationMinutes: mode === 'training' ? customMinutes : undefined,
          candidateName,
          rollNumber,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.result) {
          setResult(data.result);
          setStep('result');
          return;
        }
      }
      // Fallback to local scoring if serverless instance lost in-memory state
      setResult(computeLocalFallbackResult());
      setStep('result');
    } catch {
      setResult(computeLocalFallbackResult());
      setStep('result');
    } finally {
      setSubmitting(false);
    }
  }, [
    attemptId,
    submitting,
    profile.profileId,
    category,
    language,
    mode,
    passageText,
    startedAt,
    customMinutes,
    candidateName,
    rollNumber,
    computeLocalFallbackResult,
  ]);

  // Countdown timer
  useEffect(() => {
    if (step !== 'test' || paused) return;
    if (secondsLeft <= 0) {
      handleSubmitTest();
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [step, paused, secondsLeft, handleSubmitTest]);

  // 5-second keystroke chunk sync
  useEffect(() => {
    if (step !== 'test' || !attemptId) return;
    const syncTimer = setInterval(() => {
      seqRef.current += 1;
      fetch(`/api/attempts/${attemptId}/keystrokes`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ seq: seqRef.current, text: typedRef.current }),
      }).catch(() => {});
    }, 5000);
    return () => clearInterval(syncTimer);
  }, [step, attemptId]);

  async function startExamAttempt() {
    const res = await fetch('/api/attempts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        candidateName,
        rollNumber,
        profileId: profile.profileId,
        category,
        language,
        mode,
        customDurationMinutes: mode === 'training' ? customMinutes : undefined,
        passageId: selectedPassageId,
      }),
    });
    const data = await res.json();
    if (data.attempt) {
      setAttemptId(data.attempt.id);
      setStartedAt(data.attempt.startedAt);
      setPassageText(data.attempt.passageText);
      setTypedText('');
      seqRef.current = 0;
      const mins = mode === 'training' ? customMinutes : profile.durationMinutes;
      setSecondsLeft(Math.max(10, Math.round(mins * 60)));
      setPaused(false);
      setStep('test');
    }
  }

  function handleTypingKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (editingBlocked) {
      const blockedKeys = [
        'Backspace',
        'Delete',
        'ArrowLeft',
        'ArrowRight',
        'ArrowUp',
        'ArrowDown',
        'Home',
        'End',
      ];
      if (blockedKeys.includes(e.key) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z')) {
        e.preventDefault();
        return;
      }
    }
    if ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x', 'a'].includes(e.key.toLowerCase())) {
      e.preventDefault();
      return;
    }

    // In-browser Hindi key mapping for all 5 layouts (InScript, Remington GAIL/CBI, Kruti Dev 010, DevLys 010)
    if (
      language === 'hi' &&
      e.key.length === 1 &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      const next = applyHindiLayoutKey(typedText, e.key, hindiLayout);
      if (next !== null) {
        e.preventDefault();
        setTypedText(next);
      }
    }
  }

  function keepCursorAtEnd(e: React.SyntheticEvent<HTMLTextAreaElement>) {
    if (!editingBlocked) return;
    const el = e.currentTarget;
    const len = el.value.length;
    if (el.selectionStart !== len || el.selectionEnd !== len) {
      el.setSelectionRange(len, len);
    }
  }

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Live training stats (ONLY shown in training mode)
  const totalDurationSecs = (mode === 'training' ? customMinutes : profile.durationMinutes) * 60;
  const elapsedMins = Math.max((totalDurationSecs - secondsLeft) / 60, 0.05);
  const liveWpm = Math.round(typedText.length / 5 / elapsedMins);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {step === 'setup' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                Exam Simulator Setup
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Configure your exam profile, category, language, and mode.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              {profile.status === 'PROVISIONAL' ? 'Provisional Profile' : 'Signed-off'}
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Exam & Post
              </label>
              <select
                value={profileId}
                onChange={(e) => {
                  const next = LAUNCH_EXAM_PROFILES.find((p) => p.profileId === e.target.value);
                  setProfileId(e.target.value);
                  if (next && !next.languages.includes(language)) {
                    setLanguage(next.languages[0]);
                  }
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                {LAUNCH_EXAM_PROFILES.map((p) => (
                  <option key={p.profileId} value={p.profileId}>
                    {p.name} ({p.durationMinutes} min)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryCode)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="UR">UR (Unreserved)</option>
                <option value="OBC_EWS">OBC / EWS</option>
                <option value="OTHERS">SC / ST / PwBD / Others</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'en' | 'hi')}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                {profile.languages.includes('en') && <option value="en">English</option>}
                {profile.languages.includes('hi') && <option value="hi">Hindi</option>}
              </select>
            </div>

            {language === 'hi' && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Hindi Keyboard Layout
                </label>
                <select
                  value={hindiLayout}
                  onChange={(e) => setHindiLayout(e.target.value as HindiLayoutId)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                >
                  {HINDI_LAYOUTS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} — {l.scriptType}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Simulator Mode
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMode('exam')}
                  className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium ${
                    mode === 'exam'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  Exam Mode (Strict)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('training')}
                  className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium ${
                    mode === 'training'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  Training Mode
                </button>
              </div>
            </div>

            {mode === 'training' && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Custom Duration (minutes)
                </label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={customMinutes}
                  onChange={(e) => setCustomMinutes(Number(e.target.value) || 5)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            )}
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
            <p className="font-semibold text-slate-900 dark:text-white">{profile.post}</p>
            <p className="mt-1">{profile.summaryRuleText}</p>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => setStep('login')}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Continue to Mock Login
            </button>
          </div>
        </div>
      )}

      {step === 'login' && (
        <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Candidate Mock Login</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Enter a practice roll number and name for the exam header.
          </p>
          <div className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Candidate Name</label>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Practice Roll Number</label>
              <input
                type="text"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>
          <div className="mt-6 flex justify-between">
            <button
              type="button"
              onClick={() => setStep('setup')}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium dark:border-slate-700"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep('keyboard')}
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Next: Keyboard Check
            </button>
          </div>
        </div>
      )}

      {step === 'keyboard' && (
        <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Keyboard Check</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Press any key to verify Caps Lock is OFF and your physical keyboard is ready.
          </p>
          <div className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-800/60">
            <div className="flex justify-between">
              <span>Language / Layout:</span>
              <span className="font-semibold">
                {language === 'en' ? 'English (US/IN)' : HINDI_LAYOUTS.find((l) => l.id === hindiLayout)?.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Caps Lock Status:</span>
              <span className={`font-semibold ${capsLockOn ? 'text-red-600' : 'text-emerald-600'}`}>
                {capsLockOn ? 'ON (Turn off before starting)' : 'OFF (Ready)'}
              </span>
            </div>
          </div>
          <input
            type="text"
            placeholder="Type a few test characters here..."
            className="mt-4 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
          />
          <div className="mt-6 flex justify-between">
            <button
              type="button"
              onClick={() => setStep('login')}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium dark:border-slate-700"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep('instructions')}
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Next: Instructions
            </button>
          </div>
        </div>
      )}

      {step === 'instructions' && (
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Exam Instructions — {profile.name}
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
            <li>Duration: {mode === 'training' ? customMinutes : profile.durationMinutes} minutes.</li>
            <li>
              Editing keys (Backspace, Delete, Arrow keys):{' '}
              <strong>{editingBlocked ? 'BLOCKED' : 'Allowed'}</strong>.
            </li>
            <li>
              Live feedback:{' '}
              <strong>
                {mode === 'exam' ? 'Disabled (no WPM, accuracy, or colour highlights)' : 'Enabled (Training Mode)'}
              </strong>
              .
            </li>
            <li>Copy, paste, cut, drag-and-drop, and right-click are disabled.</li>
            <li>The test auto-submits when the countdown reaches 00:00.</li>
          </ul>
          <label className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200">
            <input
              type="checkbox"
              checked={declarationAccepted}
              onChange={(e) => setDeclarationAccepted(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            I have read and understood the instructions.
          </label>
          <div className="mt-6 flex justify-between">
            <button
              type="button"
              onClick={() => setStep('keyboard')}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium dark:border-slate-700"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!declarationAccepted}
              onClick={() => {
                if (profile.hasWarmupPassage && mode === 'exam') {
                  setStep('warmup');
                } else {
                  startExamAttempt();
                }
              }}
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {profile.hasWarmupPassage && mode === 'exam' ? 'Proceed to Warm-up' : 'Start Test'}
            </button>
          </div>
        </div>
      )}

      {step === 'warmup' && (
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Warm-up Passage (Not Scored)
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Type a few lines to settle your fingers before the real timer starts.
          </p>
          <div className="mt-4 rounded-lg bg-slate-100 p-4 font-mono text-sm dark:bg-slate-800">
            The quick brown fox jumps over the lazy dog. Typing Seekho prepares you for government skill tests.
          </div>
          <textarea
            rows={4}
            value={warmupText}
            onChange={(e) => setWarmupText(e.target.value)}
            placeholder="Start typing here..."
            className="mt-3 w-full rounded-lg border border-slate-300 p-3 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
          />
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={startExamAttempt}
              className="rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Start Official Test Timer
            </button>
          </div>
        </div>
      )}

      {step === 'test' && (
        <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700 dark:bg-slate-900">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-100 px-4 py-3 dark:border-slate-800 dark:bg-slate-800">
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-900 dark:text-white">{profile.name}</span>
              {profile.status === 'PROVISIONAL' && (
                <span className="rounded bg-amber-200 px-2 py-0.5 text-xs font-semibold text-amber-900">
                  Provisional
                </span>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-700 dark:text-slate-300">
              <span>{candidateName} ({rollNumber})</span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1 font-mono text-base font-bold text-white dark:bg-slate-950">
                <Clock className="h-4 w-4 text-amber-400" />
                {formatTime(secondsLeft)}
              </span>
            </div>
          </div>

          {/* Controls (Font size if allowed; Pause/Live WPM only in Training mode) */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-2 text-xs dark:border-slate-800">
            <div className="flex items-center gap-3">
              {profile.allowFontSizeControl && (
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500">Font:</span>
                  <button
                    type="button"
                    onClick={() => setFontSize((f) => Math.max(12, f - 2))}
                    className="rounded border px-2 py-0.5"
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontSize((f) => Math.min(24, f + 2))}
                    className="rounded border px-2 py-0.5"
                  >
                    A+
                  </button>
                </div>
              )}
              {editingBlocked && (
                <span className="inline-flex items-center gap-1 text-red-600 font-medium">
                  <ShieldAlert className="h-3.5 w-3.5" /> Editing Keys Blocked
                </span>
              )}
            </div>

            {mode === 'training' && (
              <div className="flex items-center gap-3">
                <span className="font-semibold text-indigo-600">Live: ~{liveWpm} WPM</span>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1 rounded border px-2.5 py-1 font-medium"
                >
                  {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                  {paused ? 'Resume' : 'Pause'}
                </button>
              </div>
            )}
          </div>

          {/* Upper Half: Passage Pane or Printed Passage Mode */}
          {profile.printedPassageMode ? (
            <div className="border-b border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-800/40">
              <div className="flex items-center justify-between">
                <p className="text-slate-700 dark:text-slate-300">
                  <strong>Printed Passage Mode (Delhi Police HCM):</strong> Use your printed sheet, or print this passage.
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                >
                  <Printer className="h-3.5 w-3.5" /> Print Passage
                </button>
              </div>
            </div>
          ) : (
            <div
              style={{ fontSize: `${fontSize}px` }}
              onCopy={(e) => e.preventDefault()}
              onContextMenu={(e) => e.preventDefault()}
              className="h-56 select-none overflow-y-auto border-b border-slate-200 bg-slate-50 p-5 font-mono leading-relaxed text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            >
              {passageText}
            </div>
          )}

          {/* Lower Half: Typing Box */}
          <div className="p-4">
            <textarea
              rows={8}
              value={typedText}
              disabled={paused}
              onChange={(e) => setTypedText(e.target.value)}
              onKeyDown={handleTypingKeyDown}
              onClick={keepCursorAtEnd}
              onSelect={keepCursorAtEnd}
              onPaste={(e) => e.preventDefault()}
              onCopy={(e) => e.preventDefault()}
              onCut={(e) => e.preventDefault()}
              onDrop={(e) => e.preventDefault()}
              onContextMenu={(e) => e.preventDefault()}
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="off"
              autoComplete="off"
              placeholder="Begin typing the passage here..."
              style={{ fontSize: `${fontSize}px` }}
              className="w-full resize-none rounded-lg border border-slate-300 bg-white p-4 font-mono leading-relaxed text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmitTest}
                className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                {submitting ? 'Scoring...' : 'Submit Test'}
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 'result' && result && (
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-3">
              {result.passed ? (
                <CheckCircle2 className="h-9 w-9 text-emerald-600" />
              ) : (
                <XCircle className="h-9 w-9 text-red-600" />
              )}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {result.passed ? 'PASSED' : 'DID NOT PASS'} ({profile.shortName} · {category})
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">{result.marginText}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStep('setup')}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Take Another Mock
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <div className="text-xs text-slate-500">Net WPM</div>
              <div className="mt-1 text-2xl font-bold">{result.netWpm}</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <div className="text-xs text-slate-500">Gross WPM</div>
              <div className="mt-1 text-2xl font-bold">{result.grossWpm}</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <div className="text-xs text-slate-500">Error %</div>
              <div className="mt-1 text-2xl font-bold">{result.errorPercent}%</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <div className="text-xs text-slate-500">Key Depressions</div>
              <div className="mt-1 text-2xl font-bold">{result.keyDepressions}</div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4 text-sm">
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <span className="text-slate-500">Full Mistakes:</span>{' '}
              <strong className="text-red-600">{result.fullMistakes}</strong>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <span className="text-slate-500">Half Mistakes:</span>{' '}
              <strong className="text-amber-600">{result.halfMistakes}</strong>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <span className="text-slate-500">Accuracy:</span>{' '}
              <strong className="text-emerald-600">{result.accuracyPercent}%</strong>
            </div>
            {result.marks !== undefined ? (
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <span className="text-slate-500">Delhi Police Marks:</span>{' '}
                <strong className="text-indigo-600">{result.marks} / 25</strong>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <span className="text-slate-500">Scoring Scheme:</span>{' '}
                <strong className="text-indigo-600">{result.scheme}</strong>
              </div>
            )}
          </div>

          <div>
            <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">
              Mistake Breakdown ({result.mistakes.length})
            </h3>
            {result.mistakes.length === 0 ? (
              <p className="text-sm text-emerald-600">Zero mistakes! Clean run.</p>
            ) : (
              <div className="max-h-56 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800">
                    <tr>
                      <th className="px-3 py-2">Type</th>
                      <th className="px-3 py-2">Weight</th>
                      <th className="px-3 py-2">Expected</th>
                      <th className="px-3 py-2">Typed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {result.mistakes.slice(0, 50).map((m, idx) => (
                      <tr key={idx}>
                        <td className="px-3 py-1.5 font-medium capitalize">{m.kind}</td>
                        <td className="px-3 py-1.5">{m.weight}</td>
                        <td className="px-3 py-1.5 font-mono text-emerald-700 dark:text-emerald-400">
                          {m.expected ?? '—'}
                        </td>
                        <td className="px-3 py-1.5 font-mono text-red-600 dark:text-red-400">
                          {m.actual ?? '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/50">
            <h3 className="text-sm font-semibold text-indigo-900 dark:text-indigo-200">
              3 Recommended Drills Next
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-indigo-800 dark:text-indigo-300">
              <li>Weak-Key Clinic — target keys from your {result.fullMistakes} full mistakes</li>
              <li>Accuracy Gate — 5 clean lines in a row to cut {result.halfMistakes} half mistakes</li>
              <li>{editingBlocked ? 'No-Backspace Trainer' : 'Stamina Builder (10-min steady run)'}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
