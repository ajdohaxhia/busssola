'use client'

import { useMemo, useState } from 'react'
import { Building2, ExternalLink, Globe, History, RotateCcw, Search, ShieldCheck } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { SearchBox } from '@/components/ui/SearchBox'
import { chipClass, EMPTY_STATE, FILTER_LABEL, FILTER_PANEL, TEXT_LINK } from '@/components/reference/filterStyles'
import { useLocale } from '@/i18n/LocaleContext'
import { cn } from '@/lib/utils'

/** Un ente con le guide che lo citano: i conti si fanno in fase di build, qui si filtra soltanto. */
export interface SourceOrganization {
    name: string
    type: string
    url?: string
    /** Etichette già tradotte. */
    categories: string[]
    lessonCount: number
    lessons: { href: string; title: string }[]
    lastChecked?: string
}

const COPY = {
    it: {
        searchLabel: 'Cerca ente o categoria',
        searchPlaceholder: 'Es: INPS, Agenzia Entrate, identità...',
        filterLabel: 'Tipo di fonte',
        types: {
            all: 'Tutti',
            'servizio ufficiale': 'Servizio ufficiale',
            'assistenza ufficiale': 'Assistenza istituzionale',
            'ente istituzionale': 'Ente istituzionale',
            'supporto tecnico': 'Supporto tecnico',
        } as Record<string, string>,
        guides: 'guide',
        empty: 'Nessun ente corrisponde alla tua ricerca.',
        reset: 'Reset',
        related: 'Guide collegate',
        site: 'Sito ufficiale',
    },
    en: {
        searchLabel: 'Search public body or topic',
        searchPlaceholder: 'e.g. INPS, Agenzia Entrate, identity…',
        filterLabel: 'Type of source',
        types: {
            all: 'All',
            'servizio ufficiale': 'Official service',
            'assistenza ufficiale': 'Institutional support',
            'ente istituzionale': 'Institutional body',
            'supporto tecnico': 'Technical support',
        } as Record<string, string>,
        guides: 'guides',
        empty: 'No public body matches your search.',
        reset: 'Reset',
        related: 'Linked guides',
        site: 'Official site (in Italian)',
    },
}

const FILTERS = ['all', 'servizio ufficiale', 'ente istituzionale', 'supporto tecnico']

export function SourcesBrowser({ organizations }: { organizations: SourceOrganization[] }) {
    const copy = COPY[useLocale()]
    const [query, setQuery] = useState('')
    const [type, setType] = useState('all')

    const filtered = useMemo(() => {
        const needle = query.toLowerCase()
        return organizations.filter(
            (org) =>
                (org.name.toLowerCase().includes(needle) || org.categories.some((c) => c.toLowerCase().includes(needle))) &&
                (type === 'all' || org.type === type),
        )
    }, [organizations, query, type])

    return (
        <>
            <div className={FILTER_PANEL}>
                <div className="space-y-2">
                    <p className={FILTER_LABEL}>
                        <Search className="h-3.5 w-3.5" aria-hidden="true" /> {copy.searchLabel}
                    </p>
                    <SearchBox value={query} onChange={setQuery} placeholder={copy.searchPlaceholder} />
                </div>
                <div className="space-y-2">
                    <p className={FILTER_LABEL}>
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> {copy.filterLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {FILTERS.map((id) => (
                            <button
                                key={id}
                                type="button"
                                aria-pressed={type === id}
                                onClick={() => setType(id)}
                                className={chipClass(type === id)}
                            >
                                {copy.types[id]}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filtered.length === 0 && (
                    <div className={EMPTY_STATE}>
                        <p className="text-secondary">{copy.empty}</p>
                        <button
                            type="button"
                            onClick={() => {
                                setQuery('')
                                setType('all')
                            }}
                            className={cn(TEXT_LINK, 'mt-4 gap-1.5')}
                        >
                            <RotateCcw className="h-4 w-4" aria-hidden="true" /> {copy.reset}
                        </button>
                    </div>
                )}
                {filtered.map((org) => {
                    const isInstitutional = org.type === 'servizio ufficiale' || org.type === 'ente istituzionale'
                    const Icon = isInstitutional ? Building2 : Globe
                    return (
                        <Card key={org.name} className="flex flex-col gap-4 p-5 text-left">
                            <div className="flex items-start justify-between gap-3">
                                <span
                                    className={cn(
                                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                                        isInstitutional ? 'bg-accent-bg text-accent' : 'bg-surface-muted text-secondary',
                                    )}
                                >
                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                {org.lessonCount > 0 && (
                                    <span className="pt-0.5 text-xs text-muted">
                                        {org.lessonCount} {copy.guides}
                                    </span>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <p className="text-xs font-semibold text-accent">{copy.types[org.type] ?? org.type}</p>
                                <h2 className="text-lg font-display font-semibold leading-snug text-foreground">{org.name}</h2>
                                {org.categories.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                                        {org.categories.map((cat) => (
                                            <span
                                                key={cat}
                                                className="rounded-md bg-surface-muted px-1.5 py-0.5 text-xs text-secondary"
                                            >
                                                {cat}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {org.lessons.length > 0 && (
                                <div className="space-y-2 border-t border-border pt-3">
                                    <p className="text-xs font-semibold text-muted">{copy.related}</p>
                                    <ul className="m-0 list-none space-y-1.5 p-0">
                                        {org.lessons.map((lesson) => (
                                            <li key={lesson.href}>
                                                <LocalizedLink
                                                    href={lesson.href}
                                                    className="flex items-center gap-2 text-sm text-secondary hover:text-foreground hover:underline underline-offset-4"
                                                >
                                                    <span className="h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                                                    <span className="truncate">{lesson.title}</span>
                                                </LocalizedLink>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
                                {org.url && (
                                    <a href={org.url} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                                        {copy.site} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                    </a>
                                )}
                                {org.lastChecked && (
                                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                                        <History className="h-3.5 w-3.5" aria-hidden="true" /> {org.lastChecked}
                                    </span>
                                )}
                            </div>
                        </Card>
                    )
                })}
            </div>
        </>
    )
}
