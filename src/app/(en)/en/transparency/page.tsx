import type { Metadata } from 'next'
import { TransparencyPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Transparency',
    description:
        'Who runs Busssola and who funds it: no companies, no advertising, no sale of data. And why it is not a public body.',
    path: STATIC_ROUTES.transparency.en,
    locale: 'en',
})

export default function EnglishTransparencyPage() {
    return <TransparencyPageView locale="en" />
}
