import type { Metadata } from 'next'
import { HomePageView } from '@/components/pages/HomePageView'
import { buildSeoMetadata, SITE_DESCRIPTION, SITE_NAME } from '@/lib/seo'

const homeMetadataBase = buildSeoMetadata({
    title: 'Dal dubbio alla pratica ufficiale',
    description: SITE_DESCRIPTION,
    path: '/',
    keywords: [
        'come fare ISEE',
        '730 2026 precompilato',
        'secondo acconto imposte 2026',
        'rottamazione quater 2026',
        'domanda NASpI INPS',
        'cambio residenza online ANPR',
        'come richiedere SPID gratis',
        'IT-Wallet app IO',
        'CIE carta identità elettronica',
        'guida civica italia',
        'riconoscere truffe phishing',
        'riscaldamento orari e regole',
    ],
})

export const metadata: Metadata = {
    ...homeMetadataBase,
    title: {
        absolute: `${SITE_NAME} — Guide pratiche su SPID, ISEE, 730, NASpI e bonus`,
    },
}

export default function Home() {
    return <HomePageView locale="it" />
}
