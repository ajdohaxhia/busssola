'use client'

import { createContext, useContext, type ReactNode } from 'react'
import type { Locale } from './locales'
import { getDictionary, type Dictionary } from './dictionaries'

const LocaleContext = createContext<Locale>('it')

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
    return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}

export function useLocale(): Locale {
    return useContext(LocaleContext)
}

export function useDictionary(): Dictionary {
    const locale = useContext(LocaleContext)
    return getDictionary(locale)
}
