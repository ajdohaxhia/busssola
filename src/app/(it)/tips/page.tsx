import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl, breadcrumbStructuredData } from '@/lib/seo-core'
import { LIFE_HACKS } from '@/data/life-hacks'
import { tipCards } from '@/lib/tipCards'
import { TipsCatalogClient } from './TipsCatalogClient'

export default function TipsPage() {
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                name: 'Life hacks civici: scorciatoie legali e trucchi pratici',
                description: 'Consigli pratici e scorciatoie legali per risparmiare tempo ed evitare errori con PA, documenti, bollette e sicurezza digitale.',
                url: absoluteUrl('/tips/'),
                inLanguage: 'it-IT',
            },
            breadcrumbStructuredData([
                { name: 'Home', path: '/' },
                { name: 'Life hacks civici', path: '/tips/' },
            ]),
        ],
    }

    return (
        <>
            <JsonLd data={schema} />
            <TipsCatalogClient tips={tipCards(LIFE_HACKS)} />
        </>
    )
}
