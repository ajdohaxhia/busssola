import type { Metadata } from 'next'
import { CreatorPageView } from '@/components/pages/ReferenceServerViews'
import { EN_CREATOR_PAGE } from '@/data/en/pages/reference'
import { STATIC_ROUTES } from '@/i18n/routes'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_CREATOR_PAGE.seoTitle,
    description: EN_CREATOR_PAGE.seoDescription,
    path: STATIC_ROUTES.creator.en,
    locale: 'en',
    keywords: EN_CREATOR_PAGE.keywords,
})

export default function EnglishCreatorPage() {
    return <CreatorPageView locale="en" />
}
