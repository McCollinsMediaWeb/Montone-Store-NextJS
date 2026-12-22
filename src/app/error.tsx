'use client';

import Link from 'next/link';

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="wrap">
      <div className="panel" style={{ textAlign: 'center', justifyItems: 'center' }}>
        <h1>Something went wrong</h1>
        <p className="muted" style={{ margin: 0, maxWidth: '44ch' }}>
          We couldn&apos;t load this page just now. Please try again.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button type="button" className="btn" onClick={() => reset()}>Try again</button>
          <Link className="btn ghost" href="/">Back to home</Link>
        </div>
      </div>
    </div>
  );
}
