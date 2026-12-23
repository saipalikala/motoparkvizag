import { useState } from 'react';
import { Check, ShieldCheck, Truck, RotateCcw, Minus, Plus, Heart, Share2 } from 'lucide-react';
import { formatINR } from '@/lib/format.js';
import { useToast } from '@/contexts/ToastContext.jsx';
import AddToCartButton from '@/components/commerce/AddToCartButton.jsx';
import styles from '../ProductHero.module.css';

const isHex = (v) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v || '');

export default function HeroContent({
  product,
  colorIdx,
  selectColor,
  size,
  setSize,
  qty,
  setQty,
  canAdd,
  needsSize,
  chosenSizeObj,
  availableStock,
  discount,
  variant,
  sizes,
  handleAdd,
  added,
  isWish,
  wishToggle,
  handleShare,
  copied,
  actionBlockRef,
}) {
  const { showToast } = useToast();
  const [heartPopping, setHeartPopping] = useState(false);

  const handleWishlistToggle = () => {
    setHeartPopping(true);
    wishToggle({
      id: product.id,
      name: product.name,
      brand: product.brand,
      priceINR: product.priceINR,
      image: variant.images?.[0] || null,
      url: product.url,
    });
    showToast(
      isWish ? `Removed ${product.name} from Wishlist` : `Saved ${product.name} to Wishlist`,
      'info',
    );
    setTimeout(() => setHeartPopping(false), 300);
  };

  return (
    <div className={styles.contentCard}>
      <div className={styles.brandRow}>
        <span className={styles.eyebrow}>{product.brand || 'MotoPark Original'}</span>
        <span className={styles.stockInline}>
          {canAdd ? (
            <span className={styles.inStock}>
              <Check size={13} strokeWidth={2.5} aria-hidden="true" /> In Stock
              {chosenSizeObj && chosenSizeObj.stock <= 5 ? ` (${chosenSizeObj.stock} left)` : ''}
            </span>
          ) : needsSize && !size ? (
            <span className={styles.pickSize}>Select Size</span>
          ) : (
            <span className={styles.oos}>Out of Stock</span>
          )}
        </span>
      </div>

      <h1 className={styles.title}>{product.name}</h1>

      <div className={styles.priceRatingRow}>
        <div className={styles.priceGroup}>
          <span className={`price price--lg ${discount ? 'price--sale' : ''}`}>
            {formatINR(product.priceINR)}
          </span>
          {discount > 0 && (
            <>
              <span className="price price--mrp">{formatINR(product.mrpINR)}</span>
              <span className={styles.saveBadge}>{discount}% OFF</span>
            </>
          )}
        </div>
        <p className={styles.taxNote}>Inclusive of taxes · Pan-India dispatch</p>
      </div>

      {/* Variant Color Swatches */}
      {variant?.colorName && variant.colorName.toLowerCase() !== 'default' && (
        <div className={styles.selectBlock}>
          <span className={styles.selectLabel}>
            Finish: <strong>{variant.colorName}</strong>
          </span>
          {product.variants && product.variants.length > 1 && (
            <div className={styles.swatches}>
              {product.variants.map((v, i) => {
                const hex = isHex(v.color);
                return (
                  <button
                    key={`${v.colorName}-${i}`}
                    type="button"
                    className={`${hex ? styles.swatchDotBtn : styles.swatchTextBtn} ${
                      i === colorIdx ? (hex ? styles.swatchDotActive : styles.swatchTextActive) : ''
                    }`}
                    onClick={() => selectColor(i)}
                    aria-label={v.colorName}
                    aria-pressed={i === colorIdx}
                    title={v.colorName}
                  >
                    {hex ? (
                      <span className={styles.swatchDot} style={{ background: v.color }} />
                    ) : (
                      <span className={styles.swatchLabel}>{v.colorName}</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Size Chips */}
      {needsSize && (
        <div className={styles.selectBlock}>
          <span className={styles.selectLabel}>
            Select Size{size ? `: ` : ''}
            {size && <strong>{size}</strong>}
          </span>
          <div className={styles.sizes}>
            {sizes.map((s) => {
              const oos = s.stock <= 0;
              return (
                <button
                  key={s.size}
                  type="button"
                  className={`${styles.sizeBtn} ${size === s.size ? styles.sizeActive : ''} ${
                    oos ? styles.sizeOos : ''
                  }`}
                  onClick={() => {
                    if (oos) return;
                    setSize(s.size);
                    setQty((q) => Math.min(q, Math.max(1, s.stock)));
                  }}
                  disabled={oos}
                  aria-pressed={size === s.size}
                >
                  {s.size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Primary Buy Action Stack */}
      <div className={styles.actionBlock} ref={actionBlockRef}>
        <div className={styles.qtyStepper} aria-label="Quantity">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            disabled={qty <= 1}
          >
            <Minus size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
          <span aria-live="polite">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(q + 1, Math.max(1, availableStock)))}
            aria-label="Increase quantity"
            disabled={qty >= availableStock}
          >
            <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        <AddToCartButton
          variant="full"
          className={styles.addBtn}
          onClick={handleAdd}
          disabled={!canAdd}
          added={added}
          defaultLabel={canAdd ? 'Add to Cart' : needsSize && !size ? 'Select a Size' : 'Out of Stock'}
          successLabel="Added to Bag"
        />
      </div>

      {/* Circular Wishlist & Share Pills */}
      <div className={styles.utilityRow}>
        <button
          type="button"
          className={`${styles.utilityBtn} ${isWish ? styles.wishActive : ''} ${
            heartPopping ? styles.wishlistPop : ''
          }`}
          onClick={handleWishlistToggle}
          aria-pressed={isWish}
        >
          <Heart size={15} strokeWidth={2} fill={isWish ? 'currentColor' : 'none'} aria-hidden="true" />
          <span>{isWish ? 'Saved' : 'Save Item'}</span>
        </button>

        <button type="button" className={styles.utilityBtn} onClick={handleShare}>
          <Share2 size={15} strokeWidth={2} aria-hidden="true" />
          <span>{copied ? 'Copied Link!' : 'Share'}</span>
        </button>
      </div>

      <ul className={styles.assurances}>
        <li>
          <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" /> Genuine Product
        </li>
        <li>
          <Truck size={14} strokeWidth={2} aria-hidden="true" /> Fast Dispatch
        </li>
        <li>
          <RotateCcw size={14} strokeWidth={2} aria-hidden="true" /> 7-Day Returns
        </li>
      </ul>
    </div>
  );
}
