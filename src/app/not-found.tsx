import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap">
      <div className="panel" style={{ textAlign: 'center', justifyItems: 'center' }}>
        <h1>Page not found</h1>
        <p className="muted" style={{ margin: 0, maxWidth: '44ch' }}>
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link className="btn" href="/">Back to home</Link>
          <Link className="btn ghost" href="/collections/all">Browse products</Link>
        </div>
      </div>
    </div>
  );
}
