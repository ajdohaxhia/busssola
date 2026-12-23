import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/seo/JsonLd'
import { newsMetadata, newsStructuredData } from '@/lib/seo'
import { getEnglishNewsByEnSlug, getPublishedEnglishNews } from '@/data/en/news'
import { NewsDetail } from '@/components/news/NewsDetail'

interface PageProps {
    params: Promise<{ slug: string }>
}

export function generateStaticParams() {
    return getPublishedEnglishNews().map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params
    const item = getEnglishNewsByEnSlug(slug)
    if (!item) return { title: 'Update not found' }
    return newsMetadata(item, 'en')
}

export default async function EnglishNewsDetailPage({ params }: PageProps) {
    const { slug } = await params
    const item = getEnglishNewsByEnSlug(slug)
    if (!item) notFound()
    return (
        <>
            <JsonLd data={newsStructuredData(item, 'en') as Record<string, unknown>} />
            <NewsDetail item={item} locale="en" />
        </>
    )
}
