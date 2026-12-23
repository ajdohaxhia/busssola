import type { Metadata } from 'next'
import {
    ArrowLeft,
    CheckCircle2,
    CreditCard,
    HelpCircle,
    KeyRound,
    Shield,
    Smartphone,
} from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Disclaimers } from '@/components/ui/Disclaimers'
import { AiNote } from '@/components/ui/AiNote'
import { JsonLd } from '@/components/seo/JsonLd'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { EN_SPID_CIE_WALLET } from '@/data/en/pages/comparisons'
import { STATIC_ROUTES } from '@/i18n/routes'
import { absoluteUrl, breadcrumbStructuredData, buildSeoMetadata } from '@/lib/seo'

const CHECKED_AT = '2026-12-21'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_SPID_CIE_WALLET.seoTitle,
    description: EN_SPID_CIE_WALLET.seoDescription,
    path: STATIC_ROUTES.comparisonSpidCieWallet.en,
    locale: 'en',
})

export default function EnglishSpidCieWalletPage() {
    const c = EN_SPID_CIE_WALLET

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: c.title,
        description: c.seoDescription,
        url: absoluteUrl(STATIC_ROUTES.comparisonSpidCieWallet.en),
        inLanguage: 'en-GB',
        author: { '@type': 'Person', name: 'Adelajdo Haxhiaj' },
        publisher: { '@type': 'Organization', name: 'Busssola' },
        datePublished: '2026-10-15',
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
        { name: c.breadcrumbCurrent, path: STATIC_ROUTES.comparisonSpidCieWallet.en },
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
                icon={Shield}
                title={c.title}
                description={c.description}
            >
                <AiNote checkedAt={CHECKED_AT} />
            </PageHeader>

            <aside className="rounded-xl border border-info/30 bg-info-bg p-4 text-xs md:text-sm text-secondary space-y-1">
                <p className="font-semibold text-info text-xs uppercase tracking-wider">For newcomers to Italy</p>
                <p>{c.newcomersNote}</p>
            </aside>

            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-5 text-emerald-950 dark:text-emerald-100 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 font-semibold text-base text-emerald-900 dark:text-emerald-200">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        <span>{c.verdictTitle}</span>
                    </div>
                    <p className="text-xs md:text-sm text-emerald-900/80 dark:text-emerald-200/90 max-w-2xl leading-relaxed">
                        {c.verdictBodyPrefix}
                        <strong>{c.verdictBodyBold1}</strong>
                        {c.verdictBodyMid1}
                        <strong>{c.verdictBodyBold2}</strong>
                        {c.verdictBodyEnd}
                    </p>
                </div>
                <LocalizedLink
                    href="/moduli/modulo-09-documenti-identita/"
                    locale="en"
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:opacity-90 transition-colors whitespace-nowrap shadow-sm"
                >
                    {c.verdictCta}
                </LocalizedLink>
            </div>

            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        {c.tableTitle}
                    </h2>
                    <span className="text-xs text-muted">{c.updatedBadge}</span>
                </div>

                <div className="hidden lg:block overflow-x-auto border border-border rounded-xl bg-surface shadow-sm">
                    <table className="w-full text-left text-sm border-collapse">
                        <thead>
                            <tr className="border-b border-border bg-surface-muted/60 text-xs font-semibold text-foreground uppercase tracking-wider">
                                <th scope="col" className="p-4 w-1/4">{c.columns.feature}</th>
                                <th scope="col" className="p-4 w-1/4">
                                    <div className="flex items-center gap-2 text-primary">
                                        <KeyRound className="w-4 h-4" />
                                        <span>{c.columns.spid}</span>
                                    </div>
                                </th>
                                <th scope="col" className="p-4 w-1/4">
                                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                                        <CreditCard className="w-4 h-4" />
                                        <span>{c.columns.cie}</span>
                                    </div>
                                </th>
                                <th scope="col" className="p-4 w-1/4">
                                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                                        <Smartphone className="w-4 h-4" />
                                        <span>{c.columns.wallet}</span>
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/60 text-xs md:text-sm">
                            {c.rows.map((row) => (
                                <tr key={row.feature} className="hover:bg-surface-muted/30 transition-colors">
                                    <td className="p-4 font-semibold text-foreground align-top bg-surface-muted/10">
                                        {row.feature}
                                    </td>
                                    <td className="p-4 text-secondary leading-relaxed align-top">{row.spid}</td>
                                    <td className="p-4 text-secondary leading-relaxed align-top">{row.cie}</td>
                                    <td className="p-4 text-secondary leading-relaxed align-top">{row.wallet}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="lg:hidden grid gap-4">
                    {c.rows.map((row) => (
                        <div key={row.feature} className="bg-surface border border-border rounded-xl p-4 space-y-3">
                            <h3 className="font-semibold text-sm text-foreground border-b border-border/50 pb-2">
                                {row.feature}
                            </h3>
                            <div className="space-y-2 text-xs">
                                <div>
                                    <span className="font-semibold text-primary block mb-0.5">SPID:</span>
                                    <p className="text-secondary">{row.spid}</p>
                                </div>
                                <div>
                                    <span className="font-semibold text-emerald-600 dark:text-emerald-400 block mb-0.5">CIE 3.0:</span>
                                    <p className="text-secondary">{row.cie}</p>
                                </div>
                                <div>
                                    <span className="font-semibold text-blue-600 dark:text-blue-400 block mb-0.5">IT-Wallet:</span>
                                    <p className="text-secondary">{row.wallet}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    {c.stepsTitle}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {c.steps.map((step) => (
                        <div key={step.number} className="p-4 rounded-xl bg-surface-muted border border-border/50 space-y-2.5">
                            <div className="w-7 h-7 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-xs">
                                {step.number}
                            </div>
                            <h3 className="font-semibold text-base text-foreground">{step.title}</h3>
                            <p className="text-xs text-secondary leading-relaxed">{step.body}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-display font-semibold text-foreground">{c.faqsTitle}</h2>
                </div>
                <div className="grid gap-4">
                    {c.faqs.map((faq) => (
                        <div key={faq.question} className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2">
                            <h3 className="font-semibold text-sm md:text-base text-foreground">{faq.question}</h3>
                            <p className="text-xs md:text-sm text-secondary leading-relaxed">{faq.answer}</p>
                        </div>
                    ))}
                </div>
            </section>

            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-emerald-500" />
                    <span>{c.sourcesLabel}</span>
                </div>
                <div className="flex items-center gap-3">
                    <a
                        href="https://www.cartaidentita.interno.gov.it"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                    >
                        {c.sourceCieLabel}
                    </a>
                    <a
                        href="https://www.spid.gov.it"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted hover:text-foreground"
                    >
                        {c.sourceSpidLabel}
                    </a>
                    <a
                        href="https://innovazione.gov.it/notizie/articoli/it-wallet-su-io-il-portafoglio-pubblico-digitale-e-disponibile-per-tutti/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted hover:text-foreground"
                    >
                        {c.sourceWalletLabel}
                    </a>
                </div>
            </div>

            <Disclaimers ids={['legale']} locale="en" />
        </div>
    )
}
