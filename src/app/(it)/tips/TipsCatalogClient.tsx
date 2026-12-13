'use client'

import { useEffect, useMemo, useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LIFE_HACKS } from '@/data/life-hacks'
import { Search, Filter, ArrowRight, Zap, Info, RotateCcw } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { CategoryID, LifeHack } from '@/types'
import { PageHeader } from '@/components/ui/PageHeader'
import { SearchBox } from '@/components/ui/SearchBox'
import * as Icons from 'lucide-react'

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

const BADGES = [
    'Risparmia tempo', 'Evita errore', 'Privacy', 'Soldi', 'Documenti', 'Sicurezza', 'Scuola', 'Casa', 'Lavoro', 'Urgente',
]

const BADGE_LABELS_EN: Record<string, string> = {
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

    const badgeLabel = (badge: string) => (locale === 'en' ? BADGE_LABELS_EN[badge] ?? badge : badge)

    return (
        <Container size="lg" className="py-12 space-y-12 min-h-screen">
            <PageHeader
                badge={copy.badge}
                icon={Zap}
                title={copy.title}
                description={copy.description}
            />

            <div className="p-6 bg-blue-50 border-2 border-blue-100 rounded-[2.5rem] flex gap-4 text-blue-800 font-medium italic shadow-inner text-left">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center shrink-0">
                    <Info className="w-6 h-6" />
                </div>
                <p className="text-base leading-relaxed">{copy.legal}</p>
            </div>

            <div className="bg-surface border-2 border-border rounded-[3rem] p-8 md:p-10 shadow-sm space-y-10 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary/40 flex items-center gap-2">
                            <Search className="w-3 h-3" /> {copy.searchLabel}
                        </label>
                        <SearchBox value={searchQuery} onChange={setSearchQuery} placeholder={copy.searchPlaceholder} />
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary/40 flex items-center gap-2">
                            <Filter className="w-3 h-3" /> {copy.topicLabel}
                        </label>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value as CategoryID | 'all')}
                            className="w-full bg-background border-2 border-border rounded-2xl h-14 px-5 text-sm font-bold text-foreground focus:outline-none focus:border-primary shadow-sm appearance-none cursor-pointer"
                        >
                            {CATEGORIES.map((cat) => (
                                <option key={cat.id} value={cat.id}>{locale === 'en' ? cat.labelEn : cat.label}</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary/40 flex items-center gap-2">
                            <Zap className="w-3 h-3" /> {copy.benefitLabel}
                        </label>
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => setSelectedBadge('all')}
                                className={cn(
                                    'px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border-2',
                                    selectedBadge === 'all'
                                        ? 'bg-foreground text-background border-foreground shadow-lg'
                                        : 'bg-background text-secondary border-border hover:border-foreground/30',
                                )}
                            >
                                {copy.all}
                            </button>
                            {BADGES.slice(0, 6).map((badge) => (
                                <button
                                    key={badge}
                                    onClick={() => setSelectedBadge(badge)}
                                    className={cn(
                                        'px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border-2',
                                        selectedBadge === badge
                                            ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                                            : 'bg-background text-secondary border-border hover:border-foreground/30',
                                    )}
                                >
                                    {badgeLabel(badge)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-10">
                <div className="flex items-center justify-between border-b-2 border-border pb-6">
                    <div className="flex items-center gap-4 text-left">
                        <h2 className="text-xl font-display font-black text-foreground tracking-tight uppercase tracking-widest opacity-60">
                            {copy.found(filteredHacks.length)}
                        </h2>
                    </div>
                    {(searchQuery || selectedCategory !== 'all' || selectedBadge !== 'all') && (
                        <button
                            onClick={handleReset}
                            className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-primary-hover flex items-center gap-2 transition-colors"
                        >
                            <RotateCcw className="w-4 h-4" /> {copy.reset}
                        </button>
                    )}
                </div>

                {filteredHacks.length === 0 ? (
                    <div className="py-32 flex flex-col items-center justify-center text-center bg-surface border-4 border-dashed border-border rounded-[4rem]">
                        <div className="w-20 h-20 bg-surface-muted flex items-center justify-center rounded-full mb-6">
                            <Icons.SearchX className="w-10 h-10 text-secondary/30" />
                        </div>
                        <h3 className="text-2xl font-display font-black text-foreground mb-2">{copy.emptyTitle}</h3>
                        <p className="text-lg text-secondary max-w-sm mb-10 font-medium">{copy.emptyText}</p>
                        <Button onClick={handleReset} variant="outline" size="lg" className="rounded-2xl font-black uppercase tracking-widest h-16 px-10">{copy.showAll}</Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredHacks.map((hack) => (
                            <Link href={`${base}/${hack.slug}/`} key={hack.slug} className="group">
                                <Card className="p-8 h-full flex flex-col justify-between border-2 border-border bg-surface hover:shadow-2xl hover:border-primary/20 transition-all rounded-[2.5rem] relative overflow-hidden text-left">
                                    <div className="space-y-6 relative z-10">
                                        <div className="flex flex-wrap gap-2">
                                            {hack.badges.map((badge) => (
                                                <Badge key={badge} variant="secondary" className="text-[9px] font-black uppercase tracking-widest bg-primary/5 text-primary border-primary/10">
                                                    {badgeLabel(badge as string)}
                                                </Badge>
                                            ))}
                                        </div>
                                        <h3 className="text-2xl font-display font-black text-foreground leading-tight group-hover:text-primary transition-colors tracking-tight">{hack.title}</h3>
                                        <p className="text-base text-secondary leading-relaxed line-clamp-3 font-medium opacity-80">
                                            {hack.summary}
                                        </p>
                                    </div>
                                    <div className="pt-8 flex items-center justify-between mt-auto relative z-10 border-t border-border/40">
                                        <div className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.2em]">
                                            {hack.category.replace('-', ' ')}
                                        </div>
                                        <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-primary">
                                            {copy.read} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {locale === 'en' && italianOnlyTips.length > 0 && (
                <section className="space-y-6 border-t-2 border-border pt-10 text-left">
                    <h2 className="text-2xl font-display font-black text-foreground">{copy.moreItTitle}</h2>
                    <p className="text-base text-secondary max-w-3xl font-medium">{copy.moreItText}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {italianOnlyTips.map((tip) => (
                            <Link
                                key={tip.slug}
                                href={`/tips/${tip.slug}/`}
                                hrefLang="it"
                                data-it-only="true"
                                className="rounded-2xl border border-border bg-surface p-6 hover:border-primary transition-all block text-left"
                            >
                                <h3 className="font-display font-bold text-foreground leading-snug">{tip.title}</h3>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </Container>
    )
}
