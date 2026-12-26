import { useEffect, useState } from 'react';

// index.html applies the saved theme before the first paint, with the same key and colors
const KEY = 'theme';
const PAGE_COLOR = { light: '#f7f9ff', dark: '#020817' };

export const themes = ['auto', 'light', 'dark'] as const;
export type Theme = (typeof themes)[number];

const readTheme = (): Theme => {
  try {
    return themes.find((theme) => theme === localStorage.getItem(KEY)) ?? 'auto';
  } catch {
    return 'auto'; // storage is blocked
  }
};

/** The chosen theme, applied to <html data-theme>. "auto" follows the system. */
export function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: light)');
    const apply = () => {
      const resolved = theme === 'auto' ? (system.matches ? 'light' : 'dark') : theme;
      document.documentElement.dataset.theme = resolved;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', PAGE_COLOR[resolved]);
    };
    apply();
    system.addEventListener('change', apply);
    return () => system.removeEventListener('change', apply);
  }, [theme]);

  const cycle = () => {
    const next = themes[(themes.indexOf(theme) + 1) % themes.length];
    setTheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // storage is blocked: the choice lasts until the page is closed
    }
  };

  return { theme, cycle };
}
