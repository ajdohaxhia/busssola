import type { Metadata } from 'next'
import Link from 'next/link'
import {
    ArrowRight,
    Calculator,
    CheckCircle2,
    FileText,
    HelpCircle,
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
    title: 'F24 advance tax payments: codes and late-payment relief',
    description:
        'How to complete the Erario section of Form F24 for the second advance payment of IRPEF, flat-rate regime and cedolare secca: codes 4034, 1791 and 1841, historical versus forecast method, and voluntary correction after 30 November 2026.',
    path: STATIC_ROUTES.taxGuideF24.en,
    locale: 'en',
    keywords: [
        'Form F24 second advance payment',
        'codice tributo 4034',
        'codice tributo 1791',
        'codice tributo 1841',
        'F24 Erario section instructions',
        'historical versus forecast advance method',
        'F24 late payment penalty 2026',
    ],
})

const TAX_CODES = [
    {
        code: '4034',
        tribute: 'IRPEF — Second instalment or single advance payment',
        section: 'Erario',
        note: 'Enter the current tax year (for example 2026 or 2027). Set the instalment/month reference field to 0101 for a single payment.',
    },
    {
        code: '1791',
        tribute: 'Flat-rate regime substitute tax — Second instalment',
        section: 'Erario',
        note: 'Used by VAT-registered taxpayers under the flat-rate regime (5% or 15%) for the second advance payment due by 30 November.',
    },
    {
        code: '1841',
        tribute: 'Cedolare secca on residential rentals — Second instalment',
        section: 'Erario',
        note: 'Due from owners of residential properties let under the cedolare secca option (21% or 10%).',
    },
    {
        code: '8901',
        tribute: 'IRPEF penalty (voluntary correction)',
        section: 'Erario',
        note: 'Enter this for a voluntary late payment, for the reduced penalty amount.',
    },
    {
        code: '1989',
        tribute: 'Interest on IRPEF voluntary correction',
        section: 'Erario',
        note: 'Interest at the annual legal rate from the day after the deadline to the day of actual payment.',
    },
]

const FAQS = [
    {
        question: 'What is the difference between the historical and forecast methods for advance payments?',
        answer:
            'Under the historical method, the advance payment is calculated at 100% of the net tax due for the previous year (shown in the Difference line of the tax return). It is the safest method because it removes the risk of penalties even if you earn more in the current year. Under the forecast method, the advance payment is calculated on the income you expect to earn in the current year: it is advantageous if revenue has collapsed, but if the advance paid turns out to be lower than the amount due, penalties and interest apply to the difference.',
    },
    {
        question: 'Can I split the November second instalment into monthly payments?',
        answer:
            'No. The monthly payment option applies to the balance and the first advance instalment; the November second instalment must be paid in a single payment. The deferral to 16 January with five monthly instalments from January to May applied only to tax period 2023 (Article 4 of Decree-Law 145/2023) and 2024 (Article 7-quater of Decree-Law 155/2024) and was not reintroduced for 2026.',
    },
    {
        question: 'What does voluntary correction cost if I pay the F24 after the 30 November deadline?',
        answer:
            'For infringements committed from 1 September 2024, Legislative Decree 87/2024 sets the ordinary penalty at 25%, reduced to 12.5% if paid within 90 days. Under the 14-day “sprint” correction (days 1–14): 0.0833% for each day of delay up to 14 December 2026 (1.16% on day 14), 1.25% from day 15 to day 30 (15–30 December 2026), 1.39% from day 31 to day 90 (31 December 2026 to 28 February 2027), and 3.125% from day 91 until the tax return deadline. Legal interest at 1.6% per year for 2026 is added (tax code 1989).',
    },
]

