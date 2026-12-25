import { useCallback, useEffect, useState } from 'react';

/**
 * Light/dark theme, driven by `data-theme="dark"` on <html>.
 * Default is light (the Turnover palette); dark restores the previous Snapa
 * palette. The initial attribute is set by a no-flash inline script in
 * index.html; this hook keeps React state in sync and persists the choice.
 */
const KEY = 'mp-theme';

const read = () =>
  typeof document !== 'undefined' &&
  document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'dark'
    : 'light';

export function useTheme() {
  const [theme, setTheme] = useState(read);

  useEffect(() => {
    const el = document.documentElement;
    if (theme === 'dark') el.setAttribute('data-theme', 'dark');
    else el.removeAttribute('data-theme');
    try { localStorage.setItem(KEY, theme); } catch { /* storage blocked */ }
  }, [theme]);

  const toggle = useCallback(
    () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    [],
  );

  return { theme, toggle };
}
