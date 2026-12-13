import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, ShieldCheck, HelpCircle } from 'lucide-react'
import { EN_DEADLINES, EN_DEADLINES_ANNUAL } from '@/data/en/pages/deadlines'
import { DeadlinesClient } from '../DeadlinesClient'
import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl, breadcrumbStructuredData, buildSeoMetadata } from '@/lib/seo'

const PATH = '/en/deadlines/annual-calendar/'
const HUB_PATH = '/en/deadlines/'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_DEADLINES_ANNUAL.seoTitle,
    description: EN_DEADLINES_ANNUAL.seoDescription,
    path: PATH,
    locale: 'en',
    keywords: EN_DEADLINES_ANNUAL.keywords,
})

export default function EnglishDeadlinesAnnualCalendarPage() {
    const c = EN_DEADLINES_ANNUAL
    const deadlines2027 = EN_DEADLINES.filter((d) => d.date.startsWith('2027'))
    const pageUrl = absoluteUrl(PATH)
    const itemListId = `${pageUrl}#itemlist`

    const collectionSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                '@id': `${pageUrl}#collection`,
                name: c.title,
                description: c.seoDescription,
                url: pageUrl,
                inLanguage: 'en-GB',
                isAccessibleForFree: true,
                mainEntity: { '@id': itemListId },
                isPartOf: { '@id': `${absoluteUrl(HUB_PATH)}#collection` },
                publisher: {
                    '@type': 'Organization',
                    name: 'Busssola',
                    url: absoluteUrl('/en/'),
                },
            },
            {
                '@type': 'ItemList',
                '@id': itemListId,
                name: 'Official 2027 deadlines calendar',
                description:
                    'Complete list of civic, school and tax deadlines for 2027, verified against primary sources.',
                url: pageUrl,
                inLanguage: 'en-GB',
                numberOfItems: deadlines2027.length,
                itemListElement: deadlines2027.map((item, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    name: item.title,
                    description: `${item.summary} Deadline: ${item.date}.`,
                    url: `${absoluteUrl(HUB_PATH)}#${item.id}`,
                })),
            },
            breadcrumbStructuredData([
                { name: 'Home', path: '/en/' },
                { name: 'Deadlines', path: HUB_PATH },
                { name: c.breadcrumbCurrent, path: PATH },
            ]),
        ],
    }

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'en-GB',
        mainEntity: c.faqs.map((faq) => ({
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

            <Breadcrumbs
                items={[
                    // Italian source path so Breadcrumbs can resolve the EN translation
                    // once the deadlines route is published in src/i18n/routes.ts.
                    { label: c.breadcrumbAll, href: '/scadenze/' },
                    { label: c.breadcrumbCurrent, href: PATH },
                ]}
            />

            <PageHeader
                badge={c.badge}
                icon={Calendar}
                title={c.title}
                description={c.description}
            />

            <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                {c.courtesyNotice}
            </p>

            {/* Quick Context Banner */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-5 text-sm text-blue-950 dark:text-blue-100 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div>
                    <h3 className="font-semibold text-base mb-1">{c.bannerTitle}</h3>
                    <p className="text-xs text-blue-900/80 dark:text-blue-200/80 max-w-2xl leading-relaxed">
                        {c.bannerBody}
                    </p>
                </div>
                <div className="flex gap-2">
                    <LocalizedLink
                        href={c.iseeHref}
                        locale="en"
                        className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover transition-colors whitespace-nowrap"
                    >
                        {c.iseeCta}
                    </LocalizedLink>
                    <LocalizedLink
                        href={c.benefitsHref}
                        locale="en"
                        className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-surface border border-border text-foreground hover:bg-surface-muted transition-colors whitespace-nowrap"
                    >
                        {c.benefitsCta}
                    </LocalizedLink>
                </div>
            </div>

            {/* Client Component with 2027 pre-filtered */}
            <DeadlinesClient initialDeadlines={EN_DEADLINES} defaultYearFilter="2027" />

            {/* FAQ 2027 */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary" aria-hidden="true" />
                    <h2 className="text-2xl font-display font-semibold text-foreground">
                        {c.faqHeading}
                    </h2>
                </div>
                <div className="grid gap-4">
                    {c.faqs.map((faq, idx) => (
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

            {/* Official verification */}
            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                    <span>{c.sourceNote}</span>
                </div>
                <Link href={HUB_PATH} className="font-semibold text-primary hover:underline">
                    {c.backLinkLabel}
                </Link>
            </div>
        </div>
    )
}
