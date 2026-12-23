import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const KEY = 'motopark_v3_cart';
const CartContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { product, size, qty = 1 } = action;
      const lineKey = `${product.id}:${size ?? 'default'}`;
      const existing = state.items.find((it) => it.lineKey === lineKey);
      const items = existing
        ? state.items.map((it) =>
            it.lineKey === lineKey ? { ...it, qty: it.qty + qty } : it,
          )
        : [...state.items, { lineKey, productId: product.id, product, size, qty }];
      return { ...state, items };
    }
    case 'setQty': {
      const items = state.items
        .map((it) => (it.lineKey === action.lineKey ? { ...it, qty: Math.max(0, action.qty) } : it))
        .filter((it) => it.qty > 0);
      return { ...state, items };
    }
    case 'remove':
      return { ...state, items: state.items.filter((it) => it.lineKey !== action.lineKey) };
    case 'clear':
      return { ...state, items: [] };
    case 'hydrate':
      return action.state;
    default:
      return state;
  }
}

function init() {
  if (typeof window === 'undefined') return { items: [] };
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { items: [] };
  } catch {
    return { items: [] };
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, init);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* quota exceeded or disabled — ignore */
    }
  }, [state]);

  const value = useMemo(() => {
    const count = state.items.reduce((n, it) => n + it.qty, 0);
    const subtotal = state.items.reduce((n, it) => n + it.product.price * it.qty, 0);
    return {
      items: state.items,
      count,
      subtotal,
      add: (product, size, qty) => dispatch({ type: 'add', product, size, qty }),
      setQty: (lineKey, qty) => dispatch({ type: 'setQty', lineKey, qty }),
      remove: (lineKey) => dispatch({ type: 'remove', lineKey }),
      clear: () => dispatch({ type: 'clear' }),
    };
  }, [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
