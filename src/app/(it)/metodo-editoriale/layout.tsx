import { buildSeoMetadata } from '@/lib/seo'

export const metadata = buildSeoMetadata({
    title: 'Metodo editoriale',
    description: 'Come lavora Busssola: fonti ufficiali, uso dell’intelligenza artificiale, controlli, correzioni dichiarate con la data. E come segnalare un errore.',
    path: '/metodo-editoriale/',
})

export default function MetodoEditorialeLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
