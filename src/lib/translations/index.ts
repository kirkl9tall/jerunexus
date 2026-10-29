import { deCH } from './de-CH';
import { en } from './en';

export type Locale = 'de-CH' | 'en';

const dictionaries: Record<Locale, typeof deCH> = {
  'de-CH': deCH,
  'en': en as typeof deCH,
};

export function getDictionary(locale: string): typeof deCH {
  return dictionaries[locale as Locale] || deCH;
}

export const locales: Locale[] = ['de-CH', 'en'];
export type Dictionary = typeof deCH;
