import { buildSeoMetadata } from '@/lib/seo'

export const metadata = buildSeoMetadata({
    title: "Cos'è Busssola",
    description: 'Busssola è il progetto gratuito e indipendente di Adelajdo Haxhiaj: guide semplici su documenti, lavoro, bonus e sicurezza online, basate su fonti ufficiali.',
    path: '/about/',
})

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
