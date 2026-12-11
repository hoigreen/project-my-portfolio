import type { Locale } from '@/i18n/routing';

/** A value that differs per locale. */
export type Localized<T = string> = Record<Locale, T>;

/** Either a single value shared by all locales, or a per-locale value. */
export type MaybeLocalized<T = string> = T | Localized<T>;

function isLocalized<T>(value: MaybeLocalized<T>): value is Localized<T> {
  return typeof value === 'object' && value !== null && 'en' in value && 'vi' in value;
}

export function localize<T>(value: MaybeLocalized<T>, locale: Locale): T {
  return isLocalized(value) ? value[locale] : value;
}

/** Month/year period; `to` omitted means "until now". */
export interface Period {
  from: string;
  to?: string;
}
