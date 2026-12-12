import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LEARNING_PATHS } from '@/data/paths'
import { getPathEnSlug, getPathIdByEnSlug, getPublishedEnPathIds } from '@/i18n/routes'
import { learningPathMetadata } from '@/lib/seo'
import { PathDetailPageView } from '@/components/pages/PathsViews'

type Params = Promise<{ slug: string }>

export const dynamicParams = false

export function generateStaticParams() {
    return getPublishedEnPathIds()
        .map((id) => getPathEnSlug(id))
        .filter((slug): slug is string => Boolean(slug))
        .map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug } = await params
    const pathId = getPathIdByEnSlug(slug)
    if (!pathId) return { title: 'Pathway not found', robots: { index: false, follow: true } }
    return (
        learningPathMetadata(pathId, 'en') ?? {
            title: 'Pathway not found',
            robots: { index: false, follow: true },
        }
    )
}

export default async function EnglishPathDetailPage({ params }: { params: Params }) {
    const { slug } = await params
    const pathId = getPathIdByEnSlug(slug)
    const path = pathId ? LEARNING_PATHS.find((p) => p.id === pathId) : undefined
    if (!path) notFound()

    return <PathDetailPageView path={path} locale="en" />
}
