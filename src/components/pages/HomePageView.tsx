import Link from 'next/link'
import { ArrowRight, BookOpen, Calculator, ChevronRight, Gift, HandCoins, LibraryBig, Search, ShieldAlert, Zap } from 'lucide-react'
import { GuideSearch } from '@/components/ui/GuideSearch'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { FilmPlayer } from '@/components/home/FilmPlayer'
import { EnFallbackNotice } from '@/components/home/EnFallbackNotice'
import { JsonLd } from '@/components/seo/JsonLd'
import { siteStats } from '@/config/siteStats'
import { CIVIC_DEADLINES } from '@/data/deadlines'
import { EN_DEADLINES } from '@/data/en/pages/deadlines'
import { CIVIC_NEWS } from '@/data/news'
import { getPublishedEnglishNews } from '@/data/en/news'
import { SECURITY_ALERTS_BOX } from '@/data/editorial/datedHighlights'
import { filmStructuredData } from '@/data/film'
import { POPULAR_TASKS, SPECIAL_GUIDES, TOPICS } from '@/data/topics'
import { formatDay } from '@/lib/formatDate'
import { CREATOR_URL, SITE_URL } from '@/lib/seo-core'
import type { Locale } from '@/i18n/locales'
import { LESSON_ROUTES, resolveStaticRoute, type StaticRouteKey } from '@/i18n/routes'

const EN_GUIDES_COUNT = Object.values(LESSON_ROUTES).filter((route) => route.publishedEn).length

