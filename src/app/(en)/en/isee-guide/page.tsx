import type { Metadata } from 'next'
import Link from 'next/link'
import {
    FileSpreadsheet,
    Calendar,
    CheckCircle2,
    Building2,
    HelpCircle,
    ShieldCheck,
    Download,
} from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { JsonLd } from '@/components/seo/JsonLd'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { absoluteUrl, breadcrumbStructuredData, buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: 'ISEE 2027 and DSU renewal: documents and BTP rules',
    description: 'Step-by-step guide to filing the 2027 ISEE: 2025 asset documents, the INPS pre-filled ISEE, the BTP exclusion up to €50,000 and the deadlines for the Assegno Unico.',
    path: '/en/isee-guide/',
    locale: 'en',
    keywords: [
        'ISEE 2027',
        'DSU renewal 2027',
        'ISEE documents 2027',
        'pre-filled ISEE INPS',
        'BTP excluded from ISEE 2027',
        'average balance 2025 ISEE',
        'ISEE deadline Assegno Unico',
    ],
})

const REQUIRED_DOCUMENTS = [
    {
        category: 'Personal data and household',
        items: [
            'Tax code and valid identity document of the applicant',
            'Tax codes of all members of the cohabiting household',
            'For non-EU citizens: a valid residence permit or residence card',
            'For people with medium or severe disability, or who are not self-sufficient: the Legge 104 / civil invalidity medical commission report',
        ],
    },
    {
        category: 'Movable assets (balance and average holdings at 31/12/2025)',
        items: [
            'Account balances and average annual holdings at 31 December 2025 for all current accounts and prepaid cards with an IBAN',
            'Balance at 31/12/2025 of postal passbooks, top-up cards without an IBAN and deposit accounts',
            'Nominal value of BTPs, BOTs, CCTs and Buoni Fruttiferi Postali (excluded from the calculation up to €50,000 in total)',
            'Statements for investments, mutual funds, shares, bonds and life insurance policies with a financial component',
        ],
    },
    {
        category: 'Real estate and home',
        items: [
            'Cadastral records for houses, land and buildings owned in Italy and abroad at 31 December 2025',
            'Certification of the outstanding principal on the mortgage at 31/12/2025 for properties subject to a mortgage',
            'If you rent your home: the registered tenancy agreement with the Agenzia delle Entrate details and the annual rent',
        ],
    },
    {
        category: 'Income and motor vehicles',
        items: [
            '2026 income tax return (Modello 730/2026 or Redditi PF 2026 for 2025 income) or the Certificazione Unica (CU 2026)',
            'Certificates for maintenance payments received or paid for a spouse and children',
            'Number plates of cars and motorcycles of 500cc or more owned on the date the DSU is filed',
        ],
    },
]

const FAQS = [
    {
        question: 'Which reference year applies to income and assets in the 2027 ISEE?',
        answer: 'The 2027 ISEE follows the two-previous-calendar-years rule: income received and movable/immovable assets must refer to 2025 (balances and average holdings at 31 December 2025). Only motor vehicles and household composition refer to the date the DSU is filed.',
    },
    {
        question: 'How does the BTP and Buoni Fruttiferi exclusion up to €50,000 work in the 2027 ISEE?',
        answer: 'The rules exclude Italian government securities (BOT, BTP, CCT) and State-guaranteed Buoni Fruttiferi Postali from the calculation of the Indicatore della Situazione Economica (ISE), up to a maximum total of 50,000 euros per household. In the INPS online procedure the securities must still be declared in the asset section, but the system automatically deducts up to 50,000 euros from the total value before calculating the final indicator.',
    },
    {
        question: 'Is my 2026 ISEE still valid in 2027?',
        answer: 'No. All ISEE certificates issued in 2026 expire on 31 December 2026, whatever their issue date. The Assegno Unico for January and February 2027 is paid on the previous ISEE; from March you need the new one. For the Assegno di Inclusione and the Supporto per la Formazione e il Lavoro, if you do not file the new DSU in January, the monthly top-ups are suspended.',
    },
    {
        question: 'What happens if I file the DSU after 28 February 2027?',
        answer: 'If the DSU for the 2027 ISEE is filed in March or in later months, from the March payment INPS will credit the Assegno Unico at the statutory minimum (€58.30 per child). However, if you file the DSU by 30 June 2027 at the latest, INPS will make a positive adjustment, retroactively crediting all arrears due from March.',
    },
    {
        question: 'When can I apply for the ISEE Corrente instead of the ordinary ISEE?',
        answer: 'The ISEE Corrente can be requested only if you already hold a valid ordinary ISEE and one of the following conditions applies: 1) loss or reduction of work for a household member; 2) a reduction of more than 25% in the household’s total income compared with the ordinary ISEE; 3) a fall of more than 20% in movable/immovable assets.',
    },
]

