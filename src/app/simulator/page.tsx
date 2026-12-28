import { Suspense } from 'react';
import { ExamSimulator } from '@/components/ExamSimulator';

async function SimulatorWithParams({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string }>;
}) {
  const params = await searchParams;
  return <ExamSimulator initialProfileId={params.exam} />;
}

export default function SimulatorPage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Loading simulator...</div>}>
      <SimulatorWithParams searchParams={searchParams} />
    </Suspense>
  );
}
