import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl, breadcrumbStructuredData } from '@/lib/seo-core'
import { buildSeoMetadata } from '@/lib/seo'
import { getItalianOnlyTips, getPublishedEnglishTips } from '@/data/en/tips'
import { TipsCatalogClient } from '@/app/(it)/tips/TipsCatalogClient'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Civic life hacks: lawful shortcuts for Italy',
    description:
        'Practical, lawful tips to save time with Italian public services, documents, bills, home and digital security, with verified official sources.',
    path: '/en/tips/',
    locale: 'en',
    keywords: ['Italy life hacks', 'Italian bureaucracy tips', 'save time public services Italy', 'digital safety tips Italy'],
})

export default function EnglishTipsPage() {
    const tips = getPublishedEnglishTips()
    const italianOnlyTips = getItalianOnlyTips()

    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                name: 'Civic life hacks: lawful shortcuts for Italy',
                description:
                    'Practical tips and lawful shortcuts to save time and avoid errors with Italian public services, documents, bills and digital security.',
                url: absoluteUrl('/en/tips/'),
                inLanguage: 'en-GB',
            },
            breadcrumbStructuredData([
                { name: 'Home', path: '/en/' },
                { name: 'Life hacks', path: '/en/tips/' },
            ]),
        ],
    }

    return (
        <>
            <JsonLd data={schema} />
            <TipsCatalogClient locale="en" tips={tips} italianOnlyTips={italianOnlyTips} />
        </>
    )
}
