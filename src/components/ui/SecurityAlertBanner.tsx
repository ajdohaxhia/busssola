import { AlertTriangle, ArrowRight, KeyRound, QrCode, ShieldCheck, Terminal } from 'lucide-react'
import type { Locale } from '@/i18n/locales'
import { getDictionary } from '@/i18n/dictionaries'
import { LocalizedLink } from '@/components/ui/LocalizedLink'

interface SecurityAlertBannerProps {
    variant?: 'home' | 'sos'
    locale?: Locale
}

const ALERT_ICONS = [KeyRound, Terminal, QrCode] as const

export function SecurityAlertBanner({ variant = 'home', locale = 'it' }: SecurityAlertBannerProps) {
    const dict = getDictionary(locale).securityAlert

    return (
        <aside
            role="region"
            aria-label={dict.regionAriaLabel}
            className="rounded-3xl border-2 border-amber-500/40 bg-gradient-to-br from-amber-500/10 via-surface to-amber-500/5 p-6 md:p-8 space-y-6 shadow-sm"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                        <AlertTriangle className="w-6 h-6 animate-pulse" aria-hidden />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300">
                                {dict.activeBadge}
                            </span>
                            <span className="text-xs text-muted">{dict.sourcesNote}</span>
                        </div>
                        <h2 className="text-xl md:text-2xl font-display font-bold text-foreground tracking-tight mt-0.5">
                            {dict.title}
                        </h2>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <LocalizedLink
                        routeKey="comparisonScams"
                        locale={locale}
                        badgeClassName="ml-1.5 inline-flex items-center rounded border border-background/30 px-1 py-0 text-[9px] font-semibold uppercase text-background/80"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground text-background text-xs md:text-sm font-bold shadow hover:bg-foreground/90 transition-all"
                    >
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        {dict.matrixCta}
                    </LocalizedLink>
                    <LocalizedLink
                        href="/moduli/modulo-03-truffe-phishing"
                        locale={locale}
                        className="inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold text-primary hover:underline"
                    >
                        {dict.defenceGuideCta} <ArrowRight className="w-4 h-4" />
                    </LocalizedLink>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {dict.alerts.map((alert, idx) => {
                    const Icon = ALERT_ICONS[idx] ?? KeyRound
                    return (
                        <LocalizedLink
                            key={alert.itPath}
                            href={alert.itPath}
                            locale={locale}
                            className="p-4 rounded-2xl border border-border/80 bg-surface/80 hover:border-amber-500/60 hover:shadow-md transition-all group flex flex-col justify-between space-y-3"
                        >
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
                                    <Icon className="w-4 h-4" />
                                    <span>{alert.tag}</span>
                                </div>
                                <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors leading-snug">
                                    {alert.headline}
                                </h3>
                                <p className="text-xs text-secondary leading-relaxed line-clamp-3">
                                    {alert.summary}
                                </p>
                            </div>
                            <span className="text-[11px] font-bold text-primary inline-flex items-center gap-1 pt-2 border-t border-border/40">
                                {alert.cta} <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                            </span>
                        </LocalizedLink>
                    )
                })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-amber-500/20 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{dict.verifiedFooterNote}</span>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                    <LocalizedLink
                        href="/modelli/segnalazione-truffa-polizia-postale"
                        locale={locale}
                        className="font-semibold text-primary hover:underline"
                    >
                        {dict.reportKitCta}
                    </LocalizedLink>
                    {variant === 'home' ? (
                        <LocalizedLink
                            routeKey="sos"
                            locale={locale}
                            className="font-semibold text-sos hover:underline inline-flex items-center gap-1"
                        >
                            {dict.homeSosCta}
                        </LocalizedLink>
                    ) : (
                        <LocalizedLink
                            routeKey="news"
                            locale={locale}
                            className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
                        >
                            {dict.sosNewsCta}
                        </LocalizedLink>
                    )}
                </div>
            </div>
        </aside>
    )
}
