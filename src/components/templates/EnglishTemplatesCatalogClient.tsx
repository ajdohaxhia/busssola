'use client'

import { useMemo, useState } from 'react'
import { FileText, Printer } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { SearchBox } from '@/components/ui/SearchBox'
import { Card } from '@/components/ui/Card'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { STATIC_ROUTES } from '@/i18n/routes'
import type { CategoryID } from '@/types'

export interface EnglishTemplateCatalogItem {
    slug: string
    enPath: string
    title: string
    shortTitle: string
    summary: string
    category: CategoryID
    estimatedMinutes: number
    officialEntity: string
}

const EN_CATS: { id: CategoryID | 'all'; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'documenti', label: 'Documents' },
    { id: 'casa', label: 'Housing & Residence' },
    { id: 'immigrazione', label: 'Immigration' },
    { id: 'sanita', label: 'Healthcare' },
    { id: 'lavoro', label: 'Work & NASpI' },
    { id: 'soldi', label: 'Payments & Money' },
]

export function EnglishTemplatesCatalogClient({
    items,
    totalItalianTemplates,
}: {
    items: EnglishTemplateCatalogItem[]
    totalItalianTemplates: number
}) {
    const [q, setQ] = useState('')
    const [cat, setCat] = useState<CategoryID | 'all'>('all')

    const list = useMemo(() => {
        const needle = q.trim().toLowerCase()
        return items.filter((item) => {
            const hay = `${item.title} ${item.summary} ${item.shortTitle} ${item.officialEntity}`.toLowerCase()
            return (cat === 'all' || item.category === cat) && (!needle || hay.includes(needle))
        })
    }, [items, q, cat])

    return (
        <div className="space-y-10 py-8">
            <Breadcrumbs items={[{ label: 'Templates', href: STATIC_ROUTES.templates.en }]} />

            <PageHeader
                badge="Templates & Kits"
                icon={FileText}
                title="Document Preparation Kits (Not Official Forms)"
                description="Document checklists and step-by-step preparation packs for SPID, CIE, residence, permits, pagoPA and core procedures. Every kit cites official Italian sources and does not replace forms issued by public authorities."
            />

            <div className="rounded-xl border border-border bg-surface p-4 text-xs text-secondary space-y-1">
                <p className="font-semibold text-foreground">
                    This is a courtesy translation. The official Italian sources prevail.
                </p>
                <p>
                    Only fully verified and translated English kits are listed here ({items.length} of {totalItalianTemplates} kits on Busssola). Remaining Italian-only kits remain accessible on the{' '}
                    <a
                        href={STATIC_ROUTES.templates.it}
                        data-it-only="true"
                        hrefLang="it"
                        className="text-primary font-semibold underline"
                    >
                        full Italian templates directory (IT)
                    </a>
                    .
                </p>
            </div>

            <SearchBox value={q} onChange={setQ} placeholder="Search kits: SPID, CIE, rental contract, utilities, NASpI-COM, resignation..." />

            <div className="flex flex-wrap gap-2">
                {EN_CATS.map((c) => (
                    <button
                        key={c.id}
                        type="button"
                        onClick={() => setCat(c.id)}
                        className={`px-3 py-1.5 rounded-full text-sm border ${cat === c.id ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-secondary'}`}
                    >
                        {c.label}
                    </button>
                ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                {list.map((item) => (
                    <LocalizedLink key={item.slug} href={item.enPath} locale="en">
                        <Card className="p-6 h-full space-y-3 hover:border-primary">
                            <p className="text-xs font-semibold uppercase tracking-wide text-primary">{item.shortTitle}</p>
                            <h2 className="text-xl font-display font-semibold">{item.title}</h2>
                            <p className="text-sm text-secondary">{item.summary}</p>
                            <p className="text-xs text-muted flex items-center gap-2">
                                <Printer className="w-3 h-3" /> {item.estimatedMinutes} min · {item.officialEntity}
                            </p>
                        </Card>
                    </LocalizedLink>
                ))}
            </div>
        </div>
    )
}
