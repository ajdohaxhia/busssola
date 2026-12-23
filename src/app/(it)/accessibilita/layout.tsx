import { buildSeoMetadata } from '@/lib/seo'

export const metadata = buildSeoMetadata({
    title: 'Accessibilità',
    description: 'Dichiarazione volontaria di accessibilità di Busssola: l’obiettivo è il livello AA delle WCAG 2.2. Cosa facciamo e come segnalare un ostacolo.',
    path: '/accessibilita/',
})

export default function AccessibilitaLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