/** Testi della home, italiano e inglese fianco a fianco: stesse sezioni, stessi titoli. */
const COPY = {
    it: {
        eyebrow: 'Guida civica · Italia',
        headline: 'Dal dubbio alla pratica ufficiale.',
        subtitle: `${siteStats.guidesCount} guide passo passo su documenti, lavoro, tasse e bonus, con le fonti ufficiali. Gratis, senza registrazione.`,
        popularLabel: 'Più cercate:',
        emergencyPrefix: 'Sei in pericolo o hai un’urgenza digitale?',
        emergencyCta: 'Apri l’aiuto SOS',
        courtesyNotice: '',
        topicsTitle: 'Di cosa hai bisogno?',
        topicsSub: 'Scegli un argomento: trovi subito le pratiche più richieste, spiegate passo passo.',
        allGuidesTitle: 'Tutte le guide',
        allGuidesText: 'Il catalogo completo, diviso per argomento, con la ricerca.',
        deadlinesTitle: 'Prossime scadenze',
        deadlinesLink: 'Calendario completo',
        deadlinesEmpty: 'Nessuna scadenza nelle prossime settimane.',
        scamsTitle: 'Truffe in circolazione',
        scamsLink: 'Come riconoscerle',
        newsTitle: 'Ultime novità',
        newsLink: 'Tutte le novità',
        newsFeedBefore: 'Ogni notizia indica l’ente, la fonte e la data dell’ultimo controllo.',
        newsFeedCta: 'Feed RSS',
        newsFeedHref: '/feed.xml',
        toolsTitle: 'Calcola e verifica',
        toolsLink: 'Tutti gli strumenti',
        toolsNote: 'I calcoli restano nel tuo browser: nessun dato viene inviato.',
        tools: [
            { title: 'Tredicesima netta', text: 'Simula la tredicesima netta da RAL o stipendio mensile.', routeKey: 'toolThirteenthMonth', icon: Gift },
            { title: 'Stipendio netto', text: 'Da lordo (RAL) a netto mensile, con IRPEF e contributi.', routeKey: 'toolNetSalary', icon: Calculator },
            { title: 'Trova bonus', text: 'Questionario in 5 passi sui sostegni adatti al tuo nucleo e ISEE.', routeKey: 'toolBenefitsFinder', icon: HandCoins },
            { title: 'Trova la procedura', text: 'Primo passo, documenti e link ufficiale per la pratica che ti serve.', routeKey: 'toolProcedureFinder', icon: Search },
            { title: 'Consumi elettrici', text: 'Quanto spendi in bolletta per condizionatore, lavatrice e boiler.', routeKey: 'toolElectricity', icon: Zap },
        ],
        specialTitle: 'Guide approfondite',
        aboutTitle: 'Una bussola, non uno sportello',
        aboutText: `Busssola è una risorsa civica open source: traduce procedure pubbliche in passi chiari, con fonti istituzionali. Non è un sito della Pubblica Amministrazione e non sostituisce INPS, Agenzia delle Entrate o i Comuni. Aggiornato al ${formatDay(siteStats.lastEditorialReview)}.`,
        aboutLinks: [
            { routeKey: 'about', label: "Cos'è Busssola" },
            { routeKey: 'editorialMethod', label: 'Metodo editoriale' },
            { routeKey: 'sources', label: 'Fonti' },
            { routeKey: 'sitemap', label: 'Mappa del sito' },
        ],
        githubLabel: 'Codice su GitHub',
        dateLocale: 'it-IT',
    },
    en: {
        eyebrow: 'Civic guide · Italy',
        headline: 'From uncertainty to official procedure.',
        subtitle: `${EN_GUIDES_COUNT} step-by-step guides in English on Italian documents, work, taxes and benefits, with official sources. Free, no sign-up.`,
        popularLabel: 'Most searched:',
        emergencyPrefix: 'In danger or facing a digital emergency?',
        emergencyCta: 'Open SOS help',
        courtesyNotice: 'This is a courtesy translation. Official Italian sources prevail.',
        topicsTitle: 'What do you need?',
        topicsSub: 'Pick a topic to see the most requested procedures, explained step by step.',
        allGuidesTitle: 'All guides',
        allGuidesText: 'The full catalogue, grouped by topic, with search.',
        deadlinesTitle: 'Upcoming deadlines',
        deadlinesLink: 'Full calendar',
        deadlinesEmpty: 'No deadlines in the coming weeks.',
        scamsTitle: 'Scams going around',
        scamsLink: 'How to spot them',
        newsTitle: 'Latest updates',
        newsLink: 'All updates',
        newsFeedBefore: 'Every update names the authority, the source and the date of the last check.',
        newsFeedCta: 'RSS feed',
        newsFeedHref: '/en/feed.xml',
        toolsTitle: 'Calculate and check',
        toolsLink: 'All tools',
        toolsNote: 'Calculations stay in your browser: no data is sent anywhere.',
        tools: [
            { title: '13th-month pay', text: 'Estimate your net 13th-month pay from gross or monthly salary.', routeKey: 'toolThirteenthMonth', icon: Gift },
            { title: 'Net salary', text: 'From gross (RAL) to monthly net pay, with IRPEF and contributions.', routeKey: 'toolNetSalary', icon: Calculator },
            { title: 'Benefits finder', text: '5-step questionnaire on support that fits your household and ISEE.', routeKey: 'toolBenefitsFinder', icon: HandCoins },
            { title: 'Procedure finder', text: 'First step, documents and official link for the procedure you need.', routeKey: 'toolProcedureFinder', icon: Search },
            { title: 'Electricity costs', text: 'What your air conditioner, washing machine and water heater cost.', routeKey: 'toolElectricity', icon: Zap },
        ],
        specialTitle: 'In-depth guides',
        aboutTitle: 'A compass, not a government counter',
        aboutText: `Busssola is a free, open-source civic resource that turns Italian public procedures into clear steps, with links to official sources. It is not an Italian government website and does not replace INPS, Agenzia delle Entrate or your Comune. Content reviewed as of ${formatDay(siteStats.lastEditorialReview, 'en')}.`,
        aboutLinks: [
            { routeKey: 'about', label: 'About Busssola' },
            { routeKey: 'editorialMethod', label: 'Editorial method' },
            { routeKey: 'sources', label: 'Sources' },
            { routeKey: 'sitemap', label: 'Sitemap' },
        ],
        githubLabel: 'Code on GitHub',
        dateLocale: 'en-GB',
    },
} satisfies Record<Locale, unknown>

function formatDate(iso: string, dateLocale: string, withYear = false) {
    const date = new Date(`${iso}T12:00:00Z`)
    return new Intl.DateTimeFormat(dateLocale, {
        day: 'numeric',
        month: 'short',
        ...(withYear ? { year: 'numeric' } : {}),
        timeZone: 'Europe/Rome',
    }).format(date)
}

