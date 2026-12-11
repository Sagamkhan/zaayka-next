'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type LanguageCode = 'en' | 'hi';

interface LanguageContextValue {
  lang: LanguageCode;
  setLanguage: (next: LanguageCode) => void;
  toggleLanguage: () => void;
}

const STORAGE_KEY = 'zaayka_next_lang';

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LanguageCode>('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'hi') {
        setLang(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLanguage = (next: LanguageCode) => {
    setLang(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleLanguage = () => {
    setLanguage(lang === 'en' ? 'hi' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
