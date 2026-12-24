'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { VENUES } from '@/lib/data/storefront-config';
import { useStore } from '@/components/common/StoreProvider';
import { IconChat, IconCheck, IconMinus, IconPlus } from '@/components/common/Icons';
import { casesWord, waLink } from '@/lib/utils/format';
import type { QuoteItem } from '@/lib/shopify/types';

interface SentQuote {
  ref: string;
  business: string;
  items: QuoteItem[];
  delivered: boolean;
  waText: string;
}

const EMIRATES = [
  'Dubai',
  'Abu Dhabi',
  'Sharjah',
  'Ajman',
  'Ras Al Khaimah',
  'Fujairah',
  'Umm Al Quwain',
];

function buildWaText(
  ref: string,
  f: { business: string; type: string; area: string; emirate: string; name: string; mobile: string; email: string; notes: string },
  items: QuoteItem[],
) {
  const lines = items
    .map((c) => `- ${c.cases} ${casesWord(c.cases)}: ${c.title}${c.sku ? ` (${c.sku})` : ''}`)
    .join('\n');
  const loc = [f.area, f.emirate].filter(Boolean).join(', ');
  return `Quote request ${ref}\nBusiness: ${f.business}${f.type ? ` (${f.type})` : ''}${loc ? `, ${loc}` : ''}\nContact: ${f.name}, ${f.mobile}${f.email ? `, ${f.email}` : ''}\n\nProducts:\n${lines}${f.notes ? `\n\nNotes: ${f.notes}` : ''}`;
}

