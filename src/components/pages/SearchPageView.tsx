import Link from 'next/link'
import { Search } from 'lucide-react'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { PageHeader } from '@/components/ui/PageHeader'
import { SiteSearchClient } from '@/components/search/SiteSearchClient'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import type { Locale } from '@/i18n/locales'
import { EN_TRUST_PAGES } from '@/data/en/pages/trust'

const IT_MACRO_AREAS = [
    { label: 'Documenti e identità', href: '/moduli/categoria/documenti' },
    { label: 'Lavoro e pensione', href: '/moduli/categoria/lavoro' },
    { label: 'Casa, utenze e residenza', href: '/moduli/categoria/casa' },
    { label: 'Bonus e ISEE', href: '/moduli/categoria/bonus' },
    { label: 'Fisco, 730 e pagamenti', href: '/moduli/categoria/soldi' },
    { label: 'Truffe e sicurezza digitale', href: '/moduli/categoria/truffe' },
    { label: 'Scadenze e calendario', href: '/scadenze' },
    { label: 'Strumenti e calcolatori', href: '/tool' },
    { label: 'Mappa completa del sito', href: '/mappa-del-sito' },
]

export function SearchPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const en = EN_TRUST_PAGES.searchPage

    return (
        <div className="space-y-10 py-8">
            <div className="space-y-4">
                <Breadcrumbs items={[{ label: isEn ? en.breadcrumbLabel : 'Cerca', href: isEn ? '/en/search' : '/cerca' }]} />
                <PageHeader
                    badge={isEn ? en.badge : 'Ricerca'}
                    icon={Search}
                    title={isEn ? en.title : 'Cerca in tutto il sito'}
                    description={
                        isEn
                            ? en.description
                            : 'Un unico campo per guide, procedure, modelli, novità e strumenti. I risultati sono ordinati per pertinenza e mostrano il tipo di contenuto prima di aprirlo.'
                    }
                />
            </div>

            <SiteSearchClient />

            <section className="space-y-4 border-t border-border pt-8" aria-labelledby="aree-tematiche">
                <h2 id="aree-tematiche" className="text-2xl font-display font-semibold">
                    {isEn ? en.exploreTitle : 'Oppure esplora per area tematica'}
                </h2>
                <p className="max-w-2xl text-secondary">
                    {isEn
                        ? en.exploreDescription
                        : 'Se non sai da quale parola chiave partire, queste sezioni raccolgono le guide più consultate. Ogni pagina indica la fonte ufficiale, la data di ultima verifica e cosa preparare prima di iniziare.'}
                </p>
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {isEn
                        ? en.exploreLinks.map((item) => (
                            <li key={item.routeKey}>
                                <LocalizedLink
                                    routeKey={item.routeKey}
                                    locale="en"
                                    className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                    <span>{item.label}</span>
                                    <span aria-hidden="true">→</span>
                                </LocalizedLink>
                            </li>
                        ))
                        : IT_MACRO_AREAS.map((area) => (
                            <li key={area.href}>
                                <Link
                                    href={area.href}
                                    className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                    {area.label}
                                    <span aria-hidden="true">→</span>
                                </Link>
                            </li>
                        ))}
                </ul>
            </section>
        </div>
    )
}
