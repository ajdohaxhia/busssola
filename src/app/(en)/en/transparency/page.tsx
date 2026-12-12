import type { Metadata } from 'next'
import { TransparencyPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Transparency',
    description:
        'How Busssola operates: independence, no advertising, no user data collection or sale, and low-data technical sustainability.',
    path: STATIC_ROUTES.transparency.en,
    locale: 'en',
    keywords: ['Busssola transparency', 'independent civic project Italy', 'no ads no profiling'],
})

export default function EnglishTransparencyPage() {
    return <TransparencyPageView locale="en" />
}
