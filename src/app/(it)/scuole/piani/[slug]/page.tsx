import { notFound } from 'next/navigation'
import { EDUCATION_REVIEWED_AT, TEACHER_PLANS, getTeacherPlan } from '@/data/education'
import { buildSeoMetadata } from '@/lib/seo'
import { TeacherPlanPageView } from '@/components/pages/SchoolsViews'

export function generateStaticParams() {
    return TEACHER_PLANS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const plan = getTeacherPlan(slug)
    if (!plan) return {}
    const title = `${plan.title}: piano di lezione per docenti`
    const metadata = buildSeoMetadata({
        title,
        description: `${plan.summary} Obiettivi, fasi con tempi, attività, verifica e messaggio per le famiglie. Gratuito e stampabile.`,
        path: `/scuole/piani/${plan.slug}/`,
        keywords: ['piano di lezione', 'educazione civica digitale', 'materiali docenti', plan.title.toLowerCase()],
        type: 'article',
        modifiedTime: EDUCATION_REVIEWED_AT,
        section: 'Scuole',
    })
    // Il layout di /scuole fissa un titolo proprio: qui il brand va aggiunto esplicitamente.
    return { ...metadata, title: { absolute: `${title} | Busssola` } }
}

export default async function TeacherPlanPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const plan = getTeacherPlan(slug)
    if (!plan) notFound()

    return <TeacherPlanPageView plan={plan} locale="it" />
}
