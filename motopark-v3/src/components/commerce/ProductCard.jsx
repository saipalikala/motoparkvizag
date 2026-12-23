import { Link } from 'react-router-dom';
import { formatPrice } from '../../lib/format.js';

export default function ProductCard({ product, compact = false }) {
  return (
    <Link
      to={`/product/${product.id}`}
      style={{
        display: 'grid',
        gap: 'var(--sp-4)',
        gridTemplateRows: 'auto 1fr',
      }}
    >
      <div
        style={{
          position: 'relative',
          aspectRatio: '4 / 5',
          overflow: 'hidden',
          background: 'var(--bg-elev)',
          borderRadius: '2px',
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform var(--dur-slow) var(--ease-out)',
          }}
        />
        {product.badges?.length ? (
          <div
            style={{
              position: 'absolute',
              top: 'var(--sp-3)',
              left: 'var(--sp-3)',
              display: 'flex',
              gap: 'var(--sp-2)',
            }}
          >
            {product.badges.map((b) => (
              <span
                key={b}
                className="micro"
                style={{
                  padding: '4px 8px',
                  background: 'var(--accent)',
                  color: 'var(--bg)',
                  borderRadius: '2px',
                }}
              >
                {b}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <div style={{ display: 'grid', gap: 'var(--sp-2)' }}>
        <div className="caption" style={{ color: 'var(--fg-dim)' }}>
          {product.brand}
        </div>
        <div
          style={{
            fontSize: compact ? 'var(--fs-body-l)' : 'var(--fs-heading)',
            fontWeight: 500,
            letterSpacing: 'var(--tr-heading)',
          }}
        >
          {product.name}
        </div>
        {!compact && product.subtitle ? (
          <div style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body)' }}>
            {product.subtitle}
          </div>
        ) : null}
        <div style={{ display: 'flex', gap: 'var(--sp-3)', alignItems: 'baseline' }}>
          <span style={{ fontWeight: 500 }}>{formatPrice(product.price)}</span>
          {product.priceStrike ? (
            <span
              style={{
                color: 'var(--fg-dim)',
                textDecoration: 'line-through',
                fontSize: 'var(--fs-caption)',
              }}
            >
              {formatPrice(product.priceStrike)}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
