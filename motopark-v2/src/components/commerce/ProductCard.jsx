import { useState, useRef, memo, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Check, X } from 'lucide-react';
import { useWishlist } from '@/contexts/WishlistContext.jsx';
import { useCart } from '@/contexts/CartContext.jsx';
import { useToast } from '@/contexts/ToastContext.jsx';
import { formatINR, discountPercent } from '@/lib/format.js';
import ProductImageGallery from './gallery/ProductImageGallery.jsx';
import styles from './ProductCard.module.css';

const isHex = (v) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v || '');

/**
 * ProductCard — Studio-framed e-commerce card inspired by reference design.
 * Clean white outer card + studio light-gray media stage + top-left status badge
 * + color variant swatches + variant-aware Quick Add button (inline size picker
 * when multiple sizes exist so Quick Add always attaches a real variant).
 */
const ProductCard = memo(function ProductCard({ product, onAddToCart }) {
  const { has, toggle } = useWishlist();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [pickingSize, setPickingSize] = useState(false);
  const [added, setAdded] = useState(false);
  const [heartPopping, setHeartPopping] = useState(false);
  const isSubmitting = useRef(false);

  const variants = useMemo(
    () => (Array.isArray(product?.variants) ? product.variants : []),
    [product?.variants],
  );
  const activeVariant = variants[selectedColorIdx] || variants[0] || null;

  const displayImages = useMemo(() => {
    if (activeVariant?.image) {
      const rest = (product?.images || []).filter((img) => img !== activeVariant.image);
      return [activeVariant.image, ...rest];
    }
    return product?.images || [];
  }, [activeVariant, product?.images]);

  if (!product) return null;

  const {
    id,
    name,
    brand,
    priceINR,
    mrpINR,
    image,
    url,
    inStock,
    badge,
  } = product;

  const saved = has(id);
  const discount = mrpINR ? discountPercent(mrpINR, priceINR) : 0;
  const availableSizes = (activeVariant?.sizes || []).filter((s) => (s?.stock ?? 0) > 0);
  const multiSizes = availableSizes.filter((s) => !/^standard$/i.test(s.size || ''));

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSubmitting.current) return;
    isSubmitting.current = true;
    setHeartPopping(true);

    toggle({
      ...product,
      image: activeVariant?.image || image || displayImages[0] || null,
    });
    showToast(saved ? `Removed ${name} from Wishlist` : `Added ${name} to Wishlist`, 'info');

    setTimeout(() => {
      setHeartPopping(false);
      isSubmitting.current = false;
    }, 280);
  };

  const commitAdd = (chosenSizeObj = null) => {
    if (isSubmitting.current || inStock === false) return;
    isSubmitting.current = true;

    const line = {
      id: product.id,
      name: product.name,
      brand: product.brand,
      priceINR: product.priceINR,
      image: activeVariant?.image || image || displayImages[0] || null,
      color: activeVariant?.color || undefined,
      colorName: activeVariant?.colorName || undefined,
      size: chosenSizeObj?.size || availableSizes[0]?.size || undefined,
      stock: chosenSizeObj?.stock ?? availableSizes[0]?.stock,
      qty: 1,
    };

    if (onAddToCart) {
      onAddToCart(product, line);
    } else {
      addItem(line);
    }

    setPickingSize(false);
    setAdded(true);
    const sizeText = line.size && !/^standard$/i.test(line.size) ? ` (${line.size})` : '';
    showToast(`Added ${name}${sizeText} to Cart`, 'success');

    setTimeout(() => {
      setAdded(false);
      isSubmitting.current = false;
    }, 1800);
  };

  const handleQuickAddClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inStock === false || added) return;

    if (multiSizes.length > 1) {
      setPickingSize((open) => !open);
      return;
    }

    commitAdd(availableSizes[0] || null);
  };

  const badgeLabel = inStock === false ? 'Out of Stock' : badge || (discount >= 10 ? `${discount}% Off` : null);
  const badgeVariant =
    inStock === false
      ? styles.badgeOos
      : badgeLabel?.toLowerCase() === 'new'
        ? styles.badgeNew
        : styles.badgeHot;

  const colorSwatches = variants.filter((v) => isHex(v.color));

  return (
    <article className={styles.card}>
      {/* Top Studio Media Box */}
      <div className={styles.mediaBox}>
        <Link to={url} className={styles.mediaLink} aria-label={`View ${name}`}>
          <ProductImageGallery
            images={displayImages}
            image={activeVariant?.image || image}
            alt={name}
            imageWidth={480}
            imageClassName={styles.productImage}
            showDots={displayImages.length > 1}
          />
        </Link>

        {badgeLabel && (
          <span className={`${styles.badge} ${badgeVariant}`}>
            {badgeLabel}
          </span>
        )}

        <button
          type="button"
          className={`${styles.wishlistBtn} ${saved ? styles.wishlistActive : ''} ${heartPopping ? styles.wishlistPop : ''}`}
          aria-label={saved ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
          aria-pressed={saved}
          onClick={handleWishlistClick}
        >
          <Heart
            size={16}
            strokeWidth={2}
            fill={saved ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Product Metadata + Actions */}
      <div className={styles.body}>
        {brand && <span className={styles.brand}>{brand}</span>}

        <h3 className={styles.title} title={name}>
          <Link to={url} className={styles.titleLink}>
            {name}
          </Link>
        </h3>

        <div className={styles.priceRow}>
          <span className={styles.priceMain}>{formatINR(priceINR)}</span>
          {discount > 0 && (
            <>
              <span className={styles.priceMrp}>{formatINR(mrpINR)}</span>
              <span className={styles.saveTag}>-{discount}%</span>
            </>
          )}
        </div>

        {/* Real Variant Color Swatches */}
        {colorSwatches.length > 0 && (
          <div className={styles.swatchRow} aria-label="Available colours">
            {colorSwatches.slice(0, 5).map((v, idx) => {
              const realIdx = variants.indexOf(v);
              const isSelected = realIdx === selectedColorIdx;
              return (
                <button
                  key={`${v.color}-${idx}`}
                  type="button"
                  className={`${styles.swatchBtn} ${isSelected ? styles.swatchActive : ''}`}
                  onClick={() => {
                    setSelectedColorIdx(realIdx);
                    setPickingSize(false);
                  }}
                  aria-label={v.colorName || v.color}
                  aria-pressed={isSelected}
                  title={v.colorName || v.color}
                >
                  <span className={styles.swatchDot} style={{ backgroundColor: v.color }} />
                </button>
              );
            })}
            {colorSwatches.length > 5 && (
              <span className={styles.swatchMore}>+{colorSwatches.length - 5}</span>
            )}
          </div>
        )}

        {/* Quick Add / Inline Size Selector */}
        <div className={styles.footerActions}>
          {pickingSize ? (
            <div className={styles.sizePicker} role="group" aria-label={`Select size for ${name}`}>
              <div className={styles.sizePickerHead}>
                <span>Select size</span>
                <button
                  type="button"
                  className={styles.sizeClose}
                  onClick={() => setPickingSize(false)}
                  aria-label="Cancel size selection"
                >
                  <X size={13} strokeWidth={2.2} />
                </button>
              </div>
              <div className={styles.sizeBtns}>
                {multiSizes.map((s) => (
                  <button
                    key={s.size}
                    type="button"
                    className={styles.sizeOption}
                    onClick={() => commitAdd(s)}
                  >
                    {s.size}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              type="button"
              className={`${styles.quickAddBtn} ${added ? styles.quickAddSuccess : ''}`}
              onClick={handleQuickAddClick}
              disabled={inStock === false}
            >
              {added ? (
                <>
                  <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                  Added to Cart
                </>
              ) : inStock === false ? (
                'Out of Stock'
              ) : (
                <>
                  <ShoppingCart size={15} strokeWidth={2} aria-hidden="true" />
                  Quick Add
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
});

export function ProductCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={`${styles.mediaBox} skeleton`} />
      <div className={styles.body}>
        <div className={`${styles.skelBrand} skeleton`} />
        <div className={`${styles.skelTitle} skeleton`} />
        <div className={`${styles.skelTitleShort} skeleton`} />
        <div className={`${styles.skelPrice} skeleton`} />
        <div className={`${styles.skelBtn} skeleton`} />
      </div>
    </div>
  );
}

ProductCard.Skeleton = ProductCardSkeleton;

export default ProductCard;
