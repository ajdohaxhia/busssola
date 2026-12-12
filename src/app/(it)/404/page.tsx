import type { Metadata } from 'next'
import { NotFoundView } from '@/components/layout/NotFoundView'
import { buildSeoMetadata } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata({
    title: 'Pagina non trovata',
    description: 'La pagina che stai cercando non esiste o è stata spostata su Busssola.',
    path: '/404/',
    locale: 'it',
    noIndex: true,
})

export default function Italian404Page() {
    return <NotFoundView locale="it" />
}
