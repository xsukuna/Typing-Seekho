import { NextRequest, NextResponse } from 'next/server';
import { syncKeystrokeChunk } from '@/lib/store';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const seq = Number(body.seq ?? 0);
    const text = String(body.text ?? '');

    const res = syncKeystrokeChunk(id, seq, text);
    if (!res.ok) {
      return NextResponse.json({ error: res.error }, { status: 400 });
    }
    return NextResponse.json({ ok: true, seq });
  } catch {
    return NextResponse.json({ error: 'Invalid keystroke payload' }, { status: 400 });
  }
}
