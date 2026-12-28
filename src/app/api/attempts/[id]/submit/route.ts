import { NextRequest, NextResponse } from 'next/server';
import { submitAttempt } from '@/lib/store';

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json().catch(() => ({}));
    const res = submitAttempt(id, body.finalText);
    if (!res.ok || !res.attempt) {
      return NextResponse.json({ error: res.error ?? 'Not found' }, { status: 404 });
    }
    return NextResponse.json({ attempt: res.attempt, result: res.attempt.result });
  } catch {
    return NextResponse.json({ error: 'Submission failed' }, { status: 500 });
  }
}
