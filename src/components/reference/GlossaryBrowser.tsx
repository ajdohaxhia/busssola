'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, Filter, Printer, RotateCcw, Search, SearchX } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { SearchBox } from '@/components/ui/SearchBox'
import { chipClass, EMPTY_STATE, FILTER_LABEL, FILTER_PANEL, TEXT_LINK } from '@/components/reference/filterStyles'
import { useLocale } from '@/i18n/LocaleContext'
import type { GlossaryTerm } from '@/data/glossary'
import { cn } from '@/lib/utils'

const COPY = {
    it: {
        searchLabel: 'Cerca un termine',
        searchPlaceholder: 'Es: SPID, Phishing, ISEE...',
        categoryLabel: 'Categoria',
        emptyTitle: 'Nessun termine trovato',
        emptyBody: 'Prova con un termine diverso o cambia categoria.',
        reset: 'Reset',
        example: 'Esempio pratico',
        advice: 'Consiglio',
        goToGuide: 'Vai alla guida',
        printTitle: 'Vuoi stampare il glossario?',
        printBody:
            'Puoi stampare questa pagina per tenerla a portata di mano o consegnarla a chi ha difficoltà con il linguaggio digitale.',
        printCta: 'Stampa ora',
    },
    en: {
        searchLabel: 'Search for a term',
        searchPlaceholder: 'e.g. SPID, Phishing, ISEE…',
        categoryLabel: 'Category',
        emptyTitle: 'No terms found',
        emptyBody: 'Try a different keyword or switch category.',
        reset: 'Reset',
        example: 'Practical example',
        advice: 'Tip',
        goToGuide: 'Go to guide',
        printTitle: 'Want to print the glossary?',
        printBody:
            'You can print this page to keep handy or give to anyone who struggles with digital or bureaucratic terminology.',
        printCta: 'Print now',
    },
}

export function GlossaryBrowser({
    terms,
    categories,
}: {
    terms: (GlossaryTerm & { id: string })[]
    categories: { id: string; label: string }[]
}) {
    const copy = COPY[useLocale()]
    const [query, setQuery] = useState('')
    const [category, setCategory] = useState('all')

    const filtered = useMemo(() => {
        const needle = query.toLowerCase()
        return terms.filter(
            (t) =>
                (t.term.toLowerCase().includes(needle) || t.def.toLowerCase().includes(needle)) &&
                (category === 'all' || t.category === category),
        )
    }, [terms, query, category])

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
                        <Filter className="h-3.5 w-3.5" aria-hidden="true" /> {copy.categoryLabel}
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

            {filtered.length === 0 ? (
                <div className={EMPTY_STATE}>
                    <SearchX className="mb-4 h-8 w-8 text-muted" aria-hidden="true" />
                    <h2 className="text-xl font-display font-semibold text-foreground">{copy.emptyTitle}</h2>
                    <p className="mt-1 max-w-sm text-secondary">{copy.emptyBody}</p>
                    <button
                        type="button"
                        onClick={() => {
                            setQuery('')
                            setCategory('all')
                        }}
                        className={cn(TEXT_LINK, 'mt-5 gap-1.5')}
                    >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" /> {copy.reset}
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {filtered.map((item) => (
                        <Card
                            key={item.id}
                            id={item.id}
                            className="flex scroll-mt-24 flex-col gap-3 p-5 text-left break-inside-avoid"
                        >
                            <div className="space-y-1">
                                <p className="text-xs font-semibold text-accent">
                                    {categories.find((c) => c.id === item.category)?.label || item.category}
                                </p>
                                <h2 className="text-xl font-display font-semibold leading-snug text-foreground">{item.term}</h2>
                            </div>

                            <p className="leading-relaxed text-secondary">{item.def}</p>

                            {(item.example || item.action) && (
                                <div className="grid grid-cols-1 gap-3 border-t border-border pt-3 sm:grid-cols-2">
                                    {item.example && (
                                        <div className="space-y-1 rounded-lg bg-surface-muted p-3">
                                            <p className="text-xs font-semibold text-muted">{copy.example}</p>
                                            <p className="text-sm italic leading-relaxed text-secondary">&quot;{item.example}&quot;</p>
                                        </div>
                                    )}
                                    {item.action && (
                                        <div className="space-y-1 rounded-lg bg-accent-bg p-3">
                                            <p className="text-xs font-semibold text-accent">{copy.advice}</p>
                                            <p className="text-sm leading-relaxed text-foreground">{item.action}</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="mt-auto pt-1 print:hidden">
                                <LocalizedLink
                                    href={
                                        item.module === '#'
                                            ? '/moduli/'
                                            : item.module.startsWith('/')
                                              ? item.module
                                              : `/moduli/${item.module}/`
                                    }
                                    className={TEXT_LINK}
                                >
                                    {copy.goToGuide} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </LocalizedLink>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <section className="space-y-3 rounded-xl border border-border bg-surface p-5 md:p-6 print:hidden">
                <h2 className="text-xl font-display font-semibold text-foreground">{copy.printTitle}</h2>
                <p className="max-w-2xl leading-relaxed text-secondary">{copy.printBody}</p>
                <Button onClick={() => window.print()} className="gap-2">
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    {copy.printCta}
                </Button>
            </section>
        </>
    )
}
