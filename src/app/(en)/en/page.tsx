import type { Metadata } from 'next'
import { HomePageView } from '@/components/pages/HomePageView'
import { buildSeoMetadata, SITE_DESCRIPTION_EN, SITE_NAME } from '@/lib/seo'
import { STATIC_ROUTES } from '@/i18n/routes'

const homeEnMetadataBase = buildSeoMetadata({
    title: 'From uncertainty to official procedure',
    description: SITE_DESCRIPTION_EN,
    path: STATIC_ROUTES.home.en,
    locale: 'en',
    keywords: [
        'Italy bureaucracy in English',
        'Italian civic guide',
        'SPID CIE Italy English',
        'ISEE 730 NASpI Italy',
        'Italy emergency 112 1522',
        'living in Italy paperwork',
    ],
})

export const metadata: Metadata = {
    ...homeEnMetadataBase,
    title: {
        absolute: `${SITE_NAME} — Practical guides to Italian documents, rights & digital safety`,
    },
}

export default function EnglishHomePage() {
    return <HomePageView locale="en" />
}
