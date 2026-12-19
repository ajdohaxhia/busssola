import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { JsonLd } from '@/components/seo/JsonLd'
import { STATIC_ROUTES } from '@/i18n/routes'
import { absoluteUrl, breadcrumbStructuredData, buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Tax guides: F24 payments and AdER tax bill instalments',
    description:
        'Practical English guides to Italian tax payments: the F24 second advance instalment due 30 November 2026 and AdER tax bill payment plans of up to 84 or 96 instalments.',
    path: STATIC_ROUTES.taxGuides.en,
    locale: 'en',
    keywords: [
        'Italian tax guides in English',
        'Form F24 second advance payment',
        'AdER tax bill instalments',
        'codice tributo 4034',
        'Agenzia delle Entrate-Riscossione English guide',
        'Italy tax deadlines 2026',
    ],
})

const GUIDES = [
    {
        slug: 'tax-bill-instalments',
        title: 'AdER Tax Bill Instalments: Up to 84 and 96 Payments Without Documents',
        category: 'Tax and Collection',
        badge: '2026–2027 reform',
        description:
            'How to apply for the ordinary instalment plan with Agenzia delle Entrate-Riscossione (AdER). Up to €120,000 without an ISEE, the “Rateizza adesso” online simulator, lapse after the eighth unpaid instalment and how the documented plan differs.',
        updatedAt: '22 November 2026',
        href: '/en/guides/tax-bills-and-collections/split-ader-tax-bill-instalments/',
        entity: 'Agenzia delle Entrate-Riscossione',
    },
    {
        slug: 'f24-tax-payments',
        title: 'F24 Advance Tax Payments: Codes, Completion and Late-Payment Relief',
        category: 'Tax and Duties',
        badge: 'Deadline 30 November 2026',
        description:
            'A complete guide to the Erario section of Form F24 for the second IRPEF, flat-rate regime and cedolare secca advance payment. Codes 4034, 1791 and 1841, historical versus forecast method, and voluntary correction at the reduced penalties.',
        updatedAt: '13 December 2026',
        href: STATIC_ROUTES.taxGuideF24.en,
        entity: 'Agenzia delle Entrate',
    },
]

export default function EnglishTaxGuidesHubPage() {
    const collectionSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                name: 'Busssola Tax Guides — Italy in English',
                description:
                    'Step-by-step practical tax guides based on primary sources and official legal texts.',
                url: absoluteUrl(STATIC_ROUTES.taxGuides.en),
                inLanguage: 'en-GB',
                hasPart: GUIDES.map((guide) => ({
                    '@type': 'Article',
                    name: guide.title,
                    description: guide.description,
                    url: absoluteUrl(guide.href),
                    inLanguage: 'en-GB',
                    dateModified: '2026-12-13',
                })),
            },
            breadcrumbStructuredData([
                { name: 'Home', path: STATIC_ROUTES.home.en },
                { name: 'Tax Guides', path: STATIC_ROUTES.taxGuides.en },
            ]),
        ],
    }

    return (
        <Container size="lg" className="py-8 space-y-10">
            <JsonLd data={collectionSchema} />

            <Breadcrumbs items={[{ label: 'Tax Guides', href: STATIC_ROUTES.taxGuides.it }]} />

            <PageHeader
                badge="Civic and Practical Guides"
                icon={BookOpen}
                title="Clear Guides to Tax Paperwork and Payment Deadlines"
                description="Detailed practical paths, without impenetrable ministerial jargon. Every guide opens with a quick answer, includes practical tables, explains what happens if you make a mistake or miss a deadline, and links to verified institutional sources."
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

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-4">
                <p className="text-sm text-secondary">
                    <strong className="font-semibold text-foreground">
                        {GUIDES.length} practical guides available
                    </strong>
                    . Every guide is regularly reviewed against the latest official decrees and circulars.
                </p>
                <Link
                    href={STATIC_ROUTES.guides.en}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                    Explore all learning modules ↗
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {GUIDES.map((guide) => (
                    <Link key={guide.slug} href={guide.href} className="group">
                        <Card className="p-6 md:p-8 space-y-4 hover:border-primary transition-all h-full flex flex-col justify-between">
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <Badge
                                        variant="outline"
                                        className="normal-case tracking-normal text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface-muted text-secondary border-border"
                                    >
                                        {guide.category}
                                    </Badge>
                                    <Badge className="normal-case tracking-normal text-[11px] font-semibold px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 hover:bg-primary/10">
                                        {guide.badge}
                                    </Badge>
                                </div>
                                <h2 className="text-xl md:text-2xl font-display font-semibold group-hover:text-primary transition-colors">
                                    {guide.title}
                                </h2>
                                <p className="text-secondary text-sm leading-relaxed">
                                    {guide.description}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-border/40 flex items-center justify-between gap-3 text-xs text-muted">
                                <span>Issuing body: {guide.entity}</span>
                                <span className="inline-flex items-center gap-1 font-semibold text-primary group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                                    Read the guide <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </span>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>

            <div className="p-5 rounded-xl border border-border bg-surface-muted flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                        Editorial method and E-E-A-T
                    </h3>
                    <p className="text-xs text-secondary max-w-2xl">
                        No content written in the dark or copied from commercial blogs: we consult the
                        Official Gazette, INPS circulars, Agenzia delle Entrate rulings and .gov.it
                        ministry websites directly.
                    </p>
                </div>
                <Link
                    href={STATIC_ROUTES.editorialMethod.en}
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-surface border border-border hover:border-foreground text-foreground transition-colors whitespace-nowrap"
                >
                    See our method
                </Link>
            </div>
        </Container>
    )
}
