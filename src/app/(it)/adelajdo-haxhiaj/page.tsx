import type { Metadata } from 'next'
import { CreatorPageView } from '@/components/pages/ReferenceServerViews'
import { buildSeoMetadata, CREATOR_NAME, SITE_NAME } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: `${CREATOR_NAME}, creatore di ${SITE_NAME}`,
    description: `${CREATOR_NAME} è il creatore di ${SITE_NAME}, piattaforma gratuita di educazione civica digitale per sicurezza online, privacy, cyberbullismo, truffe e benessere digitale.`,
    path: '/adelajdo-haxhiaj/',
    keywords: [
        CREATOR_NAME,
        `${CREATOR_NAME} Busssola`,
        `chi è ${CREATOR_NAME}`,
        `creatore ${SITE_NAME}`,
        'Adelajdo Haxhiaj sicurezza online',
        'Adelajdo Haxhiaj educazione digitale',
    ],
})

export default function AdelajdoHaxhiajPage() {
    return <CreatorPageView locale="it" />
}
