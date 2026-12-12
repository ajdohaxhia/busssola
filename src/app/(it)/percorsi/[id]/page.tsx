import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LEARNING_PATHS } from '@/data/paths'
import { learningPathMetadata } from '@/lib/seo'
import { PathDetailPageView } from '@/components/pages/PathsViews'

export function generateStaticParams() {
    return LEARNING_PATHS.map((path) => ({
        id: path.id,
    }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params

    return (
        learningPathMetadata(id) ?? {
            title: 'Percorso non trovato',
            robots: { index: false, follow: false },
        }
    )
}

export default async function PathDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const path = LEARNING_PATHS.find((p) => p.id === id)

    if (!path) {
        notFound()
    }

    return <PathDetailPageView path={path} locale="it" />
}
