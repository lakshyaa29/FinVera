import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from '../../../lib/auth';
import { saveHealthAnswers } from '../../../lib/db';
import { validateHealthAnswers } from '../../../lib/input-validation';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.userId) {
      return NextResponse.json({ error: 'Unauthorized. Please log in.' }, { status: 401 });
    }

    let validated;
    try { validated = validateHealthAnswers((await req.json())?.scores); }
    catch (error) { return NextResponse.json({ error: error instanceof SyntaxError ? 'Provide valid JSON.' : (error as Error).message }, { status: 400 }); }
    const { scores, overallScore } = validated;

    await saveHealthAnswers(session.userId, scores, overallScore);

    return NextResponse.json({
      success: true,
      message: 'Health assessment saved successfully.',
    });
  } catch (error) {
    console.error('Health update error:', error);
    return NextResponse.json({ error: 'Failed to save health answers.' }, { status: 500 });
  }
}
