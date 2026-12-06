import type { Locale } from '@/lib/routes';
import { en } from './en';
import { nl } from './nl';
import type { Dictionary } from './types';

const dictionaries: Record<Locale, Dictionary> = {
  en,
  nl,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}

export type { Dictionary, PropertyCategory } from './types';
