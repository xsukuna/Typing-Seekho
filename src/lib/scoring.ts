export type ScoringScheme = 'SSC' | 'RRB' | 'AIIMS' | 'DELHI_POLICE_HCM' | 'PRACTICE';

export type MistakeKind =
  | 'omitted'
  | 'added'
  | 'substituted'
  | 'misspelt'
  | 'spacing'
  | 'capitalisation'
  | 'punctuation'
  | 'transposition';

export interface MistakeDetail {
  kind: MistakeKind;
  weight: 1 | 0.5;
  expected?: string;
  actual?: string;
  passageIndex?: number;
  typedIndex?: number;
}

export interface ScoringProfileConfig {
  scheme: ScoringScheme;
  durationMinutes: number;
  language: 'en' | 'hi';
  baseWords?: number;
  countUntypedAsMistake?: boolean;
  halfMistakeEnabled?: boolean;
  passRules?: {
    minWpm?: number;
    maxErrorPercent?: number;
    minKd?: number;
  };
}

export interface ScoringResult {
  scheme: ScoringScheme;
  keyDepressions: number;
  wordsTyped: number;
  grossWpm: number;
  netWpm: number;
  errorPercent: number;
  accuracyPercent: number;
  fullMistakes: number;
  halfMistakes: number;
  totalMistakes: number;
  marks?: number;
  passed: boolean;
  marginText: string;
  mistakes: MistakeDetail[];
}

function normalizeText(text: string): string {
  return text
    .normalize('NFC')
    .replace(/\r\n/g, '\n')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-');
}

function stripPunctuation(word: string): string {
  return word.replace(/^[.,!?;:'"()\[\]{}\-—–]+|[.,!?;:'"()\[\]{}\-—–]+$/g, '');
}

function isTransposition(a: string, b: string): boolean {
  if (a.length !== b.length || a.length < 2) return false;
  const diffs: number[] = [];
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) diffs.push(i);
    if (diffs.length > 2) return false;
  }
  return (
    diffs.length === 2 &&
    diffs[1] === diffs[0] + 1 &&
    a[diffs[0]] === b[diffs[1]] &&
    a[diffs[1]] === b[diffs[0]]
  );
}

function classifyWordMismatch(
  expected: string,
  actual: string,
  halfMistakeEnabled: boolean
): { kind: MistakeKind; weight: 1 | 0.5 } {
  if (!halfMistakeEnabled) {
    return { kind: 'substituted', weight: 1 };
  }
  if (expected.toLowerCase() === actual.toLowerCase()) {
    return { kind: 'capitalisation', weight: 0.5 };
  }
  if (stripPunctuation(expected) === stripPunctuation(actual)) {
    return { kind: 'punctuation', weight: 0.5 };
  }
  if (isTransposition(expected, actual)) {
    return { kind: 'transposition', weight: 0.5 };
  }
  return { kind: 'misspelt', weight: 1 };
}

/**
 * Aligns typed words to passage words using Levenshtein DP so a single
 * omitted or added word does not cascade into every subsequent word.
 */
