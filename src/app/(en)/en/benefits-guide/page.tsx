import type { Metadata } from 'next'
import Link from 'next/link'
import {
    Gift,
    CheckCircle2,
    Calendar,
    HelpCircle,
    ArrowRight,
    ShieldCheck,
} from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { JsonLd } from '@/components/seo/JsonLd'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { absoluteUrl, breadcrumbStructuredData, buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Benefits 2027: ISEE thresholds, Assegno Unico and claims',
    description: 'Benefits and concessions in force for 2027 in Italy, plus the 2027 budget package proposals: Assegno Unico, Carta Dedicata a Te, nursery bonus, property deductions and social utility bonuses.',
    path: '/en/benefits-guide/',
    locale: 'en',
    keywords: [
        'benefits 2027 Italy',
        'ISEE 2027 benefits',
        'Assegno Unico 2027 amounts',
        'Carta Dedicata a Te 2027',
        'nursery bonus 2027',
        'renovation bonus 2027 36 per cent',
        'social utility bonuses 2027',
    ],
})

type BonusEntry = {
    name: string
    category: string
    iseeThreshold: string
    amount: string
    channel: string
    summary: string
    detailsLink: string
    detailsLabel?: string
}

const BONUS_CATALOG: BonusEntry[] = [
    {
        name: 'Assegno Unico e Universale 2027',
        category: 'Family and children',
        iseeThreshold: 'Maximum amount with ISEE up to €17,468.51; minimum without ISEE or above €46,582.71',
        amount: 'From €58.30 to €203.80 a month per minor child, plus top-ups for non-self-sufficiency and large families',
        channel: 'Automatic once the ISEE DSU is filed by February 2027 (or apply on the INPS portal)',
        summary: 'Universal support for every dependent child from the 7th month of pregnancy up to age 21. The amount is adjusted every year for ISTAT inflation.',
        detailsLink: '/en/guides/benefits-and-isee/',
    },
    {
        name: 'Carta "Dedicata a Te" 2027',
        category: 'Food shopping',
        iseeThreshold: 'Up to €15,000 ISEE (households of at least 3 people, with priority for households with young children)',
        amount: '€500 in 2027, after €500 in 2026: €1,000 in total over the two years',
        channel: 'Assigned automatically by INPS and municipalities (no application form to complete)',
        summary: 'Prepaid card for buying basic foodstuffs, excluding alcohol. In 2026 and 2027 it does not cover fuel or transport.',
        detailsLink: '/en/templates/carta-dedicata-a-te/',
        detailsLabel: 'Read the update',
    },
    {
        name: 'Bonus Asilo Nido e Supporto Domiciliare',
        category: 'Early childhood and education',
        iseeThreshold: 'Up to €40,000 ISEE (reimbursement in bands)',
        amount: 'Up to €3,600/year for children born from 1 January 2024 with ISEE up to €40,000; €1,500 above the threshold. For children born before 2024: €3,000, €2,500 or €1,500 depending on ISEE.',
        channel: 'Online application on the INPS portal with the paid nursery fee receipts attached',
        summary: 'Reimbursement of fees for public and authorised private nurseries, paid monthly by INPS when receipted invoices are submitted.',
        detailsLink: '/en/guides/benefits-and-isee/',
    },
    {
        name: 'Bonus Ristrutturazioni Edilizie 2027',
        category: 'Housing and energy',
        iseeThreshold: 'No ISEE income limit',
        amount: 'IRPEF deduction of 36% for the main home and 30% for other properties, on a cap of €96,000 in both cases (law in force in December 2026)',
        channel: 'Income tax return (Modello 730 or Redditi PF) with a “bonifico parlante” (itemised bank transfer) and ENEA notification',
        summary: 'Tax relief for extraordinary maintenance, restoration and building renovation, spread over 10 annual instalments. The 2027 budget package proposes keeping 50% for the main home and 36% for other properties: this is a proposal, not yet law.',
        detailsLink: '/en/guides/housing-and-residence/',
    },
    {
        name: 'Bonus Sociali Luce, Gas e Acqua',
        category: 'Household utilities',
        iseeThreshold: 'Up to €9,796 ISEE from 1 January 2026 (raised to €20,000 with at least 4 dependent children)',
        amount: 'Direct, continuous discount applied to energy bills for 12 months',
        channel: 'Fully automatic once the ISEE DSU has been certified',
        summary: 'Automatic discount on electricity, natural gas and integrated water service costs, managed through the SGAte information system.',
        detailsLink: '/en/guides/benefits-and-isee/',
    },
    {
        name: 'Carta Valore (from 2027)',
        category: 'Young people and culture',
        iseeThreshold: 'No ISEE limit and no grade requirement',
        amount: 'Amount to be set each year by decree: the law does not fix it at €500',
        channel: 'Ministry of Culture online platform with SPID or CIE credentials',
        summary: 'From 2027 it replaces the Carta Cultura Giovani and the Carta del Merito. It is available to those who graduate by the year they turn 19, with no ISEE and no grade requirement. The first beneficiaries are 2026 graduates, who use it in 2027.',
        detailsLink: '/en/guides/university-and-students/',
    },
]

