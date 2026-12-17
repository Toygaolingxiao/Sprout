"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react';

type Theme = 'green' | 'pink' | 'yellow' | 'aqua';
type FontSize = 'small' | 'medium' | 'large';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  fontSize: FontSize;
  setFontSize: (fontSize: FontSize) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'green',
  setTheme: () => {},
  fontSize: 'medium',
  setFontSize: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

function readStoredTheme(): Theme | null {
  const saved = localStorage.getItem('sprout-theme');
  return saved === 'green' || saved === 'pink' || saved === 'yellow' || saved === 'aqua'
    ? saved
    : null;
}

function readStoredFontSize(): FontSize | null {
  const saved = localStorage.getItem('sprout-font-size');
  return saved === 'small' || saved === 'medium' || saved === 'large' ? saved : null;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [explicitTheme, setThemeState] = useState<Theme | null>(null);
  const [explicitFontSize, setFontSizeState] = useState<FontSize | null>(null);
  const storedTheme = useSyncExternalStore(() => () => {}, readStoredTheme, () => null);
  const storedFontSize = useSyncExternalStore(() => () => {}, readStoredFontSize, () => null);
  const theme = explicitTheme ?? storedTheme ?? 'green';
  const fontSize = explicitFontSize ?? storedFontSize ?? 'medium';

  // Sync DOM attributes (external system) with state + system dark mode.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-font-size', fontSize);
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const applyDark = () => document.documentElement.classList.toggle('dark', media.matches);
    applyDark();
    media.addEventListener('change', applyDark);
    return () => media.removeEventListener('change', applyDark);
  }, [theme, fontSize]);

  function setTheme(t: Theme) {
    setThemeState(t);
    localStorage.setItem('sprout-theme', t);
  }

  function setFontSize(size: FontSize) {
    setFontSizeState(size);
    localStorage.setItem('sprout-font-size', size);
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, fontSize, setFontSize }}>
      {children}
    </ThemeContext.Provider>
  );
}
