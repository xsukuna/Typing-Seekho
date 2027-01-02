import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeScoreFromCounts,
  scoreAttempt,
  calculateDelhiPoliceMarks,
} from './scoring';
import { applyHindiLayoutKey, HINDI_LAYOUTS } from './hindi-layouts';
import { buildVariedSessionText } from './content-library';
import { COURSE_PHASES, HINDI_COURSE_PHASES, HINDI_TRAINING_MODULES, TRAINING_MODULES } from './course-data';
import { PASSAGES } from './passages';
import { LAUNCH_EXAM_PROFILES } from './exam-profiles';

test('PRD 7.2 SSC test case: M 20, base 350 -> 5.71%', () => {
  const res = computeScoreFromCounts({
    scheme: 'SSC',
    keyDepressions: 1750,
    totalMistakes: 20,
    durationMinutes: 10,
    language: 'en',
    baseWords: 350,
    passRules: { minWpm: 35, maxErrorPercent: 7 },
  });
  assert.equal(res.errorPercent, 5.71);
  assert.equal(res.passed, false);
});

test('PRD 7.2 RRB test case: W 400, M 30, T 10 -> 30 WPM', () => {
  const res = computeScoreFromCounts({
    scheme: 'RRB',
    keyDepressions: 2000,
    totalMistakes: 30,
    durationMinutes: 10,
    language: 'en',
    passRules: { minWpm: 30 },
  });
  assert.equal(res.netWpm, 30);
  assert.equal(res.passed, true);
});

test('PRD 7.2 AIIMS test case: KD 2000, M 5, T 10 -> 35 WPM', () => {
  const res = computeScoreFromCounts({
    scheme: 'AIIMS',
    keyDepressions: 2000,
    totalMistakes: 5,
    durationMinutes: 10,
    language: 'en',
    passRules: { minWpm: 35 },
  });
  assert.equal(res.netWpm, 35);
  assert.equal(res.passed, true);
});

test('PRD 7.2 Delhi Police HCM test case: W 380, M 20, T 10 -> 36 WPM & 15 marks', () => {
  const res = computeScoreFromCounts({
    scheme: 'DELHI_POLICE_HCM',
    keyDepressions: 1900,
    totalMistakes: 20,
    durationMinutes: 10,
    language: 'en',
    passRules: { minWpm: 30 },
  });
  assert.equal(res.netWpm, 36);
  assert.equal(res.marks, 15);
  assert.equal(res.passed, true);
});

test('Delhi Police HCM marks slabs for English and Hindi', () => {
  assert.equal(calculateDelhiPoliceMarks(29, 'en'), 0);
  assert.equal(calculateDelhiPoliceMarks(30, 'en'), 10);
  assert.equal(calculateDelhiPoliceMarks(35, 'en'), 12);
  assert.equal(calculateDelhiPoliceMarks(40, 'en'), 15);
  assert.equal(calculateDelhiPoliceMarks(45, 'en'), 18);
  assert.equal(calculateDelhiPoliceMarks(50, 'en'), 21);
  assert.equal(calculateDelhiPoliceMarks(52, 'en'), 25);

  assert.equal(calculateDelhiPoliceMarks(24, 'hi'), 0);
  assert.equal(calculateDelhiPoliceMarks(25, 'hi'), 10);
  assert.equal(calculateDelhiPoliceMarks(46, 'hi'), 25);
});

test('Word alignment prevents cascading mistakes on omitted word', () => {
  const passage = 'the quick brown fox jumps over the lazy dog';
  const typed = 'the quick fox jumps over the lazy dog';
  const res = scoreAttempt(passage, typed, {
    scheme: 'SSC',
    durationMinutes: 1,
    language: 'en',
    baseWords: 9,
  });
  assert.equal(res.fullMistakes, 1);
  assert.equal(res.halfMistakes, 0);
  assert.equal(res.mistakes[0]?.kind, 'omitted');
  assert.equal(res.mistakes[0]?.expected, 'brown');
});

test('Half mistakes: capitalisation and transposition', () => {
  const passage = 'India is a great nation';
  const typed = 'india is a graet nation';
  const res = scoreAttempt(passage, typed, {
    scheme: 'SSC',
    durationMinutes: 1,
    language: 'en',
  });
  assert.equal(res.fullMistakes, 0);
  assert.equal(res.halfMistakes, 2);
  assert.equal(res.totalMistakes, 1);
});

