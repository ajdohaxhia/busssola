import type { Metadata } from 'next'
import { EditorialMethodPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Editorial Method',
    description:
        'How Busssola works: official sources, checks before publishing, regular reviews and dated corrections. And how to report a mistake.',
    path: STATIC_ROUTES.editorialMethod.en,
    locale: 'en',
    keywords: ['Busssola editorial method', 'verified Italian sources', 'Busssola corrections policy', 'report a mistake Busssola'],
})

export default function EnglishEditorialMethodPage() {
    return <EditorialMethodPageView locale="en" />
}
