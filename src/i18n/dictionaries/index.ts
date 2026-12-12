import type { Locale } from '../locales'
import type { Dictionary } from './types'
import { itDictionary } from './it'
import { enDictionary } from './en'

export function getDictionary(locale: Locale): Dictionary {
    return locale === 'en' ? enDictionary : itDictionary
}

export type { Dictionary }
