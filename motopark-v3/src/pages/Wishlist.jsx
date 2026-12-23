import { Link } from 'react-router-dom';
import { Heart, ArrowUpRight, X } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader.jsx';
import Reveal from '../components/motion/Reveal.jsx';
import ProductCard from '../components/commerce/ProductCard.jsx';
import { useWishlist } from '../contexts/WishlistContext.jsx';
import { useCart } from '../contexts/CartContext.jsx';
import { useToast } from '../contexts/ToastContext.jsx';
import { products } from '../data/mock.js';

export default function Wishlist() {
  const { ids, remove, clear } = useWishlist();
  const { add } = useCart();
  const toast = useToast();
  const list = products.filter((p) => ids.has(p.id));

  if (list.length === 0) {
    return (
      <>
        <PageHeader
          eyebrow="Wishlist"
          title="Nothing saved yet."
          lead="Tap the heart on any product to save it for later — your saves live here across the session."
        />
        <section className="mp-section" style={{ padding: 'var(--sp-7) 0 var(--sp-11)' }}>
          <div className="container">
            <Reveal>
              <div
                style={{
                  padding: 'var(--sp-10) var(--sp-5)',
                  border: '1px solid var(--border)',
                  borderRadius: '2px',
                  display: 'grid',
                  gap: 'var(--sp-5)',
                  justifyItems: 'center',
                  textAlign: 'center',
                }}
              >
                <Heart size={48} strokeWidth={1} color="var(--fg-dim)" />
                <div
                  style={{
                    fontSize: 'var(--fs-display-m)',
                    letterSpacing: 'var(--tr-display-m)',
                    fontWeight: 500,
                  }}
                >
                  Your wishlist is empty.
                </div>
                <Link to="/store" className="btn btn-primary">
                  Browse the store <ArrowUpRight size={18} strokeWidth={1.5} />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </>
    );
  }

  const onMoveAllToCart = () => {
    list.forEach((p) => add(p, 'M', 1));
    clear();
    toast(`Moved ${list.length} ${list.length === 1 ? 'item' : 'items'} to cart`);
  };

  return (
    <>
      <PageHeader
        eyebrow={`Wishlist · ${list.length} ${list.length === 1 ? 'item' : 'items'}`}
        title="Saved for later."
        lead="Everything you've hearted. Move it all to the cart in one tap, or pick off individual items."
      />
      <section className="mp-section" style={{ padding: 'var(--sp-7) 0 var(--sp-11)' }}>
        <div className="container" style={{ display: 'grid', gap: 'var(--sp-6)' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 'var(--sp-3)',
            }}
          >
            <button
              onClick={() => { clear(); toast('Wishlist cleared'); }}
              className="caption"
              style={{ color: 'var(--fg-muted)', display: 'inline-flex', alignItems: 'center', gap: 'var(--sp-2)' }}
            >
              <X size={12} strokeWidth={1.5} /> Clear all
            </button>
            <button onClick={onMoveAllToCart} className="btn btn-primary">
              Move all to cart <ArrowUpRight size={18} strokeWidth={1.5} />
            </button>
          </div>

          <div
            className="mp-product-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: 'var(--sp-6)',
            }}
          >
            {list.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i * 0.04, 0.4)}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
