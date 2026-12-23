import { createContext, useContext, useEffect, useMemo } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

/**
 * Storefront Theme Provider — locked to the unified MotoPark Light-First +
 * Deep Navy + Sunset Flame system so every page shares one cohesive look.
 */
export function ThemeProvider({ children }) {
  useEffect(() => {
    document.documentElement.dataset.theme = 'light';
    try {
      localStorage.removeItem('motopark-theme');
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(() => ({ theme: 'light', toggleTheme: () => {} }), []);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
