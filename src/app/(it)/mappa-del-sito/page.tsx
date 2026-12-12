import type { Metadata } from 'next'
import { SitemapPageView } from '@/components/pages/ReferenceServerViews'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Mappa del sito: tutte le guide, i modelli e le novità',
    description:
        'Indice completo di Busssola: tutte le guide per categoria, i modelli stampabili, i trucchi civici, le novità verificate e gli strumenti interattivi, in un’unica pagina.',
    path: '/mappa-del-sito/',
    keywords: ['mappa del sito', 'indice completo', 'tutte le guide', 'archivio busssola'],
})

export default function MappaDelSitoPage() {
    return <SitemapPageView locale="it" />
}
