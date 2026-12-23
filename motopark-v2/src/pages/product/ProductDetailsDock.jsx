import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { formatINR } from '@/lib/format.js';
import { STORE } from '@/config/store.js';
import styles from './ProductPage.module.css';

/** Inline Spec/Care/Shipping accordion dock — positioned in left flank on desktop, stacked on mobile. */
export default function ProductDetailsDock({ product }) {
  const [openDetail, setOpenDetail] = useState(
    product?.specs ? 'specs' : product?.care ? 'care' : 'shipping',
  );

  return (
    <div className={styles.lowerDetails}>
      {product.specs && (
        <section className={styles.detail}>
          <button
            type="button"
            className={styles.detailHeader}
            onClick={() => setOpenDetail((d) => (d === 'specs' ? null : 'specs'))}
            aria-expanded={openDetail === 'specs'}
          >
            <h2 className={styles.detailTitle}>Safety &amp; Specs</h2>
            {openDetail === 'specs' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {openDetail === 'specs' && <p className={styles.detailBody}>{product.specs}</p>}
        </section>
      )}

      {product.care && (
        <section className={styles.detail}>
          <button
            type="button"
            className={styles.detailHeader}
            onClick={() => setOpenDetail((d) => (d === 'care' ? null : 'care'))}
            aria-expanded={openDetail === 'care'}
          >
            <h2 className={styles.detailTitle}>Fit &amp; Care</h2>
            {openDetail === 'care' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {openDetail === 'care' && <p className={styles.detailBody}>{product.care}</p>}
        </section>
      )}

      <section className={styles.detail}>
        <button
          type="button"
          className={styles.detailHeader}
          onClick={() => setOpenDetail((d) => (d === 'shipping' ? null : 'shipping'))}
          aria-expanded={openDetail === 'shipping'}
        >
          <h2 className={styles.detailTitle}>Shipping &amp; Returns</h2>
          {openDetail === 'shipping' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openDetail === 'shipping' && (
          <p className={styles.detailBody}>
            Dispatched from {STORE.city} in {STORE.deliveryEstimate}. Free delivery over{' '}
            {formatINR(STORE.freeShipThreshold)} (else {formatINR(STORE.shippingFlat)}).{' '}
            {STORE.returnWindowDays}-day return guarantee on unused gear.
          </p>
        )}
      </section>
    </div>
  );
}
