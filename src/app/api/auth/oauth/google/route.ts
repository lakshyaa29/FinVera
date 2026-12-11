import { NextResponse } from 'next/server';

// Reserved until a complete provider-token verification and account-linking
// flow is configured. Never trust an email or an unsigned JWT as identity.
export async function POST() {
  return NextResponse.json({ error: 'Google sign-in is not configured. Use email/password or guest access.' }, { status: 503 });
}
