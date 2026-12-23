import Link from 'next/link'
import { Calculator, ArrowLeft } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { AiNote } from '@/components/ui/AiNote'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildSeoMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/seo-core'
import { StipendioNettoClient } from './StipendioNettoClient'

export const metadata = buildSeoMetadata({
    title: 'Calcolo stipendio netto da RAL: simulatore IRPEF',
    description: 'Calcola gratis lo stipendio netto mensile e annuo dalla tua RAL. Simulatore con aliquote IRPEF 2026 (23%, 33%, 43%), contributi IVS 9,19%, detrazioni TUIR e taglio del cuneo fiscale.',
    path: '/tool/calcolo-stipendio-netto/',
})

export default function CalcoloStipendioNettoPage() {
    const appSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Calcolatore Stipendio Netto Busssola',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        url: absoluteUrl('/tool/calcolo-stipendio-netto/'),
        description: 'Simulatore per il calcolo dello stipendio netto annuale e mensile dalla Retribuzione Annua Lorda (RAL) secondo la normativa fiscale italiana.',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
        },
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={appSchema} />

            <div className="flex items-center gap-2 text-xs text-muted">
                <Link href="/tool" className="inline-flex items-center gap-1 hover:text-foreground">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Tutti gli strumenti
                </Link>
                <span>/</span>
                <span className="text-foreground font-medium">Calcolo Stipendio Netto</span>
            </div>

            <PageHeader
                badge="Simulatore Busta Paga"
                icon={Calculator}
                title="Calcolo Stipendio Netto da RAL"
                description="Simula in tempo reale lo stipendio netto mensile (su 12, 13 o 14 mensilità) e il reddito annuo netto partendo dalla tua RAL. Calcolo con aliquote IRPEF 2026 (23%, 33%, 43%), contributi IVS, detrazioni da lavoro dipendente e taglio del cuneo fiscale."
            >
                <AiNote />
            </PageHeader>

            <StipendioNettoClient />
        </div>
    )
}
