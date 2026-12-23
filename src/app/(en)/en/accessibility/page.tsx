import type { Metadata } from 'next'
import { AccessibilityPageView } from '@/components/pages/LegalAndTrustViews'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Accessibility Statement',
    description:
        'Busssola’s voluntary accessibility statement: the goal is WCAG 2.2 Level AA. What we do and how to report a barrier.',
    path: STATIC_ROUTES.accessibility.en,
    locale: 'en',
})

export default function EnglishAccessibilityPage() {
    return <AccessibilityPageView locale="en" />
}
