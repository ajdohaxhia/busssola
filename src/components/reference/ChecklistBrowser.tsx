'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, Copy, Filter, Printer, RotateCcw, Search, SearchX } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { SearchBox } from '@/components/ui/SearchBox'
import { chipClass, EMPTY_STATE, FILTER_LABEL, FILTER_PANEL, TEXT_LINK } from '@/components/reference/filterStyles'
import { useLocale } from '@/i18n/LocaleContext'
import { cn } from '@/lib/utils'

export interface ChecklistItem {
    id: string
    /** Guida da cui arriva la checklist. */
    href: string
    title: string
    moduleTitle: string
    category: string
    categoryLabel: string
    items: string[]
}

const COPY = {
    it: {
        searchLabel: 'Cerca checklist',
        searchPlaceholder: 'Es: SPID, Instagram, banca...',
        filterLabel: 'Filtra per area',
        emptyTitle: 'Nessuna checklist trovata',
        emptyBody: 'Prova a cambiare i filtri o i termini di ricerca.',
        reset: 'Reset filtri',
        copied: 'Checklist copiata negli appunti',
        source: 'Fonte: Busssola.com',
        copy: 'Copia',
        print: 'Stampa',
        guide: 'Guida completa',
    },
    en: {
        searchLabel: 'Search checklists',
        searchPlaceholder: 'e.g. SPID, PayPal, residence, bank…',
        filterLabel: 'Filter by area',
        emptyTitle: 'No checklists found',
        emptyBody: 'Try adjusting your filters or search terms.',
        reset: 'Reset filters',
        copied: 'Checklist copied to clipboard',
        source: 'Source: Busssola.com',
        copy: 'Copy',
        print: 'Print',
        guide: 'Full guide',
    },
}

export function ChecklistBrowser({
    checklists,
    categories,
}: {
    checklists: ChecklistItem[]
    categories: { id: string; label: string }[]
}) {
    const copy = COPY[useLocale()]
    const [query, setQuery] = useState('')
    const [category, setCategory] = useState('all')

    const filtered = useMemo(() => {
        const needle = query.toLowerCase()
        return checklists.filter(
            (c) =>
                (c.title.toLowerCase().includes(needle) || c.items.some((i) => i.toLowerCase().includes(needle))) &&
                (category === 'all' || c.category === category),
        )
    }, [checklists, query, category])

    const copyChecklist = ({ title, items }: ChecklistItem) => {
        navigator.clipboard.writeText(`${title}\n\n${items.map((i) => `[ ] ${i}`).join('\n')}\n\n${copy.source}`)
        toast.success(copy.copied)
    }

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
                        <Filter className="h-3.5 w-3.5" aria-hidden="true" /> {copy.filterLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                aria-pressed={category === cat.id}
                                onClick={() => setCategory(cat.id)}
                                className={chipClass(category === cat.id)}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {filtered.length === 0 && (
                    <div className={EMPTY_STATE}>
                        <SearchX className="mb-4 h-8 w-8 text-muted" aria-hidden="true" />
                        <h2 className="text-xl font-display font-semibold text-foreground">{copy.emptyTitle}</h2>
                        <p className="mt-1 max-w-sm text-secondary">{copy.emptyBody}</p>
                        <Button
                            onClick={() => {
                                setQuery('')
                                setCategory('all')
                            }}
                            variant="outline"
                            className="mt-5 gap-2"
                        >
                            <RotateCcw className="h-4 w-4" aria-hidden="true" /> {copy.reset}
                        </Button>
                    </div>
                )}
                {filtered.map((check) => (
                    <article
                        key={check.id}
                        className={cn(
                            'flex flex-col gap-4 rounded-xl border bg-surface p-5 text-left md:p-6 break-inside-avoid',
                            check.category === 'emergenze' ? 'border-sos-border' : 'border-border',
                        )}
                    >
                        <div className="flex items-start justify-between gap-3">
                            <p className="text-xs font-semibold text-accent">{check.moduleTitle}</p>
                            <span
                                className={cn(
                                    'shrink-0 rounded-full border px-2.5 py-0.5 text-xs',
                                    check.category === 'emergenze' ? 'border-sos-border bg-sos-bg text-sos' : 'border-border text-muted',
                                )}
                            >
                                {check.categoryLabel}
                            </span>
                        </div>

                        <h2 className="text-xl font-display font-semibold leading-snug text-foreground">{check.title}</h2>

                        <ul className="m-0 list-none space-y-2.5 p-0">
                            {check.items.map((item, i) => (
                                <li key={i} className="flex gap-3 text-foreground">
                                    <span className="mt-0.5 h-5 w-5 shrink-0 rounded border-2 border-border" aria-hidden="true" />
                                    <span className="leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 print:hidden">
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="gap-1.5 px-3 text-sm"
                                    onClick={() => copyChecklist(check)}
                                >
                                    <Copy className="h-4 w-4" aria-hidden="true" /> {copy.copy}
                                </Button>
                                <Button variant="outline" size="sm" className="gap-1.5 px-3 text-sm" onClick={() => window.print()}>
                                    <Printer className="h-4 w-4" aria-hidden="true" /> {copy.print}
                                </Button>
                            </div>
                            <LocalizedLink href={check.href} className={TEXT_LINK}>
                                {copy.guide} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </LocalizedLink>
                        </div>
                    </article>
                ))}
            </div>
        </>
    )
}
