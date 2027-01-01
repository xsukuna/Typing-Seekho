import { NextRequest, NextResponse } from 'next/server';
import { createAttempt, listRecentAttempts } from '@/lib/store';
import { CategoryCode } from '@/lib/exam-profiles';

export async function GET() {
  return NextResponse.json({ attempts: listRecentAttempts() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const attempt = createAttempt({
      userId: body.userId,
      candidateName: body.candidateName ?? 'Candidate',
      rollNumber: body.rollNumber ?? 'TS-2026-0001',
      profileId: body.profileId ?? 'ssc-chsl-ldc',
      category: (body.category as CategoryCode) ?? 'UR',
      language: body.language === 'hi' ? 'hi' : 'en',
      mode: body.mode === 'training' ? 'training' : 'exam',
      customDurationMinutes: body.customDurationMinutes,
      passageId: body.passageId,
    });
    return NextResponse.json({ attempt }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
