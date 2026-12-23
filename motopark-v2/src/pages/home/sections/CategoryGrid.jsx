import { Link } from 'react-router-dom';
import { ArrowRight, Grid } from 'lucide-react';
import CategoryCard from '@/components/ui/CategoryCard/CategoryCard';
import SectionHeader from '@/components/commerce/SectionHeader.jsx';
import styles from './CategoryGrid.module.css';

export default function CategoryGrid({
  categories = [],
  loading = false,
  title = 'Category Quick-Browse',
  subtitle = 'Explore by discipline',
}) {
  const activeCategories = categories.filter((c) => c.isActive !== false);
  const items = activeCategories.slice(0, 7);

  return (
    <section className={styles.surface} aria-labelledby="cat-title">
      <div className="container section">
        <SectionHeader
          id="cat-title"
          eyebrow={subtitle}
          title={title}
          action={{ label: 'See All', href: '/store' }}
        />

        <div className={styles.grid}>
          {loading && items.length === 0
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={`skeleton ${styles.skel}`} aria-hidden="true" />
              ))
            : items.map((c, idx) => <CategoryCard key={c._id || c.id} category={c} index={idx} />)}

          {!loading && (
            <Link to="/store" className={styles.allTile}>
              <div className={styles.allMedia}>
                <span className={styles.allIcon} aria-hidden="true">
                  <Grid size={30} strokeWidth={1.7} />
                </span>
              </div>
              <div className={styles.allBar}>
                <span>All Gear</span>
                <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
