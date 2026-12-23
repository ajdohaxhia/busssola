import type { Metadata } from 'next'
import Link from 'next/link'
import { Newspaper } from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { absoluteUrl, breadcrumbStructuredData } from '@/lib/seo-core'
import { buildSeoMetadata } from '@/lib/seo'
import { EDITORIAL_DATE } from '@/config/editorialDate'
import { formatDay } from '@/lib/formatDate'
import { getPublishedEnglishNews } from '@/data/en/news'

const TITLE = 'Italy civic news 2026: deadlines and scams'
const DESCRIPTION =
    'Updates on Italian public procedures, INPS payments, tax deadlines and online scams, each with its official source and the date it was last checked.'

export const metadata: Metadata = buildSeoMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: '/en/news/',
    locale: 'en',
})

export default function EnglishNewsPage() {
    const items = getPublishedEnglishNews()
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                name: TITLE,
                description: DESCRIPTION,
                url: absoluteUrl('/en/news/'),
                inLanguage: 'en-GB',
            },
            breadcrumbStructuredData([
                { name: 'Home', path: '/en/' },
                { name: 'News', path: '/en/news/' },
            ]),
        ],
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={schema} />
            <PageHeader
                badge="News"
                icon={Newspaper}
                title="What has changed in 2026"
                description={`Only news with an official Italian source: ministries, INPS, Agenzia delle Entrate, Polizia Postale, CERT-AgID, Garante Privacy, ARERA and municipalities. Last updated: ${formatDay(EDITORIAL_DATE, 'en')}.`}
            />
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-4">
                <p className="text-sm text-secondary max-w-3xl">
                    <strong className="font-semibold text-foreground">{items.length} updates</strong>, newest first. Where
                    deadlines or prices belong to a past moment, a note says so. This is a courtesy translation: official Italian sources prevail.
                </p>
                <a
                    href="/en/feed.xml"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm font-semibold text-primary hover:border-primary"
                >
                    RSS feed
                    <span aria-hidden="true">↗</span>
                </a>
            </div>
            <div className="grid grid-cols-1 gap-4">
                {items.map((n) => (
                    <Link key={n.slug} href={`/en/news/${n.slug}/`}>
                        <Card className="p-6 space-y-3 hover:border-primary transition-all">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-xs text-muted">{formatDay(n.date, 'en')}{n.lastReviewedAt !== n.date && ` · checked on ${formatDay(n.lastReviewedAt, 'en')}`}</p>
                                {n.sources[0] && (
                                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        Source: {n.sources[0].organization}
                                    </span>
                                )}
                            </div>
                            <h2 className="text-2xl font-display font-semibold">{n.title}</h2>
                            <p className="text-secondary leading-relaxed">{n.summary}</p>
                            {n.archiveNote && (
                                <p className="text-sm text-foreground border-l-2 border-primary pl-3">
                                    <strong>Note:</strong> {n.archiveNote}
                                </p>
                            )}
                            {n.sources[0]?.title && (
                                <p className="text-xs text-muted pt-1 border-t border-border/30 font-mono truncate">
                                    Ref: <span lang="it">{n.sources[0].title}</span>
                                </p>
                            )}
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
