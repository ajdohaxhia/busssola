import type { Metadata } from 'next'
import {
    AlertCircle,
    Briefcase,
    Clock,
    HelpCircle,
    ShieldCheck,
    UserCheck,
} from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { JsonLd } from '@/components/seo/JsonLd'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { absoluteUrl, breadcrumbStructuredData, buildSeoMetadata } from '@/lib/seo'

const PATH = '/en/pensions-guide/'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Pension 2027: requirements, age and indexation',
    description:
        'Italy 2027 pensions: old-age at 67 years and 1 month, early at 42 years and 11 months (men) or 41 and 11 (women). APE Sociale until 31 December 2026.',
    path: PATH,
    locale: 'en',
    keywords: [
        'Italy pension 2027',
        'Italian pension requirements 2027',
        'old-age pension 67 years and 1 month',
        'early pension Italy 2027',
        'Quota 103 requirements 2027',
        'Opzione Donna 2027',
        'APE Sociale requirements',
        'INPS contribution statement',
    ],
})

type ChannelBadgeTone = 'neutral' | 'warning'

const RETIREMENT_CHANNELS: Array<{
    name: string
    status: string
    statusTone: ChannelBadgeTone
    age: string
    contributions: string
    window: string
    summary: string
}> = [
    {
        name: 'Ordinary Old-Age Pension',
        status: 'Current rules',
        statusTone: 'neutral',
        age: '67 years and 1 month in 2027 (67 years and 3 months in 2028)',
        contributions: 'At least 20 years of contributions (1,040 weeks)',
        window: 'Payment from the first day of the month after the requirements are met',
        summary:
            'The standard retirement route, open to all employees, self-employed workers and parasubordinate workers. For people with a purely contributory record (first contribution credited from 1996) the pension must also be at least equal to the social allowance (assegno sociale). Arduous and hazardous jobs (lavori gravosi e usuranti) remain excluded from the increase, under the conditions set out in INPS circular no. 28/2026.',
    },
    {
        name: 'Ordinary Early Pension',
        status: 'Current rules',
        statusTone: 'neutral',
        age: 'No age requirement',
        contributions:
            '42 years and 11 months for men; 41 years and 11 months for women in 2027 (43 years and 1 month, 42 years and 1 month in 2028)',
        window: '3-month waiting window (finestra mobile) from the date the requirement is met',
        summary:
            'Allows retirement regardless of age. From 2027 the requirements rise by one month as part of the adjustment to life expectancy; they are unchanged for arduous and hazardous jobs under the conditions set out in INPS circular no. 28/2026.',
    },
    {
        name: 'APE Sociale (Bridge Allowance)',
        status: 'Until 31 Dec 2026',
        statusTone: 'warning',
        age: 'At least 63 years and 5 months',
        contributions: 'From 30 to 36 years, depending on the protected category',
        window: 'Paid until the old-age pension age is reached',
        summary:
            'A State-funded cash allowance for the long-term unemployed, caregivers, people with a civil disability rated 74%, and workers in arduous jobs. The extension runs until 31 December 2026: 2027 requires a new law, and the budget package currently under discussion proposes renewing it, but it has not yet been approved.',
    },
]

const CLOSED_CHANNELS = [
    {
        name: 'Quota 103',
        requirements: '62 years of age and 41 years of contributions accrued by 31 December 2025',
        summary:
            'Not extended for 2027. It remains available only to those who had already accrued the requirements by 31 December 2025; the 2027 Budget Bill does not reopen it.',
    },
    {
        name: 'Opzione Donna',
        requirements:
            '61 years of age (60 with 1 child, 59 with 2 or more) and 35 years of contributions accrued by 31 December 2024, plus one of the statutory conditions',
        summary:
            'Not extended for 2027. It remains accessible only to women who had already accrued the requirements by 31 December 2024 and who are caregivers, assessed as at least 74% disabled, or employed by a company in crisis.',
    },
]