export default function EnglishIseeGuidePage() {
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'ISEE 2027 and DSU Renewal: Required Documents, Calculation and BTP Rules',
        description: 'The complete, independent guide to filing the 2027 ISEE yourself or at a CAF, with the full list of required documents.',
        url: absoluteUrl('/en/isee-guide/'),
        inLanguage: 'en-GB',
        author: {
            '@type': 'Person',
            name: 'Adelajdo Haxhiaj',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Busssola',
        },
        datePublished: '2026-11-02',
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
        { name: 'ISEE 2027', path: '/en/isee-guide/' },
    ])

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={articleSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={breadcrumbSchema} />

            <Breadcrumbs items={[{ label: 'ISEE 2027', href: '/en/isee-guide/' }]} />

            <PageHeader
                badge="Official DSU Guide"
                icon={FileSpreadsheet}
                title="ISEE 2027: Renewal, Documents and Correct Calculation"
                description="Everything you need to renew the Dichiarazione Sostitutiva Unica (DSU) for 2027. How to complete the INPS pre-filled ISEE without mistakes, the full document checklist as at 31/12/2025, and the rules that protect your benefits."
            />

            <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                This is a courtesy translation. The official Italian sources prevail. Legal disclaimer: Busssola is an independent civic guide and does not replace official Italian Public Administration desks or professional legal advice.
            </p>

            {/* Quick action box */}
            <Card className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <Badge variant="outline" className="border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400 normal-case tracking-normal">
                        Download-ready kit
                    </Badge>
                    <h2 className="text-xl font-display font-semibold text-foreground pt-2">
                        Download the DSU Mini Template and the Printable Checklist
                    </h2>
                    <p className="text-xs md:text-sm text-secondary max-w-xl">
                        A handy summary PDF with the boxes to tick before you go to a CAF or log in to the INPS website with SPID or CIE.
                    </p>
                </div>
                <Link
                    href="/en/guides/benefits-and-isee/what-is-isee-and-when-you-need-it/"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover transition-colors shadow-sm whitespace-nowrap"
                >
                    <Download className="w-4 h-4" />
                    Open the ISEE Template Kit
                </Link>
            </Card>

            {/* Key dates */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4">
                <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        The 4 Key Dates for the 2027 ISEE
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                    <Card className="p-4 space-y-1">
                        <span className="font-bold text-foreground text-sm block">1 January 2027</span>
                        <strong className="text-primary font-semibold block">DSU portal opens</strong>
                        <p className="text-secondary leading-relaxed">
                            You can start completing the pre-filled DSU on the INPS online portal or book an appointment at a CAF.
                        </p>
                    </Card>

                    <Card className="p-4 space-y-1">
                        <span className="font-bold text-foreground text-sm block">28 February 2027</span>
                        <strong className="text-amber-600 dark:text-amber-400 font-semibold block">Assegno Unico deadline</strong>
                        <p className="text-secondary leading-relaxed">
                            Recommended deadline to avoid the Assegno Unico being reduced to the minimum amount in the March 2027 payment.
                        </p>
                    </Card>

                    <Card className="p-4 space-y-1">
                        <span className="font-bold text-foreground text-sm block">30 June 2027</span>
                        <strong className="text-foreground font-semibold block">Arrears recovery</strong>
                        <p className="text-secondary leading-relaxed">
                            Last day to file the DSU and receive all Assegno Unico arrears not paid since March.
                        </p>
                    </Card>

                    <Card className="p-4 space-y-1">
                        <span className="font-bold text-foreground text-sm block">31 December 2027</span>
                        <strong className="text-foreground font-semibold block">Certificate expiry</strong>
                        <p className="text-secondary leading-relaxed">
                            All ISEE certificates processed in 2027 expire at midnight on 31 December, with no extension.
                        </p>
                    </Card>
                </div>
            </section>

            {/* New ISEE for family benefits */}
            <section className="p-6 md:p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-3">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    New ISEE for family and inclusion benefits
                </h2>
                <p className="text-xs md:text-sm text-secondary leading-relaxed">
                    Since 2026, the ISEE certificate also reports this more favourable indicator. It applies only to five benefits: Assegno di Inclusione, Supporto per la Formazione e il Lavoro, Assegno Unico, the nursery bonus and the newborn bonus. For everything else, the ordinary ISEE still applies.
                </p>
                <ul className="space-y-1.5 text-xs md:text-sm text-secondary list-disc pl-5">
                    <li>First-home allowance: <strong>€91,500</strong>.</li>
                    <li><strong>€120,000</strong> if the home is in the capital municipality of a metropolitan city (Bari, Bologna, Cagliari, Catania, Firenze, Genova, Messina, Milano, Napoli, Palermo, Reggio Calabria, Roma, Sassari, Torino, Venezia).</li>
                    <li><strong>+€2,500</strong> for each cohabiting child after the first.</li>
                    <li>Above the allowance, two thirds of the excess value of the home counts.</li>
                </ul>
                <p className="text-[11px] text-muted">
                    Source: Law 199/2025 and INPS Message No. 102 of 12 January 2026.
                </p>
            </section>

            {/* Checklist of required documents */}
            <section className="space-y-6">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    Checklist of documents required for the 2027 ISEE
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {REQUIRED_DOCUMENTS.map((group, idx) => (
                        <Card key={idx} className="p-6 space-y-3">
                            <h3 className="font-display font-semibold text-lg text-foreground border-b border-border/50 pb-2">
                                {group.category}
                            </h3>
                            <ul className="space-y-2 text-xs md:text-sm text-secondary">
                                {group.items.map((it, iIdx) => (
                                    <li key={iIdx} className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                        <span className="leading-relaxed">{it}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Special focus: government securities */}
            <section className="p-6 md:p-8 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-950 dark:text-blue-100 space-y-3">
                <div className="flex items-center gap-2 text-blue-900 dark:text-blue-200 font-semibold text-base">
                    <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <h3>How the BTP and Buoni Fruttiferi exclusion up to €50,000 works</h3>
                </div>
                <p className="text-xs md:text-sm text-blue-900/80 dark:text-blue-200/80 leading-relaxed">
                    The rule protects small Italian savers who have invested in securities issued by the State (BTP, BOT, BTP Valore, CCT) and guaranteed postal savings products (Buoni Fruttiferi Postali).
                    In the calculation of movable assets, <strong>the first 50,000 euros in total</strong> invested in these instruments do not count towards the ISEE.
                </p>
                <div className="p-3 bg-blue-500/15 rounded-lg text-xs font-medium text-blue-950 dark:text-blue-100">
                    💡 <strong>Practical tip:</strong> Remember to ask your financial intermediary or Poste Italiane for the 2025 ISEE certification, clearly separating government securities from mutual funds or private shares.
                </div>
            </section>

            {/* FAQ */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-display font-semibold text-foreground">
                        Frequently Asked Questions about the 2027 ISEE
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

            {/* Disclaimers */}
            <div className="rounded-xl border border-border bg-surface p-4 text-xs text-secondary space-y-1">
                <p className="font-semibold text-foreground">Financial information notice</p>
                <p>
                    Busssola’s content is educational and informational and does not constitute personalised financial advice within the meaning of the TUF. Before making investment decisions, assess your risk profile or consult an independent adviser registered with the OCF.
                </p>
            </div>

            {/* Institutional link */}
            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    <span>To complete the online declaration: the official INPS “Come fare ISEE precompilato” portal.</span>
                </div>
                <a
                    href="https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.Portale-unico-ISEE.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                >
                    INPS ISEE portal ↗
                </a>
            </div>
        </div>
    )
}
