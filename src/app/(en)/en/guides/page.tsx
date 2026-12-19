import type { Metadata } from 'next'
import { FileText, Library } from 'lucide-react'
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
import { CATEGORY_IDS, getCategoryLabel } from '@/lib/categories'
import { buildSeoMetadata, HUB_METADATA_BUILDER, breadcrumbStructuredData, absoluteUrl } from '@/lib/seo'
import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ModuleCatalog } from '@/components/modules/ModuleCatalog'
import { groupModulesByTopic } from '@/data/topics'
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
                category: base.category,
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

            <ModuleCatalog
                locale="en"
                jumpLabel="Jump to a topic"
                groups={groupModulesByTopic(
                    translatedModules.map((mod) => ({
                        id: mod.id,
                        category: mod.category,
                        href: `/moduli/${mod.id}/`,
                        title: mod.title,
                        description: mod.description,
                        meta: `${mod.publishedLessonsCount}/${mod.totalLessonsCount} in English`,
                    })),
                )}
            />

            {translatedTemplates.length > 0 && (
                <section aria-labelledby="kit-in-inglese" className="space-y-3">
                    <h2 id="kit-in-inglese" className="flex items-center gap-2.5 text-xl md:text-2xl font-display font-semibold tracking-tight">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-bg text-accent">
                            <FileText className="h-4 w-4" aria-hidden="true" />
                        </span>
                        Linked Document Kits in English
                    </h2>
                    <ul className="grid border-t border-border md:grid-cols-2 md:gap-x-8">
                        {translatedTemplates.map((tpl) => (
                            <li key={tpl.slug} className="border-b border-border">
                                <LocalizedLink href={`/modelli/${tpl.slug}/`} locale="en" className="group flex items-start justify-between gap-4 py-3.5">
                                    <span className="min-w-0">
                                        <span className="block font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">
                                            {tpl.title}
                                        </span>
                                        <span className="mt-0.5 block text-sm text-secondary line-clamp-2">{tpl.summary}</span>
                                    </span>
                                    <span className="shrink-0 pt-0.5 text-xs text-muted">{tpl.estimatedMinutes} min</span>
                                </LocalizedLink>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <nav aria-label="Browse by category" className="space-y-3 border-t border-border pt-6">
                <p className="text-sm font-semibold text-muted">Browse by category</p>
                <div className="flex flex-wrap gap-2">
                    {CATEGORY_IDS.map((id) => (
                        <LocalizedLink
                            key={id}
                            href={`/moduli/categoria/${id}/`}
                            locale="en"
                            className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-secondary hover:border-foreground/40 hover:text-foreground transition-colors"
                        >
                            {getCategoryLabel(id, 'en')}
                        </LocalizedLink>
                    ))}
                </div>
            </nav>
        </div>
    )
}