const FAQS = [
    {
        question: 'Do I have to reapply for the Assegno Unico every year?',
        answer: 'No. If you already receive the Assegno Unico and there have been no changes in your household, you do not need to reapply to INPS. However, you must file the new DSU to obtain the 2027 ISEE by the last day of February 2027. If you do not, from March 2027 the allowance drops to the minimum amount of €58.30 per child.',
    },
    {
        question: 'How can I find out whether I am on the Carta Dedicata a Te list?',
        answer: 'INPS sends the lists of beneficiary households directly to the municipality of residence. Each municipality publishes the final ranking on its institutional website (anonymised with the ISEE DSU protocol number) and sends a notice to beneficiaries so they can collect the card at post offices.',
    },
    {
        question: 'What is the difference between the main home and a second home for property deductions in 2027?',
        answer: 'Under the law in force in December 2026, for 2027 expenses the deduction is 36% for the main home and 30% for other properties, on a cap of 96,000 euros in both cases. The 2027 budget package proposes keeping 50% for the main home and 36% for others, but the text is not yet law.',
    },
    {
        question: 'Are government securities (BTP, Buoni Fruttiferi) counted in the 2027 ISEE?',
        answer: 'The Budget Law established the exclusion of Italian government securities (BTP, BOT, CCT) and savings products with a repayment obligation backed by the State guarantee (such as Buoni Postali Fruttiferi) from the ISEE calculation, up to a total value of 50,000 euros.',
    },
    {
        question: 'What does the 2027 budget package propose for families and workers?',
        answer: 'As of 17 December 2026 the budget bill (A.C. 3174-bis) is still before the Chamber of Deputies and must be passed by 31 December. It proposes raising the Bonus mamme from 60 to 100 euros a month from 2027 for working mothers with at least two children and earned income up to 40,000 euros, and a “Valore nuovi nati” fund of 100 euros a year until age 18 for children born from 1 January 2027. For 2027 only, the 33% IRPEF bracket would extend to 55,000 euros. These are proposals: they apply only once published in the Gazzetta Ufficiale.',
    },
]

