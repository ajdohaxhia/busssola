import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { CategoryPageView } from '@/components/pages/CategoryPageView'
import { clusterMetadata } from '@/lib/seo'
import { CATEGORY_IDS } from '@/lib/categories'
import type { CategoryID } from '@/types'

export function generateStaticParams() {
    return CATEGORY_IDS.map((id) => ({ slug: id }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params
    if (!CATEGORY_IDS.includes(slug as CategoryID)) return { title: 'Categoria non trovata' }

    return clusterMetadata(slug as CategoryID)
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const category = slug as CategoryID

    if (!CATEGORY_IDS.includes(category)) notFound()

    return <CategoryPageView category={category} />
}
