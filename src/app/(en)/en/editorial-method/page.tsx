import type { Metadata } from 'next'
import { EditorialMethodPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Editorial Method',
    description:
        'How we build Busssola content: technical accuracy, emotional safety, three-step review process and periodic updates.',
    path: STATIC_ROUTES.editorialMethod.en,
    locale: 'en',
    keywords: ['Busssola editorial method', 'verified Italian sources', 'plain language bureaucracy'],
})

export default function EnglishEditorialMethodPage() {
    return <EditorialMethodPageView locale="en" />
}
