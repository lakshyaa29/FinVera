import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from '../../../lib/auth';
import { resetUserLearning } from '../../../lib/db';

export async function POST(request: NextRequest) {
  const session = await getServerSession();
  if (!session?.userId) return NextResponse.json({ error: 'Please sign in.' }, { status: 401 });
  try {
    if ((await request.json())?.confirm !== true) return NextResponse.json({ error: 'Confirm the reset first.' }, { status: 400 });
    return NextResponse.json(await resetUserLearning(session.userId));
  } catch { return NextResponse.json({ error: 'Your progress could not be reset. Please try again.' }, { status: 503 }); }
}
