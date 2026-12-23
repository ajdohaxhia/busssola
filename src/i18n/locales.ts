export type Locale = 'it' | 'en'

export const SUPPORTED_LOCALES: readonly Locale[] = ['it', 'en'] as const
export const DEFAULT_LOCALE: Locale = 'it'

export const LOCALE_CONFIG: Record<
    Locale,
    {
        htmlLang: string
        bcp47: string
        ogLocale: string
        name: string
        nativeName: string
        shortLabel: string
    }
> = {
    it: {
        htmlLang: 'it',
        bcp47: 'it-IT',
        ogLocale: 'it_IT',
        name: 'Italian',
        nativeName: 'Italiano',
        shortLabel: 'IT',
    },
    en: {
        htmlLang: 'en',
        bcp47: 'en-GB',
        ogLocale: 'en_GB',
        name: 'English',
        nativeName: 'English',
        shortLabel: 'EN',
    },
}

export function isLocale(value: string | undefined | null): value is Locale {
    return value === 'it' || value === 'en'
}
