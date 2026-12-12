import type { Locale } from '@/i18n/locales'
import type { CategoryID } from '@/types'

export const CATEGORY_LABELS: Record<CategoryID, string> = {
    documenti: 'Documenti',
    lavoro: 'Lavoro',
    casa: 'Casa',
    soldi: 'Soldi',
    bonus: 'Bonus e ISEE',
    sanita: 'Sanità',
    famiglia: 'Famiglia',
    scuola: 'Scuola',
    sicurezza: 'Sicurezza',
    truffe: 'Truffe',
    privacy: 'Privacy',
    emergenze: 'Emergenze',
    immigrazione: 'Immigrazione',
    consumatori: 'Consumatori',
    mobilita: 'Mobilità',
    universita: 'Università',
    anziani: 'Anziani',
    disabilita: 'Disabilità',
    'casa-digitale': 'Casa digitale',
    giustizia: 'Giustizia',
}

export const CATEGORY_LABELS_EN: Record<CategoryID, string> = {
    documenti: 'Documents',
    lavoro: 'Work',
    casa: 'Housing',
    soldi: 'Money',
    bonus: 'Benefits & ISEE',
    sanita: 'Healthcare',
    famiglia: 'Family',
    scuola: 'Schools',
    sicurezza: 'Security',
    truffe: 'Scams',
    privacy: 'Privacy',
    emergenze: 'Emergencies',
    immigrazione: 'Immigration',
    consumatori: 'Consumers',
    mobilita: 'Mobility',
    universita: 'University',
    anziani: 'Older Adults',
    disabilita: 'Disability',
    'casa-digitale': 'Smart Home',
    giustizia: 'Justice',
}

export function getCategoryLabel(category: string, locale: Locale = 'it'): string {
    if (locale === 'en') {
        if (category === 'identita-digitale') return 'Digital Identity'
        if (category === 'altro') return 'Other'
        return CATEGORY_LABELS_EN[category as CategoryID] ?? category.replace(/-/g, ' ')
    }
    return CATEGORY_LABELS[category as CategoryID] ?? category.replace(/-/g, ' ')
}

export const CATEGORY_IDS = Object.keys(CATEGORY_LABELS) as CategoryID[]
