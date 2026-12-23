import { ArrowLeft, ArrowRight, Calculator, ExternalLink, Gift, Lock, Search, Sparkles, Zap } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { AiNote } from '@/components/ui/AiNote'
import { JsonLd } from '@/components/seo/JsonLd'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { ConsumoElettricoClient } from '@/app/(it)/tool/calcolo-consumo-elettrico/ConsumoElettricoClient'
import { StipendioNettoClient } from '@/app/(it)/tool/calcolo-stipendio-netto/StipendioNettoClient'
import { TredicesimaClient } from '@/app/(it)/tool/calcolo-tredicesima/TredicesimaClient'
import { TrovaBonusClient } from '@/app/(it)/tool/trova-bonus/TrovaBonusClient'
import { TrovaProceduraClient } from '@/app/(it)/tool/trova-procedura/TrovaProceduraClient'
import { EN_ELECTRICITY_CALCULATOR, EN_TOOLS_HUB } from '@/data/en/pages/tools'
import {
    EN_BENEFITS_TOOL,
    EN_NET_SALARY_TOOL,
    EN_PROCEDURE_TOOL,
    EN_THIRTEENTH_MONTH_TOOL,
} from '@/data/en/tools'
import type { Locale } from '@/i18n/locales'
import { STATIC_ROUTES } from '@/i18n/routes'
import { absoluteUrl, breadcrumbStructuredData } from '@/lib/seo-core'

const IT_TOOLS = [
    {
        id: 'calcolo-stipendio-netto',
        title: 'Calcolatore Stipendio Netto da RAL',
        category: 'Lavoro e Fisco',
        badge: 'Aggiornato 3 Aliquote IRPEF',
        icon: Calculator,
        time: '1 minuto',
        summary:
            'Inserisci la tua Retribuzione Annua Lorda (RAL) e ottieni una simulazione trasparente del netto mensile (su 13 o 14 mensilità) e annuo. Include contributi IVS 9,19%, aliquote IRPEF a 3 scaglioni, detrazioni da lavoro dipendente e addizionali stimate.',
        href: '/tool/calcolo-stipendio-netto/',
    },
    {
        id: 'calcolo-tredicesima',
        title: 'Calcolo Tredicesima Netta e Gratifica Natalizia',
        category: 'Lavoro e Fisco',
        badge: 'Nuovo · Scadenze Dicembre',
        icon: Calculator,
        time: '1 minuto',
        summary:
            'Calcola la tredicesima netta effettiva in arrivo a dicembre partendo dalla retribuzione mensile lorda o dalla RAL. Include i ratei maturati (mesi lavorati su 12), i contributi IVS e l’aliquota IRPEF 2026 senza detrazioni.',
        href: '/tool/calcolo-tredicesima/',
    },
    {
        id: 'trova-bonus',
        title: 'Trova le tue Agevolazioni e Bonus',
        category: 'Famiglia e Sostegni',
        badge: 'Questionario Interattivo',
        icon: Gift,
        time: '2 minuti',
        summary:
            'Rispondi a 5 domande sul tuo nucleo familiare, fascia ISEE e situazione lavorativa. Lo strumento incrocia i criteri normativi ufficiali e ti mostra i sostegni a cui potresti avere diritto (Assegno Unico, Carta Dedicata a Te, ADI, bonus asilo nido, sconti bollette).',
        href: '/tool/trova-bonus/',
    },
    {
        id: 'trova-procedura',
        title: 'Trova la Procedura Ufficiale',
        category: 'Documenti e Procedure',
        badge: 'Orientamento Rapido',
        icon: Search,
        time: '30 secondi',
        summary:
            'Hai perso la carta d’identità, devi chiedere la NASpI, dare le dimissioni o cambiare residenza? Trova all’istante il primo passo concreto da fare, la lista esatta dei documenti necessari, il portale pubblico .gov.it corretto e le alternative per non fare code.',
        href: '/tool/trova-procedura/',
    },
    {
        id: 'calcolo-consumo-elettrico',
        title: 'Calcolo Consumo Elettrico Elettrodomestici',
        category: 'Casa ed Energia',
        badge: 'Stima Bolletta ARERA',
        icon: Zap,
        time: '1 minuto',
        summary:
            'Quanto consuma davvero il condizionatore in estate, la lavatrice o il boiler elettrico? Seleziona gli elettrodomestici, imposta le ore di utilizzo quotidiane e calcola la spesa reale in kWh ed euro mensili/annuali con i consigli di risparmio ENEA.',
        href: '/tool/calcolo-consumo-elettrico/',
    },
]

