'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, TranslationKey, Locale } from '@/lib/translations';

interface I18nState {
  locale: Locale;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nState | undefined>(undefined);

const LOCALE_STORAGE_KEY = 'fellowship-locale';

interface I18nProviderProps {
  children: ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>('en');

  // Initialize locale from localStorage on mount
  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale;
      if (savedLocale && (savedLocale === 'en' || savedLocale === 'tr')) {
        setLocaleState(savedLocale);
      }
    } catch (error) {
      // localStorage might not be available (SSR, private browsing, etc.)
      console.warn('Failed to load locale from localStorage:', error);
    }
  }, []);

  // Translation function with parameter interpolation
  const t = (key: TranslationKey, params?: Record<string, string | number>): string => {
    let translation = translations[locale][key] || translations.en[key] || key;
    
    // Handle parameter interpolation
    if (params) {
      Object.entries(params).forEach(([paramKey, value]) => {
        translation = translation.replace(`{${paramKey}}`, String(value));
      });
    }
    
    return translation;
  };

  // Set locale with localStorage persistence
  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
    } catch (error) {
      // localStorage might not be available
      console.warn('Failed to save locale to localStorage:', error);
    }
  };

  const value: I18nState = {
    locale,
    t,
    setLocale,
  };

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nState {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

export { I18nContext };