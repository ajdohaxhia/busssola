import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react'
import { EN_DEADLINES, EN_DEADLINES_HUB } from '@/data/en/pages/deadlines'
import { DeadlinesClient } from './DeadlinesClient'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl, breadcrumbStructuredData, buildSeoMetadata } from '@/lib/seo'

const PATH = '/en/deadlines/'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_DEADLINES_HUB.seoTitle,
    description: EN_DEADLINES_HUB.seoDescription,
    path: PATH,
    locale: 'en',
    keywords: EN_DEADLINES_HUB.keywords,
})

export default function EnglishDeadlinesPage() {
    const h = EN_DEADLINES_HUB
    const pageUrl = absoluteUrl(PATH)
    const itemListId = `${pageUrl}#itemlist`

    const collectionSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                '@id': `${pageUrl}#collection`,
                name: h.title,
                description: h.seoDescription,
                url: pageUrl,
                inLanguage: 'en-GB',
                isAccessibleForFree: true,
                mainEntity: { '@id': itemListId },
                publisher: {
                    '@type': 'Organization',
                    name: 'Busssola',
                    url: absoluteUrl('/en/'),
                },
            },
            {
                '@type': 'ItemList',
                '@id': itemListId,
                name: 'Calendar of civic and tax deadlines 2026–2027',
                description:
                    'Official list of deadlines and obligations for people living in Italy, verified against the Agenzia delle Entrate, INPS and government ministries.',
                url: pageUrl,
                inLanguage: 'en-GB',
                numberOfItems: EN_DEADLINES.length,
                itemListElement: EN_DEADLINES.map((item, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    name: item.title,
                    description: `${item.summary} Deadline: ${item.date}. Authority: ${item.entity}.`,
                    url: `${pageUrl}#${item.id}`,
                })),
            },
            breadcrumbStructuredData([
                { name: 'Home', path: '/en/' },
                { name: 'Deadlines', path: PATH },
            ]),
        ],
    }

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'en-GB',
        mainEntity: h.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={collectionSchema} />
            <JsonLd data={faqSchema} />

            <Breadcrumbs items={[{ label: 'Deadlines', href: PATH }]} />

            <PageHeader
                badge={h.badge}
                icon={Calendar}
                title={h.title}
                description={h.description}
            />

            <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                {h.courtesyNotice}
            </p>

            {/* Quick Navigation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {h.cards.map((card) => {
                    const content = (
                        <Card className="h-full p-5 hover:border-primary transition-all flex flex-col justify-between">
                            <div className="space-y-2">
                                <Badge variant="outline" className={`border ${card.badgeClassName}`}>
                                    {card.badge}
                                </Badge>
                                <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                                    {card.title}
                                </h3>
                                <p className="text-xs text-secondary leading-relaxed">
                                    {card.description}
                                </p>
                            </div>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-4">
                                {card.cta} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                            </span>
                        </Card>
                    )

                    return 'routeKey' in card ? (
                        <LocalizedLink key={card.title} routeKey={card.routeKey} locale="en" className="group block h-full">
                            {content}
                        </LocalizedLink>
                    ) : (
                        <LocalizedLink key={card.title} href={card.href} locale="en" className="group block h-full">
                            {content}
                        </LocalizedLink>
                    )
                })}
            </div>

            {/* Interactive Client Deadlines component */}
            <DeadlinesClient initialDeadlines={EN_DEADLINES} buildDay={new Date().toISOString().slice(0, 10)} />

            {/* FAQ Section */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary" aria-hidden="true" />
                    <h2 className="text-2xl font-display font-semibold text-foreground">
                        {h.faqHeading}
                    </h2>
                </div>
                <div className="grid gap-4">
                    {h.faqs.map((faq, idx) => (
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

            {/* Institutional Source Note */}
            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                    <span>{h.sourceNote}</span>
                </div>
                <Link href={h.sourcesLink} className="font-semibold text-primary hover:underline">
                    {h.sourcesLinkLabel}
                </Link>
            </div>
        </div>
    )
}
