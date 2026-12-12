import type { Metadata } from 'next'
import { SitemapPageView } from '@/components/pages/ReferenceServerViews'
import { EN_SITEMAP_PAGE } from '@/data/en/pages/reference'
import { STATIC_ROUTES } from '@/i18n/routes'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_SITEMAP_PAGE.seoTitle,
    description: EN_SITEMAP_PAGE.seoDescription,
    path: STATIC_ROUTES.sitemap.en,
    locale: 'en',
    keywords: EN_SITEMAP_PAGE.keywords,
})

export default function EnglishSitemapPage() {
    return <SitemapPageView locale="en" />
}
