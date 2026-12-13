import type { Metadata } from 'next'
import { NetSalaryCalculatorPageView } from '@/components/pages/ToolsViews'
import { EN_NET_SALARY_TOOL } from '@/data/en/tools'
import { STATIC_ROUTES } from '@/i18n/routes'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_NET_SALARY_TOOL.seoTitle,
    description: EN_NET_SALARY_TOOL.seoDescription,
    path: STATIC_ROUTES.toolNetSalary.en,
    locale: 'en',
    keywords: [...EN_NET_SALARY_TOOL.keywords],
})

export default function EnglishNetSalaryCalculatorPage() {
    return <NetSalaryCalculatorPageView locale="en" />
}