export function alignAndCountMistakes(
  passageText: string,
  typedText: string,
  options: { countUntypedAsMistake?: boolean; halfMistakeEnabled?: boolean } = {}
): {
  fullMistakes: number;
  halfMistakes: number;
  totalMistakes: number;
  mistakes: MistakeDetail[];
  correctChars: number;
} {
  const halfMistakeEnabled = options.halfMistakeEnabled ?? true;
  const normPassage = normalizeText(passageText).trim();
  const normTyped = normalizeText(typedText).trim();

  const passageWords = normPassage ? normPassage.split(/\s+/) : [];
  const typedWords = normTyped ? normTyped.split(/\s+/) : [];

  if (typedWords.length === 0) {
    return {
      fullMistakes: 0,
      halfMistakes: 0,
      totalMistakes: 0,
      mistakes: [],
      correctChars: 0,
    };
  }

  const n = passageWords.length;
  const m = typedWords.length;

  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = 0; i <= n; i++) dp[i][0] = i;
  for (let j = 0; j <= m; j++) dp[0][j] = j;

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      if (passageWords[i - 1] === typedWords[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  let endI = n;
  if (!options.countUntypedAsMistake) {
    let bestCost = dp[n][m];
    for (let i = Math.min(n, m); i <= n; i++) {
      if (dp[i][m] <= bestCost) {
        bestCost = dp[i][m];
        endI = i;
      }
    }
  }

  const mistakes: MistakeDetail[] = [];
  let i = endI;
  let j = m;
  let correctChars = 0;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && passageWords[i - 1] === typedWords[j - 1]) {
      correctChars += typedWords[j - 1].length;
      i--;
      j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      const { kind, weight } = classifyWordMismatch(
        passageWords[i - 1],
        typedWords[j - 1],
        halfMistakeEnabled
      );
      mistakes.push({
        kind,
        weight,
        expected: passageWords[i - 1],
        actual: typedWords[j - 1],
        passageIndex: i - 1,
        typedIndex: j - 1,
      });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j] === dp[i][j - 1] + 1)) {
      mistakes.push({
        kind: 'added',
        weight: 1,
        actual: typedWords[j - 1],
        typedIndex: j - 1,
      });
      j--;
    } else if (i > 0) {
      mistakes.push({
        kind: 'omitted',
        weight: 1,
        expected: passageWords[i - 1],
        passageIndex: i - 1,
      });
      i--;
    }
  }

  mistakes.reverse();

  if (halfMistakeEnabled) {
    const doubleSpaces = normalizeText(typedText).match(/ {2,}/g);
    if (doubleSpaces) {
      for (const sp of doubleSpaces) {
        mistakes.push({
          kind: 'spacing',
          weight: 0.5,
          expected: ' ',
          actual: sp,
        });
      }
    }
  }

  const fullMistakes = mistakes.filter((x) => x.weight === 1).length;
  const halfMistakes = mistakes.filter((x) => x.weight === 0.5).length;
  const totalMistakes = fullMistakes + halfMistakes / 2;

  return {
    fullMistakes,
    halfMistakes,
    totalMistakes,
    mistakes,
    correctChars,
  };
}

export function calculateDelhiPoliceMarks(netWpm: number, language: 'en' | 'hi'): number {
  const rounded = Math.floor(netWpm);
  if (language === 'en') {
    if (rounded < 30) return 0;
    if (rounded === 30) return 10;
    if (rounded <= 35) return 12;
    if (rounded <= 40) return 15;
    if (rounded <= 45) return 18;
    if (rounded <= 50) return 21;
    return 25;
  } else {
    if (rounded < 25) return 0;
    if (rounded === 25) return 10;
    if (rounded <= 30) return 12;
    if (rounded <= 35) return 15;
    if (rounded <= 40) return 18;
    if (rounded <= 45) return 21;
    return 25;
  }
}

