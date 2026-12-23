import { memo } from 'react';
import AddToCartButton from '@/components/commerce/AddToCartButton.jsx';
import { formatINR } from '@/lib/format.js';
import { cloudinaryUrl } from '@/lib/image.js';
import styles from '../ProductHero.module.css';

const HeroMobilePurchaseBar = memo(function HeroMobilePurchaseBar({
  product,
  variant,
  canAdd,
  needsSize,
  size,
  handleAdd,
  added,
  visible,
}) {
  if (!product) return null;

  const imgSrc = variant?.images?.[0] || product?.image;

  return (
    <div
      className={`${styles.mobileStickyBar} ${visible ? styles.mobileStickyBarVisible : ''}`}
      aria-hidden={!visible}
    >
      <div className={styles.mobileStickyContent}>
        <div className={styles.mobileStickyMeta}>
          {imgSrc && (
            <img
              src={cloudinaryUrl(imgSrc, { w: 120 })}
              alt=""
              width="40"
              height="40"
              className={styles.mobileStickyThumb}
            />
          )}
          <div className={styles.mobileStickyText}>
            <span className={styles.mobileStickyTitle}>{product.name}</span>
            <span className={styles.mobileStickyPrice}>{formatINR(product.priceINR)}</span>
          </div>
        </div>

        <AddToCartButton
          variant="compact"
          className={styles.mobileStickyBtn}
          onClick={handleAdd}
          disabled={!canAdd}
          added={added}
          defaultLabel={canAdd ? 'Add to Cart' : needsSize && !size ? 'Select Size' : 'Out of Stock'}
          successLabel="Added"
        />
      </div>
    </div>
  );
});

export default HeroMobilePurchaseBar;