export default function EnglishBenefitsGuidePage() {
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Complete Guide to 2027 Benefits: ISEE Requirements, Amounts and Applications',
        description: 'Benefits and support for families, workers and homeowners in Italy for 2027: rules in force, 2027 budget package proposals, ISEE thresholds and official channels.',
        url: absoluteUrl('/en/benefits-guide/'),
        inLanguage: 'en-GB',
        author: {
            '@type': 'Person',
            name: 'Adelajdo Haxhiaj',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Busssola',
        },
        datePublished: '2026-11-01',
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
        { name: 'Home', path: '/en/' },
        { name: 'Benefits 2027', path: '/en/benefits-guide/' },
    ])

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={articleSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={breadcrumbSchema} />

            <Breadcrumbs items={[{ label: 'Benefits 2027', href: '/en/benefits-guide/' }]} />

            <PageHeader
                badge="Complete 2027 Guide"
                icon={Gift}
                title="All 2027 Benefits: Requirements, ISEE Thresholds and How to Claim"
                description="The verified, plain-English guide to Italy’s public financial support in 2027: the uprated Assegno Unico, Carta Dedicata a Te, the nursery bonus, household bill discounts and housing tax relief."
            />

            <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                This is a courtesy translation. The official Italian sources prevail. Legal disclaimer: Busssola is an independent civic guide and does not replace official Italian Public Administration desks or professional legal advice.
            </p>

            {/* Crucial timing alert */}
            <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-5 text-amber-950 dark:text-amber-100 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 font-semibold text-base text-amber-900 dark:text-amber-200">
                        <Calendar className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                        <span>Key rule: renew your DSU in January 2027</span>
                    </div>
                    <p className="text-xs md:text-sm text-amber-900/80 dark:text-amber-200/90 max-w-2xl leading-relaxed">
                        Almost every benefit depends on ISEE. Your current ISEE expires on 31 December. To avoid the Assegno Unico being cut to the minimum or social bonuses being suspended, file the new DSU right after New Year.
                    </p>
                </div>
                <Link
                    href="/en/isee-guide/"
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover transition-colors whitespace-nowrap shadow-sm"
                >
                    ISEE renewal guide
                </Link>
            </div>

            {/* Catalogue grid */}
            <section className="space-y-6">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    Catalogue of 2027 benefits and concessions
                </h2>

                <div className="grid gap-6">
                    {BONUS_CATALOG.map((b, idx) => (
                        <Card key={idx} className="p-6 md:p-8 space-y-4 hover:border-primary/50 transition-all">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
                                <Badge variant="outline" className="border-border bg-surface-muted text-secondary normal-case tracking-normal">
                                    {b.category}
                                </Badge>
                                <span className="text-xs font-semibold text-primary">
                                    {b.channel}
                                </span>
                            </div>

                            <h3 className="font-display font-semibold text-xl md:text-2xl text-foreground">
                                {b.name}
                            </h3>

                            <p className="text-sm text-secondary leading-relaxed">
                                {b.summary}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg bg-surface-muted border border-border/40 text-xs">
                                <div>
                                    <span className="font-semibold text-foreground block mb-1">
                                        ISEE threshold required:
                                    </span>
                                    <p className="text-secondary leading-normal">{b.iseeThreshold}</p>
                                </div>
                                <div>
                                    <span className="font-semibold text-emerald-600 dark:text-emerald-400 block mb-1">
                                        Amount and benefit:
                                    </span>
                                    <p className="text-secondary leading-normal">{b.amount}</p>
                                </div>
                            </div>

                            <div className="pt-2 flex items-center justify-between gap-3 flex-wrap">
                                <span className="text-xs text-muted">Regulatory data verified against MEF and INPS</span>
                                <Link
                                    href={b.detailsLink}
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                                >
                                    {b.detailsLabel ?? 'Read more in the dedicated guide'}
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Checklist: how to prepare */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    What to prepare to claim all the concessions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs md:text-sm">
                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            1. Bank balances and average holdings
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Download from your online banking the balances and average holdings as at 31 December 2025 for current accounts, prepaid cards and passbooks held by every household member.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            2. Tax codes and digital credentials
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Make sure you have active SPID or CIE credentials at level 2 so you can access the pre-filled ISEE portal on the INPS website independently, without queuing at a CAF.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            3. Tenancy agreement
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            If you rent your home, keep the registration details of your contract with the Agenzia delle Entrate to hand so you can claim the rent deductions.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-display font-semibold text-foreground">
                        Frequently Asked Questions about 2027 Benefits
                    </h2>
                </div>
                <div className="grid gap-4">
                    {FAQS.map((faq, idx) => (
                        <div key={idx} className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2">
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

            {/* Disclaimers and institutional source note */}
            <div className="rounded-xl border border-border bg-surface p-4 text-xs text-secondary space-y-1">
                <p className="font-semibold text-foreground">Financial information notice</p>
                <p>
                    Busssola’s content is educational and informational and does not constitute personalised financial advice within the meaning of the TUF. Before making investment decisions, assess your risk profile or consult an independent adviser registered with the OCF.
                </p>
            </div>

            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Legal references: Budget Law, INPS circulars and ministerial implementing decrees. No sponsored content.</span>
                </div>
                <Link href="/en/guides/benefits-and-isee/what-is-isee-and-when-you-need-it/" className="font-semibold text-primary hover:underline">
                    Download the ISEE document kit ↗
                </Link>
            </div>
        </div>
    )
}
