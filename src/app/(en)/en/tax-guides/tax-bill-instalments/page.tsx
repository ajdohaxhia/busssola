import type { Metadata } from 'next'
import Link from 'next/link'
import {
    AlertTriangle,
    CheckCircle2,
    Clock,
    FileText,
    HelpCircle,
    Info,
    ShieldCheck,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { JsonLd } from '@/components/seo/JsonLd'
import { STATIC_ROUTES } from '@/i18n/routes'
import { absoluteUrl, breadcrumbStructuredData, buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: 'AdER tax bill instalments: up to 84 and 96 payments',
    description:
        'Practical guide to Agenzia delle Entrate-Riscossione (AdER) tax bill instalments: up to 84 payments without an ISEE (up to €120,000), lapse after 8 unpaid instalments, the online simulator and how to apply.',
    path: STATIC_ROUTES.taxGuideInstalments.en,
    locale: 'en',
    keywords: [
        'AdER tax bill instalments',
        'Agenzia delle Entrate-Riscossione payment plan',
        'Rateizza adesso AdER',
        '84 instalments without documents',
        'Legislative Decree 110/2024 collection',
        'lapse after 8 instalments',
        'documented plan 120 instalments',
    ],
})

const PLANS_COMPARISON = [
    {
        type: 'Ordinary “on simple request”',
        threshold: 'Up to €120,000 per request',
        duration: '84 instalments (2025–2026); 96 instalments (2027–2028); 108 from 2029',
        requirements:
            'A declaration of temporary economic difficulty is enough: no ISEE or financial statements to attach',
        channel:
            '“Rateizza adesso” service in the AdER reserved area, Equiclick app or desk; form RS',
    },
    {
        type: 'Documented up to €120,000',
        threshold: 'Up to €120,000 per request',
        duration:
            'From 85 to 120 instalments (2025–2026); from 97 to 120 (2027–2028); from 109 to 120 from 2029',
        requirements:
            'The difficulty must be documented: ISEE for individuals and simplified sole traders; liquidity index or Alfa index for the others',
        channel:
            'Form RDF (individuals and simplified sole traders) or RDG (other applicants), by PEC, online or at a desk',
    },
    {
        type: 'Documented above €120,000',
        threshold: 'Above €120,000 per request',
        duration: 'Up to 120 monthly instalments',
        requirements:
            'Documentation always required: ISEE, liquidity index or Alfa index for businesses, Beta index for condominiums',
        channel:
            'Form RDF (individuals and simplified sole traders) or RDG (other applicants), filed electronically',
    },
    {
        type: 'Extension of an existing plan',
        threshold: 'Plans that have not lapsed',
        duration: 'Up to a further 72 instalments',
        requirements:
            'Proven worsening of economic conditions after the initial grant',
        channel:
            'Extension application, which can be filed only once before the plan is completed',
    },
]

const FAQS = [
    {
        question: 'Do I need to provide an ISEE to pay a tax bill in instalments?',
        answer:
            'No, if the total debt to be paid in instalments does not exceed €120,000 and you request up to 84 instalments in 2025–2026 or up to 96 in 2027–2028. Under Legislative Decree 110/2024 and Agenzia delle Entrate-Riscossione’s rules, for these amounts a declaration of temporary economic difficulty is enough: no ISEE, payslips or tax returns need to be attached. If you request more instalments, the difficulty must be documented.',
    },
    {
        question: 'After how many unpaid instalments does an AdER plan lapse?',
        answer:
            'For ordinary instalment plans granted by Agenzia delle Entrate-Riscossione, the plan lapses after 8 unpaid instalments, even if they are not consecutive. If the plan lapses, the entire remaining debt becomes immediately due and AdER may activate precautionary measures (administrative freeze, mortgage) or enforcement measures (garnishment), with no possibility of reopening the plan for the same amounts.',
    },
    {
        question: 'What happens if I apply for an instalment plan before the bill expires?',
        answer:
            'Filing the instalment application immediately blocks new enforcement action by AdER (such as garnishment of wages or third-party debts) and prevents new administrative freezes or mortgages on the debtor’s assets, provided the application is accepted and the first instalment is paid on time.',
    },
    {
        question: 'Can I settle the debt early or pay higher amounts?',
        answer:
            'Yes. At any time you can settle the remaining debt in one payment or pay amounts in advance without any penalty or additional charge. Instalment interest is recalculated only on the actual duration of the plan.',
    },
]

