import Link from 'next/link'
import { Newspaper } from 'lucide-react'
import { CIVIC_NEWS } from '@/data/news'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { EDITORIAL_DATE } from '@/config/editorialDate'
import { formatDay } from '@/lib/formatDate'

export default function NovitaPage() {
    const items = [...CIVIC_NEWS].sort((a, b) => b.date.localeCompare(a.date))
    return (
        <div className="space-y-10 py-8">
            <PageHeader
                badge="Novità"
                icon={Newspaper}
                title="Cosa è cambiato nel 2026"
                description={`Solo notizie con una fonte ufficiale: ministeri, INPS, Agenzia delle Entrate, Polizia Postale, CERT-AgID, Garante Privacy, ARERA e Comuni. Ultimo aggiornamento: ${formatDay(EDITORIAL_DATE)}.`}
            />
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-4">
                <p className="text-sm text-secondary">
                    <strong className="font-semibold text-foreground">{items.length} novità</strong> ordinate dalla più
                    recente. Ogni scheda riporta la fonte e la data dell’ultimo controllo.
                </p>
                <a
                    href="/feed.xml"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm font-semibold text-primary hover:border-primary"
                >
                    Feed RSS
                    <span aria-hidden="true">↗</span>
                </a>
            </div>
            <div className="grid grid-cols-1 gap-4">
                {items.map((n) => (
                    <Link key={n.slug} href={`/novita/${n.slug}`}>
                        <Card className="p-6 space-y-3 hover:border-primary transition-all">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-xs text-muted">{formatDay(n.date)}{n.lastReviewedAt !== n.date && ` · controllato il ${formatDay(n.lastReviewedAt)}`}</p>
                                {n.sources[0] && (
                                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        Fonte: {n.sources[0].organization}
                                    </span>
                                )}
                            </div>
                            <h2 className="text-2xl font-display font-semibold">{n.title}</h2>
                            <p className="text-secondary leading-relaxed">{n.summary}</p>
                            {n.sources[0]?.title && (
                                <p className="text-xs text-muted pt-1 border-t border-border/30 font-mono truncate">
                                    Rif: {n.sources[0].title}
                                </p>
                            )}
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
