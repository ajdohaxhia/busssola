'use client'

import { Fragment, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, Copy, ExternalLink, RotateCcw } from 'lucide-react'
import { SearchBox } from '@/components/ui/SearchBox'
import { chipClass, EMPTY_STATE, TEXT_LINK } from '@/components/reference/filterStyles'
import type { CivicDeadline } from '@/data/deadlines'
import type { Locale } from '@/i18n/locales'
import { formatDay } from '@/lib/formatDate'
import { cn } from '@/lib/utils'

/** Una scadenza pronta da mostrare: i link sono già risolti nella lingua della pagina. */
export type DeadlineCard = Pick<
    CivicDeadline,
    'id' | 'date' | 'title' | 'category' | 'entity' | 'summary' | 'whoIsAffected' | 'whatToDo' | 'whatHappensIfNot'
> & { guideHref?: string; moreHref?: string; source?: { organization: string; url: string } }

const CATEGORIES = ['fisco', 'inps', 'famiglia', 'documenti', 'casa', 'scuola', 'lavoro'] as const satisfies readonly CivicDeadline['category'][]

const COPY = {
    it: {
        search: 'Cerca: ISEE, IMU, INPS…',
        filter: 'Filtra per argomento',
        all: 'Tutte',
        categories: {
            fisco: 'Tasse',
            inps: 'INPS e pensioni',
            famiglia: 'Famiglia e bonus',
            documenti: 'Documenti',
            casa: 'Casa',
            scuola: 'Scuola',
            lavoro: 'Lavoro',
        },
        empty: 'Nessuna scadenza trovata.',
        reset: 'Mostra tutte',
        past: 'Scadenze già passate',
        who: 'Chi riguarda',
        todo: 'Cosa fare',
        todoPast: 'Cosa fare ora',
        missed: 'Se salti la data',
        missedPast: 'Se non hai fatto in tempo',
        guide: 'Leggi la guida',
        more: 'Approfondisci',
        source: 'Fonte',
        copy: 'Copia promemoria',
        copied: 'Copiato',
        reminder: (d: DeadlineCard, day: string) =>
            `Promemoria Busssola: ${d.title}. Data: ${day}. Ente: ${d.entity}. https://busssola.com/scadenze/#${d.id}`,
    },
    en: {
        search: 'Search: ISEE, IMU, INPS…',
        filter: 'Filter by topic',
        all: 'All',
        categories: {
            fisco: 'Taxes',
            inps: 'INPS and pensions',
            famiglia: 'Family and benefits',
            documenti: 'Documents',
            casa: 'Housing',
            scuola: 'School',
            lavoro: 'Work',
        },
        empty: 'No deadlines found.',
        reset: 'Show all',
        past: 'Past deadlines',
        who: 'Who it concerns',
        todo: 'What to do',
        todoPast: 'What to do now',
        missed: 'If you miss the date',
        missedPast: 'If you missed it',
        guide: 'Read the guide',
        more: 'Read more',
        source: 'Source',
        copy: 'Copy reminder',
        copied: 'Copied',
        reminder: (d: DeadlineCard, day: string) =>
            `Busssola reminder: ${d.title}. Date: ${day}. Authority: ${d.entity}. https://busssola.com/en/deadlines/#${d.id}`,
    },
} satisfies Record<Locale, unknown>

function localDay(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0')
    return `${date.getFullYear()}-${month}-${String(date.getDate()).padStart(2, '0')}`
}

