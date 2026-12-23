/* Navbar — Dribbble Horizon Crest Header (Top Ticker + Navy Glass Capsule Nav) */

import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useScrollThresholds } from '@/hooks/useScrollThresholds.js';
import { useCart } from '@/contexts/CartContext.jsx';
import { useWishlist } from '@/contexts/WishlistContext.jsx';
import { useNav } from '@/contexts/NavContext.jsx';
import SearchPreview from '@/components/commerce/SearchPreview.jsx';
import { STORE } from '@/config/store.js';
import { formatINR } from '@/lib/format.js';
import logoBadge from '@/assets/images/logo-badge.png';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { scrolled } = useScrollThresholds({ scrolled: 8 });
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const [cartPop, setCartPop] = useState(false);
  const [wishPop, setWishPop] = useState(false);

  useEffect(() => {
    if (cartCount > 0) {
      setCartPop(true);
      const t = setTimeout(() => setCartPop(false), 240);
      return () => clearTimeout(t);
    }
  }, [cartCount]);

  useEffect(() => {
    if (wishCount > 0) {
      setWishPop(true);
      const t = setTimeout(() => setWishPop(false), 240);
      return () => clearTimeout(t);
    }
  }, [wishCount]);

  const { categories, brands, bikes } = useNav();
  const [openMenu, setOpenMenu] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const navRef = useRef(null);
  const drawerRef = useRef(null);
  const searchBtnRef = useRef(null);
  const searchInputRef = useRef(null);
  const closeBtnRef = useRef(null);

  const MENUS = useMemo(
    () => [
      { id: 'shop', label: 'Gear', to: '/store', items: categories, base: '/c', eyebrow: 'Explore by riding category' },
      { id: 'brands', label: 'Brands', to: null, items: brands, base: '/brand', eyebrow: 'Genuine authorized partners' },
      { id: 'bikes', label: 'By Bike', to: '/bikes', groups: bikes, base: '/bikes', eyebrow: 'Matched to your machine' },
    ],
    [categories, brands, bikes],
  );

  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setDrawerOpen(false);
        if (searchOpen) {
          setSearchOpen(false);
          searchBtnRef.current?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  const toggleSearch = () => {
    setSearchOpen((open) => {
      const next = !open;
      if (next) setDrawerOpen(false);
      return next;
    });
  };

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    if (drawerOpen) closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!openMenu) return;
    const onClick = (e) => {
      if (!navRef.current?.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener('pointerdown', onClick);
    return () => document.removeEventListener('pointerdown', onClick);
  }, [openMenu]);

  const brandLockup = (
    <Link to="/" className={styles.logo} aria-label="MotoPark — home">
      <span className={styles.crestFrame}>
        <img src={logoBadge} alt="" width="38" height="38" />
      </span>
      <span className={styles.wordmark}>
        <span className={styles.wordmarkName}>
          MOTO<em>PARK</em>
        </span>
        <span className={styles.est}>ESTD {STORE.established} · {STORE.city}</span>
      </span>
    </Link>
  );

  return (
    <header ref={navRef} className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      {/* Horizon announcement ribbon */}
      <div className={styles.ticker}>
        <div className={styles.tickerInner}>
          <span className={styles.tickerLeft}>
            <span className={styles.pulseDot} aria-hidden="true" />
            Free Pan-India Shipping Over {formatINR(STORE.freeShipThreshold)} · {STORE.area}, {STORE.city}
          </span>
          <div className={styles.tickerRight}>
            <Link to="/track">Track Order</Link>
            <span aria-hidden="true">·</span>
            <Link to="/about">Our Story</Link>
          </div>
        </div>
      </div>

      {/* Main glass-navy command bar */}
      <div className={styles.inner}>
        <button
          type="button"
          className={`${styles.iconBtn} ${styles.mobileOnly}`}
          aria-label="Open menu"
          aria-expanded={drawerOpen}
          onClick={() => {
            setDrawerOpen(true);
            setSearchOpen(false);
          }}
        >
          <Menu size={20} strokeWidth={1.9} aria-hidden="true" />
        </button>

        {brandLockup}

        {/* Centered floating capsule nav pill */}
        <nav className={`${styles.navCapsule} ${styles.desktopOnly}`} aria-label="Main navigation">
          {MENUS.map((menu) => (
            <div key={menu.id} className={styles.navItem}>
              <button
                type="button"
                className={`${styles.navBtn} ${openMenu === menu.id ? styles.navBtnOpen : ''}`}
                aria-expanded={openMenu === menu.id}
                aria-haspopup="true"
                onMouseEnter={() => setOpenMenu(menu.id)}
                onClick={() =>
                  menu.to && openMenu === menu.id
                    ? navigate(menu.to)
                    : setOpenMenu(openMenu === menu.id ? null : menu.id)
                }
              >
                {menu.label}
                <ChevronDown size={13} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          ))}
          <NavLink
            to="/collections"
            className={({ isActive }) => `${styles.navBtn} ${isActive ? styles.navBtnActive : ''}`}
          >
            Collections
          </NavLink>
          <NavLink
            to="/store"
            className={({ isActive }) => `${styles.navBtn} ${isActive ? styles.navBtnActive : ''}`}
          >
            Shop All
          </NavLink>
        </nav>

        {/* Utilities */}
        <div className={styles.utils}>
          <button
            ref={searchBtnRef}
            type="button"
            className={`${styles.iconBtn} ${styles.mobileOnly} ${searchOpen ? styles.iconBtnActive : ''}`}
            aria-label={searchOpen ? 'Close search' : 'Search'}
            aria-expanded={searchOpen}
            aria-controls="mobile-search-panel"
            onClick={toggleSearch}
          >
            {searchOpen ? <X size={19} strokeWidth={2} aria-hidden="true" /> : <Search size={19} strokeWidth={2} aria-hidden="true" />}
          </button>

          <SearchPreview wrapClassName={styles.desktopOnly} placeholder="Search helmets, jackets…" />

          <Link
            to="/wishlist"
            className={`${styles.iconBtn} ${styles.desktopOnly}`}
            aria-label={`Wishlist${wishCount ? ` (${wishCount})` : ''}`}
          >
            <Heart size={18} strokeWidth={2} aria-hidden="true" />
            {wishCount > 0 && (
              <span className={`${styles.badge} ${wishPop ? styles.badgePop : ''}`}>
                {wishCount > 9 ? '9+' : wishCount}
              </span>
            )}
          </Link>

          <Link to="/account" className={`${styles.iconBtn} ${styles.desktopOnly}`} aria-label="Account">
            <User size={18} strokeWidth={2} aria-hidden="true" />
          </Link>

          <Link to="/cart" className={`${styles.iconBtn} ${styles.cartPill}`} aria-label={`Cart${cartCount ? ` (${cartCount})` : ''}`}>
            <ShoppingBag size={18} strokeWidth={2} aria-hidden="true" />
            {cartCount > 0 && (
              <span className={`${styles.badge} ${cartPop ? styles.badgePop : ''}`}>
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Floating Sandstone Mega Panel */}
      {openMenu && (
        <div className={styles.mega} role="menu" onMouseLeave={() => setOpenMenu(null)}>
          {MENUS.filter((m) => m.id === openMenu).map((menu) => (
            <div key={menu.id} className={styles.megaInner}>
              <p className={styles.megaEyebrow}>{menu.eyebrow}</p>

              {menu.groups ? (
                <div className={styles.megaGroups}>
                  {menu.groups.map((group) => (
                    <div key={group.makeSlug} className={styles.megaGroup}>
                      <Link role="menuitem" to={`${menu.base}/${group.makeSlug}`} className={styles.megaGroupTitle}>
                        {group.make}
                      </Link>
                      {group.models.length > 0 && (
                        <ul className={styles.megaGroupList}>
                          {group.models.map((m) => (
                            <li key={m.slug}>
                              <Link role="menuitem" to={`${menu.base}/${group.makeSlug}/${m.slug}`} className={styles.megaLink}>
                                {m.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <ul className={styles.megaGrid}>
                  {menu.items.map((item) => (
                    <li key={item.slug}>
                      <Link role="menuitem" to={`${menu.base}/${item.slug}`} className={styles.megaLink}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {menu.to && (
                <Link to={menu.to} className={styles.megaAll}>
                  View all {menu.label.toLowerCase()} →
                </Link>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Mobile Search Bar */}
      <div
        id="mobile-search-panel"
        className={`${styles.mobileSearchWrap} ${styles.mobileOnly} ${searchOpen ? styles.mobileSearchWrapOpen : ''}`}
      >
        <div className={styles.mobileSearchInner}>
          <SearchPreview
            inputRef={searchInputRef}
            formClassName={styles.mobileSearch}
            iconClassName={styles.searchIcon}
            ariaHidden={!searchOpen}
            tabIndex={searchOpen ? 0 : -1}
            expandable={false}
            placeholder="Search helmets, jackets, brands…"
            onNavigate={() => setSearchOpen(false)}
          />
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen &&
        createPortal(
          <div className={styles.drawerOverlay} onClick={() => setDrawerOpen(false)}>
            <div
              ref={drawerRef}
              className={styles.drawer}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.drawerHead}>
                {brandLockup}
                <button
                  ref={closeBtnRef}
                  type="button"
                  className={styles.drawerClose}
                  aria-label="Close menu"
                  onClick={() => setDrawerOpen(false)}
                >
                  <X size={20} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.drawerBody}>
                {MENUS.map((menu) => (
                  <div key={menu.id} className={styles.accordion}>
                    <button
                      type="button"
                      className={styles.accordionBtn}
                      aria-expanded={openAccordion === menu.id}
                      onClick={() => setOpenAccordion(openAccordion === menu.id ? null : menu.id)}
                    >
                      {menu.label}
                      <ChevronDown
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        className={openAccordion === menu.id ? styles.chevronOpen : ''}
                      />
                    </button>
                    {openAccordion === menu.id && (
                      <ul className={styles.accordionList}>
                        {menu.groups
                          ? menu.groups.map((group) => (
                              <li key={group.makeSlug}>
                                <Link to={`${menu.base}/${group.makeSlug}`} className={styles.accordionLink}>
                                  {group.make}
                                </Link>
                                {group.models.map((m) => (
                                  <Link
                                    key={m.slug}
                                    to={`${menu.base}/${group.makeSlug}/${m.slug}`}
                                    className={styles.accordionSubLink}
                                  >
                                    {m.label}
                                  </Link>
                                ))}
                              </li>
                            ))
                          : menu.items.map((item) => (
                              <li key={item.slug}>
                                <Link to={`${menu.base}/${item.slug}`} className={styles.accordionLink}>
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                        {menu.to && (
                          <li>
                            <Link to={menu.to} className={styles.accordionAll}>
                              View all →
                            </Link>
                          </li>
                        )}
                      </ul>
                    )}
                  </div>
                ))}

                <div className={styles.drawerLinks}>
                  <Link to="/collections">Collections</Link>
                  <Link to="/store">Shop All Gear</Link>
                  <Link to="/track">Track Order</Link>
                  <Link to="/about">About MotoPark</Link>
                  <Link to="/contact">Contact</Link>
                </div>

                <div className={styles.drawerFoot}>
                  <p className={styles.drawerTagline}>Genuine gear. No compromises.</p>
                  <p className={styles.drawerMeta}>{STORE.city} showroom · Shipping Pan-India</p>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
