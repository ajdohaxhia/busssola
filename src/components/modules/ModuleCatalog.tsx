import { LocalizedLink } from '@/components/ui/LocalizedLink'
import type { CatalogGroup } from '@/data/topics'
import type { Locale } from '@/i18n/locales'

export interface CatalogModuleItem {
    id: string
    href: string
    title: string
    description: string
    meta: string
}

/**
 * Catalogo compatto: un titolo per argomento e, sotto, l'elenco dei moduli
 * (nome, una riga di descrizione, numero di guide). Niente schede giganti.
 */
export function ModuleCatalog({ groups, locale, jumpLabel }: { groups: CatalogGroup<CatalogModuleItem>[]; locale: Locale; jumpLabel: string }) {
    return (
        <div className="space-y-10">
            {groups.length > 1 && (
                <nav aria-label={jumpLabel} className="flex flex-wrap gap-2">
                    {groups.map((group) => (
                        <a
                            key={group.id}
                            href={`#argomento-${group.id}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-secondary hover:border-foreground/40 hover:text-foreground"
                        >
                            {group.icon && <group.icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />}
                            {group.label[locale]}
                        </a>
                    ))}
                </nav>
            )}

            {groups.map((group) => (
                <section key={group.id} id={`argomento-${group.id}`} aria-labelledby={`titolo-${group.id}`} className="scroll-mt-24 space-y-3">
                    <h2 id={`titolo-${group.id}`} className="flex items-center gap-2.5 text-xl md:text-2xl font-display font-semibold tracking-tight">
                        {group.icon && (
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-bg text-accent">
                                <group.icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                        )}
                        {group.label[locale]}
                    </h2>
                    <ul className="grid border-t border-border md:grid-cols-2 md:gap-x-8">
                        {group.items.map((item) => (
                            <li key={item.id} className="border-b border-border">
                                <LocalizedLink href={item.href} locale={locale} className="group flex items-start justify-between gap-4 py-3.5">
                                    <span className="min-w-0">
                                        <span className="block font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">
                                            {item.title}
                                        </span>
                                        <span className="mt-0.5 block text-sm text-secondary line-clamp-2">{item.description}</span>
                                    </span>
                                    <span className="shrink-0 pt-0.5 text-xs text-muted">{item.meta}</span>
                                </LocalizedLink>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </div>
    )
}
