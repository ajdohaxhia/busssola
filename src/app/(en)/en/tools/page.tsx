import type { Metadata } from 'next'
import { ToolsDirectoryPageView } from '@/components/pages/ToolsViews'
import { buildSeoMetadata, HUB_METADATA_BUILDER } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata(HUB_METADATA_BUILDER('tool', 'en'))

export default function EnglishToolsDirectoryPage() {
    return <ToolsDirectoryPageView locale="en" />
}
