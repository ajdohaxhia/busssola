import Link from 'next/link'
import * as Icons from 'lucide-react'
import { ALL_MODULES } from '@/data/modules/index'
import { CIVIC_TEMPLATES } from '@/data/templates'
import { LIFE_HACKS } from '@/data/life-hacks'
import { EN_CATEGORY_PROFILES } from '@/data/en/categories'
import { getEnglishModuleTranslation } from '@/data/en/modules'
import { getEnglishTemplateTranslation } from '@/data/en/templates'
import { getEnglishTip } from '@/data/en/tips'
import type { EnglishTemplateTranslation } from '@/data/en/types'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { JsonLd } from '@/components/seo/JsonLd'
import type { Locale } from '@/i18n/locales'
import { resolvePathForLocale } from '@/i18n/routes'
import { breadcrumbStructuredData, faqPageStructuredData, stripModulePrefix, SITE_URL } from '@/lib/seo'
import { absoluteUrl } from '@/lib/seo-core'
import { getCategoryLabel } from '@/lib/categories'
import { CATEGORY_SEO_PROFILES } from '@/lib/categorySeo'
import { lessonPath } from '@/lib/lessonPath'
import type { CategoryID, Module } from '@/types'

const EN_DIFFICULTY: Record<string, string> = { base: 'Basic', intermedia: 'Intermediate', avanzata: 'Advanced' }

const COPY = {
    it: {
        catalogue: 'Catalogo',
        badge: 'Area tematica',
        whatYouFind: (label: string) => `Cosa trovi nell'area ${label}`,
        entities: 'Enti ufficiali di riferimento',
        documents: 'Documenti utili da preparare',
        modules: (n: number) => `Percorsi e moduli dell'area (${n})`,
        verifiedGuides: 'Guide verificate',
        procedures: 'Procedure pratiche e schede operative',
        open: 'Apri procedura →',
        kits: 'Kit documentali e checklist pronte',
        tips: 'Trucchi civici collegati',
        faqs: (label: string) => `Domande frequenti su ${label}`,
        empty: 'Stiamo preparando nuove guide per questa categoria.',
        backToCatalogue: 'Torna al catalogo completo',
        sitemap: 'Mappa completa del sito',
    },
    en: {
        catalogue: 'Guides',
        badge: 'Topic area',
        whatYouFind: (label: string) => `What you will find in ${label}`,
        entities: 'Official bodies',
        documents: 'Documents to prepare',
        modules: (n: number) => `Guide modules in this area (${n})`,
        verifiedGuides: 'verified guides',
        procedures: 'Step-by-step procedures',
        open: 'Open procedure →',
        kits: 'Document kits and checklists',
        tips: 'Related civic tips',
        faqs: (label: string) => `Frequently asked questions: ${label}`,
        empty: 'We are preparing new guides for this category.',
        backToCatalogue: 'Back to all guides',
        sitemap: 'Full sitemap',
    },
}

function moduleText(module: Module, isEn: boolean) {
    const en = isEn ? getEnglishModuleTranslation(module.id) : undefined
    return {
        title: en?.title ?? stripModulePrefix(module.title),
        description: en?.description ?? module.description,
    }
}

function pickTemplate(en: EnglishTemplateTranslation | undefined) {
    return en ? { title: en.title, shortTitle: en.shortTitle, summary: en.summary, officialEntity: en.officialEntity } : {}
}