export function computeScoreFromCounts(params: {
  scheme: ScoringScheme;
  keyDepressions: number;
  totalMistakes: number;
  durationMinutes: number;
  language: 'en' | 'hi';
  baseWords?: number;
  correctChars?: number;
  passRules?: ScoringProfileConfig['passRules'];
}): Omit<ScoringResult, 'fullMistakes' | 'halfMistakes' | 'mistakes'> {
  const {
    scheme,
    keyDepressions,
    totalMistakes,
    durationMinutes,
    language,
    baseWords,
    correctChars,
    passRules,
  } = params;

  const T = Math.max(durationMinutes, 0.01);
  const W = keyDepressions / 5;
  const grossWpm = Number((W / T).toFixed(2));
  const accuracyPercent =
    keyDepressions > 0
      ? Number((((correctChars ?? Math.max(0, keyDepressions - totalMistakes * 5)) / keyDepressions) * 100).toFixed(2))
      : 0;

  let netWpm = grossWpm;
  let errorPercent = 0;
  let marks: number | undefined;

  switch (scheme) {
    case 'SSC': {
      const base = baseWords && baseWords > 0 ? baseWords : Math.max(1, W);
      errorPercent = Number(((totalMistakes / base) * 100).toFixed(2));
      netWpm = Number(Math.max(0, (W - totalMistakes) / T).toFixed(2));
      break;
    }
    case 'RRB': {
      const penaltyWords = 10 * Math.max(0, totalMistakes - 0.05 * W);
      netWpm = Number(Math.max(0, (W - penaltyWords) / T).toFixed(2));
      errorPercent = W > 0 ? Number(((totalMistakes / W) * 100).toFixed(2)) : 0;
      break;
    }
    case 'AIIMS': {
      netWpm = Number(Math.max(0, (keyDepressions - 50 * totalMistakes) / (5 * T)).toFixed(2));
      errorPercent = W > 0 ? Number(((totalMistakes / W) * 100).toFixed(2)) : 0;
      break;
    }
    case 'DELHI_POLICE_HCM': {
      netWpm = Number(Math.max(0, (W - totalMistakes) / T).toFixed(2));
      errorPercent = W > 0 ? Number(((totalMistakes / W) * 100).toFixed(2)) : 0;
      marks = calculateDelhiPoliceMarks(netWpm, language);
      break;
    }
    case 'PRACTICE': {
      netWpm = grossWpm;
      errorPercent = W > 0 ? Number(((totalMistakes / W) * 100).toFixed(2)) : 0;
      break;
    }
  }

  let passed = true;
  const margins: string[] = [];

  if (passRules?.minKd !== undefined) {
    if (keyDepressions < passRules.minKd) {
      passed = false;
      margins.push(`${passRules.minKd - keyDepressions} KD short`);
    } else {
      margins.push(`+${keyDepressions - passRules.minKd} KD`);
    }
  }
  if (passRules?.minWpm !== undefined) {
    const diff = Number((netWpm - passRules.minWpm).toFixed(2));
    if (diff < 0) {
      passed = false;
      margins.push(`${Math.abs(diff)} WPM below ${passRules.minWpm}`);
    } else {
      margins.push(`+${diff} WPM above ${passRules.minWpm}`);
    }
  }
  if (passRules?.maxErrorPercent !== undefined) {
    const diff = Number((passRules.maxErrorPercent - errorPercent).toFixed(2));
    if (diff < 0) {
      passed = false;
      margins.push(`${Math.abs(diff)}% over ${passRules.maxErrorPercent}% limit`);
    } else {
      margins.push(`${diff}% under ${passRules.maxErrorPercent}% limit`);
    }
  }

  return {
    scheme,
    keyDepressions,
    wordsTyped: Number(W.toFixed(2)),
    grossWpm,
    netWpm,
    errorPercent,
    accuracyPercent,
    totalMistakes,
    marks,
    passed,
    marginText: margins.length > 0 ? margins.join(' · ') : 'Practice run',
  };
}

export function scoreAttempt(
  passageText: string,
  typedText: string,
  config: ScoringProfileConfig
): ScoringResult {
  const normTyped = normalizeText(typedText);
  const keyDepressions = normTyped.length;
  const aligned = alignAndCountMistakes(passageText, normTyped, {
    countUntypedAsMistake: config.countUntypedAsMistake,
    halfMistakeEnabled: config.halfMistakeEnabled ?? true,
  });

  const computed = computeScoreFromCounts({
    scheme: config.scheme,
    keyDepressions,
    totalMistakes: aligned.totalMistakes,
    durationMinutes: config.durationMinutes,
    language: config.language,
    baseWords: config.baseWords,
    correctChars: aligned.correctChars,
    passRules: config.passRules,
  });

  return {
    ...computed,
    fullMistakes: aligned.fullMistakes,
    halfMistakes: aligned.halfMistakes,
    mistakes: aligned.mistakes,
  };
}
