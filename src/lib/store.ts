import { CategoryCode, ExamProfileVersion, LAUNCH_EXAM_PROFILES, getProfileById } from './exam-profiles';
import { getPassageById, getPassageForExam, Passage } from './passages';
import { scoreAttempt, ScoringResult } from './scoring';

export type AttemptStatus =
  | 'created'
  | 'in_progress'
  | 'submitted'
  | 'scored'
  | 'expired'
  | 'abandoned'
  | 'voided';

export interface KeystrokeChunk {
  seq: number;
  text: string;
  syncedAt: string;
}

export interface AttemptRecord {
  id: string;
  userId: string;
  candidateName: string;
  rollNumber: string;
  profileId: string;
  profileVersion: number;
  category: CategoryCode;
  language: 'en' | 'hi';
  mode: 'exam' | 'training';
  passageId: string;
  passageText: string;
  status: AttemptStatus;
  startedAt: string;
  deadlineAt: string;
  submittedAt?: string;
  chunks: KeystrokeChunk[];
  latestText: string;
  result?: ScoringResult;
  flagged?: boolean;
  flagReason?: string;
}

// Global singleton store for dev/runtime persistence across API routes
const globalForStore = globalThis as unknown as {
  __typingSeekhoAttempts?: Map<string, AttemptRecord>;
  __typingSeekhoProfiles?: ExamProfileVersion[];
};

const attemptsMap =
  globalForStore.__typingSeekhoAttempts ?? new Map<string, AttemptRecord>();
globalForStore.__typingSeekhoAttempts = attemptsMap;

const profilesList =
  globalForStore.__typingSeekhoProfiles ?? [...LAUNCH_EXAM_PROFILES];
globalForStore.__typingSeekhoProfiles = profilesList;

export function listExamProfiles(): ExamProfileVersion[] {
  return profilesList;
}

