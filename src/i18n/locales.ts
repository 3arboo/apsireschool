import type { Locale } from '@/types';

export const LOCALES: Locale[] = ['ar', 'fr', 'en'];

export const DEFAULT_LOCALE: Locale = 'ar';

export const LOCALE_META: Record<
  Locale,
  { label: string; nativeLabel: string; dir: 'rtl' | 'ltr'; flag: string }
> = {
  ar: { label: 'Arabic', nativeLabel: 'العربية', dir: 'rtl', flag: '🇩🇿' },
  fr: { label: 'French', nativeLabel: 'Français', dir: 'ltr', flag: '🇫🇷' },
  en: { label: 'English', nativeLabel: 'English', dir: 'ltr', flag: '🇬🇧' },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as string[]).includes(value);
}

export function getDir(locale: Locale): 'rtl' | 'ltr' {
  return LOCALE_META[locale].dir;
}
