'use client'

import { useEffect, useMemo, useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { LIFE_HACKS } from '@/data/life-hacks'
import { Search, Filter, ArrowRight, Zap, Info, RotateCcw } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { CategoryID, LifeHack } from '@/types'
import { TIP_BADGES, translateTipBadge, translateTipCategory } from '@/data/en/tips/ui'
import { PageHeader } from '@/components/ui/PageHeader'
import { SearchBox } from '@/components/ui/SearchBox'
import * as Icons from 'lucide-react'
import { getCategoryLabel } from '@/lib/categories'

const CATEGORIES: { id: CategoryID | 'all'; label: string; labelEn: string }[] = [
    { id: 'all', label: 'Tutti i temi', labelEn: 'All topics' },
    { id: 'documenti', label: 'Documenti', labelEn: 'Documents' },
    { id: 'sicurezza', label: 'Sicurezza', labelEn: 'Security' },
    { id: 'soldi', label: 'Soldi e Banche', labelEn: 'Money and banks' },
    { id: 'lavoro', label: 'Lavoro', labelEn: 'Work' },
    { id: 'casa', label: 'Casa', labelEn: 'Home' },
    { id: 'privacy', label: 'Privacy', labelEn: 'Privacy' },
    { id: 'truffe', label: 'Truffe', labelEn: 'Scams' },
    { id: 'scuola', label: 'Scuola', labelEn: 'School' },
    { id: 'consumatori', label: 'Consumatori', labelEn: 'Consumers' },
    { id: 'casa-digitale', label: 'Casa Digitale', labelEn: 'Smart home' },
    { id: 'giustizia', label: 'Giustizia', labelEn: 'Justice' },
    { id: 'disabilita', label: 'Disabilità', labelEn: 'Disability' },
    { id: 'famiglia', label: 'Famiglia', labelEn: 'Family' },
]

const BADGES = TIP_BADGES

/** Etichetta piccola sopra un campo dei filtri. */
const FILTER_LABEL = 'flex items-center gap-1.5 text-xs font-semibold text-muted'

/** Filtro a pillola: quello attivo è pieno, gli altri restano leggeri. */
function chipClass(active: boolean) {
    return cn(
        'rounded-full border px-3 py-1.5 text-sm transition-colors',
        active
            ? 'border-foreground bg-foreground text-background'
            : 'border-border bg-surface text-secondary hover:border-foreground/40 hover:text-foreground',
    )
}

const COPY = {
    it: {
        badge: 'Life Hacks Civici',
        title: 'Cose utili da sapere',
        description: 'Consigli pratici e scorciatoie legali per risparmiare tempo, evitare errori e usare meglio i servizi pubblici e digitali.',
        legal: 'Tutti i consigli sono legali e informativi. Busssola non insegna scorciatoie illegali, evasione, frodi o aggiramenti del sistema.',
        searchLabel: 'Cerca un tip',
        searchPlaceholder: 'Es: ANPR, password, banca...',
        topicLabel: 'Argomento',
        benefitLabel: 'Tipo di beneficio',
        all: 'Tutti',
        found: (n: number) => `${n} Consigli trovati`,
        reset: 'Reset Filtri',
        emptyTitle: 'Nessun trucco trovato',
        emptyText: 'Prova a cambiare i filtri o i termini di ricerca.',
        showAll: 'Mostra tutti i tips',
        read: 'Leggi tip',
        moreItTitle: 'Altri consigli sono disponibili solo in italiano',
        moreItText: 'Queste schede restano in italiano finché la fonte ufficiale non torna raggiungibile.',
    },
    en: {
        badge: 'Civic life hacks',
        title: 'Useful things to know',
        description: 'Practical advice and lawful shortcuts to save time, avoid errors and use public and digital services better.',
        legal: 'All advice is lawful and informative. Busssola does not teach illegal shortcuts, tax evasion, fraud or ways to bypass the system.',
        searchLabel: 'Search a tip',
        searchPlaceholder: 'For example: ANPR, password, bank...',
        topicLabel: 'Topic',
        benefitLabel: 'Type of benefit',
        all: 'All',
        found: (n: number) => `${n} tips found`,
        reset: 'Reset filters',
        emptyTitle: 'No tip found',
        emptyText: 'Try different filters or search terms.',
        showAll: 'Show all tips',
        read: 'Read tip',
        moreItTitle: 'More tips are available in Italian only',
        moreItText: 'These cards are in Italian only. Some await an English translation; others await a working official source.',
    },
} as const

interface TipsCatalogClientProps {
    locale?: 'it' | 'en'
    tips?: LifeHack[]
    italianOnlyTips?: { slug: string; title: string }[]
}

export function TipsCatalogClient({ locale = 'it', tips, italianOnlyTips = [] }: TipsCatalogClientProps) {
    const copy = COPY[locale]
    const source = tips ?? LIFE_HACKS
    const base = locale === 'en' ? '/en/tips' : '/tips'
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<CategoryID | 'all'>('all')
    const [selectedBadge, setSelectedBadge] = useState<string | 'all'>('all')

    useEffect(() => {
        if (typeof window === 'undefined') return
        const cat = new URLSearchParams(window.location.search).get('cat')
        if (cat && CATEGORIES.some((c) => c.id === cat)) {
            setSelectedCategory(cat as CategoryID)
        }
    }, [])

    const filteredHacks = useMemo(() => {
        return source.filter((hack) => {
            const matchesSearch = hack.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                hack.summary.toLowerCase().includes(searchQuery.toLowerCase())
            const matchesCategory = selectedCategory === 'all' || hack.category === selectedCategory
            const matchesBadge = selectedBadge === 'all' || (hack.badges as string[]).includes(selectedBadge)
            return matchesSearch && matchesCategory && matchesBadge
        })
    }, [searchQuery, selectedCategory, selectedBadge, source])

    const handleReset = () => {
        setSearchQuery('')
        setSelectedCategory('all')
        setSelectedBadge('all')
    }

    const badgeLabel = (badge: string) => translateTipBadge(badge, locale)

    return (
        <Container size="lg" className="py-8 md:py-12 space-y-10 min-h-screen">
            <PageHeader
                badge={copy.badge}
                icon={Zap}
                title={copy.title}
                description={copy.description}
            />

            <div className="flex gap-3 rounded-xl border border-info/20 bg-info-bg p-4 text-left">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-info" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-secondary">{copy.legal}</p>
            </div>

            <div className="grid grid-cols-1 items-start gap-6 rounded-xl border border-border bg-surface p-5 text-left md:grid-cols-2 md:p-6 lg:grid-cols-3 print:hidden">
                <div className="space-y-2">
                    <label className={FILTER_LABEL}>
                        <Search className="h-3.5 w-3.5" aria-hidden="true" /> {copy.searchLabel}
                    </label>
                    <SearchBox value={searchQuery} onChange={setSearchQuery} placeholder={copy.searchPlaceholder} />
                </div>

                <div className="space-y-2">
                    <label className={FILTER_LABEL}>
                        <Filter className="h-3.5 w-3.5" aria-hidden="true" /> {copy.topicLabel}
                    </label>
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value as CategoryID | 'all')}
                        className="h-12 w-full cursor-pointer rounded-xl border border-border bg-background px-4 text-sm text-foreground focus:border-foreground/40 focus:outline-none"
                    >
                        {CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.id}>{locale === 'en' ? translateTipCategory(cat.id, 'en') : cat.label}</option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label className={FILTER_LABEL}>
                        <Zap className="h-3.5 w-3.5" aria-hidden="true" /> {copy.benefitLabel}
                    </label>
                    <div className="flex flex-wrap gap-2">
                        <button onClick={() => setSelectedBadge('all')} className={chipClass(selectedBadge === 'all')}>
                            {copy.all}
                        </button>
                        {BADGES.slice(0, 6).map((badge) => (
                            <button key={badge} onClick={() => setSelectedBadge(badge)} className={chipClass(selectedBadge === badge)}>
                                {badgeLabel(badge)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                    <h2 className="text-xl md:text-2xl font-display font-semibold tracking-tight text-foreground">
                        {copy.found(filteredHacks.length)}
                    </h2>
                    {(searchQuery || selectedCategory !== 'all' || selectedBadge !== 'all') && (
                        <button
                            onClick={handleReset}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline underline-offset-4"
                        >
                            <RotateCcw className="h-4 w-4" aria-hidden="true" /> {copy.reset}
                        </button>
                    )}
                </div>

                {filteredHacks.length === 0 ? (
                    <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-surface px-6 py-16 text-center">
                        <Icons.SearchX className="mb-4 h-8 w-8 text-muted" aria-hidden="true" />
                        <h3 className="text-xl font-display font-semibold text-foreground">{copy.emptyTitle}</h3>
                        <p className="mt-2 max-w-sm text-secondary">{copy.emptyText}</p>
                        <Button onClick={handleReset} variant="outline" className="mt-5">{copy.showAll}</Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {filteredHacks.map((hack) => (
                            <Link href={`${base}/${hack.slug}/`} key={hack.slug} className="group">
                                <Card className="flex h-full flex-col gap-4 p-5 text-left transition-colors group-hover:border-foreground/30">
                                    <div className="space-y-2">
                                        {hack.badges.length > 0 && (
                                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                                                {hack.badges.map((badge) => (
                                                    <span key={badge} className="text-xs font-semibold text-accent">
                                                        {badgeLabel(badge as string)}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        <h3 className="text-lg font-display font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">{hack.title}</h3>
                                        <p className="line-clamp-3 text-sm leading-relaxed text-secondary">
                                            {hack.summary}
                                        </p>
                                    </div>
                                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3">
                                        <div className="text-xs text-muted">
                                            {locale === 'it' ? getCategoryLabel(hack.category, 'it') : translateTipCategory(hack.category, locale)}
                                        </div>
                                        <div className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-accent">
                                            {copy.read} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {locale === 'en' && italianOnlyTips.length > 0 && (
                <section className="space-y-4 border-t border-border pt-8 text-left">
                    <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">{copy.moreItTitle}</h2>
                    <p className="max-w-3xl text-secondary">{copy.moreItText}</p>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {italianOnlyTips.map((tip) => (
                            <Link
                                key={tip.slug}
                                href={`/tips/${tip.slug}/`}
                                hrefLang="it"
                                data-it-only="true"
                                className="block rounded-xl border border-border bg-surface p-4 text-left transition-colors hover:border-foreground/30"
                            >
                                <h3 className="font-display font-semibold leading-snug text-foreground">{tip.title}</h3>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </Container>
    )
}
