import type { Metadata } from 'next'
import { ProcedureFinderPageView } from '@/components/pages/ToolsViews'
import { EN_PROCEDURE_TOOL } from '@/data/en/tools'
import { STATIC_ROUTES } from '@/i18n/routes'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_PROCEDURE_TOOL.seoTitle,
    description: EN_PROCEDURE_TOOL.seoDescription,
    path: STATIC_ROUTES.toolProcedureFinder.en,
    locale: 'en',
    keywords: [...EN_PROCEDURE_TOOL.keywords],
})

export default function EnglishProcedureFinderPage() {
    return <ProcedureFinderPageView locale="en" />
}
