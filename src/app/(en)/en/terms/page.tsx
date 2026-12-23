import type { Metadata } from 'next'
import { TermsPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Terms of Use',
    description:
        'Who runs Busssola, what you can expect from the guides, how you can use the texts and who is responsible for mistakes.',
    path: STATIC_ROUTES.terms.en,
    locale: 'en',
})

export default function EnglishTermsPage() {
    return <TermsPageView locale="en" />
}
