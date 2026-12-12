import type { Metadata } from 'next'
import { ArrowRight, BookOpen, FileText, Library } from 'lucide-react'
import { ALL_MODULES } from '@/data/modules/index'
import { CIVIC_TEMPLATES } from '@/data/templates'
import { getEnglishModuleTranslation } from '@/data/en/modules'
import { getEnglishTemplateTranslation } from '@/data/en/templates'
import {
    getPublishedEnModuleIds,
    getPublishedEnTemplateSlugs,
    LESSON_ROUTES,
    MODULE_EN_SLUGS,
    STATIC_ROUTES,
    TEMPLATE_ROUTES,
} from '@/i18n/routes'
import { buildSeoMetadata, HUB_METADATA_BUILDER, breadcrumbStructuredData, absoluteUrl } from '@/lib/seo'
import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { JsonLd } from '@/components/seo/JsonLd'
import { LocalizedLink } from '@/components/ui/LocalizedLink'

export const metadata: Metadata = buildSeoMetadata(HUB_METADATA_BUILDER('moduli', 'en'))

export default function EnglishGuidesCatalogPage() {
    const publishedModuleIds = getPublishedEnModuleIds()
    const translatedModules = publishedModuleIds
        .map((id) => {
            const base = ALL_MODULES.find((m) => m.id === id)
            const en = getEnglishModuleTranslation(id)
            const cfg = MODULE_EN_SLUGS[id]
            if (!base || !en || !cfg?.publishedEn) return null
            const publishedLessonsCount = base.lessons.filter(
                (l) => LESSON_ROUTES[`${id}/${l.id}`]?.publishedEn,
            ).length
            return {
                id,
                enPath: `/en/guides/${cfg.slug}/`,
                title: en.title,
                description: en.description,
                mainEntity: en.mainEntity ?? base.mainEntity,
                publishedLessonsCount,
                totalLessonsCount: base.lessons.length,
            }
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x))

    const translatedTemplates = getPublishedEnTemplateSlugs()
        .map((slug) => {
            const base = CIVIC_TEMPLATES.find((t) => t.slug === slug)
            const en = getEnglishTemplateTranslation(slug)
            const route = TEMPLATE_ROUTES[slug]
            if (!base || !en || !route?.publishedEn) return null
            return {
                slug,
                enPath: route.enPath,
                title: en.title,
                shortTitle: en.shortTitle,
                summary: en.summary,
                estimatedMinutes: base.estimatedMinutes,
            }
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x))

    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                name: 'Practical Guides Catalogue — Italy in English',
                description:
                    'Translated practical civic guides to Italian public procedures, identity documents and official services.',
                url: absoluteUrl(STATIC_ROUTES.guides.en),
                inLanguage: 'en-GB',
            },
            breadcrumbStructuredData([
                { name: 'Home', path: STATIC_ROUTES.home.en },
                { name: 'Guides', path: STATIC_ROUTES.guides.en },
            ]),
        ],
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={schema} />
            <Breadcrumbs items={[{ label: 'Guides', href: STATIC_ROUTES.guides.en }]} />

            <PageHeader
                badge="English Guides"
                icon={Library}
                title="Practical Guides to Italy in English"
                description="Verified, step-by-step courtesy translations of Italian public-administration guides. Only modules whose contents have been checked against official Italian sources appear here."
            />

            <div className="rounded-xl border border-border bg-surface p-4 text-xs text-secondary space-y-1">
                <p className="font-semibold text-foreground">
                    This is a courtesy translation. The official Italian sources prevail.
                </p>
                <p>
                    Busssola is an independent civic guide and does not replace official Italian Public Administration desks or professional legal assistance.
                </p>
            </div>

            <section className="space-y-4">
                <h2 className="text-2xl font-display font-semibold">Translated Modules</h2>
                <div className="grid md:grid-cols-2 gap-4">
                    {translatedModules.map((mod) => (
                        <LocalizedLink key={mod.id} href={`/moduli/${mod.id}/`} locale="en">
                            <Card className="h-full p-6 space-y-3 hover:border-primary transition-all">
                                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-primary">
                                    <span className="inline-flex items-center gap-1.5">
                                        <BookOpen className="w-4 h-4" aria-hidden="true" />
                                        {mod.mainEntity}
                                    </span>
                                    <span>
                                        {mod.publishedLessonsCount} / {mod.totalLessonsCount} in EN
                                    </span>
                                </div>
                                <h3 className="text-xl font-display font-semibold text-foreground">{mod.title}</h3>
                                <p className="text-sm text-secondary">{mod.description}</p>
                                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary pt-1">
                                    Open module <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </span>
                            </Card>
                        </LocalizedLink>
                    ))}
                </div>
            </section>

            {translatedTemplates.length > 0 && (
                <section className="space-y-4 pt-4 border-t border-border">
                    <h2 className="text-2xl font-display font-semibold">Linked Document Kits in English</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {translatedTemplates.map((tpl) => (
                            <LocalizedLink key={tpl.slug} href={`/modelli/${tpl.slug}/`} locale="en">
                                <Card className="h-full p-6 space-y-2 hover:border-primary transition-all">
                                    <p className="text-xs font-semibold text-primary inline-flex items-center gap-1.5">
                                        <FileText className="w-4 h-4" aria-hidden="true" />
                                        {tpl.shortTitle} · {tpl.estimatedMinutes} min
                                    </p>
                                    <h3 className="text-lg font-display font-semibold text-foreground">{tpl.title}</h3>
                                    <p className="text-sm text-secondary">{tpl.summary}</p>
                                </Card>
                            </LocalizedLink>
                        ))}
                    </div>
                </section>
            )}

            <section className="rounded-2xl border border-border bg-surface p-6 space-y-3">
                <h2 className="text-xl font-display font-semibold">Full Italian Catalogue</h2>
                <p className="text-sm text-secondary">
                    More Italian guides (covering healthcare, housing contracts, work, taxes, benefits and scams) are currently published in Italian and are being translated progressively after official source checks.
                </p>
                <a
                    href={STATIC_ROUTES.guides.it}
                    data-it-only="true"
                    hrefLang="it"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                    Browse full Italian catalogue (IT) <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
            </section>
        </div>
    )
}
