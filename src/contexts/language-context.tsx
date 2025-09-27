'use client';

import React, { createContext, useState, ReactNode } from 'react';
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
  const [language, setLanguage] = useState<Language>('en');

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
