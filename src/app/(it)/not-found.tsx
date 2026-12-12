import type { Metadata } from 'next'
import { NotFoundView } from '@/components/layout/NotFoundView'

export const metadata: Metadata = {
    title: 'Pagina non trovata',
    robots: { index: false, follow: true },
}

export default function ItalianNotFound() {
    return <NotFoundView locale="it" />
}
