import type { Metadata } from 'next'
import { AboutPageView } from '@/components/pages/AboutPageView'
import { buildSeoMetadata } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

export const metadata: Metadata = buildSeoMetadata({
    title: 'About Busssola',
    description:
        'Discover Busssola, the free and independent civic platform created by Adelajdo Haxhiaj to make Italian paperwork, rights and digital safety easier to navigate.',
    path: STATIC_ROUTES.about.en,
    locale: 'en',
})

export default function EnglishAboutPage() {
    return <AboutPageView locale="en" />
}