export function createAttempt(params: {
  userId?: string;
  candidateName: string;
  rollNumber: string;
  profileId: string;
  category: CategoryCode;
  language: 'en' | 'hi';
  mode: 'exam' | 'training';
  customDurationMinutes?: number;
  passageId?: string;
}): AttemptRecord {
  const userId = params.userId ?? 'guest';
  const seenPassageIds = new Set(
    Array.from(attemptsMap.values())
      .filter((a) => a.userId === userId)
      .map((a) => a.passageId)
  );
  const profile = getProfileById(params.profileId) ?? profilesList[0];
  const explicitPassage = params.passageId ? getPassageById(params.passageId) : undefined;
  const passage: Passage =
    explicitPassage ??
    getPassageForExam(profile.profileId, params.language, seenPassageIds);
  const durationMinutes =
    params.mode === 'training' && params.customDurationMinutes
      ? params.customDurationMinutes
      : profile.durationMinutes;

  const now = new Date();
  const deadline = new Date(now.getTime() + durationMinutes * 60 * 1000);
  const id = `att_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const record: AttemptRecord = {
    id,
    userId: params.userId ?? 'guest',
    candidateName: params.candidateName || 'Candidate',
    rollNumber: params.rollNumber || 'TS-2026-0001',
    profileId: profile.profileId,
    profileVersion: profile.version,
    category: params.category,
    language: params.language,
    mode: params.mode,
    passageId: passage.id,
    passageText: passage.text,
    status: 'in_progress',
    startedAt: now.toISOString(),
    deadlineAt: deadline.toISOString(),
    chunks: [],
    latestText: '',
  };

  attemptsMap.set(id, record);
  return record;
}

export function getAttempt(id: string): AttemptRecord | undefined {
  return attemptsMap.get(id);
}

export function syncKeystrokeChunk(
  id: string,
  seq: number,
  text: string
): { ok: boolean; error?: string; attempt?: AttemptRecord } {
  const attempt = attemptsMap.get(id);
  if (!attempt) return { ok: false, error: 'Attempt not found' };
  if (attempt.status === 'submitted' || attempt.status === 'scored') {
    return { ok: false, error: 'Attempt already submitted' };
  }

  // 2-minute grace period after deadline (PRD 10.1)
  const graceDeadline = new Date(attempt.deadlineAt).getTime() + 2 * 60 * 1000;
  if (Date.now() > graceDeadline) {
    attempt.status = 'expired';
    return { ok: false, error: 'Grace period expired' };
  }

  const existing = attempt.chunks.find((c) => c.seq === seq);
  if (!existing) {
    attempt.chunks.push({ seq, text, syncedAt: new Date().toISOString() });
    attempt.chunks.sort((a, b) => a.seq - b.seq);
    attempt.latestText = text;
  }

  return { ok: true, attempt };
}

export function submitAttempt(
  id: string,
  finalText?: string,
  fallbackContext?: {
    profileId?: string;
    category?: CategoryCode;
    language?: 'en' | 'hi';
    mode?: 'exam' | 'training';
    passageText?: string;
    startedAt?: string;
    customDurationMinutes?: number;
    candidateName?: string;
    rollNumber?: string;
  }
): { ok: boolean; error?: string; attempt?: AttemptRecord } {
  let attempt = attemptsMap.get(id);
  if (!attempt && fallbackContext?.passageText) {
    const profile = getProfileById(fallbackContext.profileId ?? 'ssc-chsl-ldc') ?? profilesList[0];
    const durationMinutes =
      fallbackContext.mode === 'training' && fallbackContext.customDurationMinutes
        ? fallbackContext.customDurationMinutes
        : profile.durationMinutes;
    const started = fallbackContext.startedAt ? new Date(fallbackContext.startedAt) : new Date();
    const deadline = new Date(started.getTime() + durationMinutes * 60 * 1000);
    attempt = {
      id,
      userId: 'guest',
      candidateName: fallbackContext.candidateName ?? 'Candidate',
      rollNumber: fallbackContext.rollNumber ?? 'TS-2026-0001',
      profileId: profile.profileId,
      profileVersion: profile.version,
      category: fallbackContext.category ?? 'UR',
      language: fallbackContext.language ?? 'en',
      mode: fallbackContext.mode ?? 'exam',
      passageId: 'stateless',
      passageText: fallbackContext.passageText,
      status: 'in_progress',
      startedAt: started.toISOString(),
      deadlineAt: deadline.toISOString(),
      chunks: [],
      latestText: finalText ?? '',
    };
    attemptsMap.set(id, attempt);
  }
  if (!attempt) return { ok: false, error: 'Attempt not found' };

  // Idempotent submission (PRD 10.1)
  if (attempt.status === 'scored' && attempt.result) {
    return { ok: true, attempt };
  }

  const profile = getProfileById(attempt.profileId) ?? profilesList[0];
  const typedText = finalText !== undefined ? finalText : attempt.latestText;
  attempt.latestText = typedText;
  attempt.submittedAt = new Date().toISOString();

  const catRule = profile.passRulesByCategory[attempt.category];
  const minWpm =
    attempt.language === 'hi' ? catRule.minWpmHi : catRule.minWpmEn;

  const elapsedMs = Math.max(
    1000,
    Math.min(
      new Date(attempt.submittedAt).getTime() - new Date(attempt.startedAt).getTime(),
      profile.durationMinutes * 60 * 1000
    )
  );
  const durationForScoring =
    attempt.mode === 'exam' ? profile.durationMinutes : elapsedMs / 60000;

  const result = scoreAttempt(attempt.passageText, typedText, {
    scheme: attempt.mode === 'training' ? 'PRACTICE' : profile.scheme,
    durationMinutes: durationForScoring,
    language: attempt.language,
    baseWords:
      attempt.language === 'hi'
        ? profile.baseWordsHi ?? profile.baseWords
        : profile.baseWords,
    passRules:
      attempt.mode === 'exam'
        ? {
            minWpm,
            maxErrorPercent: catRule.maxErrorPercent,
            minKd: catRule.minKd,
          }
        : undefined,
  });

  // Anti-cheat: flag impossible speeds (> 160 WPM)
  if (result.grossWpm > 160) {
    attempt.flagged = true;
    attempt.flagReason = 'Impossible typing speed detected (> 160 WPM)';
  }

  attempt.result = result;
  attempt.status = 'scored';
  return { ok: true, attempt };
}

export function listRecentAttempts(): AttemptRecord[] {
  return Array.from(attemptsMap.values()).sort(
    (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()
  );
}
