import type { Metadata } from 'next'
import { HelpPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Help & Support',
    description:
        'Help using Busssola: progress saved locally in your browser, privacy, classroom use, digital SOS and support.',
    path: STATIC_ROUTES.help.en,
    locale: 'en',
    keywords: ['Busssola help centre', 'local progress privacy', 'digital safety help Italy'],
})

export default function EnglishHelpPage() {
    return <HelpPageView locale="en" />
}
