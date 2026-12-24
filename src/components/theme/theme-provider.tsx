"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react';

type FontSize = 'small' | 'medium' | 'large';

interface ThemeContextValue {
  fontSize: FontSize;
  setFontSize: (fontSize: FontSize) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  fontSize: 'medium',
  setFontSize: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

function readStoredFontSize(): FontSize | null {
  const saved = localStorage.getItem('sprout-font-size');
  return saved === 'small' || saved === 'medium' || saved === 'large' ? saved : null;
}

/**
 * One brand palette + dark mode (Issue #4 batch 1): the five selectable
 * colour themes were removed, so this provider only owns the font-size
 * accessibility setting and follows the system colour scheme for dark.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [explicitFontSize, setFontSizeState] = useState<FontSize | null>(null);
  const storedFontSize = useSyncExternalStore(() => () => {}, readStoredFontSize, () => null);
  const fontSize = explicitFontSize ?? storedFontSize ?? 'medium';

  // Sync DOM attributes (external system) with state + system dark mode.
  useEffect(() => {
    // Drop the legacy colour-theme preference; it no longer exists.
    localStorage.removeItem('sprout-theme');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.setAttribute('data-font-size', fontSize);
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const applyDark = () => document.documentElement.classList.toggle('dark', media.matches);
    applyDark();
    media.addEventListener('change', applyDark);
    return () => media.removeEventListener('change', applyDark);
  }, [fontSize]);

  function setFontSize(size: FontSize) {
    setFontSizeState(size);
    localStorage.setItem('sprout-font-size', size);
  }

  return (
    <ThemeContext.Provider value={{ fontSize, setFontSize }}>
      {children}
    </ThemeContext.Provider>
  );
}
