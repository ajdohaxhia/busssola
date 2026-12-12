import type { Metadata } from 'next'
import { TermsPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Terms of Use',
    description:
        'Terms of use for Busssola: educational nature of civic content, personal and classroom use, and emergency disclaimers.',
    path: STATIC_ROUTES.terms.en,
    locale: 'en',
    keywords: ['Busssola terms of use', 'Italian civic guide disclaimers', 'courtesy translation terms'],
})

export default function EnglishTermsPage() {
    return <TermsPageView locale="en" />
}
