import type { Metadata } from 'next'
import { ThirteenthMonthCalculatorPageView } from '@/components/pages/ToolsViews'
import { EN_THIRTEENTH_MONTH_TOOL } from '@/data/en/tools'
import { STATIC_ROUTES } from '@/i18n/routes'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_THIRTEENTH_MONTH_TOOL.seoTitle,
    description: EN_THIRTEENTH_MONTH_TOOL.seoDescription,
    path: STATIC_ROUTES.toolThirteenthMonth.en,
    locale: 'en',
    keywords: [...EN_THIRTEENTH_MONTH_TOOL.keywords],
})

export default function EnglishThirteenthMonthCalculatorPage() {
    return <ThirteenthMonthCalculatorPageView locale="en" />
}
