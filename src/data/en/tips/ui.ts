import type { CategoryID } from '@/types'

/** English labels for the life-hack category ids used in filters and breadcrumbs. */
export const TIP_CATEGORY_LABELS_EN: Record<CategoryID, string> = {
    documenti: 'Documents',
    lavoro: 'Work',
    casa: 'Home',
    soldi: 'Money and banks',
    bonus: 'Benefits and ISEE',
    sanita: 'Healthcare',
    famiglia: 'Family',
    scuola: 'School',
    sicurezza: 'Security',
    truffe: 'Scams',
    privacy: 'Privacy',
    emergenze: 'Emergencies',
    immigrazione: 'Immigration',
    consumatori: 'Consumers',
    mobilita: 'Mobility',
    universita: 'University',
    anziani: 'Older adults',
    disabilita: 'Disability',
    'casa-digitale': 'Smart home',
    giustizia: 'Justice',
}

/** English labels for the life-hack badges stored in the Italian dataset. */
export const TIP_BADGE_LABELS_EN: Record<string, string> = {
    'Risparmia tempo': 'Saves time',
    'Evita errore': 'Avoids errors',
    Privacy: 'Privacy',
    Soldi: 'Money',
    Documenti: 'Documents',
    Sicurezza: 'Security',
    Scuola: 'School',
    Casa: 'Home',
    Lavoro: 'Work',
    Urgente: 'Urgent',
}

/** Badges shown in the catalogue filter, in display order. */
export const TIP_BADGES = [
    'Risparmia tempo',
    'Evita errore',
    'Privacy',
    'Soldi',
    'Documenti',
    'Sicurezza',
    'Scuola',
    'Casa',
    'Lavoro',
    'Urgente',
] as const

export function translateTipBadge(badge: string, locale: 'it' | 'en'): string {
    return locale === 'en' ? TIP_BADGE_LABELS_EN[badge] ?? badge : badge
}

export function translateTipCategory(category: string, locale: 'it' | 'en'): string {
    if (locale === 'it') return category
    return TIP_CATEGORY_LABELS_EN[category as CategoryID] ?? category
}
