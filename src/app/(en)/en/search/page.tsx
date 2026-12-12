import type { Metadata } from 'next'
import { SearchPageView } from '@/components/pages/SearchPageView'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Search Busssola in English',
    description:
        'Client-side search across all published English pages on Busssola. No queries leave your device.',
    path: STATIC_ROUTES.search.en,
    locale: 'en',
    noIndex: true,
})

export default function EnglishSearchPage() {
    return <SearchPageView locale="en" />
}
