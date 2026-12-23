import type { Metadata } from 'next'
import { GlossaryPageView } from '@/components/pages/ReferenceViews'
import { buildSeoMetadata, HUB_METADATA_BUILDER } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata(HUB_METADATA_BUILDER('glossario', 'en'))

export default function EnglishGlossaryPage() {
    return <GlossaryPageView locale="en" />
}
