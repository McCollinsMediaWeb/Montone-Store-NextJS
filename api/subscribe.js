import { clip, body, sendSheet, dubaiTime } from './_lib.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const b = body(req);
  if (b.website) return res.status(200).json({ ok: true });
  const email = clip(b.email, 160).toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  const saved = await sendSheet('subscribe', ['Signed up (Dubai)', 'Email', 'Source', 'Shopping for'], [dubaiTime(), email, clip(b.source, 30), b.mode === 'trade' ? 'Café / trade' : 'Home']);
  return res.status(200).json({ ok: true, saved });
}
