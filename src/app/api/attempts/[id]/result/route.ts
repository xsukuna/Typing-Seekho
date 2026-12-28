import { NextRequest, NextResponse } from 'next/server';
import { getAttempt } from '@/lib/store';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const attempt = getAttempt(id);
  if (!attempt) {
    return NextResponse.json({ error: 'Attempt not found' }, { status: 404 });
  }
  return NextResponse.json({ attempt, result: attempt.result });
}