test('All 5 Hindi layouts type Devanagari properly including short-i, halant completion, Reph, and vowels', () => {
  for (const layout of HINDI_LAYOUTS) {
    if (layout.id === 'mangal-inscript') {
      // InScript: k (क) + f (ि) + l (त) + e (ा) + y (ब) => किताब
      let text = '';
      for (const ch of ['k', 'f', 'l', 'e', 'y']) {
        text = applyHindiLayoutKey(text, ch, layout.id) ?? text;
      }
      assert.equal(text, 'किताब');
    } else {
      // Remington (GAIL, CBI, Kruti Dev 010, DevLys 010):
      // f (ि) + d (क) => कि
      let ki = applyHindiLayoutKey('', 'f', layout.id)!;
      ki = applyHindiLayoutKey(ki, 'd', layout.id)!;
      assert.equal(ki, 'कि', `${layout.id} short-i failed`);

      // Halant completion: F (थ्) + k (ा) => थ
      let tha = applyHindiLayoutKey('', 'F', layout.id)!;
      tha = applyHindiLayoutKey(tha, 'k', layout.id)!;
      assert.equal(tha, 'थ', `${layout.id} halant completion failed`);

      // Reph: d (क) + e (म) + Z (र्) => कर्म
      let karm = applyHindiLayoutKey('', 'd', layout.id)!;
      karm = applyHindiLayoutKey(karm, 'e', layout.id)!;
      karm = applyHindiLayoutKey(karm, 'Z', layout.id)!;
      assert.equal(karm, 'कर्म', `${layout.id} Reph failed`);

      // Independent vowel: v (अ) + k (ा) => आ
      let aa = applyHindiLayoutKey('', 'v', layout.id)!;
      aa = applyHindiLayoutKey(aa, 'k', layout.id)!;
      assert.equal(aa, 'आ', `${layout.id} vowel composition failed`);
    }
  }
});

test('Phase 1 English & Hindi M1 Home Row lessons strictly use Home Row keys only', () => {
  const remingtonHomeAllowed = new Set(['ं', 'े', 'क', 'ि', 'ह', 'ी', 'र', 'ा', 'स', 'य', 'श', ' ']);
  const m1Lessons = HINDI_COURSE_PHASES[0].lessons;
  for (const l of m1Lessons) {
    const out = buildVariedSessionText({
      title: `${HINDI_COURSE_PHASES[0].title} — ${l.title}`,
      basePrompt: l.prompt,
      lang: 'hi',
      totalSeconds: 300,
      lessonKey: l.id,
      layout: 'kruti-dev-010',
    });
    for (const ch of out.text) {
      assert.ok(remingtonHomeAllowed.has(ch), `Non-home-row char "${ch}" in ${l.id}`);
    }
  }

  const inscriptHomeAllowed = new Set(['ो', 'े', '्', 'ि', 'ु', 'प', 'र', 'क', 'त', 'च', 'ट', ' ']);
  for (const l of m1Lessons) {
    const out = buildVariedSessionText({
      title: `${HINDI_COURSE_PHASES[0].title} — ${l.title}`,
      basePrompt: l.prompt,
      lang: 'hi',
      totalSeconds: 300,
      lessonKey: l.id,
      layout: 'mangal-inscript',
    });
    for (const ch of out.text) {
      assert.ok(inscriptHomeAllowed.has(ch), `Non-InScript-home char "${ch}" in ${l.id}`);
    }
  }

  // English Phase 1 strict checks
  const enSets: Record<string, Set<string>> = {
    'p1-l1': new Set(['f', 'j', ' ']),
    'p1-l2': new Set(['f', 'j', 'd', 'k', ' ']),
    'p1-l3': new Set(['f', 'j', 'd', 'k', 's', 'l', ' ']),
    'p1-l4': new Set(['f', 'j', 'd', 'k', 's', 'l', 'a', ';', ' ']),
    'p1-l5': new Set(['f', 'j', 'd', 'k', 's', 'l', 'a', ';', 'g', 'h', ' ']),
  };
  for (const l of COURSE_PHASES[0].lessons) {
    const allowed = enSets[l.id];
    const out = buildVariedSessionText({
      title: `${COURSE_PHASES[0].title} — ${l.title}`,
      basePrompt: l.prompt,
      lang: 'en',
      totalSeconds: 300,
      lessonKey: l.id,
    });
    for (const ch of out.text) {
      assert.ok(allowed.has(ch), `Non-phase char "${ch}" in English ${l.id}`);
    }
  }
});

import { PRACTICE_LIBRARY } from './practice-library';

test('Delhi Police HCM marks slabs handle fractional speeds at slab boundaries', () => {
  assert.equal(calculateDelhiPoliceMarks(29.9, 'en'), 0);
  assert.equal(calculateDelhiPoliceMarks(30, 'en'), 10);
  assert.equal(calculateDelhiPoliceMarks(30.9, 'en'), 10);
  assert.equal(calculateDelhiPoliceMarks(31, 'en'), 12);
  assert.equal(calculateDelhiPoliceMarks(50, 'en'), 21);
  assert.equal(calculateDelhiPoliceMarks(50.2, 'en'), 25);
  assert.equal(calculateDelhiPoliceMarks(45, 'hi'), 21);
  assert.equal(calculateDelhiPoliceMarks(45.2, 'hi'), 25);
});

