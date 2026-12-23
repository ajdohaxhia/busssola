'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Printer } from 'lucide-react'
import { SearchBox } from '@/components/ui/SearchBox'
import { Card } from '@/components/ui/Card'
import type { CategoryID, CivicTemplate } from '@/types'

export type TemplateCard = Pick<
    CivicTemplate,
    'slug' | 'title' | 'shortTitle' | 'summary' | 'category' | 'estimatedMinutes' | 'officialEntity'
>

const CATS: { id: CategoryID | 'all'; label: string }[] = [
    { id: 'all', label: 'Tutti' },
    { id: 'soldi', label: 'Fisco' },
    { id: 'bonus', label: 'ISEE e bonus' },
    { id: 'lavoro', label: 'Lavoro' },
    { id: 'documenti', label: 'Documenti' },
    { id: 'casa', label: 'Casa' },
    { id: 'emergenze', label: 'Urgenze' },
    { id: 'immigrazione', label: 'Immigrazione' },
    { id: 'sanita', label: 'Sanità' },
    { id: 'consumatori', label: 'Energia' },
    { id: 'famiglia', label: 'Famiglia' },
    { id: 'disabilita', label: 'Disabilità' },
    { id: 'giustizia', label: 'Giustizia' },
]

export function TemplatesCatalogClient({ items }: { items: TemplateCard[] }) {
    const [q, setQ] = useState('')
    const [cat, setCat] = useState<CategoryID | 'all'>('all')
    const list = useMemo(() => {
        const needle = q.trim().toLowerCase()
        return items.filter((t) => {
            const hay = `${t.title} ${t.summary} ${t.shortTitle}`.toLowerCase()
            return (cat === 'all' || t.category === cat) && hay.includes(needle)
        })
    }, [items, q, cat])

    return (
        <>
            <SearchBox value={q} onChange={setQ} placeholder="Cerca: 730, ISEE, passaporto…" />
            <div className="flex flex-wrap gap-2">
                {CATS.map((c) => (
                    <button
                        key={c.id}
                        type="button"
                        aria-pressed={cat === c.id}
                        onClick={() => setCat(c.id)}
                        className={`px-3 py-1.5 rounded-full text-sm border ${cat === c.id ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-secondary'}`}
                    >
                        {c.label}
                    </button>
                ))}
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                {list.map((t) => (
                    <Link key={t.slug} href={`/modelli/${t.slug}`}>
                        <Card className="p-6 h-full space-y-3 hover:border-primary">
                            <p className="text-xs font-semibold text-accent">{t.shortTitle}</p>
                            <h2 className="text-xl font-display font-semibold">{t.title}</h2>
                            <p className="text-sm text-secondary">{t.summary}</p>
                            <p className="text-xs text-muted flex items-center gap-2">
                                <Printer className="w-3 h-3" /> {t.estimatedMinutes} min · {t.officialEntity}
                            </p>
                        </Card>
                    </Link>
                ))}
            </div>
        </>
    )
}
