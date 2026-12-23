import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader.jsx';
import Reveal from '../components/motion/Reveal.jsx';

export default function Account() {
  return (
    <>
      <PageHeader
        eyebrow="Account"
        title="Sign in to see orders."
        lead="Account dashboard, order history and saved addresses come online once the backend reconnects."
      />
      <section style={{ padding: 'var(--sp-7) 0 var(--sp-11)' }}>
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-5)', maxWidth: '420px' }}>
          <Reveal>
            <form
              onSubmit={(e) => e.preventDefault()}
              style={{ display: 'grid', gap: 'var(--sp-4)' }}
            >
              <label style={{ display: 'grid', gap: 'var(--sp-2)' }}>
                <span className="caption">Email</span>
                <input
                  type="email"
                  placeholder="you@email.com"
                  style={inputStyle}
                />
              </label>
              <button className="btn btn-primary" type="submit" disabled>
                Send OTP <ArrowUpRight size={18} strokeWidth={1.5} />
              </button>
              <div style={{ color: 'var(--fg-dim)', fontSize: 'var(--fs-caption)' }}>
                Form is disabled while backend is offline. Design preview only.
              </div>
            </form>
          </Reveal>
          <Reveal>
            <Link to="/" className="caption" style={{ color: 'var(--accent)' }}>
              ← Back home
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

const inputStyle = {
  padding: 'var(--sp-4)',
  background: 'transparent',
  border: '1px solid var(--border-strong)',
  borderRadius: '2px',
  color: 'var(--fg)',
  fontFamily: 'inherit',
  fontSize: 'var(--fs-body)',
};