export function DeadlinesBrowser({
    deadlines,
    buildDay,
    locale = 'it',
}: {
    deadlines: DeadlineCard[]
    /** Giorno della build (YYYY-MM-DD): l’HTML statico segna già le scadenze passate. */
    buildDay: string
    locale?: Locale
}) {
    const copy = COPY[locale]
    const [today, setToday] = useState(buildDay)
    const [query, setQuery] = useState('')
    const [category, setCategory] = useState<'all' | CivicDeadline['category']>('all')
    const [copiedId, setCopiedId] = useState<string | null>(null)

    useEffect(() => setToday(localDay(new Date())), [])

    const { upcoming, past } = useMemo(() => {
        const needle = query.trim().toLowerCase()
        const found = deadlines.filter(
            (d) =>
                (category === 'all' || d.category === category) &&
                (!needle || [d.title, d.entity, d.summary, d.whoIsAffected].some((text) => text.toLowerCase().includes(needle))),
        )
        return {
            upcoming: found.filter((d) => d.date >= today).sort((a, b) => a.date.localeCompare(b.date)),
            past: found.filter((d) => d.date < today).sort((a, b) => b.date.localeCompare(a.date)),
        }
    }, [deadlines, category, query, today])

    const copyReminder = (d: DeadlineCard) => {
        navigator.clipboard.writeText(copy.reminder(d, formatDay(d.date, locale))).then(() => {
            setCopiedId(d.id)
            setTimeout(() => setCopiedId(null), 2500)
        })
    }

    return (
        <div className="space-y-6">
            <div className="space-y-3 print:hidden">
                <div className="md:max-w-md">
                    <SearchBox value={query} onChange={setQuery} placeholder={copy.search} />
                </div>
                <div className="flex flex-wrap gap-2" role="group" aria-label={copy.filter}>
                    {(['all', ...CATEGORIES] as const).map((id) => (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={category === id}
                            onClick={() => setCategory(id)}
                            className={chipClass(category === id)}
                        >
                            {id === 'all' ? copy.all : copy.categories[id]}
                        </button>
                    ))}
                </div>
            </div>

            {upcoming.length + past.length === 0 && (
                <div className={EMPTY_STATE} role="status">
                    <p className="text-secondary">{copy.empty}</p>
                    <button
                        type="button"
                        onClick={() => {
                            setQuery('')
                            setCategory('all')
                        }}
                        className={cn(TEXT_LINK, 'mt-4 gap-1.5')}
                    >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" /> {copy.reset}
                    </button>
                </div>
            )}

            {[upcoming, past].map((list, group) => {
                const isPast = group === 1
                if (list.length === 0) return null
                return (
                    <Fragment key={group}>
                        {isPast && <p className="border-t border-border pt-6 text-sm font-semibold text-muted">{copy.past}</p>}
                        <div className="grid gap-4">
                            {list.map((d) => (
                                <article
                                    key={d.id}
                                    id={d.id}
                                    className="scroll-mt-24 space-y-4 rounded-xl border border-border bg-surface p-5 md:p-6"
                                >
                                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                                        <div className="space-y-1">
                                            <p className={cn('text-sm font-semibold', isPast ? 'text-muted' : 'text-accent')}>
                                                <time dateTime={d.date}>{formatDay(d.date, locale)}</time>
                                                <span className="font-normal text-muted"> · {d.entity}</span>
                                            </p>
                                            <h2 className="font-display text-xl font-semibold leading-snug text-foreground">{d.title}</h2>
                                        </div>
                                        {!isPast && (
                                            <button
                                                type="button"
                                                onClick={() => copyReminder(d)}
                                                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-border px-3 py-1.5 text-sm text-secondary hover:border-foreground/40 hover:text-foreground print:hidden"
                                            >
                                                {copiedId === d.id ? (
                                                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                                                ) : (
                                                    <Copy className="h-4 w-4" aria-hidden="true" />
                                                )}
                                                <span aria-live="polite">{copiedId === d.id ? copy.copied : copy.copy}</span>
                                            </button>
                                        )}
                                    </div>

                                    <p className="leading-relaxed text-secondary">{d.summary}</p>

                                    <dl className="grid gap-4 text-sm md:grid-cols-3">
                                        {[
                                            [copy.who, d.whoIsAffected],
                                            [isPast ? copy.todoPast : copy.todo, d.whatToDo],
                                            [isPast ? copy.missedPast : copy.missed, d.whatHappensIfNot],
                                        ].map(([label, text]) => (
                                            <div key={label} className="space-y-1">
                                                <dt className="font-semibold text-foreground">{label}</dt>
                                                <dd className="m-0 leading-relaxed text-secondary">{text}</dd>
                                            </div>
                                        ))}
                                    </dl>

                                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-3">
                                        {d.guideHref && (
                                            <Link href={d.guideHref} className={TEXT_LINK}>
                                                {copy.guide} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                            </Link>
                                        )}
                                        {d.moreHref && (
                                            <Link href={d.moreHref} className={TEXT_LINK}>
                                                {copy.more} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                            </Link>
                                        )}
                                        {d.source && (
                                            <a
                                                href={d.source.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground hover:underline underline-offset-4 md:ml-auto"
                                            >
                                                {copy.source}: {d.source.organization}
                                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                            </a>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </Fragment>
                )
            })}
        </div>
    )
}