function SectionHead({
    id,
    title,
    routeKey,
    linkLabel,
    locale,
}: {
    id: string
    title: string
    routeKey?: StaticRouteKey
    linkLabel?: string
    locale: Locale
}) {
    return (
        <div className="flex items-baseline justify-between gap-4">
            <h2 id={id} className="text-2xl md:text-3xl font-display font-semibold tracking-tight">
                {title}
            </h2>
            {routeKey && linkLabel && (
                <LocalizedLink
                    routeKey={routeKey}
                    locale={locale}
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-accent hover:underline underline-offset-4"
                >
                    {linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LocalizedLink>
            )}
        </div>
    )
}

export function HomePageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const t = COPY[locale]

    const todayIso = new Date().toISOString().slice(0, 10)
    const deadlinesHref = resolveStaticRoute('deadlines', locale).href
    const enDeadlineById = new Map(EN_DEADLINES.map((d) => [d.id, d]))
    const upcomingDeadlines = [...CIVIC_DEADLINES]
        .filter((d) => d.date >= todayIso)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 4)
        .map((d) => (isEn ? enDeadlineById.get(d.id) ?? d : d))

    const latestNews = isEn
        ? getPublishedEnglishNews().slice(0, 3)
        : [...CIVIC_NEWS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)

    const alerts = SECURITY_ALERTS_BOX

    return (
        <div className="space-y-16 md:space-y-20 pb-8 pt-8 md:pt-12">
            {isEn && <EnFallbackNotice />}

            {/* 1. Ricerca: la via più veloce */}
            <section className="max-w-3xl mx-auto text-center space-y-5">
                <p className="text-sm font-medium text-accent">{t.eyebrow}</p>
                <h1 className="text-4xl md:text-6xl font-display font-semibold tracking-tight leading-[1.05] text-balance">{t.headline}</h1>
                <p className="text-lg text-secondary leading-relaxed text-balance">{t.subtitle}</p>
                <GuideSearch />
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    <span className="text-sm text-muted mr-1">{t.popularLabel}</span>
                    {POPULAR_TASKS.map((task) => (
                        <LocalizedLink
                            key={task.href}
                            href={task.href}
                            locale={locale}
                            className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-foreground hover:border-foreground/40"
                        >
                            {task.label[locale]}
                        </LocalizedLink>
                    ))}
                </div>
                <p className="text-sm text-muted">
                    {t.emergencyPrefix}{' '}
                    <LocalizedLink routeKey="sos" locale={locale} className="font-semibold text-sos hover:underline underline-offset-4">
                        {t.emergencyCta}
                    </LocalizedLink>
                </p>
                {isEn && <p className="text-xs text-muted">{t.courtesyNotice}</p>}
            </section>

            {/* 2. Argomenti: la porta d'ingresso a tutte le guide */}
            <section aria-labelledby="home-argomenti" className="space-y-6">
                <div className="space-y-2">
                    <SectionHead id="home-argomenti" title={t.topicsTitle} locale={locale} />
                    <p className="text-secondary max-w-2xl">{t.topicsSub}</p>
                </div>
                <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
                    {TOPICS.map((topic) => (
                        <li key={topic.id} className="relative flex flex-col rounded-xl border border-border bg-surface p-4 md:p-5 hover:border-foreground/30 md:hover:border-border">
                            <div className="flex flex-col items-start gap-2.5 md:flex-row md:items-center md:gap-3">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-bg text-accent">
                                    <topic.icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <h3 className="font-display text-base md:text-lg font-semibold leading-tight">
                                    <LocalizedLink
                                        href={topic.href}
                                        locale={locale}
                                        className="hover:underline underline-offset-4 after:absolute after:inset-0 after:rounded-xl md:after:hidden"
                                    >
                                        {topic.label[locale]}
                                    </LocalizedLink>
                                </h3>
                            </div>
                            <ul className="mt-4 hidden space-y-1 md:block">
                                {topic.links.map((link) => (
                                    <li key={link.href}>
                                        <LocalizedLink
                                            href={link.href}
                                            locale={locale}
                                            className="group flex items-start gap-1.5 rounded py-1 text-sm text-secondary hover:text-foreground"
                                        >
                                            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-muted group-hover:text-accent" aria-hidden="true" />
                                            <span>{link.label[locale]}</span>
                                        </LocalizedLink>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                    <li className="relative flex flex-col justify-between gap-4 rounded-xl border border-foreground/15 bg-surface-muted p-4 md:p-5">
                        <div className="flex flex-col items-start gap-2.5 md:flex-row md:items-center md:gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-foreground text-background">
                                <LibraryBig className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <h3 className="font-display text-base md:text-lg font-semibold leading-tight">
                                <LocalizedLink routeKey="guides" locale={locale} className="after:absolute after:inset-0 after:rounded-xl md:after:hidden">
                                    {t.allGuidesTitle}
                                </LocalizedLink>
                            </h3>
                        </div>
                        <p className="hidden text-sm text-secondary md:block">{t.allGuidesText}</p>
                        <LocalizedLink
                            routeKey="guides"
                            locale={locale}
                            tabIndex={-1}
                            aria-hidden="true"
                            className="hidden items-center gap-1.5 self-start rounded-md bg-foreground px-4 py-2 text-sm font-semibold text-background hover:bg-primary-hover md:inline-flex"
                        >
                            {t.allGuidesTitle} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </LocalizedLink>
                    </li>
                </ul>
            </section>

            {/* 3. Cosa succede adesso: scadenze e truffe */}
            <div className="grid gap-6 lg:grid-cols-2">
                <section aria-labelledby="home-scadenze" className="rounded-xl border border-border bg-surface p-5 md:p-6">
                    <div className="flex items-baseline justify-between gap-4">
                        <h2 id="home-scadenze" className="text-xl md:text-2xl font-display font-semibold">{t.deadlinesTitle}</h2>
                        <LocalizedLink routeKey="deadlines" locale={locale} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-accent hover:underline underline-offset-4">
                            {t.deadlinesLink} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </LocalizedLink>
                    </div>
                    {upcomingDeadlines.length > 0 ? (
                        <ul className="mt-4 divide-y divide-border">
                            {upcomingDeadlines.map((d) => {
                                const [day, month] = formatDate(d.date, t.dateLocale).split(' ')
                                return (
                                    <li key={d.id}>
                                        <Link href={`${deadlinesHref}#${d.id}`} className="group flex items-start gap-4 py-3">
                                            <time dateTime={d.date} className="w-12 shrink-0 rounded-md border border-border bg-surface-muted py-1 text-center leading-tight">
                                                <span className="block text-lg font-semibold text-foreground">{day}</span>
                                                <span className="block text-[11px] font-medium uppercase text-muted">{month?.replace('.', '')}</span>
                                            </time>
                                            <span className="min-w-0">
                                                <span className="block text-sm font-medium leading-snug text-foreground group-hover:underline underline-offset-4">{d.title}</span>
                                                <span className="block text-xs text-muted mt-0.5">{d.entity}</span>
                                            </span>
                                        </Link>
                                    </li>
                                )
                            })}
                        </ul>
                    ) : (
                        <p className="mt-4 text-sm text-secondary">{t.deadlinesEmpty}</p>
                    )}
                </section>

                <section aria-labelledby="home-truffe" className="rounded-xl border border-warning/30 bg-warning-bg p-5 md:p-6">
                    <div className="flex items-baseline justify-between gap-4">
                        <h2 id="home-truffe" className="text-xl md:text-2xl font-display font-semibold">{t.scamsTitle}</h2>
                        <LocalizedLink routeKey={alerts.matrixRouteKey} locale={locale} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-accent hover:underline underline-offset-4">
                            {t.scamsLink} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </LocalizedLink>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-secondary">
                        <ShieldAlert className="h-3.5 w-3.5 text-warning" aria-hidden="true" />
                        {alerts.activeBadge[locale]} · {alerts.sourcesNote[locale]}
                    </p>
                    <ul className="mt-3 divide-y divide-warning/20">
                        {alerts.alerts.map((alert) => (
                            <li key={alert.itPath}>
                                <LocalizedLink href={alert.itPath} locale={locale} className="group block py-3">
                                    <span className="block text-xs font-semibold text-warning">{alert.tag[locale]}</span>
                                    <span className="mt-0.5 block text-sm font-medium leading-snug text-foreground group-hover:underline underline-offset-4">
                                        {alert.headline[locale]}
                                    </span>
                                </LocalizedLink>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            {/* 4. Novità */}
            <section aria-labelledby="home-novita" className="space-y-6">
                <SectionHead id="home-novita" title={t.newsTitle} routeKey="news" linkLabel={t.newsLink} locale={locale} />
                <ul className="grid gap-4 md:grid-cols-3">
                    {latestNews.map((n) => {
                        const href = isEn ? `/en/news/${n.slug}/` : `/novita/${n.slug}/`
                        return (
                            <li key={n.slug} className="flex flex-col rounded-xl border border-border bg-surface p-5">
                                <p className="text-xs text-muted">
                                    <time dateTime={n.date}>{formatDate(n.date, t.dateLocale, true)}</time>
                                    {n.sources[0] && <> · {n.sources[0].organization}</>}
                                </p>
                                <h3 className="mt-2 font-semibold leading-snug">
                                    <LocalizedLink href={href} locale={locale} className="hover:underline underline-offset-4">
                                        {n.title}
                                    </LocalizedLink>
                                </h3>
                                <p className="mt-2 text-sm text-secondary line-clamp-3">{n.summary}</p>
                            </li>
                        )
                    })}
                </ul>
                <p className="text-sm text-muted">
                    {t.newsFeedBefore}{' '}
                    <a href={t.newsFeedHref} className="font-semibold text-accent hover:underline underline-offset-4">
                        {t.newsFeedCta}
                    </a>
                </p>
            </section>

            {/* 5. Strumenti */}
            <section aria-labelledby="home-strumenti" className="space-y-6">
                <SectionHead id="home-strumenti" title={t.toolsTitle} routeKey="tools" linkLabel={t.toolsLink} locale={locale} />
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {t.tools.map((tool) => (
                        <li key={tool.routeKey}>
                            <LocalizedLink
                                routeKey={tool.routeKey as StaticRouteKey}
                                locale={locale}
                                className="group flex h-full flex-col gap-2 rounded-xl border border-border bg-surface p-5 hover:border-foreground/30"
                            >
                                <tool.icon className="h-5 w-5 text-accent" aria-hidden="true" />
                                <h3 className="font-semibold leading-snug group-hover:underline underline-offset-4">{tool.title}</h3>
                                <p className="text-sm text-secondary">{tool.text}</p>
                            </LocalizedLink>
                        </li>
                    ))}
                </ul>
                <p className="text-sm text-muted">{t.toolsNote}</p>
            </section>

            {/* 6. Guide lunghe e confronti */}
            <section aria-labelledby="home-speciali" className="space-y-5">
                <SectionHead id="home-speciali" title={t.specialTitle} locale={locale} />
                <ul className="flex flex-wrap gap-2">
                    {SPECIAL_GUIDES.map((guide) => (
                        <li key={guide.href}>
                            <LocalizedLink
                                href={guide.href}
                                locale={locale}
                                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground hover:border-foreground/40"
                            >
                                <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
                                {guide.label[locale]}
                            </LocalizedLink>
                        </li>
                    ))}
                </ul>
            </section>

            {/* 7. Il cortometraggio IL POSTO VUOTO: facciata click-to-load, nessuna richiesta a YouTube prima del play */}
            <JsonLd data={filmStructuredData(SITE_URL, `${CREATOR_URL}#person`, locale)} />
            <FilmPlayer />

            {/* 8. Chi siamo */}
            <section aria-labelledby="home-chi-siamo" className="rounded-xl border border-border bg-surface p-6 md:p-8 space-y-3">
                <h2 id="home-chi-siamo" className="text-xl md:text-2xl font-display font-semibold">{t.aboutTitle}</h2>
                <p className="text-secondary max-w-3xl leading-relaxed">{t.aboutText}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    {t.aboutLinks.map((link) => (
                        <LocalizedLink
                            key={link.routeKey}
                            routeKey={link.routeKey as StaticRouteKey}
                            locale={locale}
                            className="font-semibold text-accent hover:underline underline-offset-4"
                        >
                            {link.label}
                        </LocalizedLink>
                    ))}
                    <a href={siteStats.githubUrl} className="font-semibold text-accent hover:underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                        {t.githubLabel}
                    </a>
                </div>
            </section>
        </div>
    )
}
