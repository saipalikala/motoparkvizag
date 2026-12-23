import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowUpRight, Minus, Plus, X } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader.jsx';
import Reveal from '../components/motion/Reveal.jsx';
import { useCart } from '../contexts/CartContext.jsx';
import { formatPrice } from '../lib/format.js';

export default function Cart() {
  const { items, subtotal, count, setQty, remove } = useCart();

  if (items.length === 0) {
    return (
      <>
        <PageHeader eyebrow="Your cart" title="Nothing here yet." lead="Pick something you'll actually ride with." />
        <section className="mp-section" style={{ padding: 'var(--sp-7) 0 var(--sp-11)' }}>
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
                  Your cart is empty.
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

  const shippingFree = subtotal >= 2000;
  const shipping = shippingFree ? 0 : 99;
  const total = subtotal + shipping;

  return (
    <>
      <PageHeader
        eyebrow={`Your cart · ${count} ${count === 1 ? 'item' : 'items'}`}
        title="Ready to ride?"
        lead="Review your order and head to checkout."
      />
      <section className="mp-section" style={{ padding: 'var(--sp-8) 0 var(--sp-11)' }}>
        <div className="container mp-split">
          {/* ---- Line items ---- */}
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 0 }}>
            {items.map((it, i) => (
              <li
                key={it.lineKey}
                className="mp-cart-line"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '100px 1fr auto',
                  gap: 'var(--sp-5)',
                  alignItems: 'center',
                  paddingBlock: 'var(--sp-5)',
                  borderTop: i === 0 ? '1px solid var(--border)' : 'none',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <Link
                  to={`/product/${it.productId}`}
                  style={{
                    aspectRatio: '5 / 6',
                    overflow: 'hidden',
                    background: 'var(--bg-elev)',
                  }}
                >
                  <img
                    src={it.product.image}
                    alt={it.product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Link>
                <div style={{ display: 'grid', gap: 'var(--sp-2)', minWidth: 0 }}>
                  <div className="caption" style={{ color: 'var(--fg-dim)' }}>
                    {it.product.brand}
                  </div>
                  <Link
                    to={`/product/${it.productId}`}
                    style={{
                      fontSize: 'var(--fs-heading)',
                      fontWeight: 500,
                      letterSpacing: 'var(--tr-heading)',
                      color: 'var(--fg)',
                    }}
                  >
                    {it.product.name}
                  </Link>
                  <div style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body)' }}>
                    Size {it.size ?? 'One'} · {formatPrice(it.product.price)}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)', marginTop: 'var(--sp-2)', flexWrap: 'wrap' }}>
                    <QtyStepper qty={it.qty} onChange={(q) => setQty(it.lineKey, q)} />
                    <button
                      onClick={() => remove(it.lineKey)}
                      className="caption"
                      style={{
                        color: 'var(--fg-muted)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 'var(--sp-2)',
                      }}
                    >
                      <X size={12} strokeWidth={1.5} /> Remove
                    </button>
                  </div>
                </div>
                <div className="mp-cart-price" style={{ fontWeight: 500, fontSize: 'var(--fs-body-l)' }}>
                  {formatPrice(it.product.price * it.qty)}
                </div>
              </li>
            ))}
          </ul>

          {/* ---- Summary ---- */}
          <aside
            className="mp-side-sticky"
            style={{
              padding: 'var(--sp-6)',
              border: '1px solid var(--border)',
              borderRadius: '2px',
              display: 'grid',
              gap: 'var(--sp-5)',
              background: 'var(--bg-elev)',
            }}
          >
            <div className="caption">Order summary</div>
            <SummaryRow label="Subtotal" value={formatPrice(subtotal)} />
            <SummaryRow
              label="Shipping"
              value={shippingFree ? 'Free' : formatPrice(shipping)}
              hint={shippingFree ? undefined : `Free over ${formatPrice(2000)}`}
            />
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--sp-4)' }}>
              <SummaryRow label="Total" value={formatPrice(total)} big />
            </div>
            <Link to="/checkout" className="btn btn-primary" style={{ justifyContent: 'center' }}>
              Proceed to checkout <ArrowUpRight size={18} strokeWidth={1.5} />
            </Link>
            <div className="micro" style={{ color: 'var(--fg-dim)', textAlign: 'center' }}>
              Taxes calculated at checkout
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function QtyStepper({ qty, onChange }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        border: '1px solid var(--border-strong)',
        borderRadius: '2px',
      }}
    >
      <button
        aria-label="Decrease"
        onClick={() => onChange(qty - 1)}
        style={{ width: 32, height: 32, color: 'var(--fg-muted)' }}
      >
        <Minus size={14} strokeWidth={1.5} />
      </button>
      <span style={{ width: 32, textAlign: 'center' }}>{qty}</span>
      <button
        aria-label="Increase"
        onClick={() => onChange(qty + 1)}
        style={{ width: 32, height: 32, color: 'var(--fg-muted)' }}
      >
        <Plus size={14} strokeWidth={1.5} />
      </button>
    </div>
  );
}

function SummaryRow({ label, value, hint, big }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 'var(--sp-3)' }}>
      <div>
        <div style={{ color: big ? 'var(--fg)' : 'var(--fg-muted)' }}>{label}</div>
        {hint ? <div className="micro" style={{ color: 'var(--fg-dim)', marginTop: 2 }}>{hint}</div> : null}
      </div>
      <div
        style={{
          fontWeight: 500,
          fontSize: big ? 'var(--fs-display-m)' : 'var(--fs-body-l)',
          letterSpacing: big ? 'var(--tr-display-m)' : 'var(--tr-body)',
        }}
      >
        {value}
      </div>
    </div>
  );
}
