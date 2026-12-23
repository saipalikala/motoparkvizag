import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductImageGallery from '@/components/commerce/gallery/ProductImageGallery.jsx';
import { cloudinaryUrl } from '@/lib/image.js';
import styles from '../ProductHero.module.css';

export default function HeroStage({
  productName,
  images = [],
  imageSrc,
  imgIdx = 0,
  setImgIdx,
  badge = '',
  inStock = true,
}) {
  const total = images.length;
  const goPrev = () => {
    if (total <= 1 || !setImgIdx) return;
    setImgIdx((imgIdx - 1 + total) % total);
  };
  const goNext = () => {
    if (total <= 1 || !setImgIdx) return;
    setImgIdx((imgIdx + 1) % total);
  };

  return (
    <div className={styles.stageWrap}>
      <div className={styles.heroStage}>
        <span className={styles.stageHalo} aria-hidden="true" />
        {(!inStock || badge) && (
          <span className={`${styles.stageBadge} ${!inStock ? styles.stageBadgeOos : ''}`}>
            {!inStock ? 'Out of Stock' : badge}
          </span>
        )}
        <ProductImageGallery
          images={images}
          image={imageSrc}
          selectedIndex={imgIdx}
          onIndexChange={setImgIdx}
          alt={productName}
          imageWidth={1000}
          showDots={false}
          containerClassName={styles.heroGalleryContainer}
          imageClassName={styles.heroGalleryImage}
          priority
        />
      </div>

      {total > 1 && (
        <div className={styles.thumbStrip} role="region" aria-label="Product gallery thumbnails">
          <button type="button" className={styles.thumbArrow} onClick={goPrev} aria-label="Previous image">
            <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          </button>

          <div className={styles.thumbList}>
            {images.map((src, i) => {
              const active = i === imgIdx;
              return (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  className={`${styles.thumbBtn} ${active ? styles.thumbBtnActive : ''}`}
                  onClick={() => setImgIdx?.(i)}
                  aria-label={`View image ${i + 1} of ${total}`}
                  aria-pressed={active}
                >
                  <img src={cloudinaryUrl(src, { w: 160 })} alt="" width="60" height="60" loading="lazy" />
                </button>
              );
            })}
          </div>

          <button type="button" className={styles.thumbArrow} onClick={goNext} aria-label="Next image">
            <ChevronRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
