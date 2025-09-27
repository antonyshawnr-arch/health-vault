'use client';

import React, { createContext, useState, ReactNode, useEffect } from 'react';
import en from '@/lib/locales/en.json';
import ml from '@/lib/locales/ml.json';
import ta from '@/lib/locales/ta.json';

type Language = 'en' | 'ml' | 'ta';

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  translations: Record<string, any>;
};

const translations = { en, ml, ta };

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    document.body.classList.remove('font-lang-en', 'font-lang-ml', 'font-lang-ta');
    document.body.classList.add(`font-lang-${language}`);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const value = {
    language,
    setLanguage,
    translations: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
