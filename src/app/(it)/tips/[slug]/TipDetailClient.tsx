'use client'

import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ReadingWidth } from '@/components/ui/ReadingWidth'
import { LifeHack } from '@/types'
import { OFFICIAL_SOURCES } from '@/data/officialSources'
import { EN_OFFICIAL_SOURCE_LABELS } from '@/data/en/types'
import { translateTipBadge, translateTipCategory } from '@/data/en/tips/ui'
import { resolvePathForLocale } from '@/i18n/routes'
import {
    ChevronLeft, Zap, Clock, Target, CheckCircle2,
    ExternalLink, Printer,
    BookOpen, ShieldCheck, ArrowRight, Info
} from 'lucide-react'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { WarningBox, DontDoBox } from '@/components/ui/Boxes'

interface TipDetailClientProps {
    hack: LifeHack
    locale?: 'it' | 'en'
}

const COPY = {
    it: {
        back: 'Trucchi',
        breadcrumbHacks: 'Life Hacks',
        time: 'Tempo',
        difficulty: 'Difficoltà',
        area: 'Area',
        summaryTitle: 'Il trucco in breve',
        whyUseful: 'Perché è utile',
        stepsTitle: 'Come procedere',
        needsTitle: 'Cosa serve',
        linksTitle: 'Link Ufficiali',
        errorsTitle: 'Errori comuni',
        limitsTitle: 'Limiti e Attenzioni',
        relatedTitle: 'Approfondimenti',
        guideLabel: 'Guida Completa',
        disclaimerTitle: 'Disclaimer Civico',
        disclaimer: (date: string) => `Questi sono consigli pratici basati su procedure legali ufficiali al momento della revisione (${date}). Busssola non è un ente pubblico e non fornisce consulenza legale o professionale. Verifica sempre le informazioni sui canali istituzionali dello Stato.`,
        allTips: 'Tutti i Life Hacks',
    },
    en: {
        back: 'Tips',
        breadcrumbHacks: 'Life Hacks',
        time: 'Time',
        difficulty: 'Difficulty',
        area: 'Area',
        summaryTitle: 'The tip in short',
        whyUseful: 'Why it helps',
        stepsTitle: 'How to proceed',
        needsTitle: 'What you need',
        linksTitle: 'Official links',
        errorsTitle: 'Common errors',
        limitsTitle: 'Limits and warnings',
        relatedTitle: 'Go deeper',
        guideLabel: 'Full guide',
        disclaimerTitle: 'Civic disclaimer',
        disclaimer: (date: string) => `This is practical advice based on official legal procedures at the time of review (${date}). Busssola is not a public body and does not provide legal or professional advice. Always check the information on official State channels.`,
        allTips: 'All life hacks',
    },
} as const

const ENGLISH_DIFFICULTY: Record<string, string> = {
    facile: 'Easy',
    media: 'Medium',
    avanzata: 'Advanced',
}

function translateTime(value: string): string {
    return value
        .replace(/\bminuti\b/gi, 'minutes')
        .replace(/\bminuto\b/gi, 'minute')
        .replace(/\bsecondi\b/gi, 'seconds')
        .replace(/\bsecondo\b/gi, 'second')
}

