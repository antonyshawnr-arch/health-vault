'use client';

import { useContext } from 'react';
import { LanguageContext } from '@/contexts/language-context';

function getNestedTranslation(translations: Record<string, any>, key: string): string | undefined {
  return key.split('.').reduce((obj, k) => (obj ? obj[k] : undefined), translations);
}

function replacePlaceholders(text: string, replacements: Record<string, string | number>): string {
  if (!replacements) return text;
  return Object.keys(replacements).reduce((acc, key) => {
    return acc.replace(`{${key}}`, String(replacements[key]));
  }, text);
}

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }

  const { translations, setLanguage } = context;

  const t = (key: string, replacements?: Record<string, string | number>): string => {
    const translation = getNestedTranslation(translations, key) || key;
    return replacePlaceholders(translation, replacements || {});
  };

  return { t, setLanguage, language: context.language };
};