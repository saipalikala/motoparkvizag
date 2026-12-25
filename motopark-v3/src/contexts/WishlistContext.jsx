import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const KEY = 'motopark_v3_wishlist';
const WishlistContext = createContext(null);

function init() {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(init);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(KEY, JSON.stringify([...ids]));
    } catch {
      /* ignore */
    }
  }, [ids]);

  const toggle = useCallback((productId) => {
    setIds((prev) => {
      const next = new Set(prev);
      next.has(productId) ? next.delete(productId) : next.add(productId);
      return next;
    });
  }, []);

  const remove = useCallback((productId) => {
    setIds((prev) => {
      if (!prev.has(productId)) return prev;
      const next = new Set(prev);
      next.delete(productId);
      return next;
    });
  }, []);

  const clear = useCallback(() => setIds(new Set()), []);

  const value = useMemo(() => ({
    ids,
    count: ids.size,
    has: (id) => ids.has(id),
    toggle,
    remove,
    clear,
  }), [ids, toggle, remove, clear]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside <WishlistProvider>');
  return ctx;
}
