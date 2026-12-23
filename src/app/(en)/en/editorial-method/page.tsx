import type { Metadata } from 'next'
import { EditorialMethodPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Editorial Method',
    description:
        'How Busssola works: official sources, use of artificial intelligence, checks and dated corrections. And how to report a mistake.',
    path: STATIC_ROUTES.editorialMethod.en,
    locale: 'en',
})

export default function EnglishEditorialMethodPage() {
    return <EditorialMethodPageView locale="en" />
}
