import type { Metadata } from 'next'
import { SourcesPageView } from '@/components/pages/ReferenceClientViews'
import { buildSeoMetadata, HUB_METADATA_BUILDER } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata(HUB_METADATA_BUILDER('fonti', 'en'))

export default function EnglishSourcesPage() {
    return <SourcesPageView locale="en" />
}
