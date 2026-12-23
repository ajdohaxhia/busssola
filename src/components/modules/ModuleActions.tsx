'use client'

import { useState } from 'react'
import { CheckCircle, Clock, Compass, Play, Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { SearchBox } from '@/components/ui/SearchBox'
import { useLocale } from '@/i18n/LocaleContext'
import { useGameStore } from '@/store/useGameStore'

/** Solo i campi che servono all’elenco: il testo delle guide non deve arrivare al browser da qui. */
export interface ModuleLessonItem {
    id: string
    href: string
    title: string
    summary: string
    estimatedMinutes: number
    levelLabel: string
}

function useViewedLessons(moduleId: string) {
    const progress = useGameStore((state) => state.modules[moduleId])
    return { completed: progress?.completed ?? false, viewed: progress?.lessonsViewed ?? [] }
}

/** «Inizia ora» / «Riprendi», con l’avanzamento salvato su questo dispositivo. */
export function ModuleStart({ moduleId, firstHref, lessonIds }: { moduleId: string; firstHref: string; lessonIds: string[] }) {
    const isEn = useLocale() === 'en'
    const { completed, viewed } = useViewedLessons(moduleId)
    const done = viewed.filter((id) => lessonIds.includes(id)).length
    const percent = completed ? 100 : lessonIds.length ? Math.min(100, (done / lessonIds.length) * 100) : 0

    return (
        <>
            <Button asChild>
                <LocalizedLink href={firstHref}>
                    <Play className="mr-2 h-4 w-4 fill-current" aria-hidden="true" />
                    {viewed.length > 0 ? (isEn ? 'Resume' : 'Riprendi') : isEn ? 'Start Now' : 'Inizia Ora'}
                </LocalizedLink>
            </Button>
            {percent > 0 && (
                <div className="flex flex-col gap-1 rounded-lg border border-border bg-surface px-4 py-2">
                    <span className="text-xs font-semibold text-muted">{isEn ? 'Progress' : 'Progresso'}</span>
                    <div className="flex items-center gap-3">
                        <div className="h-1.5 w-32 overflow-hidden rounded-full bg-border text-left">
                            <div className="h-full bg-accent" style={{ width: `${percent}%` }} />
                        </div>
                        <span className="text-sm font-semibold text-foreground">{Math.round(percent)}%</span>
                    </div>
                </div>
            )}
        </>
    )
}

export function ModuleLessonList({ moduleId, lessons }: { moduleId: string; lessons: ModuleLessonItem[] }) {
    const isEn = useLocale() === 'en'
    const { viewed } = useViewedLessons(moduleId)
    const [query, setQuery] = useState('')
    const needle = query.trim().toLowerCase()
    const filtered = needle ? lessons.filter((l) => l.title.toLowerCase().includes(needle)) : lessons

    return (
        <section className="space-y-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="space-y-1 text-left">
                    <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                        {isEn ? 'Step-by-step guides' : 'Piano delle guide'}
                    </h2>
                    <p className="text-secondary">
                        {isEn
                            ? 'Follow in order or search for a specific procedure.'
                            : "Segui l'ordine cronologico o cerca una scheda specifica."}
                    </p>
                </div>

                <div className="w-full md:w-80">
                    <SearchBox
                        value={query}
                        onChange={setQuery}
                        placeholder={isEn ? 'Search within this module…' : 'Cerca nella guida...'}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {filtered.length > 0 ? (
                    filtered.map((lesson, idx) => (
                        <LocalizedLink
                            key={lesson.id}
                            href={lesson.href}
                            className="group block h-full rounded-xl border border-border bg-surface p-4 transition-colors hover:border-foreground/30 md:p-5"
                        >
                            <div className="flex items-start gap-4 text-left">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
                                    {idx + 1}
                                </span>
                                <div className="min-w-0 flex-1 space-y-2">
                                    <div className="flex items-start justify-between gap-3 text-left">
                                        <h3 className="text-lg font-display font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">
                                            {lesson.title}
                                        </h3>
                                        {viewed.includes(lesson.id) && (
                                            <div className="shrink-0 rounded-full bg-success-bg p-1 text-success">
                                                <CheckCircle className="h-4 w-4" aria-hidden="true" />
                                            </div>
                                        )}
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-relaxed text-secondary">{lesson.summary}</p>
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-muted">
                                        <span className="inline-flex items-center gap-1.5">
                                            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {lesson.estimatedMinutes} min
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 capitalize">
                                            <Compass className="h-3.5 w-3.5" aria-hidden="true" /> {lesson.levelLabel}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </LocalizedLink>
                    ))
                ) : (
                    <div className="col-span-full rounded-xl border border-dashed border-border bg-surface px-6 py-12 text-center">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-muted">
                            <Search className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="text-lg font-display font-semibold text-foreground">
                            {isEn ? 'No guides found' : 'Nessuna scheda trovata'}
                        </h3>
                        <p className="mt-1 text-sm text-secondary">
                            {isEn ? 'Try adjusting your search terms.' : 'Prova a cambiare i termini della ricerca.'}
                        </p>
                    </div>
                )}
            </div>
        </section>
    )
}