export default function TipDetailClient({ hack, locale = 'it' }: TipDetailClientProps) {
    const copy = COPY[locale]
    const base = locale === 'en' ? '/en/tips' : '/tips'
    const checklistsHref = locale === 'en' ? '/en/checklists/' : '/checklist'
    const difficulty = locale === 'en' ? ENGLISH_DIFFICULTY[hack.difficulty] ?? hack.difficulty : hack.difficulty
    const time = locale === 'en' ? translateTime(hack.time) : hack.time

    return (
        <div className="pb-8 text-left print:pb-0 print:bg-white">
            {/* Navigation Header */}
            <header className="flex h-12 items-center justify-between gap-4 border-b border-border print:hidden">
                <Link href={base} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-secondary transition-colors hover:text-foreground">
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.back}</span>
                </Link>
                <div className="flex min-w-0 max-w-[200px] items-center gap-2 text-left text-sm font-medium text-muted sm:max-w-md">
                    <Zap className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span className="truncate">{hack.title}</span>
                </div>
                <Button variant="ghost" size="icon" onClick={() => window.print()} className="h-9 w-9 shrink-0 rounded-md">
                    <Printer className="h-4 w-4" />
                </Button>
            </header>

            <ReadingWidth className="space-y-10 pt-6 md:pt-8 print:space-y-6 print:pt-0">
                <Breadcrumbs
                    items={[
                        { label: copy.breadcrumbHacks, href: '/tips' },
                        { label: translateTipCategory(hack.category, locale), href: `/tips?cat=${hack.category}` },
                        { label: 'Tip', href: '#' }
                    ]}
                    className="print:hidden"
                />

                {/* Hero */}
                <div className="space-y-4 print:space-y-2">
                    {hack.badges.length > 0 && (
                        <div className="flex flex-wrap gap-2 print:hidden">
                            {hack.badges.map((badge) => (
                                <Badge
                                    key={badge}
                                    variant="outline"
                                    className="border-accent-border bg-accent-bg px-2.5 py-1 font-medium normal-case tracking-normal text-accent"
                                >
                                    {translateTipBadge(badge, locale)}
                                </Badge>
                            ))}
                        </div>
                    )}
                    <h1 className="text-3xl md:text-5xl font-display font-semibold tracking-tight leading-[1.1] text-foreground text-balance print:text-3xl">
                        {hack.title}
                    </h1>
                    <p className="text-lg md:text-xl leading-relaxed text-secondary print:text-base">
                        {hack.benefit}
                    </p>
                </div>

                {/* Meta Stats */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 print:grid-cols-3">
                    <div className="flex gap-3 rounded-lg border border-border bg-surface p-3.5 print:border-none print:p-0">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent print:hidden" aria-hidden="true" />
                        <div className="flex flex-col">
                            <span className="text-xs font-semibold text-muted">{copy.time}</span>
                            <span className="text-sm text-foreground">{time}</span>
                        </div>
                    </div>
                    <div className="flex gap-3 rounded-lg border border-border bg-surface p-3.5 print:border-none print:p-0">
                        <Target className="mt-0.5 h-4 w-4 shrink-0 text-accent print:hidden" aria-hidden="true" />
                        <div className="flex flex-col">
                            <span className="text-xs font-semibold text-muted">{copy.difficulty}</span>
                            <span className="text-sm text-foreground first-letter:uppercase">{difficulty}</span>
                        </div>
                    </div>
                    <div className="flex gap-3 rounded-lg border border-border bg-surface p-3.5 print:border-none print:p-0">
                        <Zap className="mt-0.5 h-4 w-4 shrink-0 text-accent print:hidden" aria-hidden="true" />
                        <div className="flex flex-col">
                            <span className="text-xs font-semibold text-muted">{copy.area}</span>
                            <span className="text-sm text-foreground first-letter:uppercase">{translateTipCategory(hack.category, locale)}</span>
                        </div>
                    </div>
                </div>

                {/* Summary */}
                <section className="space-y-3 rounded-xl border border-border bg-surface p-5 md:p-6 print:border-none print:p-0">
                    <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground print:text-lg">{copy.summaryTitle}</h3>
                    <p className="text-lg leading-relaxed text-foreground print:text-base">
                        &quot;{hack.summary}&quot;
                    </p>
                    <div className="border-t border-border pt-4">
                        <h4 className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-foreground">
                            <Info className="h-4 w-4 shrink-0 text-accent print:hidden" aria-hidden="true" /> {copy.whyUseful}
                        </h4>
                        <p className="leading-relaxed text-secondary">{hack.whyUseful}</p>
                    </div>
                </section>

                {/* Steps Section */}
                <section className="space-y-4">
                    <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground print:text-xl">{copy.stepsTitle}</h2>
                    <ol className="m-0 list-none space-y-3 p-0">
                        {hack.steps.map((step, i) => (
                            <li key={i} className="flex gap-4 rounded-xl border border-border bg-surface p-4 md:p-5 print:border-none print:p-0">
                                <span
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background print:h-6 print:w-6 print:bg-transparent print:text-xs print:text-foreground"
                                    aria-hidden="true"
                                >
                                    {i + 1}
                                </span>
                                <p className="m-0 pt-1 text-base md:text-lg leading-relaxed text-foreground print:text-base">{step}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* Meta Boxes */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 print:grid-cols-1">
                    <section className="space-y-3 rounded-xl border border-border bg-surface p-5 md:p-6 print:border-none print:p-0">
                        <h3 className="flex items-center gap-2 text-lg font-display font-semibold text-foreground">
                            <ShieldCheck className="h-5 w-5 shrink-0 text-accent print:hidden" aria-hidden="true" /> {copy.needsTitle}
                        </h3>
                        <ul className="m-0 list-disc space-y-1.5 pl-5 text-secondary">
                            {hack.whatYouNeed.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section className="space-y-3 rounded-xl border border-border bg-surface p-5 md:p-6 print:border-none print:p-0">
                        <h3 className="flex items-center gap-2 text-lg font-display font-semibold text-foreground">
                            <ExternalLink className="h-5 w-5 shrink-0 text-accent print:hidden" aria-hidden="true" /> {copy.linksTitle}
                        </h3>
                        <div className="grid gap-2">
                            {hack.officialLinks.map((id) => {
                                const source = OFFICIAL_SOURCES[id]
                                if (!source) return null
                                const enLabel = locale === 'en' ? EN_OFFICIAL_SOURCE_LABELS[id] : undefined
                                return (
                                    <a
                                        href={source.url}
                                        key={id}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group block rounded-lg border border-border bg-background p-3.5 text-left transition-colors hover:border-foreground/30 print:p-2"
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="text-xs font-semibold text-accent">{enLabel?.ente ?? source.ente}</p>
                                                <p className="text-sm font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">{enLabel?.name ?? source.name}</p>
                                            </div>
                                            <ExternalLink className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-foreground print:hidden" aria-hidden="true" />
                                        </div>
                                    </a>
                                )
                            })}
                        </div>
                    </section>
                </div>

                {/* Alerts */}
                {((hack.commonErrors && hack.commonErrors.length > 0) || (hack.limitations && hack.limitations.length > 0)) && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 print:grid-cols-1">
                        {hack.commonErrors && hack.commonErrors.length > 0 && (
                            <WarningBox title={copy.errorsTitle} className="h-full">
                                <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm">
                                    {hack.commonErrors.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </WarningBox>
                        )}
                        {hack.limitations && hack.limitations.length > 0 && (
                            <DontDoBox title={copy.limitsTitle} className="h-full">
                                <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm">
                                    {hack.limitations.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </DontDoBox>
                        )}
                    </div>
                )}

                {/* Internal Links */}
                {(hack.relatedGuides || hack.relatedChecklists) && (
                    <section className="space-y-3 text-left print:hidden">
                        <h3 className="text-lg font-display font-semibold text-foreground">{copy.relatedTitle}</h3>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {hack.relatedGuides?.map((slug) => (
                                <Link
                                    href={resolvePathForLocale(slug.startsWith('/') ? slug : `/moduli/${slug}`, locale)}
                                    key={slug}
                                    className="group flex items-center justify-between gap-3 rounded-lg border border-border bg-surface p-3.5 transition-colors hover:border-foreground/30"
                                >
                                    <div className="flex items-center gap-3 text-left">
                                        <BookOpen className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                        <span className="text-sm font-medium text-foreground group-hover:underline underline-offset-4">{copy.guideLabel}</span>
                                    </div>
                                    <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-foreground" aria-hidden="true" />
                                </Link>
                            ))}
                            {hack.relatedChecklists?.map((title) => (
                                <Link
                                    href={checklistsHref}
                                    key={title}
                                    className="group flex items-center justify-between gap-3 rounded-lg border border-border bg-surface p-3.5 transition-colors hover:border-foreground/30"
                                >
                                    <div className="flex items-center gap-3 text-left">
                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                        <span className="text-sm font-medium text-foreground group-hover:underline underline-offset-4">{locale === 'en' ? 'Checklists' : title}</span>
                                    </div>
                                    <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-foreground" aria-hidden="true" />
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Disclaimer */}
                <div className="rounded-lg border border-border bg-surface p-4 md:p-5 print:border-none print:bg-transparent print:p-0">
                    <p className="text-xs leading-relaxed text-muted print:text-[10px]">
                        <span className="mb-1 block font-semibold text-secondary">{copy.disclaimerTitle}</span>
                        {copy.disclaimer(hack.lastReviewedAt)}
                    </p>
                </div>

                {/* Footer Nav */}
                <div className="flex justify-center border-t border-border pt-6 print:hidden">
                    <Button asChild variant="outline">
                        <Link href={base}>{copy.allTips}</Link>
                    </Button>
                </div>
            </ReadingWidth>
        </div>
    )
}
