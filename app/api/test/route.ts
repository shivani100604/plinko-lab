import { NextResponse } from 'next/server';
import { getOutcome } from '@/lib/plinko';

export async function GET() {
  const result = getOutcome(10, 6, 'abc12345ff');

  return NextResponse.json({
    success: true,
    result,
  });
}