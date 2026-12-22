export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const clip = (s, n = 500) => String(s ?? '').trim().slice(0, n);
export function body(req) {
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  return b && typeof b === 'object' ? b : {};
}
export async function sendEmail({ subject, html, text, replyTo }) {
  const key = process.env.RESEND_API_KEY, to = process.env.QUOTE_EMAIL_TO;
  if (!key || !to) return false;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.QUOTE_EMAIL_FROM || 'Montone website <onboarding@resend.dev>',
      to: to.split(',').map(s => s.trim()).filter(Boolean),
      subject, html, text,
      ...(replyTo ? { reply_to: replyTo } : {})
    })
  });
  if (!r.ok) console.error('Resend error', r.status, await r.text().catch(() => ''));
  return r.ok;
}
export async function sendSheet(kind, headers, row) {
  const url = process.env.SHEET_WEBHOOK_URL;
  if (!url) return false;
  try {
    const r = await fetch(url, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, redirect: 'follow',
      body: JSON.stringify({ secret: process.env.SHEET_SECRET || '', kind, headers, row })
    });
    const t = await r.text();
    const ok = r.ok && /"ok"\s*:\s*true/.test(t);
    if (!ok) console.error('Sheet error', r.status, t.slice(0, 300));
    return ok;
  } catch (e) { console.error('Sheet error', e); return false; }
}
export function dubaiTime() {
  return new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dubai', dateStyle: 'medium', timeStyle: 'short' });
}
