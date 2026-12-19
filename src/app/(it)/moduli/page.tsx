import type { Metadata } from 'next'
import Link from 'next/link'
import { Library } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { CATEGORY_IDS, CATEGORY_LABELS } from '@/lib/categories'
import { absoluteUrl, breadcrumbStructuredData } from '@/lib/seo-core'
import { buildSeoMetadata } from '@/lib/seo'
import { CatalogClient } from './CatalogClient'

export const metadata: Metadata = {
    ...buildSeoMetadata({
        title: 'Catalogo guide pratiche e procedure',
        description:
            'Guide passo-passo su SPID, CIE, ISEE, 730, NASpI, cambio residenza, bonus, truffe e sicurezza digitale. Procedure pubbliche italiane con fonti ufficiali.',
        path: '/moduli/',
    }),
    title: 'Catalogo guide pratiche e procedure',
}

export default function ModulesPage() {
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                name: 'Catalogo guide pratiche e procedure ufficiali',
                description: 'Elenco completo delle guide civiche Busssola per documenti, bonus ISEE, lavoro, fisco 730, casa e sicurezza digitale in Italia.',
                url: absoluteUrl('/moduli/'),
                inLanguage: 'it-IT',
            },
            breadcrumbStructuredData([
                { name: 'Home', path: '/' },
                { name: 'Catalogo guide', path: '/moduli/' },
            ]),
        ],
    }

    return (
        <div className="space-y-8 py-8">
            <JsonLd data={schema} />
            <Breadcrumbs items={[{ label: 'Catalogo guide', href: '/moduli/' }]} />
            <PageHeader
                badge="Catalogo"
                icon={Library}
                title="Tutte le guide pratiche"
                description="Procedure italiane, passo dopo passo, con fonti ufficiali. Cerca una pratica o scegli un argomento."
            />
            <CatalogClient />
            <nav aria-label="Sfoglia per categoria" className="space-y-3 border-t border-border pt-6">
                <p className="text-sm font-semibold text-muted">Sfoglia per categoria</p>
                <div className="flex flex-wrap gap-2">
                    {CATEGORY_IDS.map((catId) => (
                        <Link
                            key={catId}
                            href={`/moduli/categoria/${catId}/`}
                            className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-secondary hover:border-foreground/40 hover:text-foreground transition-colors"
                        >
                            {CATEGORY_LABELS[catId]}
                        </Link>
                    ))}
                </div>
            </nav>
        </div>
    )
}