export function ToolsDirectoryPageView({ locale = 'it' }: { locale?: Locale }) {
    if (locale === 'en') {
        const en = EN_TOOLS_HUB
        const collectionSchema = {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Free Civic Tools & Calculators — Busssola',
            description: en.seoDescription,
            url: absoluteUrl(STATIC_ROUTES.tools.en),
            inLanguage: 'en-GB',
            hasPart: [
                {
                    '@type': 'SoftwareApplication',
                    name: en.electricityTool.title,
                    description: en.electricityTool.summary,
                    url: absoluteUrl(STATIC_ROUTES.toolElectricity.en),
                    applicationCategory: 'UtilityApplication',
                    operatingSystem: 'All',
                },
            ],
        }

        return (
            <div className="space-y-10 py-8">
                <JsonLd data={collectionSchema} />
                <JsonLd
                    data={breadcrumbStructuredData([
                        { name: 'Home', path: STATIC_ROUTES.home.en },
                        { name: 'Tools', path: STATIC_ROUTES.tools.en },
                    ])}
                />

                <PageHeader badge={en.badge} icon={Calculator} title={en.title} description={en.description} />

                <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                    {en.courtesyNotice}
                </p>

                <div className="p-4 rounded-xl border border-border/60 bg-surface flex items-start md:items-center gap-3 text-xs md:text-sm text-secondary">
                    <Lock className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5 md:mt-0" />
                    <div>
                        <strong className="text-foreground font-semibold">{en.privacyStrong}</strong>
                        <span>{en.privacyBody}</span>
                    </div>
                </div>

                <section className="space-y-4">
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">{en.enAvailableHeading}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <article className="bg-surface border border-border rounded-xl p-6 md:p-8 flex flex-col justify-between hover:border-primary/60 transition-all shadow-sm hover:shadow-md group">
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 rounded-lg bg-surface-muted border border-border/60 text-primary">
                                            <Zap className="w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface-muted text-secondary border border-border">
                                            {en.electricityTool.category}
                                        </span>
                                    </div>
                                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                                        {en.electricityTool.badge}
                                    </span>
                                </div>

                                <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                                    {en.electricityTool.title}
                                </h3>
                                <p className="text-xs md:text-sm text-secondary leading-relaxed">{en.electricityTool.summary}</p>
                            </div>

                            <div className="pt-6 mt-6 border-t border-border/40 flex items-center justify-between">
                                <span className="text-xs text-muted">
                                    {en.estimatedTimePrefix} {en.electricityTool.time}
                                </span>
                                <LocalizedLink
                                    href={en.electricityTool.href}
                                    locale="en"
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary-hover transition-colors shadow-sm"
                                >
                                    {en.openToolCta}
                                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                </LocalizedLink>
                            </div>
                        </article>

                        {en.availableTools.map((t) => (
                            <article
                                key={t.id}
                                className="bg-surface border border-border rounded-xl p-6 md:p-8 flex flex-col justify-between hover:border-primary/60 transition-all shadow-sm hover:shadow-md group"
                            >
                                <div className="space-y-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="p-2 rounded-lg bg-surface-muted border border-border/60 text-primary">
                                                <Calculator className="w-5 h-5" />
                                            </div>
                                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface-muted text-secondary border border-border">
                                                {t.category}
                                            </span>
                                        </div>
                                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                                            {t.badge}
                                        </span>
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                                        {t.title}
                                    </h3>
                                    <p className="text-xs md:text-sm text-secondary leading-relaxed">{t.summary}</p>
                                </div>
                                <div className="pt-6 mt-6 border-t border-border/40 flex items-center justify-between">
                                    <span className="text-xs text-muted">
                                        {en.estimatedTimePrefix} {t.time}
                                    </span>
                                    <LocalizedLink
                                        href={t.href}
                                        locale="en"
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary-hover transition-colors shadow-sm"
                                    >
                                        {en.openToolCta}
                                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                    </LocalizedLink>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {en.heldBackTools.length > 0 && (
                <section className="space-y-4">
                    <div>
                        <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">{en.itOnlyHeading}</h2>
                        <p className="text-xs md:text-sm text-secondary mt-1">{en.itOnlyIntro}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {en.heldBackTools.map((t) => (
                            <article
                                key={t.id}
                                className="bg-surface border border-border rounded-xl p-6 flex flex-col justify-between space-y-4"
                            >
                                <div className="space-y-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface-muted text-secondary border border-border">
                                        {t.category}
                                    </span>
                                    <h3 className="text-lg font-display font-semibold text-foreground">{t.title}</h3>
                                    <p className="text-xs text-secondary leading-relaxed">{t.summary}</p>
                                </div>
                                <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                                    <span className="text-xs text-muted">
                                        {en.estimatedTimePrefix} {t.time}
                                    </span>
                                    <LocalizedLink
                                        href={t.href}
                                        locale="en"
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                                    >
                                        {en.openInItalianCta}
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </LocalizedLink>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
                )}

                <div className="p-6 rounded-xl bg-surface border border-border space-y-3">
                    <div className="flex items-center gap-2 text-foreground font-semibold text-base">
                        <Sparkles className="w-5 h-5 text-accent" />
                        <h3>{en.methodTitle}</h3>
                    </div>
                    <p className="text-xs md:text-sm text-secondary leading-relaxed">{en.methodBody}</p>
                    <div className="pt-2 flex items-center gap-4 text-xs">
                        <LocalizedLink routeKey="editorialMethod" locale="en" className="font-semibold text-primary hover:underline">
                            {en.methodLinkLabel}
                        </LocalizedLink>
                        <LocalizedLink routeKey="sources" locale="en" className="text-muted hover:text-foreground">
                            {en.sourcesLinkLabel}
                        </LocalizedLink>
                    </div>
                </div>
            </div>
        )
    }

    const collectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Strumenti e Calcolatori Civici Gratuiti - Busssola',
        description:
            'Directory di simulatori e strumenti pratici indipendenti per cittadini: stipendio netto da RAL, questionario agevolazioni ISEE, motore procedure e consumi elettrici.',
        url: absoluteUrl('/tool/'),
        hasPart: IT_TOOLS.map((t) => ({
            '@type': 'SoftwareApplication',
            name: t.title,
            description: t.summary,
            url: absoluteUrl(t.href),
            applicationCategory: 'UtilityApplication',
            operatingSystem: 'All',
        })),
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={collectionSchema} />

            <PageHeader
                badge="Strumenti Civici Gratuiti"
                icon={Calculator}
                title="Simulatori e Strumenti Decisionali"
                description="Calcolatori indipendenti e pratici per risolvere dubbi burocratici, economici e di gestione quotidiana. I calcoli avvengono nel tuo browser."
            />

            <div className="p-4 rounded-xl border border-border/60 bg-surface flex items-start md:items-center gap-3 text-xs md:text-sm text-secondary">
                <Lock className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5 md:mt-0" />
                <div>
                    <strong className="text-foreground font-semibold">Privacy: </strong>
                    <span>
                        quello che inserisci (stipendio, ISEE, famiglia o consumi) resta sul tuo dispositivo e non ci viene inviato.
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {IT_TOOLS.map((t) => {
                    const Icon = t.icon
                    return (
                        <article
                            key={t.id}
                            className="bg-surface border border-border rounded-xl p-6 md:p-8 flex flex-col justify-between hover:border-primary/60 transition-all shadow-sm hover:shadow-md group"
                        >
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 rounded-lg bg-surface-muted border border-border/60 text-primary">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface-muted text-secondary border border-border">
                                            {t.category}
                                        </span>
                                    </div>
                                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                                        {t.badge}
                                    </span>
                                </div>

                                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                                    {t.title}
                                </h2>

                                <p className="text-xs md:text-sm text-secondary leading-relaxed">{t.summary}</p>
                            </div>

                            <div className="pt-6 mt-6 border-t border-border/40 flex items-center justify-between">
                                <span className="text-xs text-muted">Tempo stimato: {t.time}</span>
                                <a
                                    href={t.href}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary-hover transition-colors shadow-sm"
                                >
                                    Apri strumento
                                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                </a>
                            </div>
                        </article>
                    )
                })}
            </div>

            <div className="p-6 rounded-xl bg-surface border border-border space-y-3">
                <div className="flex items-center gap-2 text-foreground font-semibold text-base">
                    <Sparkles className="w-5 h-5 text-accent" />
                    <h3>Come sono progettati gli strumenti di Busssola</h3>
                </div>
                <p className="text-xs md:text-sm text-secondary leading-relaxed">
                    Tutti i motori di calcolo integrano normative ufficiali: le formule fiscali applicano l’art. 13 del TUIR e gli scaglioni IRPEF vigenti, le soglie ISEE fanno riferimento ai decreti INPS e MASAF, e i consumi energetici si basano sui dati medi pubblicati da ENEA e ARERA. Non ci sono algoritmi opachi né stime arbitrarie.
                </p>
                <div className="pt-2 flex items-center gap-4 text-xs">
                    <a href="/metodo-editoriale/" className="font-semibold text-primary hover:underline">
                        Metodo editoriale e scientifico ↗
                    </a>
                    <a href="/fonti/" className="text-muted hover:text-foreground">
                        Elenco fonti istituzionali ↗
                    </a>
                </div>
            </div>
        </div>
    )
}

export function ElectricityCalculatorPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const en = EN_ELECTRICITY_CALCULATOR
    const pageUrl = isEn ? STATIC_ROUTES.toolElectricity.en : '/tool/calcolo-consumo-elettrico/'

    const appSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: isEn ? 'Household Electricity Cost Simulator — Busssola' : 'Simulatore Consumi Elettrici - Busssola',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        inLanguage: isEn ? 'en-GB' : 'it-IT',
        url: absoluteUrl(pageUrl),
        description: isEn
            ? en.seoDescription
            : 'Simulatore per il calcolo dei consumi in kWh e della spesa in bolletta degli elettrodomestici domestici basato su parametri ENEA e ARERA.',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
        },
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={appSchema} />
            {isEn && (
                <JsonLd
                    data={breadcrumbStructuredData([
                        { name: 'Home', path: STATIC_ROUTES.home.en },
                        { name: 'Tools', path: STATIC_ROUTES.tools.en },
                        { name: en.breadcrumbCurrent, path: STATIC_ROUTES.toolElectricity.en },
                    ])}
                />
            )}

            <div className="flex items-center gap-2 text-xs text-muted">
                <LocalizedLink routeKey="tools" locale={locale} className="inline-flex items-center gap-1 hover:text-foreground">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    {isEn ? en.breadcrumbAll : 'Tutti gli strumenti'}
                </LocalizedLink>
                <span>/</span>
                <span className="text-foreground font-medium">{isEn ? en.breadcrumbCurrent : 'Consumo Elettrico'}</span>
            </div>

            <PageHeader
                badge={isEn ? en.badge : 'Simulatore Energetico'}
                icon={Zap}
                title={isEn ? en.title : 'Calcolo Consumo Elettrico Elettrodomestici'}
                description={
                    isEn
                        ? en.description
                        : "Seleziona gli elettrodomestici presenti in casa e scopri la stima reale della spesa mensile e annuale in bolletta in base al costo del kilowattora (€/kWh). Include consigli pratici dell'ENEA per ridurre i consumi senza sacrificare il comfort."
                }
            >
                <AiNote />
            </PageHeader>

            {isEn && (
                <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                    {en.courtesyNotice}
                </p>
            )}

            <ConsumoElettricoClient locale={locale} />
        </div>
    )
}

type ToolFaq = { readonly question: string; readonly answer: string }

function toolFaqSchema(faqs: readonly ToolFaq[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'en-GB',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    }
}

function ToolFaqSection({ heading, faqs }: { heading: string; faqs: readonly ToolFaq[] }) {
    return (
        <section className="space-y-4" aria-labelledby="tool-faq-heading">
            <h2 id="tool-faq-heading" className="text-xl md:text-2xl font-display font-semibold text-foreground">
                {heading}
            </h2>
            <div className="grid gap-3">
                {faqs.map((faq) => (
                    <article
                        key={faq.question}
                        className="p-4 rounded-xl border border-border/70 bg-surface space-y-1.5"
                    >
                        <h3 className="font-semibold text-foreground text-sm md:text-base">{faq.question}</h3>
                        <p className="text-xs md:text-sm text-secondary leading-relaxed">{faq.answer}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}

export function NetSalaryCalculatorPageView({ locale = 'en' }: { locale?: Locale }) {
    const en = EN_NET_SALARY_TOOL
    const pageUrl = STATIC_ROUTES.toolNetSalary.en

    const appSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: en.appName,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        inLanguage: 'en-GB',
        url: absoluteUrl(pageUrl),
        description: en.appDescription,
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
        },
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={appSchema} />
            <JsonLd data={toolFaqSchema(en.faqs)} />
            <JsonLd
                data={breadcrumbStructuredData([
                    { name: 'Home', path: STATIC_ROUTES.home.en },
                    { name: 'Tools', path: STATIC_ROUTES.tools.en },
                    { name: en.breadcrumbCurrent, path: pageUrl },
                ])}
            />

            <div className="flex items-center gap-2 text-xs text-muted">
                <LocalizedLink routeKey="tools" locale={locale} className="inline-flex items-center gap-1 hover:text-foreground">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    All tools
                </LocalizedLink>
                <span>/</span>
                <span className="text-foreground font-medium">{en.breadcrumbCurrent}</span>
            </div>

            <PageHeader badge={en.badge} icon={Calculator} title={en.title} description={en.description}>
                <AiNote />
            </PageHeader>

            <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                {en.courtesyNotice}
            </p>

            <StipendioNettoClient locale={locale} />

            <ToolFaqSection heading={en.faqHeading} faqs={en.faqs} />
        </div>
    )
}

export function ThirteenthMonthCalculatorPageView({ locale = 'en' }: { locale?: Locale }) {
    const en = EN_THIRTEENTH_MONTH_TOOL
    const pageUrl = STATIC_ROUTES.toolThirteenthMonth.en

    const appSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: en.appName,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        inLanguage: 'en-GB',
        url: absoluteUrl(pageUrl),
        description: en.appDescription,
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
        },
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={appSchema} />
            <JsonLd data={toolFaqSchema(en.faqs)} />
            <JsonLd
                data={breadcrumbStructuredData([
                    { name: 'Home', path: STATIC_ROUTES.home.en },
                    { name: 'Tools', path: STATIC_ROUTES.tools.en },
                    { name: en.breadcrumbCurrent, path: pageUrl },
                ])}
            />

            <div className="flex items-center gap-2 text-xs text-muted">
                <LocalizedLink routeKey="tools" locale={locale} className="inline-flex items-center gap-1 hover:text-foreground">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    All tools
                </LocalizedLink>
                <span>/</span>
                <span className="text-foreground font-medium">{en.breadcrumbCurrent}</span>
            </div>

            <PageHeader badge={en.badge} icon={Calculator} title={en.title} description={en.description}>
                <AiNote />
            </PageHeader>

            <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                {en.courtesyNotice}
            </p>

            <TredicesimaClient locale={locale} />

            <ToolFaqSection heading={en.faqHeading} faqs={en.faqs} />

            <section className="space-y-4 pt-8 border-t border-border">
                <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <h2 className="text-xl font-display font-semibold text-foreground">{en.sourcesHeading}</h2>
                </div>
                <p className="text-xs md:text-sm text-secondary leading-relaxed">{en.sourcesIntro}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {en.sources.map((source) => (
                        <a
                            key={source.href}
                            href={source.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 rounded-xl border border-border bg-surface hover:border-primary/60 transition-all flex items-start justify-between gap-3 group"
                        >
                            <div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                                    {source.badge}
                                </span>
                                <p className="font-semibold text-foreground text-sm group-hover:text-primary mt-1">
                                    {source.title}
                                </p>
                                <p className="text-xs text-muted">{source.note}</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-primary shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                    ))}
                </div>
            </section>
        </div>
    )
}

export function BenefitsFinderPageView({ locale = 'en' }: { locale?: Locale }) {
    const en = EN_BENEFITS_TOOL
    const pageUrl = STATIC_ROUTES.toolBenefitsFinder.en

    const appSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: en.appName,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        inLanguage: 'en-GB',
        url: absoluteUrl(pageUrl),
        description: en.appDescription,
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
        },
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={appSchema} />
            <JsonLd data={toolFaqSchema(en.faqs)} />
            <JsonLd
                data={breadcrumbStructuredData([
                    { name: 'Home', path: STATIC_ROUTES.home.en },
                    { name: 'Tools', path: STATIC_ROUTES.tools.en },
                    { name: en.breadcrumbCurrent, path: pageUrl },
                ])}
            />

            <div className="flex items-center gap-2 text-xs text-muted">
                <LocalizedLink routeKey="tools" locale={locale} className="inline-flex items-center gap-1 hover:text-foreground">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    All tools
                </LocalizedLink>
                <span>/</span>
                <span className="text-foreground font-medium">{en.breadcrumbCurrent}</span>
            </div>

            <PageHeader badge={en.badge} icon={Gift} title={en.title} description={en.description}>
                <AiNote />
            </PageHeader>

            <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                {en.courtesyNotice}
            </p>

            <TrovaBonusClient locale={locale} />

            <ToolFaqSection heading={en.faqHeading} faqs={en.faqs} />
        </div>
    )
}

export function ProcedureFinderPageView({ locale = 'en' }: { locale?: Locale }) {
    const en = EN_PROCEDURE_TOOL
    const pageUrl = STATIC_ROUTES.toolProcedureFinder.en

    const appSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: en.appName,
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        inLanguage: 'en-GB',
        url: absoluteUrl(pageUrl),
        description: en.appDescription,
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
        },
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={appSchema} />
            <JsonLd data={toolFaqSchema(en.faqs)} />
            <JsonLd
                data={breadcrumbStructuredData([
                    { name: 'Home', path: STATIC_ROUTES.home.en },
                    { name: 'Tools', path: STATIC_ROUTES.tools.en },
                    { name: en.breadcrumbCurrent, path: pageUrl },
                ])}
            />

            <div className="flex items-center gap-2 text-xs text-muted">
                <LocalizedLink routeKey="tools" locale={locale} className="inline-flex items-center gap-1 hover:text-foreground">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    All tools
                </LocalizedLink>
                <span>/</span>
                <span className="text-foreground font-medium">{en.breadcrumbCurrent}</span>
            </div>

            <PageHeader badge={en.badge} icon={Search} title={en.title} description={en.description}>
                <AiNote />
            </PageHeader>

            <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                {en.courtesyNotice}
            </p>

            <TrovaProceduraClient locale={locale} />

            <ToolFaqSection heading={en.faqHeading} faqs={en.faqs} />
        </div>
    )
}
