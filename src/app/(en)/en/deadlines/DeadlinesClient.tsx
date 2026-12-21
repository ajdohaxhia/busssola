'use client'

import { Fragment, useState, useMemo, useEffect } from 'react'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import {
    Calendar,
    Clock,
    AlertTriangle,
    CheckCircle2,
    Search,
    ExternalLink,
    FileText,
    ArrowRight,
    Building2,
    Users,
    Filter,
} from 'lucide-react'
import type { CivicDeadline } from '@/data/deadlines'
import { EN_DEADLINE_CATEGORY_LABELS, EN_DEADLINES_UI } from '@/data/en/pages/deadlines'

interface DeadlinesClientProps {
    initialDeadlines: CivicDeadline[]
    defaultYearFilter?: 'all' | '2026' | '2027'
    /** Build day (YYYY-MM-DD): the static HTML already marks past deadlines. */
    buildDay?: string
}

const CATEGORY_ORDER: Array<'all' | CivicDeadline['category']> = [
    'all',
    'fisco',
    'inps',
    'casa',
    'scuola',
    'famiglia',
    'lavoro',
]

function formatDateEN(dateStr: string): string {
    const [year, month, day] = dateStr.split('-').map(Number)
    if (!year || !month || !day) return dateStr
    const d = new Date(year, month - 1, day)
    return d.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })
}