export function QuoteView() {
  const { quote, updateQuoteCases, removeQuoteItem, clearQuote } = useStore();

  const [business, setBusiness] = useState('');
  const [type, setType] = useState(VENUES[0].name);
  const [emirate, setEmirate] = useState('Dubai');
  const [area, setArea] = useState('');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [marketing, setMarketing] = useState(true);
  const [website, setWebsite] = useState('');

  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<SentQuote | null>(null);

  if (sent) {
    const totalCases = sent.items.reduce((sum, i) => sum + i.cases, 0);
    return (
      <div className="wrap">
        <div className="panel qdone">
          <span className="tick"><IconCheck /></span>
          <h1>Quote request sent</h1>
          <p className="muted" style={{ margin: 0 }}>
            {sent.delivered
              ? `Montone has your request and will reply on WhatsApp with prices for ${sent.business}.`
              : 'To make sure Montone receives it, send it on WhatsApp now.'}
          </p>
          <span className="ref">Reference {sent.ref}</span>
          <div className="qsum flat">
            <div className="qsh">
              <b>{sent.items.length} products · {totalCases} {casesWord(totalCases)}</b>
            </div>
            {sent.items.map((c) => (
              <div key={c.id} className="qline">
                {c.imageUrl ? (
                  <img src={c.imageUrl} alt={c.title} />
                ) : (
                  <div style={{ width: 52, height: 52, background: '#f4f3ef', borderRadius: 10 }} />
                )}
                <div>
                  <b>{c.title}</b>
                  <small>{c.packLabel}</small>
                </div>
                <span className="qq">{c.cases} {casesWord(c.cases)}</span>
              </div>
            ))}
          </div>
          <div className="qnext">
            <b>What happens next</b>
            <ol>
              <li>Montone checks your list and volumes.</li>
              <li>You get prices and delivery days on WhatsApp.</li>
              <li>Reply to confirm and your delivery is booked.</li>
            </ol>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <a
              className={sent.delivered ? 'btn ghost wa2' : 'btn wa'}
              href={waLink(sent.waText)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconChat /> {sent.delivered ? 'Also send on WhatsApp' : 'Send on WhatsApp'}
            </a>
            <Link className={sent.delivered ? 'btn' : 'btn ghost'} href="/collections/all?view=trade">
              Back to Catalogue
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!quote.length) {
    return (
      <div className="wrap">
        <div className="panel" style={{ textAlign: 'center', justifyItems: 'center' }}>
          <h1>Request a Quote</h1>
          <p className="muted" style={{ margin: 0, maxWidth: '44ch' }}>
            Your quote list is empty. Add products by the case from the catalogue, or let the order planner
            suggest quantities.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link className="btn" href="/collections/all?view=trade">Browse the Catalogue</Link>
            <Link className="btn ghost" href="/pages/order-planner">Order Planner</Link>
          </div>
        </div>
      </div>
    );
  }

  const totalCases = quote.reduce((sum, item) => sum + item.cases, 0);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;

    const miss = {
      business: !business.trim(),
      name: !name.trim(),
      mobile: !mobile.trim(),
    };
    setInvalid(miss);

    if (miss.business || miss.name || miss.mobile) {
      setError('Add your business name, your name and a mobile number so Montone can reply.');
      return;
    }

    setError(null);
    setSending(true);

    const f = {
      business: business.trim(),
      type,
      emirate,
      area: area.trim(),
      name: name.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      notes: notes.trim(),
      marketing,
      website,
    };

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...f,
          items: quote.map((c) => ({
            handle: c.handle,
            name: c.title,
            sku: c.sku,
            cases: c.cases,
            pack: c.packLabel,
          })),
          page: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Automated quote delivery is unavailable right now.');
      }

      const ref = String(json.ref || 'Q-PENDING');
      const delivered = Array.isArray(json.delivered) && json.delivered.length > 0;
      const itemsCopy = quote.map((x) => ({ ...x }));
      setSent({
        ref,
        business: f.business,
        items: itemsCopy,
        delivered,
        waText: buildWaText(ref, f, itemsCopy),
      });
      clearQuote();
      try {
        const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
        w.dataLayer?.push({ event: 'quote_request', ref });
      } catch {}
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : "We couldn't send your request just now. Try again, or send it directly on WhatsApp.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="wrap">
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href="/?view=trade">Home</Link>
        <span>/</span>
        <span>Request a quote</span>
      </nav>
      <div className="lhead">
        <h1>Request a Quote</h1>
        <p className="muted">
          Send your list with your business details. No account needed. Montone replies with your prices
          within one working day.
        </p>
      </div>
      <div className="qgrid">
        <aside className="qsum">
          <div className="qsh">
            <b>Your list</b>
            <span className="muted">{quote.length} products · {totalCases} {casesWord(totalCases)}</span>
          </div>
          {quote.map((c) => (
            <div key={c.id} className="qline">
              {c.imageUrl ? (
                <img src={c.imageUrl} alt={c.title} />
              ) : (
                <div style={{ width: 52, height: 52, background: '#f4f3ef', borderRadius: 10 }} />
              )}
              <div>
                <b>{c.title}</b>
                <small>{[c.sku, c.packLabel].filter(Boolean).join(' · ')}</small>
                <button
                  type="button"
                  className="link"
                  style={{ fontSize: 12.5, padding: '2px 0' }}
                  onClick={() => removeQuoteItem(c.id)}
                >
                  Remove
                </button>
              </div>
              <span className="step">
                <button
                  type="button"
                  aria-label="Decrease"
                  onClick={() => updateQuoteCases(c.id, -1)}
                >
                  <IconMinus />
                </button>
                <output>{c.cases}</output>
                <button
                  type="button"
                  aria-label="Increase"
                  onClick={() => updateQuoteCases(c.id, 1)}
                >
                  <IconPlus />
                </button>
              </span>
            </div>
          ))}
          <Link
            className="link"
            style={{ justifySelf: 'start', fontSize: 13.5, padding: '6px 0' }}
            href="/collections/all?view=trade"
          >
            Add more products
          </Link>
        </aside>

        <form className="qform" onSubmit={onSubmit} noValidate>
          <input
            className="hp"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
          <fieldset>
            <legend>Your business</legend>
            <div className="fgrid two-c">
              <div className="field">
                <label htmlFor="qb">Business name</label>
                <input
                  id="qb"
                  autoComplete="organization"
                  placeholder="Café Rosso"
                  required
                  aria-invalid={invalid.business || undefined}
                  value={business}
                  onChange={(e) => {
                    setBusiness(e.target.value);
                    if (e.target.value.trim()) setInvalid((p) => ({ ...p, business: false }));
                  }}
                />
              </div>
              <div className="field">
                <label htmlFor="qt">Business type</label>
                <select id="qt" value={type} onChange={(e) => setType(e.target.value)}>
                  {VENUES.map((v) => (
                    <option key={v.key} value={v.name}>{v.name}</option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="qe">Emirate</label>
                <select id="qe" value={emirate} onChange={(e) => setEmirate(e.target.value)}>
                  {EMIRATES.map((em) => (
                    <option key={em} value={em}>{em}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="qa">Area</label>
                <input
                  id="qa"
                  placeholder="e.g. JLT"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                />
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Contact</legend>
            <div className="fgrid two-c">
              <div className="field">
                <label htmlFor="qn">Your name</label>
                <input
                  id="qn"
                  autoComplete="name"
                  required
                  aria-invalid={invalid.name || undefined}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (e.target.value.trim()) setInvalid((p) => ({ ...p, name: false }));
                  }}
                />
              </div>
              <div className="field">
                <label htmlFor="qm">Mobile (WhatsApp)</label>
                <input
                  id="qm"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+971 5X XXX XXXX"
                  required
                  aria-invalid={invalid.mobile || undefined}
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value);
                    if (e.target.value.trim()) setInvalid((p) => ({ ...p, mobile: false }));
                  }}
                />
              </div>
              <div className="field" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="qem">Email <span className="opt-l">optional</span></label>
                <input
                  id="qem"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="qx">Notes <span className="opt-l">optional</span></label>
            <textarea
              id="qx"
              rows={3}
              placeholder="Anything we should know, such as brands you use now or delivery times"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <label className="check">
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
            />
            Send me new product launches and recipe ideas on WhatsApp. You can stop them at any time.
          </label>

          {error ? (
            <p className="ferr" role="alert">
              {error}{' '}
              <a
                className="link"
                href={waLink(
                  buildWaText(
                    '(not sent)',
                    { business, type, area, emirate, name, mobile, email, notes },
                    quote,
                  ),
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Send on WhatsApp
              </a>
            </p>
          ) : null}

          <button className="btn block" type="submit" disabled={sending}>
            {sending ? 'Sending…' : 'Send Quote Request'}
          </button>
          <p className="fine" style={{ margin: 0 }}>
            Montone uses these details only to reply to this request.
          </p>
        </form>
      </div>
    </div>
  );
}
