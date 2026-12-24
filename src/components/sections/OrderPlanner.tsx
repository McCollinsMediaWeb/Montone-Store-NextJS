'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Product } from '@/lib/shopify/types';
import { PLANNER_LINES, VENUES, VENUE_MAP } from '@/lib/data/storefront-config';
import { CASE_SIZE, packLabelFrom, shortTitle } from '@/lib/utils/format';
import { useStore } from '@/components/common/StoreProvider';

interface OrderPlannerProps {
  initialVenue?: string;
  products?: Product[];
}

export function OrderPlanner({ initialVenue = 'cafe', products = [] }: OrderPlannerProps) {
  const router = useRouter();
  const { addQuoteItem, setMode, showToast } = useStore();
  const byHandle = useMemo(() => new Map(products.map((p) => [p.handle, p])), [products]);

  const startVenue = VENUE_MAP[initialVenue] || VENUE_MAP.cafe;
  const [venueKey, setVenueKey] = useState(startVenue.key);
  const [orders, setOrders] = useState(startVenue.orders);
  const [days, setDays] = useState(7);
  const [freq, setFreq] = useState<1 | 2 | 4>(1);
  const [mix, setMix] = useState<Record<string, number>>({ ...startVenue.mix });

  const currentVenue = VENUE_MAP[venueKey] || VENUE_MAP.cafe;
  const ordersLabel =
    currentVenue.unit === 'covers'
      ? 'Covers per day'
      : currentVenue.unit === 'drinks'
        ? 'Drinks per day'
        : 'Orders per day';

  const rows = useMemo(() => {
    return PLANNER_LINES.map((line) => {
      const serv = Math.round(((orders * (mix[line.key] || 0)) / 100) * days);
      const units = (serv * line.dose) / line.size;
      const perDel = units * freq * 1.1;
      const cases = perDel > 0 ? Math.ceil(perDel / CASE_SIZE) : 0;
      return { ...line, serv, perDel, cases };
    });
  }, [orders, days, freq, mix]);

  const totalCases = rows.reduce((sum, r) => sum + r.cases, 0);
  const periodLabel = freq === 1 ? 'every week' : freq === 2 ? 'every 2 weeks' : 'every month';

  function selectVenue(key: string) {
    const v = VENUE_MAP[key];
    if (!v) return;
    setVenueKey(key);
    setOrders(v.orders);
    setMix({ ...v.mix });
  }

  function handleAddToQuote() {
    setMode('trade');
    rows.forEach((row) => {
      for (let i = 0; i < row.cases; i += 1) {
        const handle = row.handles[i % row.handles.length];
        const live = byHandle.get(handle);
        const fallbackLabel = handle
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');
        addQuoteItem(
          {
            id: handle,
            handle,
            title: live ? live.title : fallbackLabel,
            sku: live?.variants[0]?.sku || '',
            packLabel: live ? packLabelFrom(live.sizeLabel, live.packNoun) : `Sold by the case · ${row.packNoun}`,
            imageUrl: live?.images[0]?.url || '',
          },
          1,
        );
      }
    });
    showToast(`Added ${totalCases} cases to quote list`);
    router.push('/pages/request-a-quote');
  }

  return (
    <div className="planner" id="planner">
      <div className="pl-in">
        <div className="grp">
          <span className="gl">Your venue</span>
          <div className="chips" style={{ flexWrap: 'wrap' }}>
            {VENUES.map((v) => (
              <button
                key={v.key}
                type="button"
                className="chip"
                aria-pressed={v.key === venueKey}
                onClick={() => selectVenue(v.key)}
              >
                {v.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grp">
          <label className="gl" htmlFor="porders">{ordersLabel}</label>
          <div className="num">
            <input
              type="number"
              id="porders"
              min={10}
              max={3000}
              step={10}
              value={orders}
              onChange={(e) => setOrders(Math.max(0, parseInt(e.target.value, 10) || 0))}
            />
            <input
              type="range"
              id="pordersr"
              min={20}
              max={800}
              step={10}
              value={Math.min(800, orders)}
              aria-label={ordersLabel}
              onChange={(e) => setOrders(Math.max(0, parseInt(e.target.value, 10) || 0))}
            />
          </div>
        </div>

        <div className="pl-live" id="pllive">
          <span>
            Suggested order
            <br />
            <span className="muted" style={{ fontSize: 12 }}>Breakdown below</span>
          </span>
          <b>{totalCases} cases</b>
        </div>

        <div className="grp">
          <span className="gl">Days open a week</span>
          <div className="seg" style={{ justifySelf: 'start' }}>
            {[5, 6, 7].map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={days === d}
                onClick={() => setDays(d)}
              >
                {d} days
              </button>
            ))}
          </div>
        </div>

        <div className="grp">
          <span className="gl">How often you want deliveries</span>
          <div className="seg" style={{ justifySelf: 'start' }}>
            {([
              [1, 'Weekly'],
              [2, 'Every 2 weeks'],
              [4, 'Monthly'],
            ] as const).map(([f, label]) => (
              <button
                key={f}
                type="button"
                aria-pressed={freq === f}
                onClick={() => setFreq(f)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grp">
          <span className="gl">Share of orders that include each line</span>
          <div className="mix">
            {PLANNER_LINES.map((line) => (
              <div key={line.key} className="mix-r">
                <b>{line.name}</b>
                <output>{mix[line.key] || 0}%</output>
                <small>{line.hint} · {line.dose} {line.doseUnit} each</small>
                <input
                  type="range"
                  min={0}
                  max={60}
                  value={mix[line.key] || 0}
                  aria-label={`${line.name} share of orders`}
                  onChange={(e) =>
                    setMix((prev) => ({ ...prev, [line.key]: parseInt(e.target.value, 10) || 0 }))
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="pl-out" id="plout" aria-live="polite">
        <h3>Your Suggested Order</h3>
        <div className="big">
          <b>{totalCases}</b>
          <span>cases {periodLabel}</span>
        </div>
        <table className="pl-tab">
          <thead>
            <tr>
              <th>Product line</th>
              <th>Serves a week</th>
              <th>Units per delivery</th>
              <th>Cases</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className={row.cases ? '' : 'zero'}>
                <td>
                  {row.name}
                  <small>
                    {row.handles
                      .map((h) => {
                        const live = byHandle.get(h);
                        return live ? shortTitle(live.title) : h.replace(/^montone-/, '').replace(/-/g, ' ');
                      })
                      .join(', ')}
                  </small>
                </td>
                <td>{row.serv.toLocaleString()}</td>
                <td>
                  {row.perDel.toFixed(1)}
                  <small>{row.packNoun}</small>
                </td>
                <td>{row.cases}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          type="button"
          className="btn block"
          disabled={totalCases === 0}
          onClick={handleAddToQuote}
        >
          Add {totalCases} Cases to Quote List
        </button>
        <p className="fine">
          Standard doses plus a 10% buffer, assuming {CASE_SIZE} units per case. Montone confirms case sizes
          and prices in your quote.
        </p>
      </aside>
    </div>
  );
}
