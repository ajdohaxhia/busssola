import { ALL_MODULES } from '@/data/modules/index'
import { CIVIC_TEMPLATES } from '@/data/templates'
import { LIFE_HACKS } from '@/data/life-hacks'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import {
    clusterMetadata,
    breadcrumbStructuredData,
    faqPageStructuredData,
    stripModulePrefix,
    SITE_URL,
} from '@/lib/seo'
import { absoluteUrl } from '@/lib/seo-core'
import { CATEGORY_IDS, CATEGORY_LABELS } from '@/lib/categories'
import { CATEGORY_SEO_PROFILES } from '@/lib/categorySeo'
import { JsonLd } from '@/components/seo/JsonLd'
import { CategoryID } from '@/types'
import * as Icons from 'lucide-react'
import { lessonPath } from '@/lib/lessonPath'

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

    const label = CATEGORY_LABELS[category]
    const profile = CATEGORY_SEO_PROFILES[category]
    const modules = ALL_MODULES.filter((m) => m.category === category)
    const directLessons = modules.flatMap((m) =>
        m.lessons
            .map((l, idx) => ({ moduleId: m.id, moduleTitle: stripModulePrefix(m.title), lessonNumber: idx + 1, lesson: l }))
            .filter(({ lesson }) => lesson.status === 'published' && lesson.qualityGatePassed),
    ).slice(0, 12)
    const relatedTemplates = CIVIC_TEMPLATES.filter((t) => t.category === category).slice(0, 6)
    const relatedTips = LIFE_HACKS.filter((h) => h.category === category).slice(0, 6)

    const schemaGraph = [
        {
            '@type': 'CollectionPage',
            '@id': `${absoluteUrl(`/moduli/categoria/${slug}/`)}#collection`,
            name: profile?.seoTitle ?? `${label} — Guide pratiche e procedure`,
            description: profile?.seoDescription,
            url: absoluteUrl(`/moduli/categoria/${slug}/`),
            inLanguage: 'it-IT',
            isPartOf: { '@id': `${SITE_URL}/#website` },
        },
        breadcrumbStructuredData([
            { name: 'Home', path: '/' },
            { name: 'Catalogo', path: '/moduli/' },
            { name: label, path: `/moduli/categoria/${slug}/` },
        ]),
        ...(profile?.faqs?.length
            ? [
                {
                    '@type': 'FAQPage',
                    mainEntity: faqPageStructuredData(profile.faqs).mainEntity,
                },
            ]
            : []),
    ]

    return (
        <Container size="lg" className="py-12 space-y-14">
            <JsonLd data={{ '@context': 'https://schema.org', '@graph': schemaGraph }} />

            <PageHeader
                badge="Area tematica"
                title={label}
                description={profile?.seoDescription ?? `Tutte le guide pratiche, procedure e link ufficiali relativi a ${label.toLowerCase()}.`}
            />

            {profile && (
                <section className="rounded-3xl border border-border bg-surface p-6 md:p-8 space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-xl font-display font-semibold text-foreground">
                            Cosa trovi nell&apos;area {label}
                        </h2>
                        <p className="text-secondary leading-relaxed">{profile.intro}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border/60">
                        <div className="space-y-2">
                            <h3 className="text-xs font-black uppercase tracking-widest text-primary">
                                Enti ufficiali di riferimento
                            </h3>
                            <ul className="space-y-1.5 text-sm text-secondary">
                                {profile.entities.map((ent) => (
                                    <li key={ent} className="flex items-center gap-2">
                                        <Icons.ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                                        <span>{ent}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-xs font-black uppercase tracking-widest text-primary">
                                Documenti utili da preparare
                            </h3>
                            <ul className="space-y-1.5 text-sm text-secondary">
                                {profile.documentsChecklist.map((doc) => (
                                    <li key={doc} className="flex items-center gap-2">
                                        <Icons.CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                                        <span>{doc}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>
            )}

            <section className="space-y-6">
                <h2 className="text-2xl font-display font-bold text-foreground">
                    Percorsi e moduli dell&apos;area ({modules.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {modules.map((module) => (
                        <Link href={`/moduli/${module.id}/`} key={module.id} className="group">
                            <Card className="h-full p-8 flex flex-col gap-6 transition-all border-2 border-border hover:shadow-2xl hover:border-primary/30 rounded-[2.5rem] bg-surface">
                                <div className="flex justify-between items-start">
                                    <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center border-2 border-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                        <Icons.BookOpen className="w-7 h-7" aria-hidden="true" />
                                    </div>
                                    <Badge variant="muted" className="capitalize text-[10px] font-black uppercase tracking-widest">{module.difficulty}</Badge>
                                </div>
                                <div className="flex-1 space-y-2">
                                    <h3 className="text-2xl font-display font-black text-foreground group-hover:text-primary transition-colors">{stripModulePrefix(module.title)}</h3>
                                    <p className="text-secondary leading-relaxed font-medium">{module.description}</p>
                                </div>
                                <div className="pt-6 border-t border-border/60 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-secondary/40">
                                    <span>{module.lessons.filter((l) => l.status === 'published').length} Guide verificate</span>
                                    <Icons.ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0" aria-hidden="true" />
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            </section>

            {directLessons.length > 0 && (
                <section className="space-y-5">
                    <h2 className="text-2xl font-display font-bold text-foreground">
                        Procedure pratiche e schede operative
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {directLessons.map(({ moduleId, moduleTitle, lesson }) => (
                            <Link
                                key={`${moduleId}-${lesson.id}`}
                                href={lessonPath(moduleId, lesson)}
                                className="p-5 rounded-2xl border border-border bg-surface hover:border-primary transition-all flex flex-col justify-between gap-3 group"
                            >
                                <div className="space-y-1.5">
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{moduleTitle}</p>
                                    <h3 className="font-display font-semibold text-base text-foreground group-hover:text-primary">{lesson.title}</h3>
                                    <p className="text-xs text-secondary line-clamp-2">{lesson.summary}</p>
                                </div>
                                <span className="text-xs font-semibold text-primary">Apri procedura →</span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {relatedTemplates.length > 0 && (
                <section className="space-y-5">
                    <h2 className="text-2xl font-display font-bold text-foreground">
                        Kit documentali e checklist pronte
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {relatedTemplates.map((tpl) => (
                            <Link
                                key={tpl.slug}
                                href={`/modelli/${tpl.slug}/`}
                                className="p-5 rounded-2xl border border-border bg-surface hover:border-primary transition-all flex flex-col justify-between gap-2"
                            >
                                <p className="text-xs font-semibold text-primary">{tpl.shortTitle} · {tpl.officialEntity}</p>
                                <h3 className="font-display font-semibold text-lg text-foreground">{tpl.title}</h3>
                                <p className="text-sm text-secondary line-clamp-2">{tpl.summary}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {relatedTips.length > 0 && (
                <section className="space-y-5">
                    <h2 className="text-2xl font-display font-bold text-foreground">
                        Trucchi civici collegati
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {relatedTips.map((tip) => (
                            <Link
                                key={tip.slug}
                                href={`/tips/${tip.slug}/`}
                                className="p-5 rounded-2xl border border-border bg-surface hover:border-primary transition-all space-y-2"
                            >
                                <h3 className="font-display font-semibold text-base text-foreground">{tip.title}</h3>
                                <p className="text-xs text-secondary line-clamp-2">{tip.summary}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {profile?.faqs && profile.faqs.length > 0 && (
                <section className="space-y-4">
                    <h2 className="text-2xl font-display font-bold text-foreground">
                        Domande frequenti su {label}
                    </h2>
                    <div className="grid gap-4">
                        {profile.faqs.map((faq) => (
                            <div key={faq.q} className="rounded-2xl border border-border bg-surface p-6 space-y-2">
                                <h3 className="font-display font-semibold text-lg text-foreground">{faq.q}</h3>
                                <p className="text-sm text-secondary leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {modules.length === 0 && (
                <div className="py-20 text-center bg-surface border-4 border-dashed border-border rounded-[3rem]">
                    <p className="text-secondary font-bold">Stiamo preparando nuove guide per questa categoria.</p>
                </div>
            )}

            <footer className="pt-8 flex flex-wrap justify-center gap-4">
                <Button asChild variant="outline" className="rounded-xl font-black uppercase tracking-widest h-14 px-8">
                    <Link href="/moduli/">Torna al catalogo completo</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-xl font-black uppercase tracking-widest h-14 px-8">
                    <Link href="/mappa-del-sito/">Mappa completa del sito</Link>
                </Button>
            </footer>
        </Container>
    )
}