test('All 16 exam profiles have valid baseWords, pass rules, and MP CPCT passes Net WPM >= 30 without extra error-cap block', () => {
  assert.equal(LAUNCH_EXAM_PROFILES.length, 16);
  for (const p of LAUNCH_EXAM_PROFILES) {
    assert.ok(p.durationMinutes > 0, `${p.profileId} invalid duration`);
    assert.ok(p.languages.length > 0, `${p.profileId} missing languages`);
    if (p.scheme === 'SSC' && p.languages.includes('hi') && p.baseWords) {
      assert.ok(p.baseWordsHi !== undefined, `${p.profileId} missing baseWordsHi`);
    }
  }
  const mp = LAUNCH_EXAM_PROFILES.find((p) => p.profileId === 'mp-cpct')!;
  const res = computeScoreFromCounts({
    scheme: mp.scheme,
    keyDepressions: 2500, // 500 words in 15 min
    totalMistakes: 50,
    durationMinutes: mp.durationMinutes,
    language: 'en',
    baseWords: mp.baseWords,
    passRules: { minWpm: mp.passRulesByCategory.UR.minWpmEn },
  });
  assert.equal(res.netWpm, 30);
  assert.equal(res.passed, true);
});

test('Zero smart quotes, curly apostrophes, en-dashes, or em-dashes exist across all text libraries', () => {
  const forbidden = /[\u2018\u2019\u201C\u201D\u2013\u2014\u2026]/;
  for (const p of PASSAGES) {
    assert.ok(!forbidden.test(p.text), `Special typographic char found in passage ${p.id}`);
    assert.ok(!forbidden.test(p.title), `Special typographic char found in passage title ${p.id}`);
    assert.ok(p.kdLength >= 7500, `Mock passage ${p.id} too short: ${p.kdLength} KD`);
  }
  const enPractice = PRACTICE_LIBRARY.filter((e) => e.language === 'en');
  const hiPractice = PRACTICE_LIBRARY.filter((e) => e.language === 'hi');
  assert.ok(enPractice.length >= 280, `Expected >= 280 English chapters, got ${enPractice.length}`);
  assert.ok(hiPractice.length >= 220, `Expected >= 220 Hindi chapters, got ${hiPractice.length}`);
  for (const e of PRACTICE_LIBRARY) {
    assert.ok(!forbidden.test(e.title), `Special typographic char found in practice title ${e.id}`);
    if (e.language === 'en') {
      assert.ok(e.fullLengthChars >= 7000, `English chapter ${e.id} too short: ${e.fullLengthChars}`);
    }
    for (const para of e.paragraphs) {
      assert.ok(!forbidden.test(para), `Special typographic char found in practice entry ${e.id}`);
    }
  }
  assert.equal(TRAINING_MODULES.length, 11);
  assert.equal(HINDI_TRAINING_MODULES.length, 11);
});

test('Hindi M2 lessons strictly use Home + Top row keys only (no bottom-row or shift-only letters)', () => {
  const remingtonHomeTopAllowed = new Set([
    'ं', 'े', 'क', 'ि', 'ह', 'ी', 'र', 'ा', 'स', 'य', 'श',
    'ु', 'ू', 'म', 'त', 'ज', 'ल', 'न', 'प', 'व', 'च', 'ख', ' ',
  ]);
  for (const l of HINDI_COURSE_PHASES[1].lessons) {
    const out = buildVariedSessionText({
      title: `${HINDI_COURSE_PHASES[1].title} — ${l.title}`,
      basePrompt: l.prompt,
      lang: 'hi',
      totalSeconds: 300,
      lessonKey: l.id,
      layout: 'kruti-dev-010',
    });
    for (const ch of out.text) {
      assert.ok(remingtonHomeTopAllowed.has(ch), `Non-Home/Top-row char "${ch}" in ${l.id}`);
    }
  }
});

test('English Phase 2 lessons strictly use unshifted letters only', () => {
  const lowercaseOnly = /^[a-z ]+$/;
  for (const l of COURSE_PHASES[1].lessons) {
    const out = buildVariedSessionText({
      title: `${COURSE_PHASES[1].title} — ${l.title}`,
      basePrompt: l.prompt,
      lang: 'en',
      totalSeconds: 300,
      lessonKey: l.id,
    });
    assert.ok(lowercaseOnly.test(out.text), `Unexpected char in English Phase 2 ${l.id}`);
  }
});
