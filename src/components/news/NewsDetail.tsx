import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import type { NewsItem } from '@/types'
import type { Locale } from '@/i18n/locales'
import { resolvePathForLocale } from '@/i18n/routes'
import { formatDay } from '@/lib/formatDate'
import { internalPageTitle } from '@/lib/pageTitle'
import { AiNote } from '@/components/ui/AiNote'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'

const COPY = {
    it: {
        base: '/novita',
        back: '← Tutte le novità',
        crumb: 'Novità',
        verifiedSource: 'Fonte:',
        changes: 'Cosa cambia',
        archive: 'Nota:',
        who: 'Chi riguarda:',
        todo: 'Cosa fare',
        sources: 'Fonti ufficiali',
        guide: 'Guida',
        template: 'Modello',
    },
    en: {
        base: '/en/news',
        back: '← All updates',
        crumb: 'News',
        verifiedSource: 'Source:',
        changes: 'What changes',
        archive: 'Note:',
        who: 'Who it affects:',
        todo: 'What to do',
        sources: 'Official sources',
        guide: 'Guide',
        template: 'Template',
    },
}

export function NewsDetail({ item, locale = 'it' }: { item: NewsItem; locale?: Locale }) {
    const copy = COPY[locale]
    const isEn = locale === 'en'
    const related = [
        ...item.relatedGuides.map((href) => ({ href, label: internalPageTitle(href, locale) ?? copy.guide })),
        ...item.relatedTemplates.map((slug) => ({
            href: `/modelli/${slug}`,
            label: internalPageTitle(`/modelli/${slug}`, locale) ?? copy.template,
        })),
    ].map((link) => {
        if (!isEn) return { ...link, italianOnly: false }
        const resolved = resolvePathForLocale(link.href, 'en')
        return { ...link, href: resolved.href, italianOnly: resolved.isItalianFallback }
    })
    return (
        <article className="max-w-3xl mx-auto py-8 space-y-8">
            <Link href={copy.base} className="text-sm font-semibold text-primary print:hidden">{copy.back}</Link>
            <Breadcrumbs items={[{ label: copy.crumb, href: '/novita' }, { label: item.title, href: '#' }]} className="print:hidden" />
            <header className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                    <p className="text-sm text-muted"><time dateTime={item.date}>{formatDay(item.date, locale)}</time></p>
                    {item.sources[0] && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            {copy.verifiedSource} {item.sources[0].organization}
                        </span>
                    )}
                </div>
                <h1 className="text-4xl font-display font-semibold tracking-tight">{item.title}</h1>
                <p className="text-lg text-secondary">{item.summary}</p>
                <AiNote checkedAt={item.lastReviewedAt} />
            </header>
            {item.archiveNote && (
                <p role="note" className="rounded-2xl border border-border bg-surface p-4 text-sm text-foreground">
                    <strong>{copy.archive}</strong> {item.archiveNote}
                </p>
            )}
            <div className="space-y-4">
                {item.body.map((p) => (
                    <p key={p.slice(0, 40)} className="text-secondary leading-relaxed">{p}</p>
                ))}
            </div>
            <section>
                <h2 className="text-xl font-display font-semibold mb-3">{copy.changes}</h2>
                <ul className="list-disc pl-5 space-y-2 text-secondary">
                    {item.whatChanged.map((x) => <li key={x}>{x}</li>)}
                </ul>
            </section>
            <p className="text-secondary"><strong>{copy.who}</strong> {item.whoIsAffected}</p>
            <section>
                <h2 className="text-xl font-display font-semibold mb-3">{copy.todo}</h2>
                <ol className="list-decimal pl-5 space-y-2 text-secondary">
                    {item.whatToDo.map((x) => <li key={x}>{x}</li>)}
                </ol>
            </section>
            <section className="space-y-3 pt-6 border-t border-border">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <h2 className="text-xl font-display font-semibold">{copy.sources}</h2>
                </div>
                <div className="grid gap-3">
                    {item.sources.map((s) => (
                        <a
                            key={s.url}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 rounded-2xl border border-border bg-surface hover:border-primary/60 transition-all flex items-start justify-between gap-4 group"
                        >
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                                        {copy.verifiedSource} {s.organization} ↗
                                    </span>
                                </div>
                                <p className="font-semibold text-foreground group-hover:text-primary transition-colors text-base">
                                    {isEn ? <><span lang="it">{s.title}</span> (in Italian)</> : s.title}
                                </p>
                                <p className="text-xs text-muted font-mono break-all">
                                    {s.url}
                                </p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-primary shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                    ))}
                </div>
            </section>
            <div className="flex flex-wrap gap-3 print:hidden">
                {related.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className="text-primary font-semibold"
                        {...(link.italianOnly ? { hrefLang: 'it', 'data-it-only': 'true' } : {})}
                    >
                        {link.label}{link.italianOnly ? ' (IT)' : ''} →
                    </Link>
                ))}
            </div>
        </article>
    )
}
