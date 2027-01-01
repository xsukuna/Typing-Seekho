import { Suspense } from 'react';
import { ExamSimulator } from '@/components/ExamSimulator';

function parseDurationToMinutes(raw?: string): number | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim().toLowerCase();
  if (trimmed.endsWith('s')) {
    const secs = Number(trimmed.slice(0, -1));
    return Number.isFinite(secs) && secs > 0 ? secs / 60 : undefined;
  }
  if (trimmed.endsWith('m')) {
    const mins = Number(trimmed.slice(0, -1));
    return Number.isFinite(mins) && mins > 0 ? mins : undefined;
  }
  const num = Number(trimmed);
  return Number.isFinite(num) && num > 0 ? num : undefined;
}

async function SimulatorWithParams({
  searchParams,
}: {
  searchParams: Promise<{
    exam?: string;
    lang?: string;
    mode?: string;
    duration?: string;
    passageId?: string;
  }>;
}) {
  const params = await searchParams;
  return (
    <ExamSimulator
      initialProfileId={params.exam}
      initialLanguage={params.lang === 'hi' ? 'hi' : params.lang === 'en' ? 'en' : undefined}
      initialMode={params.mode === 'training' ? 'training' : params.mode === 'exam' ? 'exam' : undefined}
      initialDurationMinutes={parseDurationToMinutes(params.duration)}
      initialPassageId={params.passageId}
    />
  );
}

export default function SimulatorPage({
  searchParams,
}: {
  searchParams: Promise<{
    exam?: string;
    lang?: string;
    mode?: string;
    duration?: string;
    passageId?: string;
  }>;
}) {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Loading simulator...</div>}>
      <SimulatorWithParams searchParams={searchParams} />
    </Suspense>
  );
}
