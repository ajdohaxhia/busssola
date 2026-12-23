import type { Metadata } from 'next'
import {
    AlertTriangle,
    ArrowLeft,
    CheckCircle2,
    HelpCircle,
    KeyRound,
    Lock,
    Mail,
    MessageSquare,
    PhoneCall,
    QrCode,
    ShieldAlert,
    Terminal,
    XCircle,
} from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Disclaimers } from '@/components/ui/Disclaimers'
import { AiNote } from '@/components/ui/AiNote'
import { JsonLd } from '@/components/seo/JsonLd'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { EN_SCAMS_COMPARISON } from '@/data/en/pages/comparisons'
import { STATIC_ROUTES } from '@/i18n/routes'
import { absoluteUrl, breadcrumbStructuredData, buildSeoMetadata } from '@/lib/seo'

const CHANNEL_ICONS = {
    MessageSquare,
    PhoneCall,
    Mail,
    QrCode,
    KeyRound,
    Terminal,
} as const

const CHECKED_AT = '2026-11-29'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_SCAMS_COMPARISON.seoTitle,
    description: EN_SCAMS_COMPARISON.seoDescription,
    path: STATIC_ROUTES.comparisonScams.en,
    locale: 'en',
})

export default function EnglishScamsComparisonPage() {
    const c = EN_SCAMS_COMPARISON

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Scams & Phishing: Channel-by-Channel Detection Matrix',
        description: c.seoDescription,
        url: absoluteUrl(STATIC_ROUTES.comparisonScams.en),
        inLanguage: 'en-GB',
        author: { '@type': 'Person', name: 'Adelajdo Haxhiaj' },
        publisher: { '@type': 'Organization', name: 'Busssola' },
        datePublished: '2026-10-18',
        dateModified: CHECKED_AT,
    }

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'en-GB',
        mainEntity: c.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
    }

    const breadcrumbSchema = breadcrumbStructuredData([
        { name: 'Home', path: STATIC_ROUTES.home.en },
        { name: 'Comparisons', path: STATIC_ROUTES.comparisons.en },
        { name: c.breadcrumbCurrent, path: STATIC_ROUTES.comparisonScams.en },
    ])

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={articleSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={breadcrumbSchema} />

            <div className="flex items-center gap-2 text-xs text-muted">
                <LocalizedLink routeKey="comparisons" locale="en" className="inline-flex items-center gap-1 hover:text-foreground">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    {c.breadcrumbAll}
                </LocalizedLink>
                <span>/</span>
                <span className="text-foreground font-medium">{c.breadcrumbCurrent}</span>
            </div>

            <PageHeader
                badge={c.badge}
                icon={ShieldAlert}
                title={c.title}
                description={c.description}
            >
                <AiNote checkedAt={CHECKED_AT} />
            </PageHeader>

            <aside className="rounded-xl border border-info/30 bg-info-bg p-4 text-xs md:text-sm text-secondary space-y-1">
                <p className="font-semibold text-info text-xs uppercase tracking-wider">For newcomers to Italy</p>
                <p>{c.newcomersNote}</p>
            </aside>

            <div className="bg-red-500/10 border border-red-500/25 rounded-xl p-5 text-red-950 dark:text-red-100 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 font-semibold text-base text-red-900 dark:text-red-200">
                        <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                        <span>{c.sosTitle}</span>
                    </div>
                    <p className="text-xs md:text-sm text-red-900/80 dark:text-red-200/90 max-w-2xl leading-relaxed">
                        {c.sosBody}
                    </p>
                </div>
                <LocalizedLink
                    routeKey="sos"
                    locale="en"
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors whitespace-nowrap shadow-sm"
                >
                    {c.sosCta}
                </LocalizedLink>
            </div>

            <section className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        {c.matrixTitle}
                    </h2>
                </div>

                <div className="grid gap-6">
                    {c.channels.map((ch) => {
                        const Icon = CHANNEL_ICONS[ch.icon]
                        return (
                            <article
                                key={ch.id}
                                className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4 hover:border-primary/50 transition-all shadow-sm"
                            >
                                <div className="flex items-center gap-3 border-b border-border/50 pb-3">
                                    <div className="p-2.5 rounded-lg bg-surface-muted border border-border/60">
                                        <Icon className={`w-5 h-5 ${ch.color}`} />
                                    </div>
                                    <h3 className="font-display font-semibold text-lg md:text-xl text-foreground">
                                        {ch.name}
                                    </h3>
                                </div>

                                <div className="space-y-1 text-xs md:text-sm">
                                    <strong className="text-foreground font-semibold">{c.howItWorksLabel}</strong>
                                    <p className="text-secondary leading-relaxed">{ch.howItWorks}</p>
                                </div>

                                <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2 text-xs">
                                    <strong className="font-semibold text-foreground block">
                                        {c.redFlagsLabel}
                                    </strong>
                                    <ul className="space-y-1.5 text-secondary">
                                        {ch.redFlags.map((rf) => (
                                            <li key={rf} className="flex items-start gap-2">
                                                <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                                                <span>{rf}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs flex items-start gap-2.5">
                                    <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                                    <div>
                                        <strong className="font-semibold text-amber-950 dark:text-amber-200">{c.goldenRuleLabel}</strong>
                                        <span className="text-amber-900/90 dark:text-amber-300/90">{ch.whatNeverToDo}</span>
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    {c.goldenRulesTitle}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm">
                    {c.goldenRules.map((rule) => (
                        <div key={rule.title} className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                            <div className="flex items-center gap-2 font-semibold text-foreground">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                <span>{rule.title}</span>
                            </div>
                            <p className="text-secondary leading-relaxed">{rule.body}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-display font-semibold text-foreground">
                        {c.faqsTitle}
                    </h2>
                </div>
                <div className="grid gap-4">
                    {c.faqs.map((faq) => (
                        <div key={faq.question} className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2">
                            <h3 className="font-semibold text-sm md:text-base text-foreground">
                                {faq.question}
                            </h3>
                            <p className="text-xs md:text-sm text-secondary leading-relaxed">
                                {faq.answer}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-primary" />
                    <span>{c.supportLabel}</span>
                </div>
                <div className="flex items-center flex-wrap gap-3">
                    <a
                        href="https://www.commissariatodips.it"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                    >
                        {c.supportPoliziaLabel}
                    </a>
                    <a
                        href="https://cert-agid.gov.it/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                    >
                        {c.supportCertAgidLabel}
                    </a>
                    <a
                        href="https://www.agenziaentrate.gov.it/portale/focus-sul-phishing/segnalazioni-e-approfondimenti"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                    >
                        {c.supportAdeLabel}
                    </a>
                    <LocalizedLink
                        href="/moduli/modulo-03-truffe-phishing/"
                        locale="en"
                        className="text-muted hover:text-foreground"
                    >
                        {c.supportModuleCta}
                    </LocalizedLink>
                </div>
            </div>

            <Disclaimers ids={['legale']} locale="en" />
        </div>
    )
}
