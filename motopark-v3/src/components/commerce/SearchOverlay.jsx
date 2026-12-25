import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { X, Search as SearchIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { products } from '../../data/mock.js';
import { formatPrice } from '../../lib/format.js';

export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => inputRef.current?.focus(), 80);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    if (!q.trim()) return [];
    const needle = q.toLowerCase();
    return products.filter((p) =>
      [p.name, p.brand, p.subtitle, p.category].join(' ').toLowerCase().includes(needle),
    ).slice(0, 8);
  }, [q]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 90,
            background: 'rgba(var(--scrim-rgb), 0.92)',
            backdropFilter: 'blur(16px)',
            overflow: 'auto',
          }}
          onClick={onClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '900px',
              margin: '0 auto',
              padding: 'var(--sp-8) var(--gutter)',
              display: 'grid',
              gap: 'var(--sp-7)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="caption" style={{ color: 'var(--accent)' }}>Search</div>
              <button onClick={onClose} aria-label="Close" style={{ color: 'var(--fg-muted)' }}>
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-4)', borderBottom: '1px solid var(--border-strong)', paddingBottom: 'var(--sp-4)' }}>
              <SearchIcon size={28} strokeWidth={1.5} color="var(--fg-muted)" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Try 'rain jacket' or 'SMK stellar'"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 0,
                  outline: 'none',
                  color: 'var(--fg)',
                  fontFamily: 'inherit',
                  fontSize: 'var(--fs-display-m)',
                  letterSpacing: 'var(--tr-display-m)',
                  padding: 'var(--sp-3) 0',
                }}
              />
            </div>

            {q.trim() === '' ? (
              <div style={{ color: 'var(--fg-dim)' }}>Start typing to search our catalogue.</div>
            ) : results.length === 0 ? (
              <div style={{ color: 'var(--fg-muted)' }}>
                Nothing matches &ldquo;{q}&rdquo;. Try broader terms.
              </div>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 0 }}>
                {results.map((p, i) => (
                  <li
                    key={p.id}
                    style={{
                      borderTop: i === 0 ? '1px solid var(--border)' : 'none',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    <Link
                      to={`/product/${p.id}`}
                      onClick={onClose}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '64px 1fr auto',
                        gap: 'var(--sp-5)',
                        padding: 'var(--sp-4) 0',
                        alignItems: 'center',
                        color: 'var(--fg)',
                      }}
                    >
                      <div style={{ width: 64, height: 64, overflow: 'hidden', background: 'var(--bg-elev)' }}>
                        <img src={p.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div>
                        <div className="caption" style={{ color: 'var(--fg-dim)' }}>{p.brand}</div>
                        <div style={{ fontSize: 'var(--fs-heading)', fontWeight: 500, letterSpacing: 'var(--tr-heading)' }}>
                          {p.name}
                        </div>
                      </div>
                      <div style={{ fontSize: 'var(--fs-body-l)', fontWeight: 500 }}>
                        {formatPrice(p.price)}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
