import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CIVIC_TEMPLATES } from '@/data/templates'
import { getEnglishTemplateTranslation } from '@/data/en/templates'
import { mergeTemplateWithEnglish } from '@/data/en/types'
import {
    getPublishedEnTemplateSlugs,
    getTemplateEnSlug,
    getTemplateItSlugByEnSlug,
} from '@/i18n/routes'
import { templateMetadata, templateStructuredData } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import TemplateDetailClient from '@/app/(it)/modelli/[slug]/TemplateDetailClient'

type Params = Promise<{ slug: string }>

export const dynamicParams = false

export function generateStaticParams() {
    return getPublishedEnTemplateSlugs()
        .map((itSlug) => getTemplateEnSlug(itSlug))
        .filter((slug): slug is string => Boolean(slug))
        .map((slug) => ({ slug }))
}

function resolveTemplate(enSlug: string) {
    const itSlug = getTemplateItSlugByEnSlug(enSlug)
    if (!itSlug) return null
    const base = CIVIC_TEMPLATES.find((t) => t.slug === itSlug)
    const en = getEnglishTemplateTranslation(itSlug)
    if (!base || !en) return null
    return mergeTemplateWithEnglish(base, en)
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug } = await params
    const tpl = resolveTemplate(slug)
    if (!tpl) return { title: 'Template not found', robots: { index: false, follow: true } }
    return templateMetadata(tpl, 'en')
}

export default async function EnglishTemplatePage({ params }: { params: Params }) {
    const { slug } = await params
    const tpl = resolveTemplate(slug)
    if (!tpl) notFound()

    return (
        <>
            <JsonLd data={templateStructuredData(tpl, 'en') as Record<string, unknown>} />
            <TemplateDetailClient tpl={tpl} locale="en" />
        </>
    )
}
