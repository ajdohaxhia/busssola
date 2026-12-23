import { sectionMetadata } from '@/lib/seo'

export const metadata = sectionMetadata({
    title: 'Percorsi guidati per ogni situazione',
    description: 'Sequenze di guide per situazioni reali: primi documenti, perdita del lavoro, sicurezza account, famiglie e chi arriva in Italia.',
    path: '/percorsi/',
})

export default function PercorsiLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
