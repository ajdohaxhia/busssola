import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { CategoryPageView } from '@/components/pages/CategoryPageView'
import { CATEGORY_EN_SLUGS, getCategoryIdByEnSlug } from '@/i18n/routes'
import { clusterMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
    return Object.values(CATEGORY_EN_SLUGS)
        .filter((cfg) => cfg.publishedEn)
        .map((cfg) => ({ slug: cfg.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const category = getCategoryIdByEnSlug((await params).slug)
    return category ? clusterMetadata(category, 'en') : { title: 'Category not found' }
}

export default async function EnglishCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const category = getCategoryIdByEnSlug((await params).slug)
    if (!category) notFound()

    return <CategoryPageView category={category} locale="en" />
}
