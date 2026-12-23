import type { Metadata } from 'next'
import { PrivacyPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Privacy Policy',
    description:
        'Which data passes through Busssola, which technical cookies there are, what stays only on your device and how to exercise your rights.',
    path: STATIC_ROUTES.privacy.en,
    locale: 'en',
})

export default function EnglishPrivacyPage() {
    return <PrivacyPageView locale="en" />
}
