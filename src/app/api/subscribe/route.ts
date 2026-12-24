import { NextRequest, NextResponse } from 'next/server';
import { dubaiTime, sendSheet } from '@/lib/server/notifications';
import { clip } from '@/lib/utils/format';

export async function POST(req: NextRequest) {
  let b: Record<string, unknown> = {};
  try {
    const parsed = await req.json();
    if (parsed && typeof parsed === 'object') b = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  if (b.website) {
    return NextResponse.json({ ok: true });
  }

  const email = clip(b.email, 160).toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  }

  const saved = await sendSheet(
    'subscribe',
    ['Signed up (Dubai)', 'Email', 'Source', 'Shopping for'],
    [dubaiTime(), email, clip(b.source, 30), b.mode === 'trade' ? 'Café / trade' : 'Home'],
  );

  if (!saved) {
    return NextResponse.json(
      { ok: false, saved: false, error: 'Newsletter sign-up is temporarily unavailable. Please try again later.' },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true, saved: true });
}
