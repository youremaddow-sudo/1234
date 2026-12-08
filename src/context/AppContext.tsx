import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LANGUAGE_OPTIONS, TRANSLATIONS, type TranslationDictionary } from '../data/i18n';
import type { LanguageCode } from '../data/portfolio';

export type ThemeMode = 'dark' | 'light';

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  isRtl: boolean;
  t: TranslationDictionary;
  reducedMotion: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('vxcoders-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'dark';
  });

  const [lang, setLangState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('vxcoders-lang');
      if (saved === 'en' || saved === 'so' || saved === 'am' || saved === 'ar') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('vxcoders-theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    const option = LANGUAGE_OPTIONS.find((item) => item.code === lang);
    root.lang = lang;
    root.dir = option?.dir ?? 'ltr';
    try {
      localStorage.setItem('vxcoders-lang', lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      toggleTheme: () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')),
      setTheme: setThemeState,
      lang,
      setLang: setLangState,
      isRtl: lang === 'ar',
      t: TRANSLATIONS[lang],
      reducedMotion,
    }),
    [theme, lang, reducedMotion]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return ctx;
}
