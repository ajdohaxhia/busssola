import type { Metadata } from 'next'
import { HomePageView } from '@/components/pages/HomePageView'
import { buildSeoMetadata, SITE_DESCRIPTION, SITE_NAME } from '@/lib/seo'

const homeMetadataBase = buildSeoMetadata({
    title: 'Dal dubbio alla pratica ufficiale',
    description: SITE_DESCRIPTION,
    path: '/',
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
