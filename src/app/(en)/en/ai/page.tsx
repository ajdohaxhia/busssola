import type { Metadata } from 'next'
import { AiPageView } from '@/components/pages/ReferenceServerViews'
import { buildSeoMetadata, HUB_METADATA_BUILDER } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata(HUB_METADATA_BUILDER('ai', 'en'))

export default function EnglishAiPage() {
    return <AiPageView locale="en" />
}
