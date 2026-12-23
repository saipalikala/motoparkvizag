import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Minus, Plus, Trash2, ShoppingBag, ShieldCheck, Truck, RotateCcw, ArrowRight, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import { useCart } from '@/contexts/CartContext.jsx';
import { formatINR } from '@/lib/format.js';
import { cloudinaryUrl } from '@/lib/image.js';
import { STORE } from '@/config/store.js';
import styles from './CartPage.module.css';

export default function CartPage() {
  const { items, count, subtotalINR, updateQty, removeItem, clear, lineKey } = useCart();

  const threshold = STORE.freeShipThreshold;
  const remaining = Math.max(0, threshold - subtotalINR);
  const freeShip = subtotalINR >= threshold;
  const progress = Math.min(100, Math.round((subtotalINR / threshold) * 100));

  return (
    <div className="container section">
      <Helmet>
        <title>Your Cart — MotoPark</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <header className={styles.head}>
        <p className={styles.eyebrow}>Shopping Bag</p>
        <h1 className={styles.title}>Your Cart{count > 0 ? ` (${count})` : ''}</h1>
      </header>

      {count === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <ShoppingBag size={28} strokeWidth={1.6} />
          </span>
          <p className={styles.emptyTitle}>Your cart is empty</p>
          <p className={styles.emptyText}>Genuine helmets, jackets, luggage, and bike protection await.</p>
          <Button as={Link} to="/store" variant="primary">
            Explore Gear
          </Button>
        </div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.items}>
            <div className={styles.itemsHead}>
              <span className={styles.count}>
                {count} Item{count === 1 ? '' : 's'} Ready
              </span>
              <button type="button" className={styles.clear} onClick={clear}>
                Clear Cart
              </button>
            </div>

            <ul className={styles.list}>
              {items.map((it) => {
                const key = lineKey(it);
                const stock = Number(it.stock);
                const atStockCap = Number.isInteger(stock) && it.qty >= stock;
                return (
                  <li key={key} className={styles.line}>
                    <Link to={`/products/${it.id}`} className={styles.thumb}>
                      {it.image ? (
                        <img src={cloudinaryUrl(it.image, { w: 180 })} alt={it.name} width="84" height="84" loading="lazy" />
                      ) : (
                        <span className={styles.thumbFallback} aria-hidden="true">MP</span>
                      )}
                    </Link>

                    <div className={styles.lineMain}>
                      <div className={styles.lineTop}>
                        <div className={styles.lineMeta}>
                          {it.brand && <span className={styles.lineBrand}>{it.brand}</span>}
                          <Link to={`/products/${it.id}`} className={styles.lineName}>
                            {it.name}
                          </Link>
                          {(it.colorName || it.size) && (
                            <p className={styles.lineVariant}>
                              {[it.colorName, it.size].filter(Boolean).join(' · ')}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          className={styles.remove}
                          onClick={() => removeItem(key)}
                          aria-label={`Remove ${it.name}`}
                          title="Remove item"
                        >
                          <Trash2 size={16} strokeWidth={1.8} aria-hidden="true" />
                        </button>
                      </div>

                      <div className={styles.lineBottom}>
                        <div className={styles.qtyGroup}>
                          <div className={styles.qty} aria-label="Quantity">
                            <button
                              type="button"
                              onClick={() => updateQty(key, it.qty - 1)}
                              aria-label="Decrease quantity"
                              disabled={it.qty <= 1}
                            >
                              <Minus size={14} strokeWidth={2} aria-hidden="true" />
                            </button>
                            <span aria-live="polite">{it.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(key, it.qty + 1)}
                              aria-label="Increase quantity"
                              disabled={atStockCap}
                              title={atStockCap ? `Only ${stock} in stock` : undefined}
                            >
                              <Plus size={14} strokeWidth={2} aria-hidden="true" />
                            </button>
                          </div>
                          {atStockCap && (
                            <span className={styles.stockNote}>Max {stock} available</span>
                          )}
                        </div>
                        <span className={`price ${styles.linePrice}`}>
                          {formatINR(it.priceINR * it.qty)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link to="/store" className={styles.continue}>
              <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
              Continue Shopping
            </Link>
          </div>

          <aside className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>

            <div className={styles.freeShip}>
              {freeShip ? (
                <p className={styles.freeShipDone}>Free Pan-India shipping unlocked</p>
              ) : (
                <p className={styles.freeShipMsg}>
                  Add <strong>{formatINR(remaining)}</strong> more for free shipping.
                </p>
              )}
              <div className={styles.progress} aria-hidden="true">
                <span className={styles.progressBar} style={{ width: `${progress}%` }} />
              </div>
            </div>

            <dl className={styles.rows}>
              <div className={styles.row}>
                <dt>Subtotal</dt>
                <dd className="price">{formatINR(subtotalINR)}</dd>
              </div>
              <div className={styles.row}>
                <dt>Shipping</dt>
                <dd className={freeShip ? styles.free : styles.muted}>
                  {freeShip ? 'Free' : `From ${formatINR(STORE.shippingFlat)}`}
                </dd>
              </div>
            </dl>

            <p className={styles.disclaimer}>
              Promo codes, final shipping, and GST are verified at checkout.
            </p>

            <Button as={Link} to="/checkout" variant="primary" size="lg" className={styles.checkout}>
              Proceed to Checkout
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Button>

            <ul className={styles.trustList}>
              <li><ShieldCheck size={14} strokeWidth={1.8} aria-hidden="true" /> Razorpay Verified Checkout</li>
              <li><RotateCcw size={14} strokeWidth={1.8} aria-hidden="true" /> {STORE.returnWindowDays}-Day Easy Returns</li>
              <li><Truck size={14} strokeWidth={1.8} aria-hidden="true" /> Est. Delivery {STORE.deliveryEstimate}</li>
            </ul>
          </aside>
        </div>
      )}
    </div>
  );
}
