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
        <div className="space-y-12 pt-8 pb-8 md:pt-12">
            <JsonLd data={{ '@context': 'https://schema.org', '@graph': schemaGraph }} />

            <PageHeader
                badge={copy.badge}
                title={label}
                description={profile.seoDescription}
            />

            {isEn && (
                <p className="rounded-lg border border-border bg-surface px-4 py-3 text-xs text-muted">
                    This is a courtesy translation. Official Italian sources prevail. Busssola is an independent civic guide
                    and does not replace public offices or professional medical, financial or legal advice.
                </p>
            )}

            {profile && (
                <section className="space-y-5 rounded-xl border border-border bg-surface p-5 md:p-6">
                    <div className="space-y-2">
                        <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                            {copy.whatYouFind(label)}
                        </h2>
                        <p className="leading-relaxed text-secondary">{profile.intro}</p>
                    </div>
                    <div className="grid grid-cols-1 gap-5 border-t border-border pt-5 md:grid-cols-2">
                        <div className="space-y-2">
                            <h3 className="text-lg font-display font-semibold text-foreground">
                                {copy.entities}
                            </h3>
                            <ul className="space-y-1.5 text-sm text-secondary">
                                {profile.entities.map((ent) => (
                                    <li key={ent} className="flex items-start gap-2">
                                        <Icons.ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                                        <span>{ent}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-lg font-display font-semibold text-foreground">
                                {copy.documents}
                            </h3>
                            <ul className="space-y-1.5 text-sm text-secondary">
                                {profile.documentsChecklist.map((doc) => (
                                    <li key={doc} className="flex items-start gap-2">
                                        <Icons.CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                        <span>{doc}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>
            )}

            <section className="space-y-5">
                <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                    {copy.modules(modules.length)}
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {modules.map((module) => {
                        const difficulty = isEn ? EN_DIFFICULTY[module.difficulty ?? 'base'] : module.difficulty
                        return (
                            <Link href={to(`/moduli/${module.id}/`)} key={module.id} className="group">
                                <Card className="flex h-full flex-col gap-4 p-5 group-hover:border-foreground/30">
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-bg text-accent">
                                            <Icons.BookOpen className="h-5 w-5" aria-hidden="true" />
                                        </span>
                                        {difficulty && (
                                            <Badge variant="muted" className="px-2.5 py-1 font-medium capitalize tracking-normal">{difficulty}</Badge>
                                        )}
                                    </div>
                                    <div className="flex-1 space-y-1.5">
                                        <h3 className="text-xl font-display font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">{moduleText(module, isEn).title}</h3>
                                        <p className="leading-relaxed text-secondary">{moduleText(module, isEn).description}</p>
                                    </div>
                                    <div className="flex items-center justify-between border-t border-border pt-4 text-sm text-muted">
                                        <span>{module.lessons.filter((l) => l.status === 'published').length} {copy.verifiedGuides}</span>
                                        <Icons.ArrowRight className="h-4 w-4 transition-colors group-hover:text-foreground" aria-hidden="true" />
                                    </div>
                                </Card>
                            </Link>
                        )
                    })}
                </div>
            </section>

            {directLessons.length > 0 && (
                <section className="space-y-5">
                    <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                        {copy.procedures}
                    </h2>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {directLessons.map((lesson) => (
                            <Link
                                key={lesson.key}
                                href={lesson.href}
                                className="group flex flex-col justify-between gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-foreground/30 md:p-5"
                            >
                                <div className="space-y-1.5">
                                    <p className="text-xs font-semibold text-accent">{lesson.moduleTitle}</p>
                                    <h3 className="text-lg font-display font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">{lesson.title}</h3>
                                    <p className="line-clamp-2 text-sm text-secondary">{lesson.summary}</p>
                                </div>
                                <span className="text-sm font-semibold text-accent">{copy.open}</span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {relatedTemplates.length > 0 && (
                <section className="space-y-5">
                    <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                        {copy.kits}
                    </h2>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {relatedTemplates.map((tpl) => (
                            <Link
                                key={tpl.slug}
                                href={to(`/modelli/${tpl.slug}/`)}
                                className="group flex flex-col gap-1.5 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-foreground/30 md:p-5"
                            >
                                <p className="text-xs font-semibold text-accent">{tpl.shortTitle} · {tpl.officialEntity}</p>
                                <h3 className="text-lg font-display font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">{tpl.title}</h3>
                                <p className="line-clamp-2 text-sm text-secondary">{tpl.summary}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {relatedTips.length > 0 && (
                <section className="space-y-5">
                    <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                        {copy.tips}
                    </h2>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {relatedTips.map((tip) => (
                            <Link
                                key={tip.slug}
                                href={to(`/tips/${tip.slug}/`)}
                                className="group space-y-1.5 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-foreground/30 md:p-5"
                            >
                                <h3 className="text-lg font-display font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">{tip.title}</h3>
                                <p className="line-clamp-2 text-sm text-secondary">{tip.summary}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {profile.faqs.length > 0 && (
                <section className="space-y-2">
                    <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                        {copy.faqs(label)}
                    </h2>
                    <div className="divide-y divide-border">
                        {profile.faqs.map((faq) => (
                            <div key={faq.q} className="space-y-1.5 py-4">
                                <h3 className="text-lg font-semibold leading-snug text-foreground">{faq.q}</h3>
                                <p className="m-0 leading-relaxed text-secondary">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {modules.length === 0 && (
                <div className="rounded-xl border border-dashed border-border bg-surface py-12 text-center">
                    <p className="text-secondary">{copy.empty}</p>
                </div>
            )}

            <footer className="flex flex-wrap justify-center gap-3 border-t border-border pt-6">
                <Button asChild variant="outline">
                    <Link href={to('/moduli/')}>{copy.backToCatalogue}</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href={to('/mappa-del-sito/')}>{copy.sitemap}</Link>
                </Button>
            </footer>
        </div>
    )
}
