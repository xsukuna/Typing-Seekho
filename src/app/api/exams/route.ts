import { NextResponse } from 'next/server';
import { listExamProfiles } from '@/lib/store';

export async function GET() {
  const profiles = listExamProfiles();
  return NextResponse.json({ profiles });
}
