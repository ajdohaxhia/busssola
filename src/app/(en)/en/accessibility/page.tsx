import type { Metadata } from 'next'
import { AccessibilityPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Accessibility Statement',
    description:
        'Busssola’s commitment to WCAG 2.2 Level AA accessibility, keyboard navigation, high contrast and reduced motion support.',
    path: STATIC_ROUTES.accessibility.en,
    locale: 'en',
    keywords: ['Busssola accessibility', 'WCAG 2.2 AA', 'accessible Italian civic guide'],
})

export default function EnglishAccessibilityPage() {
    return <AccessibilityPageView locale="en" />
}