export default function EnglishTaxBillInstalmentsPage() {
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline:
            'AdER Tax Bill Instalments: How to Apply for Up to 84 and 96 Payments Without Documents',
        description:
            'Step-by-step procedure for the ordinary payment plan for tax collection debts with Agenzia delle Entrate-Riscossione (AdER), including limits, instalment numbers and lapse rules.',
        url: absoluteUrl(STATIC_ROUTES.taxGuideInstalments.en),
        inLanguage: 'en-GB',
        author: { '@type': 'Person', name: 'Adelajdo Haxhiaj' },
        publisher: { '@type': 'Organization', name: 'Busssola' },
        datePublished: '2026-12-13',
        dateModified: '2026-12-13',
    }

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'en-GB',
        mainEntity: FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    }

    const breadcrumbSchema = breadcrumbStructuredData([
        { name: 'Home', path: STATIC_ROUTES.home.en },
        { name: 'Tax Guides', path: STATIC_ROUTES.taxGuides.en },
        { name: 'Tax Bill Instalments', path: STATIC_ROUTES.taxGuideInstalments.en },
    ])

    return (
        <Container size="lg" className="py-8 space-y-10">
            <JsonLd data={articleSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={breadcrumbSchema} />

            <Breadcrumbs
                items={[
                    { label: 'Tax Guides', href: STATIC_ROUTES.taxGuides.it },
                    { label: 'Tax Bill Instalments', href: STATIC_ROUTES.taxGuideInstalments.it },
                ]}
            />

            <PageHeader
                badge="Practical Collection Guide"
                icon={FileText}
                title="AdER Tax Bill Instalments: How to Apply for Up to 84 and 96 Payments Without Documents"
                description="A step-by-step procedure for the ordinary payment plan for tax collection debts with Agenzia delle Entrate-Riscossione (AdER). Limits up to €120,000, the “Rateizza adesso” simulator, lapse at the eighth instalment and the rules under Legislative Decree 110/2024."
            />

            <div className="rounded-xl border border-border bg-surface p-4 text-xs text-secondary space-y-1">
                <p className="font-semibold text-foreground">
                    This is a courtesy translation. The official Italian sources prevail.
                </p>
                <p>
                    Busssola is an independent civic guide and does not replace official Italian Public
                    Administration desks or professional legal assistance.
                </p>
            </div>

            {/* Quick response banner */}
            <div className="bg-surface border border-border rounded-xl p-5 shadow-sm flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <Badge className="normal-case tracking-normal text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-transparent hover:bg-emerald-500/10">
                        Quick answer
                    </Badge>
                    <h2 className="text-lg font-display font-semibold text-foreground pt-1">
                        Up to €120,000: five minutes online without attaching an ISEE
                    </h2>
                    <p className="text-xs md:text-sm text-secondary max-w-xl">
                        With the “Rateizza adesso” service in the AdER reserved area you can immediately
                        obtain up to 84 monthly instalments in 2025–2026 and up to 96 from 2027, without
                        payslips or certifications. Paying the first instalment activates the plan and
                        blocks enforcement action.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Link
                        href="/en/templates/ader-tax-bill-instalments/"
                        className="px-4 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover transition-colors whitespace-nowrap shadow-sm"
                    >
                        See the AdER instalment kit
                    </Link>
                </div>
            </div>

            {/* Plans Comparison Table */}
            <section className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        Instalment plans available in 2026–2027
                    </h2>
                    <span className="text-xs text-muted text-right">
                        Legal framework: Legislative Decree 110/2024
                    </span>
                </div>

                <div className="overflow-x-auto border border-border rounded-xl bg-surface shadow-sm">
                    <table className="w-full text-left text-sm border-collapse">
                        <thead>
                            <tr className="border-b border-border bg-surface-muted/60 text-xs font-semibold text-foreground uppercase tracking-wider">
                                <th scope="col" className="p-4 w-44">Plan type</th>
                                <th scope="col" className="p-4 w-36">Debt threshold</th>
                                <th scope="col" className="p-4 w-44">Number of instalments</th>
                                <th scope="col" className="p-4">Requirements and documents</th>
                                <th scope="col" className="p-4">Application channel</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/60 text-xs md:text-sm">
                            {PLANS_COMPARISON.map((plan) => (
                                <tr
                                    key={plan.type}
                                    className="hover:bg-surface-muted/30 transition-colors"
                                >
                                    <td className="p-4 font-semibold text-primary align-top">
                                        {plan.type}
                                    </td>
                                    <td className="p-4 font-mono font-medium text-foreground align-top">
                                        {plan.threshold}
                                    </td>
                                    <td className="p-4 text-foreground font-medium align-top">
                                        {plan.duration}
                                    </td>
                                    <td className="p-4 text-secondary leading-relaxed align-top">
                                        {plan.requirements}
                                    </td>
                                    <td className="p-4 text-secondary leading-relaxed align-top">
                                        {plan.channel}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="rounded-xl border border-border bg-surface-muted p-4 flex items-start gap-3 text-xs text-secondary">
                    <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                        <strong className="font-semibold text-foreground">
                            Form RS is only for the ordinary plan up to €120,000.
                        </strong>{' '}
                        Above that threshold, the documented plan requires form RDF or RDG.
                    </p>
                </div>
            </section>

            {/* Step-by-Step Practical Steps */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4">
                <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" aria-hidden="true" />
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        Four steps to activate the plan online
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs md:text-sm">
                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
                                1
                            </span>
                            Digital identity access
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Go to <em>agenziaentrateriscossione.gov.it</em> and log in with SPID or CIE to
                            the Citizens or Businesses reserved area.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
                                2
                            </span>
                            Select bills and notices
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Open the debt instalment section and choose “Rateizza adesso”. Review the list
                            of eligible bills and select those to be paid in instalments.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
                                3
                            </span>
                            Choose the number of instalments
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Choose the plan: up to 84 instalments in 2025–2026, up to 96 in 2027–2028, up
                            to 108 from 2029. You can opt for constant instalments or instalments that
                            increase year by year.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
                                4
                            </span>
                            Download the pagoPA notices
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Confirm the submission. The plan is approved instantly: download the
                            acceptance letter and the pagoPA notices for payment.
                        </p>
                    </div>
                </div>
            </section>

            {/* What happens if... */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4">
                <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-500" aria-hidden="true" />
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        What happens if... Common mistakes, risks and consequences
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs md:text-sm">
                    <div className="p-5 rounded-xl bg-surface-muted border border-border/50 space-y-2">
                        <h3 className="font-semibold text-base text-foreground flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true" />
                            You miss up to 7 instalments
                        </h3>
                        <p className="text-secondary leading-relaxed">
                            The plan remains valid. Under ordinary AdER plans you do not lapse immediately:
                            you can settle the arrears with late-payment interest calculated on the days of
                            delay without losing the plan.
                        </p>
                    </div>

                    <div className="p-5 rounded-xl bg-surface-muted border border-border/50 space-y-2">
                        <h3 className="font-semibold text-base text-foreground flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-600" aria-hidden="true" />
                            You do not pay the 8th instalment
                        </h3>
                        <p className="text-secondary leading-relaxed">
                            The plan <strong>lapses automatically and definitively</strong>. The remaining
                            debt becomes immediately due in full and AdER can start garnishing wages or
                            bank accounts, or register vehicle seizure orders.
                        </p>
                    </div>

                    <div className="p-5 rounded-xl bg-surface-muted border border-border/50 space-y-2">
                        <h3 className="font-semibold text-base text-foreground flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-amber-500" aria-hidden="true" />
                            You request instalments for a tax you do not owe
                        </h3>
                        <p className="text-secondary leading-relaxed">
                            The instalment application is an acknowledgment of debt for civil purposes and
                            interrupts the limitation period. If you believe the bill is wrong or already
                            paid, first file a self-review request (autotutela) with the issuing body or ask
                            AdER for legal suspension.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ Accordion */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary" aria-hidden="true" />
                    <h2 className="text-2xl font-display font-semibold text-foreground">
                        Frequently asked questions about tax bill instalments
                    </h2>
                </div>
                <div className="grid gap-4">
                    {FAQS.map((faq) => (
                        <div
                            key={faq.question}
                            className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2"
                        >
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

            {/* Author and Reviewer Box */}
            <div className="p-5 rounded-xl border border-border bg-surface space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                        <span>
                            Author and editorial review:{' '}
                            <strong>Adelajdo Haxhiaj</strong> (Busssola editorial team)
                        </span>
                    </div>
                    <span>
                        Last reviewed: <strong>13 December 2026</strong>
                    </span>
                </div>
                <p className="text-xs text-secondary leading-relaxed border-t border-border/40 pt-2">
                    <strong>Busssola disclaimer:</strong> Busssola is an independent civic guide and does
                    not replace the official Italian Public Administration desks or professional legal
                    assistance. For disputes or complex mortgage registrations, contact an AdER desk or a
                    qualified professional.
                </p>
            </div>

            {/* Official Source Note */}
            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                    <span>
                        Primary sources: Legislative Decree 110/2024 and the official Agenzia delle
                        Entrate-Riscossione portal.
                    </span>
                </div>
                <Link
                    href={STATIC_ROUTES.guides.en + 'tax-bills-and-collections/'}
                    className="font-semibold text-primary hover:underline"
                >
                    Go to the full tax collection module ↗
                </Link>
            </div>
        </Container>
    )
}
