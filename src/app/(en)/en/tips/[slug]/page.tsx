import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl } from '@/lib/seo-core'
import { buildSeoMetadata, CREATOR_URL, DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/seo'
import { getEnglishTipByEnSlug, getPublishedEnglishTips } from '@/data/en/tips'
import TipDetailClient from '@/app/(it)/tips/[slug]/TipDetailClient'

interface PageProps {
    params: Promise<{ slug: string }>
}

export function generateStaticParams() {
    return getPublishedEnglishTips().map((hack) => ({ slug: hack.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params
    const hack = getEnglishTipByEnSlug(slug)
    if (!hack) return { title: 'Tip not found' }

    return buildSeoMetadata({
        title: hack.title.length < 60 ? hack.title : `${hack.title.slice(0, 57)}...`,
        description: hack.summary.slice(0, 155),
        path: `/en/tips/${hack.slug}/`,
        type: 'article',
        publishedTime: hack.lastReviewedAt,
        modifiedTime: hack.lastReviewedAt,
        locale: 'en',
        keywords: [hack.title, hack.category, hack.benefit, ...(hack.badges as string[])],
    })
}

function tipStructuredData(hack: ReturnType<typeof getEnglishTipByEnSlug>) {
    if (!hack) return {}
    const path = `/en/tips/${hack.slug}/`
    const article = {
        '@type': 'Article',
        '@id': `${absoluteUrl(path)}#article`,
        headline: hack.title,
        description: hack.summary,
        url: absoluteUrl(path),
        image: absoluteUrl(DEFAULT_OG_IMAGE),
        inLanguage: 'en-GB',
        isAccessibleForFree: true,
        author: { '@id': `${CREATOR_URL}#person` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        datePublished: hack.lastReviewedAt,
        dateModified: hack.lastReviewedAt,
    }

    const graph: Record<string, unknown>[] = [article]

    if (hack.steps.length > 0) {
        graph.push({
            '@type': 'HowTo',
            name: hack.title,
            description: hack.summary,
            url: absoluteUrl(path),
            inLanguage: 'en-GB',
            isAccessibleForFree: true,
            step: hack.steps.map((step, index) => ({
                '@type': 'HowToStep',
                position: index + 1,
                name: `Step ${index + 1}`,
                text: step,
            })),
        })
    }

    return { '@context': 'https://schema.org', '@graph': graph }
}

export default async function EnglishTipDetailPage({ params }: PageProps) {
    const { slug } = await params
    const hack = getEnglishTipByEnSlug(slug)

    if (!hack) notFound()

    return (
        <>
            <JsonLd data={tipStructuredData(hack) as Record<string, unknown>} />
            <TipDetailClient hack={hack} locale="en" />
        </>
    )
}