const FAQS = [
    {
        question: 'Do Quota 103 and Opzione Donna still apply in 2027?',
        answer:
            'No, they have not been extended. Quota 103 remains available only to those who accrued the requirements by 31 December 2025 (62 years of age and 41 years of contributions). Opzione Donna only to those who accrued them by 31 December 2024 (61 years, reduced with children, and 35 years of contributions, plus being a caregiver, at least 74% disabled or employed by a company in crisis). The 2027 Budget Bill does not reopen them; any amendments are not law.',
    },
    {
        question: 'How can I check how many contributions I have paid to date?',
        answer:
            'By signing in to the MyINPS portal with SPID or CIE you can open the “Estratto Conto Contributivo” (contribution statement), in the ordinary version or the certified EcoCert version. The document lists, year by year and employer by employer, every contribution paid (mandatory work contributions, credited contributions for maternity, sickness or military service, buybacks and voluntary contributions). If you find gaps, you can file a contribution report (Segnalazione Contributiva, RVPA) online.',
    },
    {
        question: 'How does pension indexation (perequazione) to inflation work?',
        answer:
            'Each year the Ministry of Economy and Finance issues a decree adjusting pension amounts to the change in the ISTAT consumer price index for blue-collar and white-collar households (FOI). Indexation applies at 100% for pensions up to 4 times the minimum INPS treatment, then at decreasing percentages for higher amounts. In 2026 the threshold of 4 times the minimum is about 2,447 euros gross a month. The increase is automatic, with no application, and comes with the January pension slip, which you can check at the end of December on inps.it in the “Cedolino della pensione” service, with SPID, CIE or CNS.',
    },
    {
        question: 'Can I combine contributions paid into different funds free of charge (e.g. INPS and Gestione Separata)?',
        answer:
            'Yes. Italian law allows “Cumulo Gratuito” (free aggregation) of non-overlapping insurance periods accrued in different public pension funds (Fondo Pensioni Lavoratori Dipendenti, Gestione Separata, artisans, traders and the former INPDAP), so those periods can be added together to reach the contribution requirement without paying for expensive buybacks.',
    },
    {
        question: 'What is the difference between the ordinary and the reduced-cost university degree buyback?',
        answer:
            'The reduced-cost degree buyback applies only to study years falling from 1 January 1996 onwards (under the contributory system) or where you opt to have your pension calculated entirely on a contributory basis. The cost is a flat rate based on the minimum contribution base of the Artisans and Traders Fund multiplied by the 33% rate, and the charge is fully deductible from IRPEF taxable income.',
    },
]

