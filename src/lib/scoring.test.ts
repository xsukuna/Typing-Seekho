import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeScoreFromCounts,
  scoreAttempt,
  calculateDelhiPoliceMarks,
} from './scoring';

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
