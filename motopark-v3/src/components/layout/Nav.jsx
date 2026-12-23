import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, User, Search } from 'lucide-react';

const items = [
  { to: '/store', label: 'Shop' },
  { to: '/brands', label: 'Brands' },
  { to: '/collections', label: 'Collections' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: 'var(--sp-4) var(--gutter)',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        background: scrolled ? 'rgba(10, 14, 18, 0.72)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'all var(--dur-med) var(--ease-out)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 0,
        }}
      >
        <Link
          to="/"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: '20px',
            letterSpacing: '-0.03em',
          }}
        >
          MotoPark
        </Link>

        <nav aria-label="Main" style={{ display: 'flex', gap: 'var(--sp-6)' }}>
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className="caption"
              style={({ isActive }) => ({
                color: isActive ? 'var(--fg)' : 'var(--fg-muted)',
                transition: 'color var(--dur-fast) var(--ease-out)',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ display: 'flex', gap: 'var(--sp-4)', alignItems: 'center' }}>
          <button aria-label="Search" title="Search">
            <Search size={18} strokeWidth={1.5} />
          </button>
          <Link to="/account" aria-label="Account" title="Account">
            <User size={18} strokeWidth={1.5} />
          </Link>
          <Link to="/cart" aria-label="Cart" title="Cart">
            <ShoppingBag size={18} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </header>
  );
}
