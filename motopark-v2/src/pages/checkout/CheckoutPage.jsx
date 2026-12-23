import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Check,
  Lock,
  Truck,
  ShoppingBag,
  Tag,
  X,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import Field from '@/components/ui/Field.jsx';
import { useCart } from '@/contexts/CartContext.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { formatINR } from '@/lib/format.js';
import { cloudinaryUrl } from '@/lib/image.js';
import { STORE } from '@/config/store.js';
import { loadRazorpay, RAZORPAY_KEY_ID } from '@/lib/razorpay.js';
import { createRazorpayOrder, verifyPayment, getCheckoutStatus } from '@/services/checkout.js';
import { createOrder } from '@/services/orders.js';
import { validateCoupon } from '@/services/coupons.js';
import { INDIAN_STATES } from '@/config/geo.js';
import { api } from '@/lib/api.js';
import styles from './CheckoutPage.module.css';

export default function CheckoutPage() {
  const { items, count, subtotalINR, updateQty, removeItem, lineKey, clear: clearCart } = useCart();
  const { user, isAuthed } = useAuth();
  const savedAddresses = user?.savedAddresses || [];

  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState(null); // { id, paymentId }
  const [errors, setErrors] = useState({});
  const [confirming, setConfirming] = useState(false);
  const [shippingConfig, setShippingConfig] = useState(null);

  useEffect(() => {
    let alive = true;
    api
      .get('/store-config')
      .then(({ data }) => {
        if (alive && data?.settings?.shipping) {
          setShippingConfig(data.settings.shipping);
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  // Coupon state
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponValidating, setCouponValidating] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  // Clear applied coupon if cart subtotal drops or items change so minimum thresholds stay honest
  const lastValidatedSubRef = useRef(null);
  useEffect(() => {
    if (appliedCoupon && lastValidatedSubRef.current !== null && lastValidatedSubRef.current !== subtotalINR) {
      validateCoupon(appliedCoupon.code, subtotalINR).then((res) => {
        if (res.valid && res.coupon) {
          setAppliedCoupon(res.coupon);
          lastValidatedSubRef.current = subtotalINR;
        } else {
          setAppliedCoupon(null);
          setCouponSuccess('');
          setCouponError(res.message || 'Promo code no longer applies to the updated cart.');
        }
      });
    }
  }, [subtotalINR, appliedCoupon]);

  const handleApplyCoupon = async (e) => {
    e?.preventDefault();
    if (!couponInput.trim()) return;
    setCouponValidating(true);
    setCouponError('');
    setCouponSuccess('');

    const res = await validateCoupon(couponInput.trim(), subtotalINR);
    setCouponValidating(false);

    if (res.valid && res.coupon) {
      setAppliedCoupon(res.coupon);
      lastValidatedSubRef.current = subtotalINR;
      setCouponSuccess(res.message || `Coupon '${res.coupon.code}' applied.`);
    } else {
      setAppliedCoupon(null);
      setCouponError(res.message || 'Invalid coupon code');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    lastValidatedSubRef.current = null;
    setCouponInput('');
    setCouponError('');
    setCouponSuccess('');
  };

  // Razorpay + 4s UPI webhook poll refs
  const pollRef = useRef(null);
  const rzpRef = useRef(null);

  const stopPolling = () => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
    setConfirming(false);
  };

  const dismissRazorpay = () => {
    try {
      rzpRef.current?.close();
    } catch {
      /* already closed */
    }
    rzpRef.current = null;

    window.setTimeout(() => {
      document.querySelectorAll('.razorpay-container, .razorpay-backdrop').forEach((el) => el.remove());
      if (document.body.style.overflow === 'hidden') {
        document.body.style.removeProperty('overflow');
        document.body.style.removeProperty('contain');
      }
    }, 400);
  };

  useEffect(
    () => () => {
      if (pollRef.current) clearInterval(pollRef.current);
    },
    [],
  );

  // Delivery form (pre-filled from first saved address when signed in)
  const [form, setForm] = useState(() => {
    const a = savedAddresses[0];
    return {
      name: a?.name || user?.name || '',
      phone: a?.phone || user?.phone || '',
      email: user?.email || '',
      address: a?.address || '',
      city: a?.city || '',
      state: a?.state || '',
      pincode: a?.pincode || '',
    };
  });

  const fillFromSaved = (a) => {
    setForm((f) => ({
      ...f,
      name: a.name || f.name,
      phone: a.phone || f.phone,
      address: a.address || '',
      city: a.city || '',
      state: a.state || '',
      pincode: a.pincode || '',
    }));
    setErrors({});
  };

  const flatRate = typeof shippingConfig?.flatRate === 'number' ? shippingConfig.flatRate : STORE.shippingFlat;
  const freeThreshold =
    typeof shippingConfig?.freeThreshold === 'number' ? shippingConfig.freeThreshold : STORE.freeShipThreshold;
  const freeShippingEnabled = shippingConfig?.freeShippingEnabled !== false;

  const discountINR = appliedCoupon?.discountINR || 0;
  const netSubtotal = Math.max(0, subtotalINR - discountINR);
  const delivery = freeShippingEnabled && netSubtotal >= freeThreshold ? 0 : flatRate;
  const total = netSubtotal + delivery;

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) {
      setErrors((e) => {
        const n = { ...e };
        delete n[k];
        return n;
      });
    }
  };

  const validateAddress = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!/^\d{10}$/.test(form.phone.trim())) e.phone = 'Enter a valid 10-digit number';
    if (!form.address.trim()) e.address = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!form.state) e.state = 'Select a state';
    if (!/^\d{6}$/.test(form.pincode.trim())) e.pincode = 'Enter a valid 6-digit pincode';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const startPolling = (razorpayOrderId) => {
    if (!razorpayOrderId || pollRef.current) return;
    setConfirming(true);

    const deadline = Date.now() + 4 * 60 * 1000;

    pollRef.current = setInterval(async () => {
      if (Date.now() > deadline) return stopPolling();

      const res = await getCheckoutStatus(razorpayOrderId);
      if (res?.status !== 'placed' || !res.orderId) return;

      stopPolling();
      dismissRazorpay();
      clearCart();
      setError('');
      setPlaced((prev) => prev || { id: res.orderId });
      setPaying(false);
    }, 4000);
  };

  const handlePay = async () => {
    setError('');
    if (!validateAddress()) {
      setError('Please complete your shipping details before placing the order.');
      return;
    }
    if (!RAZORPAY_KEY_ID) {
      setError('Online payment isn’t configured yet (missing Razorpay key). Please try again later.');
      return;
    }
    setPaying(true);
    try {
      const ok = await loadRazorpay();
      if (!ok) throw new Error('Couldn’t load the payment gateway — check your connection and retry.');

      const rp = await createRazorpayOrder({
        items: items.map((i) => ({
          productId: i.id,
          quantity: i.qty,
          selectedColor: i.color,
          selectedSize: i.size,
        })),
        shippingAddress: form,
        coupon: appliedCoupon,
      });

      const options = {
        key: RAZORPAY_KEY_ID,
        amount: rp.amount,
        currency: rp.currency,
        name: 'MotoPark',
        description: 'Order payment',
        order_id: rp.orderId,
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: '#E85522' },
        modal: {
          ondismiss: () => {
            setPaying(false);
            setConfirming(false);
          },
        },
        handler: async (response) => {
          let orderId;
          try {
            const v = await verifyPayment(response);
            if (!v.success) throw new Error('Payment verification failed. Please contact support.');
            const order = await createOrder({
              items: items.map((i) => ({
                product: i.id,
                quantity: i.qty,
                selectedColor: i.color,
                selectedSize: i.size,
              })),
              shippingAddress: form,
              payment: response,
              coupon: appliedCoupon,
            });
            orderId = order._id;
          } catch (err) {
            if (err?.code === 409) {
              orderId = err.raw?.response?.data?.orderId;
            } else {
              setError(
                `Payment succeeded but saving your order failed. Please contact support with payment id ${response.razorpay_payment_id}.`,
              );
              setPaying(false);
              return;
            }
          }

          stopPolling();
          clearCart();
          setPlaced({ id: orderId, paymentId: response.razorpay_payment_id });
          setPaying(false);
        },
      };

      const rzp = new window.Razorpay(options);
      rzpRef.current = rzp;
      rzp.open();
      startPolling(rp.orderId);
    } catch (err) {
      setError(err?.message || 'Couldn’t start payment. Please try again.');
      setPaying(false);
    }
  };

  if (placed) {
    return (
      <div className={`container section ${styles.confirmWrap}`}>
        <Helmet>
          <title>Order Confirmed — MotoPark</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <span className={styles.confirmIcon} aria-hidden="true">
          <Check size={28} strokeWidth={2.5} />
        </span>
        <h1 className={styles.confirmTitle}>Order Placed</h1>
        <p className={styles.confirmText}>
          Thank you{form.name ? `, ${form.name}` : ''}. Your payment was verified and your order is confirmed
          {form.city ? ` for delivery to ${form.city}` : ''}. We&rsquo;ve sent the receipt details.
        </p>
        {placed.id && (
          <p className={styles.confirmMeta}>
            Order ID: <strong>{placed.id}</strong>
          </p>
        )}
        {placed.paymentId && <p className={styles.confirmMeta}>Payment ID: {placed.paymentId}</p>}
        <div className={styles.confirmActions}>
          <Button as={Link} to="/track" variant="primary">
            Track Your Order
          </Button>
          <Button as={Link} to="/store" variant="outline">
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className={`container section ${styles.confirmWrap}`}>
        <Helmet>
          <title>Checkout — MotoPark</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <span className={styles.confirmIcon} aria-hidden="true">
          <ShoppingBag size={26} strokeWidth={1.7} />
        </span>
        <h1 className={styles.confirmTitle}>Your Cart Is Empty</h1>
        <p className={styles.confirmText}>Add helmets, riding gear, or bike parts before checking out.</p>
        <Button as={Link} to="/store" variant="primary">
          Shop All Gear
        </Button>
      </div>
    );
  }

  return (
    <div className="container section">
      <Helmet>
        <title>Checkout — MotoPark</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <header className={styles.head}>
        <div>
          <p className={styles.eyebrow}>Secure Checkout</p>
          <h1 className={styles.title}>Complete Your Order</h1>
        </div>
        {!isAuthed && (
          <p className={styles.guestNote}>
            Checking out as guest · <Link to="/login?redirect=/checkout">Sign in</Link> for saved addresses &amp; faster order tracking
          </p>
        )}
      </header>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      {confirming && (
        <p className={styles.confirming} role="status">
          Confirming your payment… If you&rsquo;ve paid via UPI, keep this page open — your order will appear automatically.
        </p>
      )}

      {/* 3-Column Architectural Checkout Grid (Screen 4) */}
      <div className={styles.grid}>
        {/* 01. YOUR CART */}
        <section className={styles.col} aria-labelledby="co-cart">
          <h2 id="co-cart" className={styles.colTitle}>
            01. Your Cart ({count} Item{count === 1 ? '' : 's'})
          </h2>

          <ul className={styles.cartList}>
            {items.map((it) => {
              const key = lineKey(it);
              const stock = Number(it.stock);
              const atCap = Number.isInteger(stock) && it.qty >= stock;
              return (
                <li key={key} className={styles.cartItem}>
                  <div className={styles.cartThumb}>
                    {it.image ? (
                      <img src={cloudinaryUrl(it.image, { w: 140 })} alt={it.name} width="56" height="56" loading="lazy" />
                    ) : (
                      <span>MP</span>
                    )}
                  </div>
                  <div className={styles.cartMeta}>
                    <span className={styles.cartName}>{it.name}</span>
                    <span className={styles.cartPrice}>{formatINR(it.priceINR * it.qty)}</span>
                    {(it.colorName || it.size) && (
                      <span className={styles.cartVariant}>
                        {[it.colorName, it.size].filter(Boolean).join(' · ')}
                      </span>
                    )}
                    <div className={styles.cartControls}>
                      <div className={styles.qtyBox}>
                        <button
                          type="button"
                          onClick={() => updateQty(key, it.qty - 1)}
                          aria-label="Decrease quantity"
                          disabled={it.qty <= 1}
                        >
                          <Minus size={12} strokeWidth={2.2} />
                        </button>
                        <span>{it.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(key, it.qty + 1)}
                          aria-label="Increase quantity"
                          disabled={atCap}
                        >
                          <Plus size={12} strokeWidth={2.2} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className={styles.removeBtn}
                        onClick={() => removeItem(key)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <Link to="/cart" className={styles.editBagLink}>
            Edit Full Bag
          </Link>
        </section>

        {/* 02. SHIPPING & PAYMENT */}
        <section className={styles.col} aria-labelledby="co-ship">
          <h2 id="co-ship" className={styles.colTitle}>
            02. Shipping &amp; Payment
          </h2>

          {savedAddresses.length > 0 && (
            <div className={styles.saved}>
              <p className={styles.savedLabel}>Saved Addresses</p>
              <div className={styles.savedChips}>
                {savedAddresses.map((a, i) => (
                  <button
                    type="button"
                    key={a._id || i}
                    className={styles.savedChip}
                    onClick={() => fillFromSaved(a)}
                  >
                    <span className={styles.savedChipName}>{a.name || 'Saved address'}</span>
                    <span className={styles.savedChipText}>
                      {[a.city, a.pincode].filter(Boolean).join(', ')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className={styles.formStack}>
            <div className={styles.grid2}>
              <Field
                label="Full Name"
                error={errors.name}
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder="Your name"
                autoComplete="name"
              />
              <Field
                label="Phone Number"
                error={errors.phone}
                value={form.phone}
                onChange={(e) => set('phone', e.target.value.replace(/\D/g, ''))}
                placeholder="10-digit mobile"
                maxLength={10}
                inputMode="numeric"
                autoComplete="tel"
              />
            </div>

            <Field
              label="Email (optional, for receipt)"
              type="email"
              value={form.email}
              onChange={(e) => set('email', e.target.value)}
              placeholder="rider@email.com"
              autoComplete="email"
            />

            <Field
              label="Street Address"
              as="textarea"
              error={errors.address}
              rows={2}
              value={form.address}
              onChange={(e) => set('address', e.target.value)}
              placeholder="House no, street, area, landmark"
            />

            <div className={styles.grid2}>
              <Field
                label="City"
                error={errors.city}
                value={form.city}
                onChange={(e) => set('city', e.target.value)}
                placeholder="Visakhapatnam"
                autoComplete="address-level2"
              />
              <Field
                label="Pincode"
                error={errors.pincode}
                value={form.pincode}
                onChange={(e) => set('pincode', e.target.value.replace(/\D/g, ''))}
                placeholder="530016"
                maxLength={6}
                inputMode="numeric"
                autoComplete="postal-code"
              />
            </div>

            <Field
              label="State"
              as="select"
              error={errors.state}
              value={form.state}
              onChange={(e) => set('state', e.target.value)}
            >
              <option value="">Select state</option>
              {INDIAN_STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Field>
          </div>

          <div className={styles.payBlock}>
            <h3 className={styles.subTitle}>Payment Method</h3>
            <div className={styles.payOption}>
              <div>
                <p className={styles.payLabel}>Razorpay Online Checkout</p>
                <p className={styles.paySub}>UPI · Cards · Net Banking · Wallets</p>
              </div>
              <span className={styles.payBadge}>Selected</span>
            </div>
            <p className={styles.payNote}>
              <Lock size={13} strokeWidth={2} aria-hidden="true" /> 256-bit encrypted payment processed securely via Razorpay. Cash on Delivery is currently unavailable.
            </p>
          </div>
        </section>

        {/* 03. ORDER SUMMARY */}
        <aside className={styles.summaryPanel} aria-labelledby="co-summary">
          <h2 id="co-summary" className={styles.colTitle}>
            Order Summary
          </h2>

          <div className={styles.couponSection}>
            {appliedCoupon ? (
              <div className={styles.appliedCouponTag}>
                <div className={styles.appliedCouponInfo}>
                  <Tag size={14} className={styles.appliedIcon} />
                  <span>
                    Code <strong>{appliedCoupon.code}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  className={styles.removeCouponBtn}
                  onClick={handleRemoveCoupon}
                >
                  <X size={13} /> Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className={styles.couponForm}>
                <input
                  type="text"
                  className={styles.couponInput}
                  placeholder="Promo code"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  aria-label="Promo code"
                />
                <button
                  type="submit"
                  className={styles.applyCouponBtn}
                  disabled={couponValidating || !couponInput.trim()}
                >
                  {couponValidating ? 'Checking…' : 'Apply'}
                </button>
              </form>
            )}
            {couponError && <p className={styles.couponErr}>{couponError}</p>}
            {couponSuccess && <p className={styles.couponSuccess}>{couponSuccess}</p>}
          </div>

          <dl className={styles.sumRows}>
            <div>
              <dt>Subtotal</dt>
              <dd className="price">{formatINR(subtotalINR)}</dd>
            </div>
            {discountINR > 0 && (
              <div className={styles.discountRow}>
                <dt>Promo ({appliedCoupon?.code})</dt>
                <dd className={styles.discountAmt}>−{formatINR(discountINR)}</dd>
              </div>
            )}
            <div>
              <dt>Shipping</dt>
              <dd>{delivery === 0 ? <span className={styles.free}>Free</span> : formatINR(delivery)}</dd>
            </div>
          </dl>

          <div className={styles.sumTotal}>
            <span>Total</span>
            <span className="price price--lg">{formatINR(total)}</span>
          </div>

          <Button
            variant="primary"
            size="lg"
            className={styles.placeBtn}
            onClick={handlePay}
            disabled={paying || confirming}
          >
            {confirming
              ? 'Confirming Payment…'
              : paying
                ? 'Opening Razorpay…'
                : `Place Order — ${formatINR(total)}`}
          </Button>

          <div className={styles.trustGrid}>
            <span>
              <ShieldCheck size={14} strokeWidth={1.9} aria-hidden="true" /> SSL Secure
            </span>
            <span>
              <RotateCcw size={14} strokeWidth={1.9} aria-hidden="true" /> {STORE.returnWindowDays}-Day Returns
            </span>
            <span>
              <Truck size={14} strokeWidth={1.9} aria-hidden="true" /> Tracked Shipping
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
