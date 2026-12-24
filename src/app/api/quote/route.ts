import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { dubaiTime, sendEmail, sendSheet } from '@/lib/server/notifications';
import { clip, escHtml } from '@/lib/utils/format';

interface IncomingQuoteItem {
  name?: string;
  sku?: string;
  handle?: string;
  pack?: string;
  cases?: number | string;
}

// Best-effort in-memory rate limit & duplicate guard (per server instance)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const DUP_WINDOW_MS = 60 * 1000;
const ipHits = new Map<string, number[]>();
const recentFingerprints = new Map<string, { ref: string; at: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const hits = (ipHits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_MAX) {
    ipHits.set(ip, hits);
    return false;
  }
  hits.push(now);
  ipHits.set(ip, hits);
  return true;
}

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

export async function POST(req: NextRequest) {
  let b: Record<string, unknown> = {};
  try {
    const parsed = await req.json();
    if (parsed && typeof parsed === 'object') b = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  // Honeypot spam protection (silent 200 for bots, never delivers anywhere)
  if (b.website) {
    return NextResponse.json({ ok: true, ref: 'Q-0', delivered: [] });
  }

  const ip = getClientIp(req);
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many quote requests. Please wait a few minutes or message us on WhatsApp.' },
      { status: 429 },
    );
  }

  const f = {
    business: clip(b.business, 120),
    type: clip(b.type, 60),
    emirate: clip(b.emirate, 40),
    area: clip(b.area, 80),
    name: clip(b.name, 80),
    mobile: clip(b.mobile, 30),
    email: clip(b.email, 120).toLowerCase(),
    frequency: clip(b.frequency, 30),
    date: clip(b.date, 20),
    licence: clip(b.licence, 40),
    notes: clip(b.notes, 1500),
    marketing: Boolean(b.marketing),
    page: clip(b.page, 300),
  };

  const rawItems = Array.isArray(b.items) ? (b.items as IncomingQuoteItem[]) : [];
  const items = rawItems
    .slice(0, 120)
    .map((i) => ({
      name: clip(i.name, 140),
      sku: clip(i.sku, 40),
      handle: clip(i.handle, 140),
      pack: clip(i.pack, 80),
      cases: Math.max(1, Math.min(9999, parseInt(String(i.cases ?? '1'), 10) || 1)),
    }))
    .filter((i) => i.name.length > 0);

  if (!f.business || !f.name || !f.mobile) {
    return NextResponse.json(
      { ok: false, error: 'Business name, name and mobile are required.' },
      { status: 400 },
    );
  }
  const mobileDigits = f.mobile.replace(/[^\d]/g, '');
  if (mobileDigits.length < 7) {
    return NextResponse.json(
      { ok: false, error: 'Enter a valid mobile or WhatsApp number.' },
      { status: 400 },
    );
  }
  if (f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) {
    return NextResponse.json(
      { ok: false, error: 'Enter a valid email address.' },
      { status: 400 },
    );
  }
  if (!items.length) {
    return NextResponse.json(
      { ok: false, error: 'The quote list is empty.' },
      { status: 400 },
    );
  }

  // Duplicate submission guard (same business + mobile + items within 60s)
  const fp = crypto
    .createHash('sha256')
    .update(JSON.stringify({ b: f.business.toLowerCase(), m: mobileDigits, i: items.map((x) => [x.handle || x.name, x.cases]) }))
    .digest('hex');
  const prev = recentFingerprints.get(fp);
  if (prev && Date.now() - prev.at < DUP_WINDOW_MS) {
    return NextResponse.json(
      { ok: false, error: `This quote request was already submitted (reference ${prev.ref}).` },
      { status: 409 },
    );
  }

  const d = new Date();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  const ref = `Q-${d.toISOString().slice(2, 10).replace(/-/g, '')}-${suffix}`;
  const when = dubaiTime();
  const total = items.reduce((a, i) => a + i.cases, 0);
  const list = items.map((i) => `${i.cases} × ${i.name}${i.sku ? ` (${i.sku})` : ''}`).join('\n');
  const rows = items
    .map(
      (i) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee">${escHtml(i.name)}<br><span style="color:#777;font-size:12px">${escHtml(i.sku || i.handle)}</span></td><td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:right;white-space:nowrap"><b>${i.cases}</b> ${i.cases === 1 ? 'case' : 'cases'}</td></tr>`,
    )
    .join('');

  const kv = [
    ['Business', f.business],
    ['Type', f.type],
    ['Location', [f.area, f.emirate].filter(Boolean).join(', ')],
    ['Contact', f.name],
    ['Mobile / WhatsApp', f.mobile],
    ['Email', f.email],
    ['Ordering', f.frequency],
    ['First delivery from', f.date],
    ['Trade licence', f.licence],
    ['Marketing opt-in', f.marketing ? 'Yes' : 'No'],
  ]
    .filter((r) => r[1])
    .map((r) => `<tr><td style="padding:4px 12px 4px 0;color:#777">${r[0]}</td><td style="padding:4px 0">${escHtml(r[1])}</td></tr>`)
    .join('');

  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#161514;max-width:640px">
    <h2 style="font-weight:normal;margin:0 0 4px">Quote request ${ref}</h2>
    <p style="color:#777;margin:0 0 18px">${escHtml(when)} (Dubai) · ${items.length} products · ${total} cases</p>
    <table style="border-collapse:collapse;margin-bottom:18px">${kv}</table>
    <table style="border-collapse:collapse;width:100%;border-top:1px solid #eee">${rows}</table>
    ${f.notes ? `<p style="margin:18px 0 0"><b>Notes</b><br>${escHtml(f.notes).replace(/\n/g, '<br>')}</p>` : ''}
    ${mobileDigits ? `<p style="margin:22px 0 0"><a href="https://wa.me/${mobileDigits}" style="background:#13773d;color:#fff;padding:10px 16px;border-radius:999px;text-decoration:none">Reply on WhatsApp</a></p>` : ''}
    <p style="color:#999;font-size:12px;margin-top:22px">Sent from the Montone website quote form.</p></div>`;
  const text = `Quote request ${ref}\n${when}\n\nBusiness: ${f.business} (${f.type})\nLocation: ${[f.area, f.emirate].filter(Boolean).join(', ')}\nContact: ${f.name}, ${f.mobile} ${f.email}\nOrdering: ${f.frequency} ${f.date}\nTrade licence: ${f.licence}\n\n${list}\n\nNotes: ${f.notes}`;

  const headers = [
    'Received (Dubai)', 'Reference', 'Business', 'Type', 'Emirate', 'Area',
    'Contact', 'Mobile', 'Email', 'Ordering', 'First delivery', 'Trade licence',
    'Products', 'Total cases', 'Notes', 'Marketing opt-in', 'Status',
  ];
  const row = [
    when, ref, f.business, f.type, f.emirate, f.area,
    f.name, f.mobile, f.email, f.frequency, f.date, f.licence,
    list, total, f.notes, f.marketing ? 'Yes' : 'No', 'New',
  ];

  const [emailSent, sheetSaved] = await Promise.all([
    sendEmail({ subject: `Quote request ${ref} · ${f.business}`, html, text, replyTo: f.email || undefined }).catch(() => false),
    sendSheet('quote', headers, row),
  ]);

  const delivered = [emailSent && 'email', sheetSaved && 'sheet'].filter(Boolean);

  // Never report success when NO destination actually received the quote
  if (delivered.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        ref,
        delivered: [],
        error: 'Automated quote delivery is not currently available. Please send your quote directly on WhatsApp.',
      },
      { status: 503 },
    );
  }

  recentFingerprints.set(fp, { ref, at: Date.now() });
  return NextResponse.json({ ok: true, ref, delivered });
}
