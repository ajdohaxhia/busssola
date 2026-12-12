import { buildSeoMetadata, SITE_NAME } from '@/lib/seo'

const meta = buildSeoMetadata({
    title: 'Percorsi guidati per ogni situazione',
    description: 'Sequenze di guide per situazioni reali: primi documenti, perdita del lavoro, sicurezza account, famiglie e chi arriva in Italia.',
    path: '/percorsi/',
    keywords: ['percorso SPID CIE', 'guide per chi perde il lavoro', 'percorso genitori', 'orientamento civico'],
})

export const metadata = {
    ...meta,
    title: {
        default: 'Percorsi guidati per ogni situazione',
        template: `%s | ${SITE_NAME}`,
    },
}

export default function PercorsiLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
