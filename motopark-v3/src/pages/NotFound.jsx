import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        padding: 'var(--sp-11) 0',
      }}
    >
      <div className="container" style={{ display: 'grid', gap: 'var(--sp-5)' }}>
        <div className="caption" style={{ color: 'var(--accent)' }}>404</div>
        <h1
          style={{
            fontSize: 'var(--fs-display-xl)',
            letterSpacing: 'var(--tr-display-xl)',
            maxWidth: '14ch',
          }}
        >
          Wrong turn.
        </h1>
        <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body-l)', maxWidth: '48ch' }}>
          That page doesn&rsquo;t exist. Let&rsquo;s get you back on the road.
        </p>
        <Link to="/" className="btn btn-primary" style={{ width: 'fit-content' }}>
          Back home <ArrowUpRight size={18} strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}
