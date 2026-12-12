import type { Metadata } from 'next'
import { ArrowRight, CheckCircle2, Scale, Sparkles } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { EN_COMPARISONS_HUB } from '@/data/en/pages/comparisons'
import { resolvePathForLocale, STATIC_ROUTES } from '@/i18n/routes'
import { absoluteUrl, breadcrumbStructuredData, buildSeoMetadata, HUB_METADATA_BUILDER } from '@/lib/seo'

export const metadata: Metadata = buildSeoMetadata(HUB_METADATA_BUILDER('confronti', 'en'))

export default function EnglishComparisonsHubPage() {
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                name: 'Comparisons & Decision Tables — Busssola',
                description: EN_COMPARISONS_HUB.description,
                url: absoluteUrl(STATIC_ROUTES.comparisons.en),
                inLanguage: 'en-GB',
                hasPart: EN_COMPARISONS_HUB.cards.map((c) => ({
                    '@type': 'Article',
                    name: c.title,
                    description: c.summary,
                    url: absoluteUrl(resolvePathForLocale(c.href, 'en').href),
                })),
            },
            breadcrumbStructuredData([
                { name: 'Home', path: STATIC_ROUTES.home.en },
                { name: 'Comparisons', path: STATIC_ROUTES.comparisons.en },
            ]),
        ],
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={schema} />
            <Breadcrumbs items={[{ label: 'Comparisons', href: STATIC_ROUTES.comparisons.en }]} />

            <PageHeader
                badge={EN_COMPARISONS_HUB.badge}
                icon={Scale}
                title={EN_COMPARISONS_HUB.title}
                description={EN_COMPARISONS_HUB.description}
            />

            <div className="rounded-xl border border-border bg-surface p-4 text-xs text-secondary space-y-1">
                <p>{EN_COMPARISONS_HUB.courtesyNotice}</p>
                <p>
                    <a
                        href={STATIC_ROUTES.comparisons.it}
                        data-it-only="true"
                        hrefLang="it"
                        className="text-primary font-semibold underline"
                    >
                        View all Italian comparisons (IT)
                    </a>
                </p>
            </div>

            <div className="grid gap-6">
                {EN_COMPARISONS_HUB.cards.map((comp) => (
                    <article
                        key={comp.slug}
                        className="bg-surface border border-border rounded-xl p-6 md:p-8 hover:border-primary/60 transition-all shadow-sm hover:shadow-md flex flex-col justify-between group"
                    >
                        <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface-muted text-secondary border border-border">
                                        {comp.category}
                                    </span>
                                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                                        {comp.tag}
                                    </span>
                                </div>
                            </div>

                            <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                                {comp.title}
                            </h2>

                            <p className="text-sm text-secondary leading-relaxed">{comp.summary}</p>

                            <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-950 dark:text-emerald-100 flex items-start gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="font-semibold text-emerald-900 dark:text-emerald-200">
                                        {EN_COMPARISONS_HUB.verdictPrefix}
                                    </strong>
                                    <span>{comp.verdict}</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 mt-4 border-t border-border/50 flex items-center justify-between">
                            <span className="text-xs text-muted">{EN_COMPARISONS_HUB.updatedLabel}</span>
                            <LocalizedLink
                                href={comp.href}
                                locale="en"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline group-hover:translate-x-0.5 transition-transform"
                            >
                                {EN_COMPARISONS_HUB.readCta}
                                <ArrowRight className="w-3.5 h-3.5" />
                            </LocalizedLink>
                        </div>
                    </article>
                ))}
            </div>

            <div className="p-6 rounded-xl bg-surface border border-border space-y-3">
                <div className="flex items-center gap-2 text-foreground font-semibold text-base">
                    <Sparkles className="w-5 h-5 text-accent" />
                    <h3>{EN_COMPARISONS_HUB.methodologyHeading}</h3>
                </div>
                <p className="text-xs md:text-sm text-secondary leading-relaxed">
                    {EN_COMPARISONS_HUB.methodologyBody}
                </p>
                <div className="pt-2 flex items-center gap-4 text-xs">
                    <LocalizedLink
                        routeKey="editorialMethod"
                        locale="en"
                        className="font-semibold text-primary hover:underline"
                    >
                        {EN_COMPARISONS_HUB.methodLinkLabel}
                    </LocalizedLink>
                    <LocalizedLink
                        routeKey="sources"
                        locale="en"
                        className="text-muted hover:text-foreground"
                    >
                        {EN_COMPARISONS_HUB.sourcesLinkLabel}
                    </LocalizedLink>
                </div>
            </div>
        </div>
    )
}
