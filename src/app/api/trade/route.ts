import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from '../../../lib/auth';
import { executeServerTrade } from '../../../lib/db';
import { validateOrder } from '../../../lib/trading';

export async function POST(request: NextRequest) {
  const session = await getServerSession();
  if (!session?.userId) return NextResponse.json({ error: 'Please sign in to place a simulated order.' }, { status: 401 });
  let order;
  try { order = validateOrder(await request.json()); }
  catch (error) { return NextResponse.json({ error: error instanceof SyntaxError ? 'Provide a valid order.' : (error as Error).message }, { status: 400 }); }
  try {
    const result = await executeServerTrade(session.userId, order);
    if (!result.success) return NextResponse.json({ error: result.message }, { status: 400 });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'The order could not be saved. Your displayed portfolio has not been changed.' }, { status: 503 });
  }
}
