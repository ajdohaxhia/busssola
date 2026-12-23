import { buildSeoMetadata } from '@/lib/seo'

export const metadata = buildSeoMetadata({
    title: 'Trasparenza',
    description: 'Chi porta avanti Busssola e chi la finanzia: nessuna azienda, nessuna pubblicità, nessuna vendita di dati. E perché non è un ente pubblico.',
    path: '/trasparenza/',
})

export default function TrasparenzaLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
