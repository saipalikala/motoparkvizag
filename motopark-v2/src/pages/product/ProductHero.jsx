import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import HeroContent from './hero/HeroContent.jsx';
import HeroStage from './hero/HeroStage.jsx';
import HeroMobilePurchaseBar from './hero/HeroMobilePurchaseBar.jsx';
import ProductDetailsDock from './ProductDetailsDock.jsx';
import styles from './ProductHero.module.css';

/**
 * ProductHero — Dribbble Symmetric 3-Column Editorial Showcase:
 * Left spec/story dock · Center Sandstone studio canvas · Right floating buy panel.
 */
export default function ProductHero({
  product,
  colorIdx,
  selectColor,
  imgIdx,
  setImgIdx,
  size,
  setSize,
  qty,
  setQty,
  canAdd,
  needsSize,
  variantInStock,
  chosenSizeObj,
  availableStock,
  discount,
  variant,
  images = [],
  sizes = [],
  handleAdd,
  added,
  wishHas,
  wishToggle,
}) {
  const [copied, setCopied] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);
  const actionBlockRef = useRef(null);
  const copyTimerRef = useRef(null);

  const isWish = wishHas(product.id);
  const badgeLabel = product.featured
    ? 'Best Seller'
    : product.newArrival
      ? 'New Arrival'
      : product.trending
        ? 'Trending'
        : '';

  useEffect(() => {
    const el = actionBlockRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setStickyVisible(!entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(copyTimerRef.current);
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} on MotoPark`,
          url: window.location.href,
        });
      } catch {
        // cancelled
      }
    } else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(window.location.href).catch(() => {});
      setCopied(true);
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const descText = product.description || '';
  const isLongDesc = descText.length > 160;

  return (
    <section className={styles.heroContainer}>
      <nav className={styles.crumb} aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={13} strokeWidth={2} aria-hidden="true" />
        <Link to="/store">Store</Link>
        {product.category && (
          <>
            <ChevronRight size={13} strokeWidth={2} aria-hidden="true" />
            <Link to={`/store?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
          </>
        )}
        <ChevronRight size={13} strokeWidth={2} aria-hidden="true" />
        <span className={styles.crumbCurrent}>{product.name}</span>
      </nav>

      <div className={styles.heroGrid}>
        {/* Left Editorial Spec & Description Dock (stacks smoothly below buy box on mobile) */}
        <div className={styles.leftDock}>
          {product.brand && (
            <div className={styles.authSeal}>
              <span className={styles.authSealIcon}>
                <ShieldCheck size={16} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div>
                <strong>{product.brand}</strong>
                <span>100% Genuine Authorized Gear</span>
              </div>
            </div>
          )}

          {descText && (
            <div className={styles.descWrapper}>
              <h2 className={styles.dockHeading}>Rider Brief</h2>
              <p className={`${styles.description} ${!descExpanded && isLongDesc ? styles.descClamped : ''}`}>
                {descText}
              </p>
              {isLongDesc && (
                <button
                  type="button"
                  className={styles.readMoreBtn}
                  onClick={() => setDescExpanded(!descExpanded)}
                  aria-expanded={descExpanded}
                >
                  {descExpanded ? 'Show less' : 'Read more'}
                </button>
              )}
            </div>
          )}

          <ProductDetailsDock product={product} />
        </div>

        {/* Center Sandstone Gallery Canvas */}
        <HeroStage
          productName={product.name}
          images={images}
          imageSrc={images[imgIdx]}
          imgIdx={imgIdx}
          setImgIdx={setImgIdx}
          badge={badgeLabel}
          inStock={variantInStock}
        />

        {/* Right Floating Pure-White Buy Box */}
        <HeroContent
          product={product}
          colorIdx={colorIdx}
          selectColor={selectColor}
          size={size}
          setSize={setSize}
          qty={qty}
          setQty={setQty}
          canAdd={canAdd}
          needsSize={needsSize}
          variantInStock={variantInStock}
          chosenSizeObj={chosenSizeObj}
          availableStock={availableStock}
          discount={discount}
          variant={variant}
          sizes={sizes}
          handleAdd={handleAdd}
          added={added}
          isWish={isWish}
          wishToggle={wishToggle}
          handleShare={handleShare}
          copied={copied}
          actionBlockRef={actionBlockRef}
        />
      </div>

      <HeroMobilePurchaseBar
        product={product}
        variant={variant}
        canAdd={canAdd}
        needsSize={needsSize}
        size={size}
        handleAdd={handleAdd}
        added={added}
        visible={stickyVisible}
      />
    </section>
  );
}
