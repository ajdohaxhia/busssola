import type { Metadata } from 'next'
import { PrivacyPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Privacy Policy',
    description:
        'Busssola privacy policy: no user accounts, no advertising trackers, local browser storage only.',
    path: STATIC_ROUTES.privacy.en,
    locale: 'en',
    keywords: ['Busssola privacy policy', 'privacy by design', 'no tracking civic website'],
})

export default function EnglishPrivacyPage() {
    return <PrivacyPageView locale="en" />
}
