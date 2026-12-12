import type { Metadata } from 'next'
import { SearchPageView } from '@/components/pages/SearchPageView'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Cerca in Busssola: guide, modelli, novità e strumenti',
    description:
        'Ricerca unica in tutto il sito: guide passo passo, procedure, modelli stampabili, novità verificate e strumenti interattivi. La ricerca avviene nel browser, senza inviare dati.',
    path: '/cerca/',
    noIndex: true,
})

export default function CercaPage() {
    return <SearchPageView locale="it" />
}
