import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { EDUCATION_REVIEWED_AT, getTeacherPlan } from '@/data/education'
import { EN_TEACHER_PLANS } from '@/data/en/pages/pathsAndSchools'
import {
    getPublishedEnTeacherPlanSlugs,
    getTeacherPlanEnSlug,
    getTeacherPlanSlugByEnSlug,
    STATIC_ROUTES,
} from '@/i18n/routes'
import { buildSeoMetadata } from '@/lib/seo'
import { TeacherPlanPageView } from '@/components/pages/SchoolsViews'

type Params = Promise<{ slug: string }>

export const dynamicParams = false

export function generateStaticParams() {
    return getPublishedEnTeacherPlanSlugs()
        .map((itSlug) => getTeacherPlanEnSlug(itSlug))
        .filter((slug): slug is string => Boolean(slug))
        .map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug } = await params
    const itSlug = getTeacherPlanSlugByEnSlug(slug)
    const plan = itSlug ? getTeacherPlan(itSlug) : undefined
    const enPlan = itSlug ? EN_TEACHER_PLANS[itSlug] : undefined
    if (!plan || !enPlan) {
        return { title: 'Lesson plan not found', robots: { index: false, follow: true } }
    }

    return buildSeoMetadata({
        title: `${enPlan.title}: lesson plan for teachers`,
        description: `${enPlan.summary} Learning objectives, timed steps, activities, assessment and parent note. Free and printable.`,
        path: `${STATIC_ROUTES.schools.en}lesson-plans/${slug}/`,
        locale: 'en',
        keywords: ['lesson plan', 'digital civic education Italy', 'teacher resources', enPlan.title.toLowerCase()],
        type: 'article',
        modifiedTime: EDUCATION_REVIEWED_AT,
        section: 'Schools',
    })
}

export default async function EnglishTeacherPlanPage({ params }: { params: Params }) {
    const { slug } = await params
    const itSlug = getTeacherPlanSlugByEnSlug(slug)
    const plan = itSlug ? getTeacherPlan(itSlug) : undefined
    if (!plan) notFound()

    return <TeacherPlanPageView plan={plan} locale="en" />
}
