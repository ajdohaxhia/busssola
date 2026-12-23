import type { Metadata } from 'next'
import { ChecklistsPageView } from '@/components/pages/ReferenceViews'
import { buildSeoMetadata, HUB_METADATA_BUILDER } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata(HUB_METADATA_BUILDER('checklist', 'en'))

export default function EnglishChecklistsPage() {
    return <ChecklistsPageView locale="en" />
}
