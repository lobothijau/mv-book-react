import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { en, type TranslationKeys } from './en';
import { id } from './id';

export type Locale = 'en' | 'id';

const translations: Record<Locale, TranslationKeys> = { en, id };

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationKeys;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');

  return (
    <I18nContext.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useTranslation must be used within I18nProvider');
  return context;
}

/** Replace {key} placeholders in a string */
export function interpolate(template: string, values: Record<string, string | number>): string {
  return Object.entries(values).reduce(
    (str, [key, val]) => str.replace(new RegExp(`\\{${key}\\}`, 'g'), String(val)),
    template,
  );
}
