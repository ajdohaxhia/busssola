import type { Metadata } from 'next'
import { SosPageView } from '@/components/pages/SosPageView'
import { buildSeoMetadata, HUB_METADATA_BUILDER } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata(HUB_METADATA_BUILDER('sos', 'en'))

export default function EnglishSosPage() {
    return <SosPageView locale="en" />
}
