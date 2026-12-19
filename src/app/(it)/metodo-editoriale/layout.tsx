import { buildSeoMetadata } from '@/lib/seo'

export const metadata = buildSeoMetadata({
    title: 'Metodo editoriale',
    description: 'Come lavora Busssola: fonti ufficiali, controlli prima di pubblicare, revisioni periodiche e correzioni dichiarate con la data. E come segnalare un errore.',
    path: '/metodo-editoriale/',
    keywords: ['metodo editoriale Busssola', 'fonti ufficiali Busssola', 'come correggiamo gli errori', 'segnalare un errore Busssola'],
})

export default function MetodoEditorialeLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
