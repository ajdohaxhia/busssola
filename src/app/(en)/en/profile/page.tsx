import type { Metadata } from 'next'
import { ProfilePageView } from '@/components/pages/ProfilePageView'
import { EN_PROFILE_PAGE } from '@/data/en/pages/profile'
import { STATIC_ROUTES } from '@/i18n/routes'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: EN_PROFILE_PAGE.seoTitle,
    description: EN_PROFILE_PAGE.seoDescription,
    path: STATIC_ROUTES.profile.en,
    locale: 'en',
    noIndex: true,
})

export default function EnglishProfilePage() {
    return <ProfilePageView locale="en" />
}
