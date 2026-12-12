import type { Metadata } from 'next'
import { PathsDirectoryPageView } from '@/components/pages/PathsViews'
import { buildSeoMetadata, HUB_METADATA_BUILDER } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata(HUB_METADATA_BUILDER('percorsi', 'en'))

export default function EnglishPathsPage() {
    return <PathsDirectoryPageView locale="en" />
}