export default function EnglishF24TaxPaymentsPage() {
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'F24 Advance Tax Payments: Codes, Completion and Late-Payment Relief',
        description:
            'How to complete the Erario section of Form F24 for the second advance payment of IRPEF, flat-rate regime and cedolare secca, including the payment codes, methods and voluntary correction rules.',
        url: absoluteUrl(STATIC_ROUTES.taxGuideF24.en),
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
        { name: 'F24 Tax Payments', path: STATIC_ROUTES.taxGuideF24.en },
    ])

    return (
        <Container size="lg" className="py-8 space-y-10">
            <JsonLd data={articleSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={breadcrumbSchema} />

            <Breadcrumbs
                items={[
                    { label: 'Tax Guides', href: STATIC_ROUTES.taxGuides.it },
                    { label: 'F24 Tax Payments', href: STATIC_ROUTES.taxGuideF24.it },
                ]}
            />

            <PageHeader
                badge="Practical Tax Guide"
                icon={FileText}
                title="F24 Advance Tax Payments: Codes, Completion and Late-Payment Relief"
                description="How to complete the Erario section of Form F24 to pay the second advance instalment of income tax, the flat-rate regime and cedolare secca. The difference between the historical and forecast methods, the single payment and how voluntary correction is calculated."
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

            {/* Quick summary alert */}
            <div className="bg-surface border border-border rounded-xl p-5 shadow-sm flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <Badge className="normal-case tracking-normal text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-transparent hover:bg-emerald-500/10">
                        Standard deadline: 30 November 2026
                    </Badge>
                    <h2 className="text-lg font-display font-semibold text-foreground pt-1">
                        Electronic payment is mandatory for VAT-registered taxpayers
                    </h2>
                    <p className="text-xs md:text-sm text-secondary max-w-xl">
                        The second advance instalment for 2026 is due on 30 November 2026 and must be paid
                        in a single payment. All VAT-registered taxpayers must file Form F24 exclusively
                        online (through online banking or the Agenzia delle Entrate F24 web service).
                        Individuals without a VAT number may also pay through a bank or post office.
                    </p>
                </div>
                <Link
                    href={STATIC_ROUTES.deadlines.en}
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover transition-colors whitespace-nowrap shadow-sm"
                >
                    See the tax deadlines calendar
                </Link>
            </div>

            {/* Tax Codes Table */}
            <section className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        The most-used tax codes in the Erario section
                    </h2>
                    <span className="text-xs text-muted text-right">Official Agenzia delle Entrate table</span>
                </div>

                <div className="overflow-x-auto border border-border rounded-xl bg-surface shadow-sm">
                    <table className="w-full text-left text-sm border-collapse">
                        <thead>
                            <tr className="border-b border-border bg-surface-muted/60 text-xs font-semibold text-foreground uppercase tracking-wider">
                                <th scope="col" className="p-4 w-28">Code</th>
                                <th scope="col" className="p-4">Tax description</th>
                                <th scope="col" className="p-4 w-28">Section</th>
                                <th scope="col" className="p-4">Instructions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/60 text-xs md:text-sm">
                            {TAX_CODES.map((taxCode) => (
                                <tr
                                    key={taxCode.code}
                                    className="hover:bg-surface-muted/30 transition-colors"
                                >
                                    <td className="p-4 font-mono font-bold text-primary align-top">
                                        {taxCode.code}
                                    </td>
                                    <td className="p-4 font-semibold text-foreground align-top">
                                        {taxCode.tribute}
                                    </td>
                                    <td className="p-4 text-muted align-top">{taxCode.section}</td>
                                    <td className="p-4 text-secondary leading-relaxed align-top">
                                        {taxCode.note}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </section>

            {/* Historical vs Forecast Method */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4">
                <div className="flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-primary" aria-hidden="true" />
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        Historical versus forecast method: which should you choose?
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs md:text-sm">
                    <div className="p-5 rounded-xl bg-surface-muted border border-border/50 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                            <h3 className="font-semibold text-base text-foreground">
                                1. Historical method (recommended)
                            </h3>
                            <Badge className="normal-case tracking-normal px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-transparent hover:bg-emerald-500/15 font-semibold text-xs">
                                No risk
                            </Badge>
                        </div>
                        <p className="text-secondary leading-relaxed">
                            You pay exactly the amount calculated on the previous year&apos;s income. Even
                            if your revenue doubles in the current year,{' '}
                            <strong>no penalty can be imposed</strong> for an omitted or insufficient
                            advance payment. The balance is settled in the following summer.
                        </p>
                    </div>

                    <div className="p-5 rounded-xl bg-surface-muted border border-border/50 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                            <h3 className="font-semibold text-base text-foreground">
                                2. Forecast method
                            </h3>
                            <Badge className="normal-case tracking-normal px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 border-transparent hover:bg-amber-500/15 font-semibold text-xs">
                                Use with caution
                            </Badge>
                        </div>
                        <p className="text-secondary leading-relaxed">
                            Useful only if you are certain that your income has fallen sharply (for
                            example, you ceased trading or lost contracts). If you pay a reduced advance
                            and the final tax due is higher, the Agenzia delle Entrate applies{' '}
                            <strong>the 25% penalty</strong> to the shortfall (12.5% within 90 days),
                            which can be reduced through voluntary correction.
                        </p>
                    </div>
                </div>
            </section>

            {/* How-To Step by Step */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    Four steps to submit Form F24 online
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs md:text-sm">
                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
                                1
                            </span>
                            Online banking or F24 web
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Log in to your bank&apos;s F24 payment section or to the Agenzia delle Entrate
                            Fisconline portal with SPID or CIE.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
                                2
                            </span>
                            Complete the Erario section
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Enter the tax code (for example 4034 for IRPEF or 1791 for the flat-rate
                            regime), the tax year and the amount calculated in the debit column.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
                                3
                            </span>
                            Offset any credits
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            If you have tax credits (for example from a 730 return in credit or building
                            renovation bonuses), enter them in the credit column to reduce or cancel the
                            amount due.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
                                4
                            </span>
                            Download and keep the receipt
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            After submission, download the PDF receipt with the electronic protocol number
                            and keep it for at least 10 years.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ Accordion */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary" aria-hidden="true" />
                    <h2 className="text-2xl font-display font-semibold text-foreground">
                        Frequently asked questions about F24 and advance payments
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
                    assistance. For complex tax positions, consult a qualified professional.
                </p>
            </div>

            {/* Official Source Note */}
            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                    <span>
                        Data and tax codes aligned with the Agenzia delle Entrate Form F24 instructions.
                    </span>
                </div>
                <Link
                    href={STATIC_ROUTES.guides.en + 'taxes-and-citizens/'}
                    className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
                >
                    Go to the full tax module
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
            </div>
        </Container>
    )
}
