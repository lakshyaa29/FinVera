import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from '../../../lib/auth';
import { updateUserProgress } from '../../../lib/db';
import { validateProgressUpdate } from '../../../lib/progress-validation';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.userId) {
      return NextResponse.json({ error: 'Unauthorized. Please log in.' }, { status: 401 });
    }

    let updates;
    try { updates = validateProgressUpdate(await req.json()); }
    catch (error) { return NextResponse.json({ error: error instanceof SyntaxError ? 'Provide valid JSON.' : (error as Error).message }, { status: 400 }); }
    const nextProgress = await updateUserProgress(session.userId, updates);

    return NextResponse.json({
      success: true,
      progress: nextProgress,
    });
  } catch (error) {
    console.error('Progress update error:', error);
    return NextResponse.json({ error: 'Failed to update progress.' }, { status: 500 });
  }
}
