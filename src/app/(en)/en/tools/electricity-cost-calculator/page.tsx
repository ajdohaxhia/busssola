import type { Metadata } from 'next'
import { ElectricityCalculatorPageView } from '@/components/pages/ToolsViews'
import { EN_ELECTRICITY_CALCULATOR } from '@/data/en/pages/tools'
import { STATIC_ROUTES } from '@/i18n/routes'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_ELECTRICITY_CALCULATOR.seoTitle,
    description: EN_ELECTRICITY_CALCULATOR.seoDescription,
    path: STATIC_ROUTES.toolElectricity.en,
    locale: 'en',
    keywords: EN_ELECTRICITY_CALCULATOR.keywords,
})

export default function EnglishElectricityCalculatorPage() {
    return <ElectricityCalculatorPageView locale="en" />
}
