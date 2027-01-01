'use client';

import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import {
  PRACTICE_CATEGORIES,
  PRACTICE_LIBRARY,
  PracticeCategory,
  PracticeEntry,
  buildPracticePassage,
} from '@/lib/practice-library';
import { HINDI_LAYOUTS, HindiLayoutId, applyHindiLayoutKey } from '@/lib/hindi-layouts';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  FileUp,
  RotateCcw,
  Send,
  ShieldAlert,
  Shuffle,
  SlidersHorizontal,
} from 'lucide-react';

function pickUnseenEntry(
  lang: 'en' | 'hi',
  category: 'All' | PracticeCategory,
  seenIds: Set<string>,
  excludeId?: string
): { entry: PracticeEntry; resetSeen: boolean } {
  const pool = PRACTICE_LIBRARY.filter(
    (e) => e.language === lang && (category === 'All' || e.category === category)
  );
  const fallbackPool = pool.length > 0 ? pool : PRACTICE_LIBRARY.filter((e) => e.language === lang);
  const unseen = fallbackPool.filter((e) => !seenIds.has(e.id) && e.id !== excludeId);
  if (unseen.length > 0) {
    const picked = unseen[Math.floor(Math.random() * unseen.length)];
    return { entry: picked, resetSeen: false };
  }
  const different = fallbackPool.filter((e) => e.id !== excludeId);
  const freshPool = different.length > 0 ? different : fallbackPool;
  return { entry: freshPool[Math.floor(Math.random() * freshPool.length)], resetSeen: true };
}