function localDay(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${date.getFullYear()}-${month}-${day}`
}

export function DeadlinesClient({
    initialDeadlines,
    defaultYearFilter = 'all',
    buildDay,
}: DeadlinesClientProps) {
    const [today, setToday] = useState<string | undefined>(buildDay)
    useEffect(() => {
        setToday(localDay(new Date()))
    }, [])
    const isPast = (date: string) => today !== undefined && date < today
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<'all' | CivicDeadline['category']>('all')
    const [yearFilter, setYearFilter] = useState<'all' | '2026' | '2027'>(defaultYearFilter)
    const [copiedId, setCopiedId] = useState<string | null>(null)

    const filteredDeadlines = useMemo(() => {
        return initialDeadlines.filter((item) => {
            // Filter by year
            if (yearFilter === '2026' && !item.date.startsWith('2026')) return false
            if (yearFilter === '2027' && !item.date.startsWith('2027')) return false

            // Filter by category
            if (selectedCategory !== 'all' && item.category !== selectedCategory) return false

            // Filter by search query
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase()
                const matchesTitle = item.title.toLowerCase().includes(q)
                const matchesEntity = item.entity.toLowerCase().includes(q)
                const matchesSummary = item.summary.toLowerCase().includes(q)
                const matchesWho = item.whoIsAffected.toLowerCase().includes(q)
                return matchesTitle || matchesEntity || matchesSummary || matchesWho
            }

            return true
        })
    }, [initialDeadlines, yearFilter, selectedCategory, searchQuery])

    const sortedDeadlines = useMemo(() => {
        const upcoming = filteredDeadlines
            .filter((item) => today === undefined || item.date >= today)
            .sort((a, b) => a.date.localeCompare(b.date))
        const past = filteredDeadlines
            .filter((item) => today !== undefined && item.date < today)
            .sort((a, b) => b.date.localeCompare(a.date))
        return [...upcoming, ...past]
    }, [filteredDeadlines, today])
    const firstPastId = sortedDeadlines.find((item) => isPast(item.date))?.id

    const copyReminder = (deadline: CivicDeadline) => {
        const text = `${EN_DEADLINES_UI.reminderLead} ${deadline.title} ${EN_DEADLINES_UI.reminderDeadline} ${formatDateEN(deadline.date)}. ${EN_DEADLINES_UI.reminderEntity} ${deadline.entity}. ${EN_DEADLINES_UI.reminderDetails} ${EN_DEADLINES_UI.reminderUrl}`
        navigator.clipboard.writeText(text).then(() => {
            setCopiedId(deadline.id)
            setTimeout(() => setCopiedId(null), 2500)
        })
    }

    return (
        <div className="space-y-8">
            {/* Filter and Search Bar */}
            <div className="bg-surface border border-border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    {/* Search Input */}
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" aria-hidden="true" />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={EN_DEADLINES_UI.searchPlaceholder}
                            className="w-full pl-10 pr-4 py-2 text-sm bg-background border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            aria-label={EN_DEADLINES_UI.searchAriaLabel}
                        />
                    </div>

                    {/* Year Filter Buttons */}
                    <div className="flex items-center gap-1.5 p-1 bg-surface-muted rounded-lg border border-border/50 w-full md:w-auto">
                        <button
                            type="button"
                            onClick={() => setYearFilter('all')}
                            aria-pressed={yearFilter === 'all'}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                                yearFilter === 'all'
                                    ? 'bg-primary text-primary-foreground shadow-sm'
                                    : 'text-secondary hover:text-foreground'
                            }`}
                        >
                            {EN_DEADLINES_UI.yearAll}
                        </button>
                        <button
                            type="button"
                            onClick={() => setYearFilter('2026')}
                            aria-pressed={yearFilter === '2026'}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                                yearFilter === '2026'
                                    ? 'bg-primary text-primary-foreground shadow-sm'
                                    : 'text-secondary hover:text-foreground'
                            }`}
                        >
                            {EN_DEADLINES_UI.year2026}
                        </button>
                        <button
                            type="button"
                            onClick={() => setYearFilter('2027')}
                            aria-pressed={yearFilter === '2027'}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                                yearFilter === '2027'
                                    ? 'bg-primary text-primary-foreground shadow-sm'
                                    : 'text-secondary hover:text-foreground'
                            }`}
                        >
                            {EN_DEADLINES_UI.year2027}
                        </button>
                    </div>
                </div>

                {/* Category Pills */}
                <div
                    className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 text-xs"
                    role="group"
                    aria-label={EN_DEADLINES_UI.filterAriaLabel}
                >
                    <Filter className="w-3.5 h-3.5 text-muted shrink-0 ml-1" aria-hidden="true" />
                    {CATEGORY_ORDER.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedCategory(cat)}
                            aria-pressed={selectedCategory === cat}
                            className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap border transition-all ${
                                selectedCategory === cat
                                    ? 'bg-foreground text-background border-foreground font-semibold'
                                    : 'bg-surface hover:bg-surface-muted border-border text-secondary hover:text-foreground'
                            }`}
                        >
                            {EN_DEADLINE_CATEGORY_LABELS[cat]}
                        </button>
                    ))}
                </div>
            </div>

            {/* Results Counter */}
            <div className="flex items-center justify-between text-xs text-muted px-1">
                <p>
                    {EN_DEADLINES_UI.resultsFoundBefore}{' '}
                    <strong className="text-foreground font-semibold">{filteredDeadlines.length}</strong>{' '}
                    {filteredDeadlines.length === 1
                        ? EN_DEADLINES_UI.resultsFoundAfterSingular
                        : EN_DEADLINES_UI.resultsFoundAfterPlural}{' '}
                    {yearFilter !== 'all' ? EN_DEADLINES_UI.yearSuffix(yearFilter) : EN_DEADLINES_UI.verifiedSuffix}
                </p>
                <p>{EN_DEADLINES_UI.updatedNote}</p>
            </div>

            {/* Deadlines List */}
            {filteredDeadlines.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-border rounded-xl bg-surface/50 p-6 space-y-3">
                    <Calendar className="w-10 h-10 text-muted mx-auto" aria-hidden="true" />
                    <h3 className="font-display font-semibold text-lg text-foreground">{EN_DEADLINES_UI.emptyTitle}</h3>
                    <p className="text-sm text-secondary max-w-md mx-auto">
                        {EN_DEADLINES_UI.emptyBody}
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            setSearchQuery('')
                            setSelectedCategory('all')
                            setYearFilter('all')
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-surface border border-border hover:bg-surface-muted text-foreground transition-all"
                    >
                        {EN_DEADLINES_UI.resetFilters}
                    </button>
                </div>
            ) : (
                <div className="grid gap-6">
                    {sortedDeadlines.map((item) => {
                        const is2027 = item.date.startsWith('2027')
                        const past = isPast(item.date)
                        return (
                            <Fragment key={item.id}>
                            {item.id === firstPastId && (
                                <p className="mt-4 border-t border-border pt-6 text-sm font-semibold text-muted">
                                    {EN_DEADLINES_UI.pastHeading}
                                </p>
                            )}
                            <article
                                id={item.id}
                                className="group relative bg-surface border border-border rounded-xl p-6 hover:border-primary/60 transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-border/50 pb-4 mb-4">
                                    <div className="space-y-1.5">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span
                                                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                                                    past
                                                        ? 'bg-surface-muted text-muted border-border'
                                                        : 'bg-accent/15 text-accent border-accent/20'
                                                }`}
                                            >
                                                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                                                {past ? EN_DEADLINES_UI.pastBefore : EN_DEADLINES_UI.deadlineBefore} {formatDateEN(item.date)}
                                            </span>
                                            {past ? null : is2027 ? (
                                                <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                                                    {EN_DEADLINES_UI.badge2027}
                                                </span>
                                            ) : (
                                                <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                                                    {EN_DEADLINES_UI.badge2026}
                                                </span>
                                            )}
                                            <span className="inline-flex items-center gap-1 text-[11px] text-muted font-medium">
                                                <Building2 className="w-3 h-3" aria-hidden="true" />
                                                {item.entity}
                                            </span>
                                        </div>
                                        <h2 className="text-xl font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                                            {item.title}
                                        </h2>
                                    </div>

                                    {/* Copy Reminder Button */}
                                    {!past && (
                                    <button
                                        type="button"
                                        onClick={() => copyReminder(item)}
                                        className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-border bg-surface-muted hover:bg-surface text-secondary hover:text-foreground transition-all shrink-0"
                                        title={EN_DEADLINES_UI.copyTitle}
                                    >
                                        {copiedId === item.id ? (
                                            <>
                                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{EN_DEADLINES_UI.copied}</span>
                                            </>
                                        ) : (
                                            <>
                                                <Clock className="w-3.5 h-3.5" />
                                                <span>{EN_DEADLINES_UI.copyReminder}</span>
                                            </>
                                        )}
                                    </button>
                                    )}
                                </div>

                                <p className="text-sm text-secondary leading-relaxed mb-4">
                                    {item.summary}
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4 p-4 rounded-lg bg-surface-muted border border-border/40 text-xs">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-1.5 font-semibold text-foreground">
                                            <Users className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                                            <span>{EN_DEADLINES_UI.whoIsAffected}</span>
                                        </div>
                                        <p className="text-secondary leading-normal">{item.whoIsAffected}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-1.5 font-semibold text-foreground">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                                            <span>{past ? EN_DEADLINES_UI.whatToDoNow : EN_DEADLINES_UI.whatToDo}</span>
                                        </div>
                                        <p className="text-secondary leading-normal">{item.whatToDo}</p>
                                    </div>
                                </div>

                                {/* Warning / Consequences Box */}
                                <div className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs mb-4">
                                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                                    <div>
                                        <strong className="font-semibold text-amber-900 dark:text-amber-200">
                                            {past ? EN_DEADLINES_UI.ifYouMissed : EN_DEADLINES_UI.whatHappensIfNot}{' '}
                                        </strong>
                                        <span className="text-amber-800 dark:text-amber-300/90">{item.whatHappensIfNot}</span>
                                    </div>
                                </div>

                                {/* Action and Source Links */}
                                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border/40 text-xs">
                                    <div className="flex flex-wrap items-center gap-2">
                                        {item.guideLink && (
                                            <LocalizedLink
                                                href={item.guideLink}
                                                locale="en"
                                                className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                                            >
                                                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                                                {EN_DEADLINES_UI.readGuide}
                                                <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                            </LocalizedLink>
                                        )}
                                        {item.newsLink && (
                                            <LocalizedLink
                                                href={item.newsLink}
                                                locale="en"
                                                className="inline-flex items-center gap-1 text-secondary hover:text-foreground hover:underline ml-2"
                                            >
                                                {EN_DEADLINES_UI.readNews}
                                            </LocalizedLink>
                                        )}
                                    </div>

                                    {item.sources[0] && (
                                        <a
                                            href={item.sources[0].url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-muted hover:text-foreground font-mono transition-colors"
                                            title={item.sources[0].title}
                                        >
                                            <span>{EN_DEADLINES_UI.sourcePrefix} {item.sources[0].organization}</span>
                                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                        </a>
                                    )}
                                </div>
                            </article>
                            </Fragment>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
