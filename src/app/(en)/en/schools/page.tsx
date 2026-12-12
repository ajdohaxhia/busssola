import type { Metadata } from 'next'
import { SchoolsHubPageView } from '@/components/pages/SchoolsViews'
import { buildSeoMetadata, HUB_METADATA_BUILDER } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata(HUB_METADATA_BUILDER('scuole', 'en'))

export default function EnglishSchoolsPage() {
    return <SchoolsHubPageView locale="en" />
}