export default function FreeStudioPage() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [category, setCategory] = useState<'All' | PracticeCategory>('All');
  const [hindiLayout, setHindiLayout] = useState<HindiLayoutId>('mangal-remington-gail');
  const [targetKd, setTargetKd] = useState<number>(8000);
  const [wholeChapter, setWholeChapter] = useState<boolean>(true);
  const [customKdInput, setCustomKdInput] = useState<string>('8000');

  const [timerEnabled, setTimerEnabled] = useState<boolean>(false);
  const [timerMinutes, setTimerMinutes] = useState<number>(10);
  const [boldText, setBoldText] = useState<boolean>(false);
  const [highlightText, setHighlightText] = useState<boolean>(true);
  const [highlightErrors, setHighlightErrors] = useState<boolean>(true);
  const [autoScroll, setAutoScroll] = useState<boolean>(true);
  const [backspaceAllowed, setBackspaceAllowed] = useState<boolean>(true);
  const [fontSize, setFontSize] = useState<number>(16);

  const [customSourceText, setCustomSourceText] = useState<string>('');
  const [showCustomBox, setShowCustomBox] = useState<boolean>(false);
  const [uploadStatus, setUploadStatus] = useState<string>('');

  const [activeEntry, setActiveEntry] = useState<PracticeEntry>(() => PRACTICE_LIBRARY[0]);
  const [seenIds, setSeenIds] = useState<string[]>(() => [PRACTICE_LIBRARY[0].id]);

  useEffect(() => {
    const savedLang = localStorage.getItem('ts_lang');
    if (savedLang === 'hi') {
      setLang('hi');
      const hiPool = PRACTICE_LIBRARY.filter((e) => e.language === 'hi');
      if (hiPool.length > 0) {
        const picked = hiPool[Math.floor(Math.random() * hiPool.length)];
        setActiveEntry(picked);
        setSeenIds([picked.id]);
      }
    } else {
      const enPool = PRACTICE_LIBRARY.filter((e) => e.language === 'en');
      if (enPool.length > 0) {
        const randomEntry = enPool[Math.floor(Math.random() * enPool.length)];
        setActiveEntry(randomEntry);
        setSeenIds([randomEntry.id]);
      }
    }
    const onLangChange = (e: Event) => {
      const detail = (e as CustomEvent<'en' | 'hi'>).detail;
      if (detail === 'en' || detail === 'hi') {
        setLang(detail);
        setCategory('All');
        const pool = PRACTICE_LIBRARY.filter((item) => item.language === detail);
        if (pool.length > 0) {
          const picked = pool[Math.floor(Math.random() * pool.length)];
          setActiveEntry(picked);
          setSeenIds([picked.id]);
          setTyped('');
          setStartedAt(null);
          setElapsedSecs(0);
          setSubmitted(false);
        }
      }
    };
    window.addEventListener('ts-lang-change', onLangChange);
    return () => window.removeEventListener('ts-lang-change', onLangChange);
  }, []);

  const [typed, setTyped] = useState<string>('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedSecs, setElapsedSecs] = useState<number>(0);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const activeCharRef = useRef<HTMLSpanElement | null>(null);

  const poolSize = useMemo(
    () =>
      PRACTICE_LIBRARY.filter(
        (e) => e.language === lang && (category === 'All' || e.category === category)
      ).length,
    [lang, category]
  );

  const passage = useMemo(
    () =>
      buildPracticePassage({
        entry: activeEntry,
        targetKd,
        wholeChapter,
        customText: customSourceText,
      }),
    [activeEntry, targetKd, wholeChapter, customSourceText]
  );

  const clearTypingState = useCallback(() => {
    setTyped('');
    setStartedAt(null);
    setElapsedSecs(0);
    setSubmitted(false);
  }, []);

  useEffect(() => {
    if (autoScroll && (highlightText || highlightErrors) && activeCharRef.current) {
      activeCharRef.current.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }, [typed.length, highlightText, highlightErrors, autoScroll]);

  useEffect(() => {
    if (!startedAt || submitted) return;
    const t = setInterval(() => {
      setElapsedSecs((s) => {
        const next = s + 1;
        if (timerEnabled && next >= timerMinutes * 60) {
          setSubmitted(true);
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [startedAt, submitted, timerEnabled, timerMinutes]);

  useEffect(() => {
    if (!submitted && startedAt && typed.length >= passage.length && passage.length > 0) {
      setSubmitted(true);
    }
  }, [typed.length, passage.length, startedAt, submitted]);

  const handleNewText = useCallback(
    (nextLang = lang, nextCategory = category) => {
      const seenSet = new Set(seenIds);
      const { entry, resetSeen } = pickUnseenEntry(
        nextLang,
        nextCategory,
        seenSet,
        activeEntry.id
      );
      setActiveEntry(entry);
      setSeenIds(resetSeen ? [entry.id] : [...seenIds, entry.id]);
      clearTypingState();
    },
    [lang, category, seenIds, activeEntry.id, clearTypingState]
  );

  function resetSession(pickFresh = false) {
    if (pickFresh) {
      handleNewText();
    } else {
      clearTypingState();
    }
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.name.toLowerCase().endsWith('.pdf')) {
      setUploadStatus('PDF selected — for best results, paste the extracted text below or upload a .txt file.');
      setShowCustomBox(true);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '').trim();
      if (content) {
        setCustomSourceText(content);
        setUploadStatus(`Loaded "${file.name}" (${content.length.toLocaleString()} chars)`);
        resetSession();
      }
    };
    reader.readAsText(file);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x', 'a'].includes(e.key.toLowerCase())) {
      e.preventDefault();
      return;
    }
    if (!backspaceAllowed) {
      const blocked = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
      if (blocked.includes(e.key) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z')) {
        e.preventDefault();
        return;
      }
    }
    if (
      lang === 'hi' &&
      e.key.length === 1 &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      const next = applyHindiLayoutKey(typed, e.key, hindiLayout);
      if (next !== null) {
        e.preventDefault();
        if (!startedAt) setStartedAt(Date.now());
        setTyped(next);
      }
    }
  }

  let correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === passage[i]) correctChars++;
  }
  const errorChars = Math.max(0, typed.length - correctChars);
  const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
  const mins = Math.max(elapsedSecs / 60, 1 / 60);
  const netWpm = startedAt ? Math.max(0, Math.round(correctChars / 5 / mins)) : 0;
  const kdph = startedAt ? Math.round((typed.length / mins) * 60) : 0;

  const displaySecs = timerEnabled ? Math.max(0, timerMinutes * 60 - elapsedSecs) : elapsedSecs;
  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Practice Center
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Practice at your own pace with no timer (or optional timer), custom KD length (5,000–15,000+), Backspace ON/OFF, and custom text upload.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCustomBox((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          <FileUp className="h-4 w-4 text-indigo-600" />
          {showCustomBox ? 'Hide Custom Text / Upload' : 'Paste Custom Text / Upload'}
        </button>
      </div>

      {/* Custom Text / File Upload Drawer */}
      {showCustomBox && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 dark:border-indigo-900 dark:bg-indigo-950/30">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="text-sm font-bold text-slate-900 dark:text-white">
              Upload `.txt` file or paste your own passage
            </label>
            <input
              type="file"
              accept=".txt,.md,.pdf"
              onChange={handleFileUpload}
              className="text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-indigo-700"
            />
          </div>
          {uploadStatus && (
            <p className="mt-2 text-xs font-medium text-indigo-700 dark:text-indigo-300">{uploadStatus}</p>
          )}
          <textarea
            rows={4}
            value={customSourceText}
            onChange={(e) => {
              setCustomSourceText(e.target.value);
              resetSession();
            }}
            placeholder="Paste any custom English or Hindi paragraph here (leave empty to use the default platform library)..."
            className="mt-3 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
      )}

      {/* Studio Controls */}
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <SlidersHorizontal className="h-4 w-4" />
        </div>

        {/* Language */}
        <div className="flex items-center gap-1">
          {(['en', 'hi'] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => {
                setLang(l);
                setCategory('All');
                handleNewText(l, 'All');
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                lang === l
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {l === 'en' ? 'English' : 'Hindi'}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500">Topic:</span>
          <select
            value={category}
            onChange={(e) => {
              const nextCat = e.target.value as 'All' | PracticeCategory;
              setCategory(nextCat);
              handleNewText(lang, nextCat);
            }}
            className="rounded-lg border border-slate-300 px-2 py-1 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="All">All Topics ({PRACTICE_LIBRARY.filter((e) => e.language === lang).length})</option>
            {PRACTICE_CATEGORIES.map((c) => {
              const count = PRACTICE_LIBRARY.filter((e) => e.language === lang && e.category === c).length;
              if (count === 0) return null;
              return (
                <option key={c} value={c}>
                  {c} ({count})
                </option>
              );
            })}
          </select>
        </div>

        {lang === 'hi' && (
          <select
            value={hindiLayout}
            onChange={(e) => {
              setHindiLayout(e.target.value as HindiLayoutId);
              resetSession(false);
            }}
            className="rounded-lg border border-slate-300 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            {HINDI_LAYOUTS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        )}

        {/* KD Length / Whole Chapter */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500">Length:</span>
          <button
            type="button"
            onClick={() => {
              setWholeChapter(true);
              resetSession(false);
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
              wholeChapter
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Full Chapter
          </button>
          {[5000, 8000, 10000, 15000, 50000].map((kd) => (
            <button
              key={kd}
              type="button"
              onClick={() => {
                setWholeChapter(false);
                setTargetKd(kd);
                setCustomKdInput(String(kd));
                resetSession(false);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                !wholeChapter && targetKd === kd
                  ? 'bg-slate-900 text-white dark:bg-indigo-600'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {(kd / 1000).toFixed(0)}k
            </button>
          ))}
          <input
            type="number"
            min={100}
            max={50000}
            value={customKdInput}
            onChange={(e) => setCustomKdInput(e.target.value)}
            className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <button
            type="button"
            onClick={() => {
              const n = parseInt(customKdInput, 10);
              if (n >= 100 && n <= 50000) {
                setWholeChapter(false);
                setTargetKd(n);
                resetSession(false);
              }
            }}
            className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Set
          </button>
        </div>

        {/* Timer Toggle */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setTimerEnabled((v) => !v);
              resetSession();
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
              timerEnabled
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
            }`}
          >
            {timerEnabled ? `Timer: ${timerMinutes}m` : 'No Timer (Free)'}
          </button>
          {timerEnabled && (
            <input
              type="number"
              min={1}
              max={60}
              value={timerMinutes}
              onChange={(e) => {
                setTimerMinutes(Math.max(1, Number(e.target.value) || 10));
                resetSession(false);
              }}
              className="w-14 rounded-lg border border-slate-300 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
          )}
        </div>

        {/* Toggles: Bold, Highlight, Backspace, Font */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setBoldText((b) => !b)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
              boldText
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            B
          </button>
          <button
            type="button"
            onClick={() => setHighlightText((h) => !h)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              highlightText
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            Text Highlight: {highlightText ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => setHighlightErrors((e) => !e)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              highlightErrors
                ? 'border-red-600 bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300'
                : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            Error Highlight: {highlightErrors ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => setAutoScroll((a) => !a)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              autoScroll
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            Auto-Scroll: {autoScroll ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => {
              setBackspaceAllowed((b) => !b);
              resetSession(false);
            }}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              backspaceAllowed
                ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                : 'border-red-600 bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300'
            }`}
          >
            Backspace: {backspaceAllowed ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => setFontSize((f) => Math.max(12, f - 2))}
            className="rounded border border-slate-300 px-2 py-1 text-xs dark:border-slate-700"
          >
            A-
          </button>
          <button
            type="button"
            onClick={() => setFontSize((f) => Math.min(24, f + 2))}
            className="rounded border border-slate-300 px-2 py-1 text-xs dark:border-slate-700"
          >
            A+
          </button>
        </div>
      </div>

      {/* Typing Workspace */}
      <div className="rounded-2xl border-2 border-indigo-500 bg-white p-6 shadow-md dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            {timerEnabled ? (
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1 font-mono text-white">
                <Clock className="h-3.5 w-3.5 text-amber-400" />
                {formatTime(displaySecs)}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                No Timer
              </span>
            )}
            <span className="text-indigo-600 dark:text-indigo-400">{netWpm} WPM</span>
            <span className="text-slate-600 dark:text-slate-300">{kdph.toLocaleString()} KDPH</span>
            <span className={accuracy >= 95 ? 'text-emerald-600' : 'text-amber-600'}>
              {accuracy}% Accuracy
            </span>
            {!backspaceAllowed && (
              <span className="inline-flex items-center gap-1 text-xs text-red-600">
                <ShieldAlert className="h-3.5 w-3.5" /> Backspace Blocked
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleNewText()}
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Shuffle className="h-3.5 w-3.5" /> New Text
            </button>
            <button
              type="button"
              onClick={() => resetSession(false)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Restart
            </button>
          </div>
        </div>

        {/* Active Library Entry Banner */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center gap-2">
            <BookOpen className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span className="rounded bg-indigo-100 px-2 py-0.5 font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              {customSourceText.trim() ? 'Custom Upload' : activeEntry.category}
            </span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {customSourceText.trim() ? 'Your Custom Passage' : activeEntry.title}
            </span>
            {!customSourceText.trim() && (
              <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {activeEntry.difficulty}
              </span>
            )}
          </div>
          <span className="text-slate-500">
            Library: {PRACTICE_LIBRARY.filter((e) => e.language === lang).length} titles · {seenIds.length}/{poolSize} explored
          </span>
        </div>

        {/* Passage Pane */}
        <div
          style={{ fontSize: `${fontSize}px` }}
          onCopy={(e) => e.preventDefault()}
          onCut={(e) => e.preventDefault()}
          onContextMenu={(e) => e.preventDefault()}
          className={`mt-4 max-h-60 select-none overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono leading-relaxed dark:border-slate-800 dark:bg-slate-950 ${
            boldText ? 'font-bold' : 'font-normal'
          }`}
        >
          {highlightText || highlightErrors ? (
            passage.split('').map((char, idx) => {
              const isCurrent = idx === typed.length;
              const baseColor = highlightText
                ? 'text-slate-400 dark:text-slate-500'
                : 'text-slate-800 dark:text-slate-200';
              let cls = baseColor;
              if (idx < typed.length) {
                const isCorrect = typed[idx] === char;
                if (isCorrect) {
                  cls = highlightText
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : baseColor;
                } else {
                  cls = highlightErrors
                    ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                    : baseColor;
                }
              } else if (isCurrent && highlightText) {
                cls = 'bg-indigo-600 text-white rounded px-0.5';
              }
              return (
                <span key={idx} ref={isCurrent ? activeCharRef : undefined} className={cls}>
                  {char}
                </span>
              );
            })
          ) : (
            <span className="text-slate-800 dark:text-slate-200">{passage}</span>
          )}
        </div>

        {/* Typing Box */}
        <textarea
          rows={6}
          value={typed}
          disabled={submitted}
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
          style={{ fontSize: `${fontSize}px` }}
          placeholder="Click here and start typing at your own pace..."
          className={`mt-4 w-full rounded-xl border border-slate-300 bg-white p-4 font-mono focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 ${
            boldText ? 'font-bold' : 'font-normal'
          }`}
        />

        {!submitted ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-500">
              {typed.length.toLocaleString()} / {passage.length.toLocaleString()} KD · {errorChars} errors
            </span>
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Send className="h-4 w-4" /> Finish &amp; View Summary
            </button>
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-emerald-950/40">
            <div className="flex items-center gap-2 text-lg font-bold text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-5 w-5" /> Practice Summary
            </div>
            <div className="mt-3 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
              <div>
                <div className="text-xs text-slate-500">Net WPM</div>
                <div className="text-xl font-bold">{netWpm} WPM</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">KDPH</div>
                <div className="text-xl font-bold">{kdph.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Accuracy</div>
                <div className="text-xl font-bold">{accuracy}%</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Typed / Errors</div>
                <div className="text-xl font-bold">
                  {typed.length.toLocaleString()} / {errorChars}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
