import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getModuleById } from '@/data/modules/index'
import { CIVIC_TEMPLATES } from '@/data/templates'
import { getEnglishModuleTranslation } from '@/data/en/modules'
import { getEnglishTemplateTranslation } from '@/data/en/templates'
import { mergeModuleWithEnglish } from '@/data/en/types'
import {
    getModuleIdByEnSlug,
    getPublishedEnModuleIds,
    LESSON_ROUTES,
    MODULE_EN_SLUGS,
    TEMPLATE_ROUTES,
} from '@/i18n/routes'
import { moduleMetadata, moduleStructuredData } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import ModuleDetailClient from '@/components/modules/ModuleDetailClient'

type Params = Promise<{ slug: string }>

export const dynamicParams = false

export function generateStaticParams() {
    return getPublishedEnModuleIds()
        .map((id) => ({ slug: MODULE_EN_SLUGS[id]?.slug }))
        .filter((p): p is { slug: string } => Boolean(p.slug))
}

function resolveEnModule(enSlug: string) {
    const moduleId = getModuleIdByEnSlug(enSlug)
    if (!moduleId) return null
    const baseModule = getModuleById(moduleId)
    const enTranslation = getEnglishModuleTranslation(moduleId)
    if (!baseModule || !enTranslation) return null

    const mergedModule = mergeModuleWithEnglish(baseModule, enTranslation)
    const publishedEnLessonIds = baseModule.lessons
        .filter((l) => LESSON_ROUTES[`${moduleId}/${l.id}`]?.publishedEn && enTranslation.lessons[l.id])
        .map((l) => l.id)

    const relatedTemplates = (enTranslation.relatedTemplateSlugs ?? [])
        .map((tplSlug) => {
            const baseTpl = CIVIC_TEMPLATES.find((t) => t.slug === tplSlug)
            const enTpl = getEnglishTemplateTranslation(tplSlug)
            if (!baseTpl || !enTpl || !TEMPLATE_ROUTES[tplSlug]?.publishedEn) return null
            return {
                slug: tplSlug,
                shortTitle: enTpl.shortTitle,
                title: enTpl.title,
                summary: enTpl.summary,
                estimatedMinutes: baseTpl.estimatedMinutes,
            }
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x))

    return {
        baseModule,
        mergedModule,
        enTranslation,
        publishedEnLessonIds,
        relatedTemplates,
    }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug } = await params
    const resolved = resolveEnModule(slug)
    if (!resolved) return { title: 'Module not found', robots: { index: false, follow: true } }
    return moduleMetadata(resolved.mergedModule, 'en', {
        seoTitle: resolved.enTranslation.seoTitle,
        seoDescription: resolved.enTranslation.seoDescription,
    })
}

export default async function EnglishModulePage({ params }: { params: Params }) {
    const { slug } = await params
    const resolved = resolveEnModule(slug)
    if (!resolved) notFound()

    const { mergedModule, enTranslation, publishedEnLessonIds, relatedTemplates } = resolved
    const publishedTitles = mergedModule.lessons
        .filter((l) => publishedEnLessonIds.includes(l.id))
        .map((l) => enTranslation.lessons[l.id]?.title ?? l.title)

    return (
        <>
            <JsonLd data={moduleStructuredData(mergedModule, 'en', publishedTitles)} />
            <ModuleDetailClient
                currentModule={mergedModule}
                locale="en"
                enTranslation={enTranslation}
                publishedEnLessonIds={publishedEnLessonIds}
                relatedTemplates={relatedTemplates}
            />
        </>
    )
}
