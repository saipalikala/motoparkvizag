import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader.jsx';
import Reveal from '../components/motion/Reveal.jsx';
import { useCart } from '../contexts/CartContext.jsx';
import { useToast } from '../contexts/ToastContext.jsx';
import { formatPrice } from '../lib/format.js';
import { getShippingConfig, submitOrder } from '../data/catalog.js';
import { hasApi } from '../lib/api.js';

const STEPS = ['Contact', 'Address', 'Delivery', 'Payment'];

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const toast = useToast();
  const [step, setStep] = useState(0);
  // Server-authoritative shipping rule (GET /api/store-config), with the same
  // defaults the backend hard-codes as a fallback.
  const [ship, setShip] = useState({ freeThreshold: 2000, flatRate: 150, freeShippingEnabled: true });
  const [placing, setPlacing] = useState(false);
  const [result, setResult] = useState(null); // { kind: 'needs-payment' | 'error', message }
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
    delivery: 'standard',
  });

  useEffect(() => {
    let on = true;
    getShippingConfig().then((cfg) => on && setShip(cfg));
    return () => { on = false; };
  }, []);

  if (items.length === 0) {
    return (
      <>
        <PageHeader eyebrow="Checkout" title="Cart is empty." lead="Add something to the cart before you check out." />
        <section className="mp-section" style={{ padding: 'var(--sp-7) 0 var(--sp-11)' }}>
          <div className="container">
            <Link to="/store" className="btn btn-primary" style={{ width: 'fit-content' }}>
              Browse the store <ArrowUpRight size={18} strokeWidth={1.5} />
            </Link>
          </div>
        </section>
      </>
    );
  }

  // Standard shipping follows the server's rule; express is a frontend-only tier.
  const standardShip = ship.freeShippingEnabled && subtotal >= ship.freeThreshold ? 0 : ship.flatRate;
  const shipping = form.delivery === 'express' ? 199 : standardShip;
  const total = subtotal + shipping;

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  const placeOrder = async () => {
    setResult(null);

    // No backend configured (preview build) — don't attempt a request; tell the
    // visitor plainly rather than leaking a dev hint.
    if (!hasApi) {
      setResult({
        kind: 'preview',
        message:
          "This is a preview store — online checkout isn't live yet. Browse freely; ordering opens once the shop is live.",
      });
      return;
    }

    setPlacing(true);
    const shippingAddress = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      address: [form.line1, form.line2].filter(Boolean).join(', '),
      city: form.city,
      state: form.state,
      pincode: form.pincode,
    };
    try {
      const res = await submitOrder({ items, shippingAddress, paymentMethod: 'razorpay' });

      if (res.ok) {
        toast('Order placed — thank you!');
        clear();
        setTimeout(() => navigate('/'), 900);
        return;
      }

      const msg = res.data?.message || `Server responded ${res.status}`;
      // The backend validates the cart, then requires a verified Razorpay payment.
      // Hitting that is the expected stopping point until test keys are added.
      if (res.status === 400 && /payment/i.test(msg)) {
        setResult({
          kind: 'needs-payment',
          message:
            'Your cart was validated by the live server. Completing the order needs ' +
            'Razorpay — add RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET (test mode) to backend/.env to enable real checkout.',
        });
      } else {
        setResult({ kind: 'error', message: msg });
      }
    } catch {
      // Network/timeout — backend not reachable.
      setResult({
        kind: 'error',
        message: "We couldn't reach the server just now. Please try again in a moment.",
      });
    } finally {
      setPlacing(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Checkout"
        title="Final details."
        lead="Four quick steps. Your cart is priced and validated by the live server; the final payment step uses Razorpay."
      />

      <section className="mp-section" style={{ padding: 'var(--sp-8) 0 var(--sp-11)' }}>
        <div className="container mp-split">
          {/* ---- Steps + form ---- */}
          <div style={{ display: 'grid', gap: 'var(--sp-7)' }}>
            <Stepper current={step} />

            {step === 0 && (
              <Panel title="Contact">
                <Input label="Full name" value={form.name} onChange={update('name')} placeholder="Sai Palikala" />
                <Input label="Email" type="email" value={form.email} onChange={update('email')} placeholder="you@email.com" />
                <Input label="Phone" type="tel" value={form.phone} onChange={update('phone')} placeholder="+91 9xxxxxxxxx" />
              </Panel>
            )}

            {step === 1 && (
              <Panel title="Shipping address">
                <Input label="Address line 1" value={form.line1} onChange={update('line1')} />
                <Input label="Address line 2" value={form.line2} onChange={update('line2')} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--sp-4)' }}>
                  <Input label="City" value={form.city} onChange={update('city')} />
                  <Input label="State" value={form.state} onChange={update('state')} />
                </div>
                <Input label="Pincode" value={form.pincode} onChange={update('pincode')} />
              </Panel>
            )}

            {step === 2 && (
              <Panel title="Delivery">
                <DeliveryOption
                  value="standard"
                  label="Standard"
                  sub={`4–7 business days · Free over ${formatPrice(ship.freeThreshold)}`}
                  price={standardShip === 0 ? 'Free' : formatPrice(standardShip)}
                  selected={form.delivery}
                  onSelect={(v) => setForm((f) => ({ ...f, delivery: v }))}
                />
                <DeliveryOption
                  value="express"
                  label="Express"
                  sub="2–3 business days · Tier-1 cities"
                  price={formatPrice(199)}
                  selected={form.delivery}
                  onSelect={(v) => setForm((f) => ({ ...f, delivery: v }))}
                />
              </Panel>
            )}

            {step === 3 && (
              <Panel title="Payment">
                <p style={{ color: 'var(--fg-muted)' }}>
                  Payment happens through Razorpay — UPI, cards, netbanking. Placing the order sends your
                  cart to the live server, which prices and validates it before payment.
                </p>
                <div
                  style={{
                    display: 'flex',
                    gap: 'var(--sp-3)',
                    flexWrap: 'wrap',
                    marginTop: 'var(--sp-3)',
                  }}
                >
                  {['UPI', 'Card', 'Netbanking', 'Razorpay secured'].map((m) => (
                    <span
                      key={m}
                      className="caption"
                      style={{
                        padding: '6px var(--sp-3)',
                        border: '1px solid var(--border)',
                        borderRadius: '999px',
                        color: 'var(--fg-muted)',
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>

                {result && (() => {
                  const isInfo = result.kind === 'needs-payment' || result.kind === 'preview';
                  const heading =
                    result.kind === 'needs-payment' ? '✓ Server validated your cart'
                    : result.kind === 'preview' ? 'Preview store'
                    : null;
                  return (
                    <div
                      role="status"
                      style={{
                        marginTop: 'var(--sp-4)',
                        padding: 'var(--sp-4)',
                        borderRadius: '2px',
                        border: '1px solid',
                        borderColor: isInfo ? 'var(--accent)' : 'var(--border-strong)',
                        background: isInfo ? 'var(--accent-tint)' : 'transparent',
                        color: 'var(--fg-muted)',
                        fontSize: 'var(--fs-body)',
                        lineHeight: 1.5,
                      }}
                    >
                      {heading && (
                        <div className="caption" style={{ color: 'var(--accent)', marginBottom: 'var(--sp-2)' }}>
                          {heading}
                        </div>
                      )}
                      {result.message}
                    </div>
                  );
                })()}
              </Panel>
            )}

            <div style={{ display: 'flex', gap: 'var(--sp-3)', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <button className="btn btn-ghost" onClick={back} disabled={step === 0 || placing} style={{ opacity: step === 0 ? 0.4 : 1 }}>
                ← Back
              </button>
              {step < STEPS.length - 1 ? (
                <button className="btn btn-primary" onClick={next}>
                  Continue to {STEPS[step + 1]} <ArrowUpRight size={18} strokeWidth={1.5} />
                </button>
              ) : (
                <button className="btn btn-primary" onClick={placeOrder} disabled={placing} style={{ opacity: placing ? 0.6 : 1 }}>
                  {placing ? 'Placing…' : `Place order · ${formatPrice(total)}`}
                  {!placing && <ArrowUpRight size={18} strokeWidth={1.5} />}
                </button>
              )}
            </div>
          </div>

          {/* ---- Order summary ---- */}
          <aside
            className="mp-side-sticky"
            style={{
              padding: 'var(--sp-6)',
              border: '1px solid var(--border)',
              borderRadius: '2px',
              background: 'var(--bg-elev)',
              display: 'grid',
              gap: 'var(--sp-5)',
            }}
          >
            <div className="caption">Order · {items.length} {items.length === 1 ? 'item' : 'items'}</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 'var(--sp-4)' }}>
              {items.map((it) => (
                <li key={it.lineKey} style={{ display: 'flex', gap: 'var(--sp-4)', alignItems: 'center' }}>
                  <div style={{ width: 56, height: 56, overflow: 'hidden', background: 'var(--bg)', flexShrink: 0 }}>
                    <img src={it.product.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 'var(--fs-body)', fontWeight: 500 }}>{it.product.name}</div>
                    <div className="micro" style={{ color: 'var(--fg-dim)' }}>
                      {it.product.brand} · {it.size ?? 'One'} · ×{it.qty}
                    </div>
                  </div>
                  <div style={{ fontSize: 'var(--fs-body)' }}>{formatPrice(it.product.price * it.qty)}</div>
                </li>
              ))}
            </ul>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--sp-4)', display: 'grid', gap: 'var(--sp-2)' }}>
              <Row label="Subtotal" value={formatPrice(subtotal)} />
              <Row label="Shipping" value={shipping === 0 ? 'Free' : formatPrice(shipping)} />
              <Row label="Total" value={formatPrice(total)} big />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Stepper({ current }) {
  return (
    <ol className="mp-stepper" style={{ display: 'flex', gap: 'var(--sp-3)', listStyle: 'none', padding: 0, margin: 0 }}>
      {STEPS.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li
            key={s}
            style={{
              flex: 1,
              padding: 'var(--sp-3) var(--sp-4)',
              borderTop: `2px solid ${done || active ? 'var(--accent)' : 'var(--border)'}`,
              color: active ? 'var(--fg)' : 'var(--fg-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--sp-2)',
            }}
          >
            {done ? <Check size={14} strokeWidth={2} color="var(--accent)" /> : (
              <span className="caption" style={{ color: active ? 'var(--accent)' : 'var(--fg-dim)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
            )}
            <span className="caption" style={{ color: active ? 'var(--fg)' : 'var(--fg-muted)' }}>{s}</span>
          </li>
        );
      })}
    </ol>
  );
}

function Panel({ title, children }) {
  return (
    <Reveal>
      <div
        style={{
          padding: 'var(--sp-6)',
          border: '1px solid var(--border)',
          borderRadius: '2px',
          display: 'grid',
          gap: 'var(--sp-4)',
        }}
      >
        <div
          style={{
            fontSize: 'var(--fs-display-m)',
            letterSpacing: 'var(--tr-display-m)',
            fontWeight: 500,
            marginBottom: 'var(--sp-2)',
          }}
        >
          {title}
        </div>
        {children}
      </div>
    </Reveal>
  );
}

function Input({ label, type = 'text', value, onChange, placeholder }) {
  return (
    <label style={{ display: 'grid', gap: 'var(--sp-2)' }}>
      <span className="caption">{label}</span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          padding: 'var(--sp-4)',
          background: 'transparent',
          border: '1px solid var(--border-strong)',
          borderRadius: '2px',
          color: 'var(--fg)',
          fontFamily: 'inherit',
          fontSize: 'var(--fs-body)',
        }}
      />
    </label>
  );
}

function DeliveryOption({ value, label, sub, price, selected, onSelect }) {
  const active = selected === value;
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      aria-pressed={active}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'var(--sp-4)',
        border: '1px solid',
        borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
        background: active ? 'rgba(255, 75, 31, 0.08)' : 'transparent',
        borderRadius: '2px',
        color: 'var(--fg)',
        textAlign: 'left',
        gap: 'var(--sp-4)',
      }}
    >
      <div>
        <div style={{ fontSize: 'var(--fs-body-l)', fontWeight: 500 }}>{label}</div>
        <div className="micro" style={{ color: 'var(--fg-dim)', marginTop: 4 }}>{sub}</div>
      </div>
      <div style={{ fontSize: 'var(--fs-body-l)', fontWeight: 500 }}>{price}</div>
    </button>
  );
}

function Row({ label, value, big }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--sp-3)' }}>
      <div style={{ color: big ? 'var(--fg)' : 'var(--fg-muted)' }}>{label}</div>
      <div style={{
        fontWeight: 500,
        fontSize: big ? 'var(--fs-display-m)' : 'var(--fs-body-l)',
        letterSpacing: big ? 'var(--tr-display-m)' : 'var(--tr-body)',
      }}>
        {value}
      </div>
    </div>
  );
}
