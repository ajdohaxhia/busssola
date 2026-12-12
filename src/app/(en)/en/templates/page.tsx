import type { Metadata } from 'next'
import { CIVIC_TEMPLATES } from '@/data/templates'
import { getEnglishTemplateTranslation } from '@/data/en/templates'
import { getPublishedEnTemplateSlugs, STATIC_ROUTES, TEMPLATE_ROUTES } from '@/i18n/routes'
import { absoluteUrl, breadcrumbStructuredData, buildSeoMetadata, HUB_METADATA_BUILDER } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import {
    EnglishTemplatesCatalogClient,
    type EnglishTemplateCatalogItem,
} from '@/components/templates/EnglishTemplatesCatalogClient'

export const metadata: Metadata = buildSeoMetadata(HUB_METADATA_BUILDER('modelli', 'en'))

export default function EnglishTemplatesCatalogPage() {
    const items: EnglishTemplateCatalogItem[] = getPublishedEnTemplateSlugs()
        .map((itSlug) => {
            const base = CIVIC_TEMPLATES.find((t) => t.slug === itSlug)
            const en = getEnglishTemplateTranslation(itSlug)
            const route = TEMPLATE_ROUTES[itSlug]
            if (!base || !en || !route?.publishedEn) return null
            return {
                slug: base.slug,
                enPath: route.enPath,
                title: en.title,
                shortTitle: en.shortTitle,
                summary: en.summary,
                category: base.category,
                estimatedMinutes: base.estimatedMinutes,
                officialEntity: en.officialEntity,
            }
        })
        .filter((x): x is EnglishTemplateCatalogItem => Boolean(x))

    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                name: 'Document Preparation Kits — Busssola',
                description:
                    'Verified English courtesy preparation kits and checklists for Italian public procedures (SPID, CIE, residence, permit kits, PEC and pagoPA).',
                url: absoluteUrl(STATIC_ROUTES.templates.en),
                inLanguage: 'en-GB',
            },
            breadcrumbStructuredData([
                { name: 'Home', path: STATIC_ROUTES.home.en },
                { name: 'Templates', path: STATIC_ROUTES.templates.en },
            ]),
        ],
    }

    return (
        <>
            <JsonLd data={schema} />
            <EnglishTemplatesCatalogClient items={items} totalItalianTemplates={CIVIC_TEMPLATES.length} />
        </>
    )
}
