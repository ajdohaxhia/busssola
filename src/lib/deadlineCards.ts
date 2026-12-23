import type { DeadlineCard } from '@/components/reference/DeadlinesBrowser'
import type { CivicDeadline } from '@/data/deadlines'
import type { Locale } from '@/i18n/locales'
import { resolvePathForLocale } from '@/i18n/routes'

/** Prepara le scadenze in fase di build: solo i campi mostrati, con i link già nella lingua giusta. */
export function toDeadlineCards(deadlines: CivicDeadline[], locale: Locale): DeadlineCard[] {
    const href = (path?: string) => (path ? resolvePathForLocale(path, locale).href : undefined)
    return deadlines.map((d) => {
        const guideHref = href(d.guideLink)
        const moreHref = href(d.newsLink)
        const [source] = d.sources
        return {
            id: d.id,
            date: d.date,
            title: d.title,
            category: d.category,
            entity: d.entity,
            summary: d.summary,
            whoIsAffected: d.whoIsAffected,
            whatToDo: d.whatToDo,
            whatHappensIfNot: d.whatHappensIfNot,
            guideHref,
            moreHref: moreHref === guideHref ? undefined : moreHref,
            source: source && { organization: source.organization, url: source.url },
        }
    })
}
