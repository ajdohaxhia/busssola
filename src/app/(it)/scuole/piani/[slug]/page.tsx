import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Clock, GraduationCap, Users } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { JsonLd } from '@/components/seo/JsonLd'
import { PrintButton } from '@/components/education/PrintButton'
import { LessonRefList } from '@/components/education/LessonRefList'
import { EDUCATION_REVIEWED_AT, SAFEGUARDING_BASE, TEACHER_PLANS, getTeacherPlan } from '@/data/education'
import { buildSeoMetadata } from '@/lib/seo'
import { absoluteUrl, breadcrumbStructuredData, SITE_URL } from '@/lib/seo-core'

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

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="space-y-4 break-inside-avoid">
            <h2 className="text-2xl font-display font-semibold text-foreground print:text-lg">{title}</h2>
            {children}
        </section>
    )
}

function Bullets({ items }: { items: string[] }) {
    return (
        <ul className="m-0 list-disc space-y-2 pl-5 text-secondary leading-relaxed">
            {items.map((x, i) => <li key={i}>{x}</li>)}
        </ul>
    )
}

export default async function TeacherPlanPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const plan = getTeacherPlan(slug)
    if (!plan) notFound()

    const path = `/scuole/piani/${plan.slug}/`
    const structured = {
                '@context': 'https://schema.org',
                '@type': 'LearningResource',
                '@id': `${absoluteUrl(path)}#piano`,
                name: plan.title,
                description: plan.summary,
                url: absoluteUrl(path),
                inLanguage: 'it-IT',
                learningResourceType: 'Lesson plan',
                educationalLevel: plan.target,
                timeRequired: `PT${plan.duration}M`,
                teaches: plan.objectives,
                audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
                isAccessibleForFree: true,
                dateModified: EDUCATION_REVIEWED_AT,
                publisher: { '@id': `${SITE_URL}/#organization` },
    }
    const breadcrumb = breadcrumbStructuredData([
        { name: 'Home', path: '/' },
        { name: 'Scuole', path: '/scuole/' },
        { name: plan.title, path },
    ])

    return (
        <Container size="md" className="py-12 space-y-12 text-left">
            <JsonLd data={structured} />
            <JsonLd data={breadcrumb} />
            <nav aria-label="Percorso" className="print:hidden">
                <Link href="/scuole/" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Tutti i materiali per docenti
                </Link>
            </nav>

            <header className="space-y-5">
                <p className="text-sm font-medium text-primary">Piano di lezione · {plan.type}</p>
                <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-tight">{plan.title}</h1>
                <p className="text-lg text-secondary leading-relaxed">{plan.summary}</p>
                <ul className="m-0 flex list-none flex-wrap gap-3 p-0 text-sm">
                    <li className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5"><Clock className="h-4 w-4 text-primary" aria-hidden="true" /> {plan.duration} minuti</li>
                    <li className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5"><GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" /> {plan.target}</li>
                    <li className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5"><Users className="h-4 w-4 text-primary" aria-hidden="true" /> Lavoro di gruppo</li>
                </ul>
                <PrintButton label="Stampa il piano" />
            </header>

            <Section title="Obiettivi di apprendimento"><Bullets items={plan.objectives} /></Section>
            <Section title="Competenze e collegamenti al curricolo"><Bullets items={plan.competences} /></Section>
            <Section title="Materiali"><Bullets items={plan.materials} /></Section>

            <Section title="Svolgimento">
                <ol className="m-0 list-none space-y-3 p-0">
                    {plan.phases.map((phase, i) => (
                        <li key={phase.name} className="flex gap-4 rounded-2xl border border-border bg-surface p-4">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground print:bg-transparent print:text-foreground print:border print:border-border">{i + 1}</span>
                            <div className="space-y-1">
                                <p className="m-0 font-semibold text-foreground">{phase.name} <span className="font-normal text-muted">· {phase.minutes} min</span></p>
                                <p className="m-0 text-secondary leading-relaxed">{phase.description}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </Section>

            <Section title={`Attività: ${plan.activity.title}`}>
                <ol className="m-0 list-decimal space-y-2 pl-5 text-secondary leading-relaxed">
                    {plan.activity.steps.map((s, i) => <li key={i}>{s}</li>)}
                </ol>
            </Section>

            <Section title="Domande per la discussione"><Bullets items={plan.discussion} /></Section>
            <Section title="Verifica e valutazione"><Bullets items={plan.assessment} /></Section>
            <Section title="Inclusione, BES e DSA"><Bullets items={plan.inclusion} /></Section>

            <section className="space-y-4 rounded-2xl border-2 border-sos-border bg-sos-bg p-6 break-inside-avoid">
                <h2 className="text-2xl font-display font-semibold text-foreground print:text-lg">Se uno studente si confida</h2>
                <Bullets items={[...plan.safeguarding, ...SAFEGUARDING_BASE]} />
            </section>

            <Section title="Messaggio per le famiglie">
                <blockquote className="m-0 rounded-2xl border-l-4 border-primary bg-surface p-5 text-foreground leading-relaxed">{plan.parentMessage}</blockquote>
                <p className="text-sm text-muted">
                    Puoi copiarlo nel registro elettronico. Per approfondire, le famiglie trovano la{' '}
                    <Link href="/scuole/genitori/" className="font-semibold text-primary hover:underline">guida per genitori</Link>.
                </p>
            </Section>

            <Section title="Lezioni di Busssola da proiettare o assegnare">
                <LessonRefList refs={plan.lessons} />
                <p className="text-sm text-muted">
                    Modulo completo:{' '}
                    <Link href={plan.moduleLink} className="font-semibold text-primary hover:underline">apri il modulo</Link>.
                </p>
            </Section>

            <Section title="Per approfondire"><Bullets items={plan.extensions} /></Section>

            <footer className="border-t border-border pt-6 text-sm text-muted">
                Materiale gratuito di Busssola, liberamente utilizzabile in classe. Ultima revisione: 6 dicembre 2026.
                Le indicazioni non sostituiscono il regolamento d’istituto, il protocollo antibullismo della scuola né il parere di professionisti.
            </footer>
        </Container>
    )
}
