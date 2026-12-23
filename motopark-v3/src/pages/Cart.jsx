import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader.jsx';
import Reveal from '../components/motion/Reveal.jsx';

export default function Cart() {
  return (
    <>
      <PageHeader eyebrow="Your cart" title="Nothing here yet." lead="Your cart is empty — because the backend isn't wired in yet. This is a design preview; real cart lands with the backend reconnect." />
      <section style={{ padding: 'var(--sp-7) 0 var(--sp-11)' }}>
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-5)' }}>
          <Reveal>
            <div
              style={{
                padding: 'var(--sp-10) var(--sp-5)',
                border: '1px solid var(--border)',
                borderRadius: '2px',
                display: 'grid',
                gap: 'var(--sp-5)',
                justifyItems: 'center',
                textAlign: 'center',
              }}
            >
              <ShoppingBag size={48} strokeWidth={1} color="var(--fg-dim)" />
              <div
                style={{
                  fontSize: 'var(--fs-display-m)',
                  letterSpacing: 'var(--tr-display-m)',
                  fontWeight: 500,
                }}
              >
                Pick something you&rsquo;ll actually ride with.
              </div>
              <Link to="/store" className="btn btn-primary">
                Browse the store <ArrowUpRight size={18} strokeWidth={1.5} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
