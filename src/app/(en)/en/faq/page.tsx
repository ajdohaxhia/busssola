import type { Metadata } from 'next'
import { FaqPageView } from '@/components/pages/ReferenceServerViews'
import { EN_FAQ_PAGE } from '@/data/en/pages/reference'
import { STATIC_ROUTES } from '@/i18n/routes'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_FAQ_PAGE.seoTitle,
    description: EN_FAQ_PAGE.seoDescription,
    path: STATIC_ROUTES.faq.en,
    locale: 'en',
    keywords: EN_FAQ_PAGE.keywords,
})

export default function EnglishFaqPage() {
    return <FaqPageView locale="en" />
}