export default function EnglishPensionsGuidePage() {
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Pension 2027: Requirements, Retirement Routes and Indexation',
        description:
            'Every Italian retirement route for 2027 explained without jargon: age, years of contributions, waiting windows and how the amounts are calculated.',
        url: absoluteUrl(PATH),
        inLanguage: 'en-GB',
        isAccessibleForFree: true,
        author: {
            '@type': 'Person',
            name: 'Adelajdo Haxhiaj',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Busssola',
        },
        datePublished: '2026-11-03',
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
        { name: 'Pension 2027 guide', path: PATH },
    ])

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={articleSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={breadcrumbSchema} />

            <Breadcrumbs items={[{ label: 'Pensions guide', href: PATH }]} />

            <PageHeader
                badge="2027 Pensions Guide"
                icon={Briefcase}
                title="Pension 2027: Requirements, Retirement Routes and Indexation"
                description="Your clear compass for working out when you can retire in 2027: old-age pension at 67 years and 1 month, early pension at 42 years and 11 months for men and 41 and 11 for women, APE Sociale until 31 December 2026. Quota 103 and Opzione Donna are not extended. How to check your contributions on MyINPS."
            />

            <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                This is a courtesy translation. The official Italian sources prevail. Legal disclaimer:
                Busssola is an independent civic guide and does not replace official Italian Public
                Administration desks or professional legal advice.
            </p>

            {/* Crucial disclaimer */}
            <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-5 text-amber-950 dark:text-amber-100 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs md:text-sm">
                    <strong className="font-semibold text-amber-900 dark:text-amber-200">
                        Pension guidance notice:
                    </strong>
                    <p className="text-amber-900/80 dark:text-amber-200/90 leading-relaxed">
                        Busssola’s content is purely informative and educational. Each worker’s pension
                        position depends on specific start dates, contribution uplifts and the fund they
                        belong to. Before making irrevocable choices such as voluntary resignation, always
                        request the certified contribution statement (EcoCert) from INPS or consult an
                        accredited patronato.
                    </p>
                </div>
            </div>

            {/* Main retirement channels */}
            <section className="space-y-6">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    The main retirement routes in 2027
                </h2>

                <div className="grid gap-6">
                    {RETIREMENT_CHANNELS.map((channel) => (
                        <Card
                            key={channel.name}
                            className="p-6 md:p-8 space-y-4 hover:border-primary/50 transition-all shadow-sm"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
                                <h3 className="font-display font-semibold text-xl md:text-2xl text-foreground">
                                    {channel.name}
                                </h3>
                                <Badge
                                    variant="outline"
                                    className={
                                        channel.statusTone === 'warning'
                                            ? 'border-amber-500/40 text-amber-700 dark:text-amber-300'
                                            : 'border-border text-secondary'
                                    }
                                >
                                    {channel.status}
                                </Badge>
                            </div>

                            <p className="text-sm text-secondary leading-relaxed">{channel.summary}</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg bg-surface-muted border border-border/40 text-xs">
                                <div>
                                    <span className="font-semibold text-foreground block mb-0.5">
                                        Age requirement:
                                    </span>
                                    <p className="text-secondary font-medium">{channel.age}</p>
                                </div>
                                <div>
                                    <span className="font-semibold text-foreground block mb-0.5">
                                        Minimum contribution requirement:
                                    </span>
                                    <p className="text-secondary font-medium">{channel.contributions}</p>
                                </div>
                            </div>

                            <p className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface-muted text-secondary border border-border">
                                <Clock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                                {channel.window}
                            </p>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Routes closed in 2027 */}
            <section className="space-y-4">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    No longer available in 2027 to those who do not already qualify
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {CLOSED_CHANNELS.map((channel) => (
                        <Card key={channel.name} className="p-5 space-y-2">
                            <h3 className="font-display font-semibold text-lg text-foreground">
                                {channel.name}
                            </h3>
                            <Badge
                                variant="outline"
                                className="border-amber-500/40 text-amber-700 dark:text-amber-300"
                            >
                                Not extended
                            </Badge>
                            <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                                {channel.requirements}
                            </p>
                            <p className="text-sm text-secondary leading-relaxed">{channel.summary}</p>
                        </Card>
                    ))}
                </div>
            </section>

            {/* How to check MyINPS step by step */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4">
                <div className="flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-primary" aria-hidden="true" />
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        How to check your contributions in 3 steps
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs md:text-sm">
                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span
                                aria-hidden="true"
                                className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs"
                            >
                                1
                            </span>
                            Open your Fascicolo Previdenziale
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Sign in to inps.it with SPID or CIE and search for “Fascicolo Previdenziale
                            del Cittadino”. You will find the complete history of every contribution
                            paid.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span
                                aria-hidden="true"
                                className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs"
                            >
                                2
                            </span>
                            Check periods out of work
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Check whether weeks of military service, compulsory maternity leave or
                            temporary layoff scheme (cassa integrazione) have been credited, as they can
                            be credited free of charge.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span
                                aria-hidden="true"
                                className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs"
                            >
                                3
                            </span>
                            Request the EcoCert before deciding
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            As retirement approaches, apply online for the “Estratto Conto
                            Certificativo” (EcoCert): it is the only binding document with legal force
                            issued by INPS.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary" aria-hidden="true" />
                    <h2 className="text-2xl font-display font-semibold text-foreground">
                        Frequently Asked Questions about Pensions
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

            {/* Related modules and official portals */}
            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                    <span>
                        Data verified against INPS implementing circulars and the Budget Law. Last
                        reviewed: 13 December 2026.
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <LocalizedLink
                        href="/moduli/modulo-27-pensioni-previdenza/"
                        locale="en"
                        className="font-semibold text-primary hover:underline"
                    >
                        Full pensions module guide ↗
                    </LocalizedLink>
                    <a
                        href="https://www.inps.it"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-foreground"
                    >
                        INPS portal ↗
                    </a>
                </div>
            </div>
        </div>
    )
}