export function CategoryPageView({ category, locale = 'it' }: { category: CategoryID; locale?: Locale }) {
    const isEn = locale === 'en'
    const copy = COPY[locale]
    const to = (path: string) => resolvePathForLocale(path, locale).href
    const label = getCategoryLabel(category, locale)
    const profile = (isEn ? EN_CATEGORY_PROFILES : CATEGORY_SEO_PROFILES)[category]
    const pagePath = to(`/moduli/categoria/${category}/`)
    const modules = ALL_MODULES.filter((m) => m.category === category)
    const directLessons = modules.flatMap((m) =>
        m.lessons
            .filter((lesson) => lesson.status === 'published' && lesson.qualityGatePassed)
            .map((lesson) => {
                const en = isEn ? getEnglishModuleTranslation(m.id)?.lessons[lesson.id] : undefined
                return {
                    key: `${m.id}-${lesson.id}`,
                    href: to(lessonPath(m.id, lesson)),
                    moduleTitle: moduleText(m, isEn).title,
                    title: en?.title ?? lesson.title,
                    summary: en?.summary ?? lesson.summary,
                }
            }),
    ).slice(0, 12)
    const relatedTemplates = CIVIC_TEMPLATES.filter((t) => t.category === category)
        .slice(0, 6)
        .map((t) => ({ ...t, ...(isEn ? pickTemplate(getEnglishTemplateTranslation(t.slug)) : {}) }))
    const relatedTips = LIFE_HACKS.filter((h) => h.category === category)
        .slice(0, 6)
        .map((h) => {
            const en = isEn ? getEnglishTip(h.slug) : undefined
            return { slug: h.slug, title: en?.title ?? h.title, summary: en?.summary ?? h.summary }
        })

    const schemaGraph = [
        {
            '@type': 'CollectionPage',
            '@id': `${absoluteUrl(pagePath)}#collection`,
            name: profile.seoTitle,
            description: profile.seoDescription,
            url: absoluteUrl(pagePath),
            inLanguage: isEn ? 'en-GB' : 'it-IT',
            isPartOf: { '@id': `${SITE_URL}/#website` },
        },
        breadcrumbStructuredData([
            { name: 'Home', path: to('/') },
            { name: copy.catalogue, path: to('/moduli/') },
            { name: label, path: pagePath },
        ]),
        ...(profile.faqs.length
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
                badge={copy.badge}
                title={label}
                description={profile.seoDescription}
            />

            {isEn && (
                <p className="rounded-xl border border-border bg-surface p-4 text-xs text-secondary">
                    This is a courtesy translation. Official Italian sources prevail. Busssola is an independent civic guide
                    and does not replace public offices or professional medical, financial or legal advice.
                </p>
            )}

            {profile && (
                <section className="rounded-3xl border border-border bg-surface p-6 md:p-8 space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-xl font-display font-semibold text-foreground">
                            {copy.whatYouFind(label)}
                        </h2>
                        <p className="text-secondary leading-relaxed">{profile.intro}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border/60">
                        <div className="space-y-2">
                            <h3 className="text-xs font-black uppercase tracking-widest text-primary">
                                {copy.entities}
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
                                {copy.documents}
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
                    {copy.modules(modules.length)}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {modules.map((module) => (
                        <Link href={to(`/moduli/${module.id}/`)} key={module.id} className="group">
                            <Card className="h-full p-8 flex flex-col gap-6 transition-all border-2 border-border hover:shadow-2xl hover:border-primary/30 rounded-[2.5rem] bg-surface">
                                <div className="flex justify-between items-start">
                                    <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center border-2 border-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                        <Icons.BookOpen className="w-7 h-7" aria-hidden="true" />
                                    </div>
                                    <Badge variant="muted" className="capitalize text-[10px] font-black uppercase tracking-widest">{isEn ? EN_DIFFICULTY[module.difficulty ?? 'base'] : module.difficulty}</Badge>
                                </div>
                                <div className="flex-1 space-y-2">
                                    <h3 className="text-2xl font-display font-black text-foreground group-hover:text-primary transition-colors">{moduleText(module, isEn).title}</h3>
                                    <p className="text-secondary leading-relaxed font-medium">{moduleText(module, isEn).description}</p>
                                </div>
                                <div className="pt-6 border-t border-border/60 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-secondary/40">
                                    <span>{module.lessons.filter((l) => l.status === 'published').length} {copy.verifiedGuides}</span>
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
                        {copy.procedures}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {directLessons.map((lesson) => (
                            <Link
                                key={lesson.key}
                                href={lesson.href}
                                className="p-5 rounded-2xl border border-border bg-surface hover:border-primary transition-all flex flex-col justify-between gap-3 group"
                            >
                                <div className="space-y-1.5">
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{lesson.moduleTitle}</p>
                                    <h3 className="font-display font-semibold text-base text-foreground group-hover:text-primary">{lesson.title}</h3>
                                    <p className="text-xs text-secondary line-clamp-2">{lesson.summary}</p>
                                </div>
                                <span className="text-xs font-semibold text-primary">{copy.open}</span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {relatedTemplates.length > 0 && (
                <section className="space-y-5">
                    <h2 className="text-2xl font-display font-bold text-foreground">
                        {copy.kits}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {relatedTemplates.map((tpl) => (
                            <Link
                                key={tpl.slug}
                                href={to(`/modelli/${tpl.slug}/`)}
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
                        {copy.tips}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {relatedTips.map((tip) => (
                            <Link
                                key={tip.slug}
                                href={to(`/tips/${tip.slug}/`)}
                                className="p-5 rounded-2xl border border-border bg-surface hover:border-primary transition-all space-y-2"
                            >
                                <h3 className="font-display font-semibold text-base text-foreground">{tip.title}</h3>
                                <p className="text-xs text-secondary line-clamp-2">{tip.summary}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {profile.faqs.length > 0 && (
                <section className="space-y-4">
                    <h2 className="text-2xl font-display font-bold text-foreground">
                        {copy.faqs(label)}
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
                    <p className="text-secondary font-bold">{copy.empty}</p>
                </div>
            )}

            <footer className="pt-8 flex flex-wrap justify-center gap-4">
                <Button asChild variant="outline" className="rounded-xl font-black uppercase tracking-widest h-14 px-8">
                    <Link href={to('/moduli/')}>{copy.backToCatalogue}</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-xl font-black uppercase tracking-widest h-14 px-8">
                    <Link href={to('/mappa-del-sito/')}>{copy.sitemap}</Link>
                </Button>
            </footer>
        </Container>
    )
}
