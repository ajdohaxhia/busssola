'use client'

import { useEffect, useMemo, useState } from 'react'
import { MODULES_MAP } from '@/data/modules-meta'
import { ALL_MODULES } from '@/data/modules/index'
import { groupModulesByTopic } from '@/data/topics'
import { displayModuleTitle } from '@/lib/moduleTitle'
import { GuideSearch } from '@/components/ui/GuideSearch'
import { ModuleCatalog, type CatalogModuleItem } from '@/components/modules/ModuleCatalog'

export function CatalogClient() {
    const [q, setQ] = useState('')

    useEffect(() => {
        if (typeof window === 'undefined') return
        const initial = (new URLSearchParams(window.location.search).get('q') || '').trim().toLowerCase()
        if (initial) setQ(initial)
    }, [])

    const groups = useMemo(() => {
        const modules = !q
            ? MODULES_MAP
            : MODULES_MAP.filter((mod) => {
                  const full = ALL_MODULES.find((m) => m.id === mod.id)
                  const lessonText = full?.lessons.map((l) => `${l.title} ${l.summary} ${l.tags?.join(' ') ?? ''}`).join(' ') ?? ''
                  const hay = `${mod.title} ${mod.description} ${mod.tags?.join(' ') ?? ''} ${lessonText}`.toLowerCase()
                  return hay.includes(q)
              })
        const items = modules.map((mod) => ({
            id: mod.id,
            category: mod.category,
            href: `/moduli/${mod.id}/`,
            title: displayModuleTitle(mod.title),
            description: mod.description,
            meta: `${mod.lessonCount} ${mod.lessonCount === 1 ? 'guida' : 'guide'}`,
        }))
        return groupModulesByTopic<CatalogModuleItem & { category?: string }>(items)
    }, [q])

    const resultCount = groups.reduce((n, g) => n + g.items.length, 0)

    return (
        <div className="space-y-8">
            <GuideSearch initialQuery={q} variant="bar" />
            {q && (
                <p className="text-secondary">
                    {resultCount} risultati per “{q}”.
                </p>
            )}
            <ModuleCatalog groups={groups} locale="it" jumpLabel="Vai a un argomento" />
            {resultCount === 0 && <p className="text-secondary">Nessuna guida trovata. Prova ISEE, 730, NASpI o SPID.</p>}
        </div>
    )
}
