import { ALL_MODULES } from '@/data/modules'
import { CIVIC_TEMPLATES } from '@/data/templates'
import { getEnglishModuleTranslation } from '@/data/en/modules'
import { EN_TEMPLATES_MAP } from '@/data/en/templates'
import type { Locale } from '@/i18n/locales'
import { findLessonBySlug } from '@/lib/lessonPath'
import { displayModuleTitle } from '@/lib/moduleTitle'

const PAGE_TITLES: Record<string, Record<Locale, string>> = {
    '/bonus-2027': { it: 'Bonus 2027', en: 'Bonuses 2027' },
    '/guide/f24-acconti': { it: 'Acconti con F24: quando e come pagarli', en: 'F24 advance payments: when and how to pay' },
    '/isee-2027': { it: 'ISEE 2027', en: 'ISEE guide' },
    '/pensioni-2027': { it: 'Pensioni 2027', en: 'Pensions 2027' },
    '/scadenze': { it: 'Calendario delle scadenze', en: 'Deadlines calendar' },
    '/scuole/genitori': { it: 'Materiali per i genitori', en: 'Materials for parents' },
    '/sos': { it: 'SOS: che cosa fare subito', en: 'SOS: what to do right away' },
    '/tool/calcolo-consumo-elettrico': { it: 'Calcolo del consumo elettrico', en: 'Electricity use calculator' },
}

/**
 * Titolo di una pagina interna a partire dal suo percorso italiano: così i link dicono dove portano.
 * Importa tutti i moduli: va usato solo in componenti server.
 */
export function internalPageTitle(path: string, locale: Locale): string | null {
    const clean = path.replace(/\/$/, '')
    const [section, id, slug] = clean.slice(1).split('/')
    if (section === 'modelli') {
        const title = locale === 'en' ? EN_TEMPLATES_MAP[id]?.title : undefined
        return title ?? CIVIC_TEMPLATES.find((t) => t.slug === id)?.title ?? null
    }
    if (section !== 'moduli') return PAGE_TITLES[clean]?.[locale] ?? null
    const mod = ALL_MODULES.find((m) => m.id === id)
    if (!mod) return null
    const en = locale === 'en' ? getEnglishModuleTranslation(id) : undefined
    if (!slug) return en?.title ?? displayModuleTitle(mod.title)
    const lesson = findLessonBySlug(mod, slug)?.lesson
    return lesson ? (en?.lessons[lesson.id]?.title ?? en?.italianOnlyLessons?.[lesson.id]?.title ?? lesson.title) : null
}
