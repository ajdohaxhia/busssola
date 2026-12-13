import type { Metadata } from 'next'
import { BenefitsFinderPageView } from '@/components/pages/ToolsViews'
import { EN_BENEFITS_TOOL } from '@/data/en/tools'
import { STATIC_ROUTES } from '@/i18n/routes'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_BENEFITS_TOOL.seoTitle,
    description: EN_BENEFITS_TOOL.seoDescription,
    path: STATIC_ROUTES.toolBenefitsFinder.en,
    locale: 'en',
    keywords: [...EN_BENEFITS_TOOL.keywords],
})

export default function EnglishBenefitsFinderPage() {
    return <BenefitsFinderPageView locale="en" />
}
