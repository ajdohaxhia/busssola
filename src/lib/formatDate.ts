import type { Locale } from '@/i18n/locales'

const FORMATTERS: Record<Locale, Intl.DateTimeFormat> = {
    it: new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
    en: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
}

/** `2026-12-23` → «23 dicembre 2026» / “23 December 2026”. Un valore non valido resta com’è. */
export function formatDay(isoDay: string, locale: Locale = 'it'): string {
    const date = new Date(`${isoDay.slice(0, 10)}T00:00:00Z`)
    return Number.isNaN(date.getTime()) ? isoDay : FORMATTERS[locale].format(date)
}
