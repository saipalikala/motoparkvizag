import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X, Heart, Sun, Moon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SearchOverlay from '../commerce/SearchOverlay.jsx';
import { useCart } from '../../contexts/CartContext.jsx';
import { useWishlist } from '../../contexts/WishlistContext.jsx';
import { useAuth } from '../../contexts/AuthContext.jsx';
import { useTheme } from '../../hooks/useTheme.js';

const items = [
  { to: '/store', label: 'Shop' },
  { to: '/brands', label: 'Brands' },
  { to: '/collections', label: 'Collections' },
];

const mobileExtras = [
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/cart', label: 'Cart' },
  { to: '/account', label: 'Account' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const { isSignedIn } = useAuth();
  const { theme, toggle: toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: 'var(--sp-4) var(--gutter)',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          background: scrolled ? 'rgba(var(--scrim-rgb), 0.86)' : 'transparent',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          color: scrolled ? 'var(--fg)' : 'var(--on-dark)',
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
            gap: 'var(--sp-4)',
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

          <nav aria-label="Main" className="mp-nav-center">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="caption"
                style={({ isActive }) => ({
                  color: 'inherit',
                  opacity: isActive ? 1 : 0.62,
                  transition: 'opacity var(--dur-fast) var(--ease-out)',
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div style={{ display: 'flex', gap: 'var(--sp-4)', alignItems: 'center' }}>
            <button aria-label="Search" title="Search" onClick={() => setSearchOpen(true)}>
              <Search size={18} strokeWidth={1.5} />
            </button>

            <button
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              title="Wishlist"
              className="mp-nav-center"
              style={{ position: 'relative' }}
            >
              <Heart size={18} strokeWidth={1.5} />
              {wishCount > 0 && <Badge>{wishCount}</Badge>}
            </Link>

            <Link
              to="/account"
              aria-label={isSignedIn ? 'Account · signed in' : 'Sign in'}
              title={isSignedIn ? 'Account · signed in' : 'Sign in'}
              className="mp-nav-center"
              style={{ position: 'relative' }}
            >
              <User size={18} strokeWidth={1.5} />
              {isSignedIn && (
                <span
                  aria-hidden
                  style={{
                    position: 'absolute',
                    bottom: -2,
                    right: -2,
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    border: '2px solid var(--bg)',
                  }}
                />
              )}
            </Link>

            <Link to="/cart" aria-label="Cart" title="Cart" style={{ position: 'relative', display: 'flex' }}>
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && <Badge>{cartCount}</Badge>}
            </Link>

            <button
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="mp-nav-hamburger"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

function Badge({ children }) {
  return (
    <span
      style={{
        position: 'absolute',
        top: -6,
        right: -8,
        minWidth: 16,
        height: 16,
        padding: '0 4px',
        borderRadius: 999,
        background: 'var(--accent)',
        color: 'var(--bg)',
        fontSize: 10,
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </span>
  );
}

function MobileMenu({ open, onClose }) {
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
            zIndex: 60,
            background: 'rgba(var(--scrim-rgb), 0.97)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 'var(--sp-4) var(--gutter)',
            }}
          >
            <Link
              to="/"
              onClick={onClose}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '20px',
                letterSpacing: '-0.03em',
              }}
            >
              MotoPark
            </Link>
            <button onClick={onClose} aria-label="Close" style={{ color: 'var(--fg)' }}>
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            style={{
              flex: 1,
              padding: 'var(--sp-7) var(--gutter)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--sp-5)',
              justifyContent: 'center',
            }}
          >
            {items.concat(mobileExtras).map((item, i) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <NavLink
                  to={item.to}
                  onClick={onClose}
                  style={({ isActive }) => ({
                    fontSize: 'var(--fs-display-l)',
                    letterSpacing: 'var(--tr-display-l)',
                    fontWeight: 500,
                    color: isActive ? 'var(--accent)' : 'var(--fg)',
                    display: 'block',
                    paddingBlock: 'var(--sp-2)',
                  })}
                >
                  {item.label}
                </NavLink>
              </motion.div>
            ))}
          </nav>

          <div
            className="micro"
            style={{
              padding: 'var(--sp-5) var(--gutter)',
              color: 'var(--fg-dim)',
              borderTop: '1px solid var(--border)',
            }}
          >
            Est. 2020 · Visakhapatnam
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
