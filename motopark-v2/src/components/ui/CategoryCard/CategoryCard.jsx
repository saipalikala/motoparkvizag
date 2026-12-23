import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Shield, Compass, HardHat, Wrench, Zap, Package } from 'lucide-react';
import { cloudinaryUrl } from '@/lib/image.js';
import styles from './CategoryCard.module.css';

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api').replace(/\/api\/?$/, '');

function resolveCategoryImage(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  if (rawUrl.startsWith('data:') || rawUrl.startsWith('blob:')) return rawUrl;
  if (rawUrl.startsWith('http')) return cloudinaryUrl(rawUrl, { w: 480 });
  return `${API_ORIGIN}/${rawUrl.replace(/^\//, '')}`;
}

function getFallbackIcon(name = '') {
  const n = name.toLowerCase();
  if (n.includes('helmet')) return HardHat;
  if (n.includes('part') || n.includes('maint')) return Wrench;
  if (n.includes('electr')) return Zap;
  if (n.includes('luggage')) return Package;
  if (n.includes('protect') || n.includes('armor')) return Shield;
  return Compass;
}

export default function CategoryCard({ category, index }) {
  const [imgErr, setImgErr] = useState(false);
  const slug = category.slug || category.name.toLowerCase().replace(/\s+/g, '-');
  const rawImg = category.coverImage || category.image;
  const imgSrc = !imgErr ? resolveCategoryImage(rawImg) : null;
  const Icon = getFallbackIcon(category.name);
  const numTag = typeof index === 'number' ? String(index + 1).padStart(2, '0') : null;

  return (
    <Link to={category.url || `/c/${slug}`} className={styles.card}>
      <div className={styles.media}>
        {numTag && <span className={styles.indexTag}>{numTag}</span>}
        <span className={styles.sunGlow} aria-hidden="true" />
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={category.name}
            loading="lazy"
            decoding="async"
            className={styles.img}
            onError={() => setImgErr(true)}
          />
        ) : (
          <div className={styles.iconFallback} aria-hidden="true">
            <Icon size={40} strokeWidth={1.6} />
          </div>
        )}
      </div>

      <div className={styles.footerBar}>
        <span className={styles.title}>{category.name}</span>
        <span className={styles.arrowCircle} aria-hidden="true">
          <ArrowUpRight size={14} strokeWidth={2.4} />
        </span>
      </div>
    </Link>
  );
}
