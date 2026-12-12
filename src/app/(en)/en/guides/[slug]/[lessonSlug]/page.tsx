import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getModuleById } from '@/data/modules/index'
import { getEnglishModuleTranslation } from '@/data/en/modules'
import { mergeLessonWithEnglish, mergeModuleWithEnglish } from '@/data/en/types'
import {
    getLessonEnSlug,
    getModuleIdByEnSlug,
    getPublishedEnModuleIds,
    LESSON_ROUTES,
    MODULE_EN_SLUGS,
} from '@/i18n/routes'
import { lessonMetadata, lessonStructuredData } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import LessonReaderClient from '@/components/lessons/LessonReaderClient'

type Params = Promise<{ slug: string; lessonSlug: string }>

export const dynamicParams = false

export function generateStaticParams() {
    const params: { slug: string; lessonSlug: string }[] = []
    for (const moduleId of getPublishedEnModuleIds()) {
        const modSlug = MODULE_EN_SLUGS[moduleId]?.slug
        const baseModule = getModuleById(moduleId)
        const enMod = getEnglishModuleTranslation(moduleId)
        if (!modSlug || !baseModule || !enMod) continue
        for (const lesson of baseModule.lessons) {
            const enLessonSlug = getLessonEnSlug(moduleId, lesson.id)
            if (enLessonSlug && enMod.lessons[lesson.id]) {
                params.push({ slug: modSlug, lessonSlug: enLessonSlug })
            }
        }
    }
    return params
}

function resolveEnLesson(enModuleSlug: string, enLessonSlug: string) {
    const moduleId = getModuleIdByEnSlug(enModuleSlug)
    if (!moduleId) return null
    const baseModule = getModuleById(moduleId)
    const enModule = getEnglishModuleTranslation(moduleId)
    if (!baseModule || !enModule) return null

    const index = baseModule.lessons.findIndex(
        (l) => getLessonEnSlug(moduleId, l.id) === enLessonSlug && enModule.lessons[l.id],
    )
    if (index === -1) return null

    const baseLesson = baseModule.lessons[index]
    const enLesson = enModule.lessons[baseLesson.id]
    if (!enLesson) return null

    const mergedModule = mergeModuleWithEnglish(baseModule, enModule)
    const mergedLesson = mergeLessonWithEnglish(baseLesson, enLesson)
    const publishedLessonIds = baseModule.lessons
        .filter((l) => LESSON_ROUTES[`${moduleId}/${l.id}`]?.publishedEn && enModule.lessons[l.id])
        .map((l) => l.id)

    return {
        mergedModule,
        mergedLesson,
        enLesson,
        index,
        publishedLessonIds,
    }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug, lessonSlug } = await params
    const resolved = resolveEnLesson(slug, lessonSlug)
    if (!resolved) return { title: 'Guide not found', robots: { index: false, follow: true } }
    return lessonMetadata(resolved.mergedModule, resolved.mergedLesson, 'en', {
        seoTitle: resolved.enLesson.seoTitle,
        seoDescription: resolved.enLesson.seoDescription,
    })
}

export default async function EnglishLessonPage({ params }: { params: Params }) {
    const { slug, lessonSlug } = await params
    const resolved = resolveEnLesson(slug, lessonSlug)
    if (!resolved) notFound()

    const { mergedModule, mergedLesson, index, publishedLessonIds } = resolved

    return (
        <>
            <JsonLd
                data={
                    lessonStructuredData(
                        mergedModule,
                        mergedLesson,
                        index + 1,
                        'en',
                    ) as Record<string, unknown>
                }
            />
            <LessonReaderClient
                currentModule={mergedModule}
                lessonIndex={index}
                locale="en"
                localizedLesson={mergedLesson}
                publishedLessonIds={publishedLessonIds}
            />
        </>
    )
}
