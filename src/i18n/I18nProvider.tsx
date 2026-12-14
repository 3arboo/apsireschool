import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Locale, LocalizedList, LocalizedText } from '@/types';
import { DEFAULT_LOCALE, getDir, isLocale, LOCALE_META } from '@/i18n/locales';
import { translations } from '@/i18n/translations';

const STORAGE_KEY = 'aspire-locale';

interface I18nContextValue {
  locale: Locale;
  dir: 'rtl' | 'ltr';
  setLocale: (locale: Locale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  tx: (text: LocalizedText | null | undefined) => string;
  txList: (list: LocalizedList | null | undefined) => string[];
  formatDate: (isoDate: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && isLocale(stored)) return stored;
  return DEFAULT_LOCALE;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectInitialLocale);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = getDir(locale);
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      let value = translations[locale][key] ?? translations.en[key] ?? key;
      if (vars) {
        for (const [name, replacement] of Object.entries(vars)) {
          value = value.replace(`{${name}}`, String(replacement));
        }
      }
      return value;
    },
    [locale]
  );

  const tx = useCallback(
    (text: LocalizedText | null | undefined) => {
      if (!text) return '';
      return text[locale] ?? text.en ?? Object.values(text)[0] ?? '';
    },
    [locale]
  );

  const txList = useCallback(
    (list: LocalizedList | null | undefined) => {
      if (!list) return [];
      return list[locale] ?? list.en ?? [];
    },
    [locale]
  );

  const formatDate = useCallback(
    (isoDate: string) => {
      const date = new Date(isoDate);
      if (Number.isNaN(date.getTime())) return isoDate;
      const tag = locale === 'ar' ? 'ar-DZ' : locale === 'fr' ? 'fr-FR' : 'en-GB';
      return date.toLocaleDateString(tag, { year: 'numeric', month: 'long', day: 'numeric' });
    },
    [locale]
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir: LOCALE_META[locale].dir,
      setLocale,
      t,
      tx,
      txList,
      formatDate,
    }),
    [locale, setLocale, t, tx, txList, formatDate]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
