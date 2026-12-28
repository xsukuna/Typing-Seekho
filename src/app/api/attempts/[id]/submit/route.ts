import { NextRequest, NextResponse } from 'next/server';
import { submitAttempt } from '@/lib/store';

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json().catch(() => ({}));
    const res = submitAttempt(id, body.finalText, {
      profileId: body.profileId,
      category: body.category,
      language: body.language,
      mode: body.mode,
      passageText: body.passageText,
      startedAt: body.startedAt,
      customDurationMinutes: body.customDurationMinutes,
      candidateName: body.candidateName,
      rollNumber: body.rollNumber,
    });
    if (!res.ok || !res.attempt) {
      return NextResponse.json({ error: res.error ?? 'Not found' }, { status: 404 });
    }
    return NextResponse.json({ attempt: res.attempt, result: res.attempt.result });
  } catch {
    return NextResponse.json({ error: 'Submission failed' }, { status: 500 });
  }
}
