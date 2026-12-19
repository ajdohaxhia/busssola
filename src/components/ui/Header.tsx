'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowRight, ChevronDown, Compass, LifeBuoy, Menu, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FestiveHat } from '@/components/ui/Festive'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { openSosDialog } from '@/components/ui/SOSButton'
import { TOPICS } from '@/data/topics'
import { useDictionary, useLocale } from '@/i18n/LocaleContext'
import { resolveStaticRoute, type StaticRouteKey } from '@/i18n/routes'

const ITALIAN_BADGE =
    'ml-1.5 inline-flex items-center rounded border border-border px-1 py-0 text-[9px] font-semibold uppercase tracking-wider text-muted align-middle'

/**
 * Barra in alto, uguale su tutte le pagine (guide comprese):
 * - computer: logo, 4 sezioni principali + «Altro», poi Cerca, lingua, tema e SOS;
 * - telefono: logo, Cerca, SOS e menu. Nel menu: sezioni, argomenti, lingua e tema.
 */
export function Header() {
    const pathname = usePathname()
    const locale = useLocale()
    const dict = useDictionary()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isMoreOpen, setIsMoreOpen] = useState(false)
    const moreRef = useRef<HTMLDivElement>(null)

    const isActive = (routeKey: StaticRouteKey) => {
        const target = resolveStaticRoute(routeKey, locale).href
        const trimmed = target.replace(/\/$/, '')
        return pathname === target || pathname === trimmed || (trimmed.length > 1 && !!pathname?.startsWith(`${trimmed}/`))
    }
    const isSosPage = isActive('sos')
    const isMoreActive = dict.header.moreItems.some((item) => isActive(item.routeKey))

    // Il pulsante SOS resta un vero link al Centro SOS, ma un clic semplice apre subito i numeri di emergenza.
    const onSosClick = (e: MouseEvent<HTMLAnchorElement>) => {
        if (isSosPage || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        setIsMenuOpen(false)
        openSosDialog()
    }

    useEffect(() => {
        setIsMoreOpen(false)
        setIsMenuOpen(false)
    }, [pathname])

    useEffect(() => {
        if (!isMoreOpen) return
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsMoreOpen(false)
        }
        const onPointerDown = (e: globalThis.MouseEvent) => {
            if (moreRef.current && !moreRef.current.contains(e.target as Node)) setIsMoreOpen(false)
        }
        window.addEventListener('keydown', onKeyDown)
        window.addEventListener('mousedown', onPointerDown)
        return () => {
            window.removeEventListener('keydown', onKeyDown)
            window.removeEventListener('mousedown', onPointerDown)
        }
    }, [isMoreOpen])

    // Menu del telefono aperto: la pagina sotto non scorre, Esc lo chiude.
    useEffect(() => {
        if (!isMenuOpen) return
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsMenuOpen(false)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', onKeyDown)
        }
    }, [isMenuOpen])

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-md print:hidden">
                <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center gap-3">
                    <LocalizedLink
                        routeKey="home"
                        className="flex items-center gap-2.5 shrink-0 mr-auto lg:mr-6"
                        onClick={() => setIsMenuOpen(false)}
                        aria-label={dict.brand.homeAriaLabel}
                    >
                        <span className="relative w-9 h-9 flex items-center justify-center bg-foreground text-background rounded-md">
                            <Compass className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
                            <FestiveHat />
                        </span>
                        <span className="flex flex-col leading-none">
                            <span className="font-display text-lg font-semibold tracking-tight text-foreground">{dict.brand.name}</span>
                            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">{dict.brand.tagline}</span>
                        </span>
                    </LocalizedLink>

                    {/* Computer: sezioni principali */}
                    <nav aria-label={dict.header.navAriaLabel} className="hidden lg:flex items-center gap-1 mr-auto">
                        {dict.header.navItems.map((item) => {
                            const active = isActive(item.routeKey)
                            return (
                                <LocalizedLink
                                    key={item.routeKey}
                                    routeKey={item.routeKey}
                                    badgeClassName={ITALIAN_BADGE}
                                    aria-current={active ? 'page' : undefined}
                                    className={cn(
                                        'rounded-md px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap',
                                        active ? 'bg-surface-muted text-foreground' : 'text-secondary hover:text-foreground hover:bg-surface-muted',
                                    )}
                                >
                                    {item.label}
                                </LocalizedLink>
                            )
                        })}
                        <div ref={moreRef} className="relative">
                            <button
                                type="button"
                                aria-expanded={isMoreOpen}
                                aria-controls="menu-altro"
                                onClick={() => setIsMoreOpen((v) => !v)}
                                className={cn(
                                    'inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap',
                                    isMoreActive || isMoreOpen
                                        ? 'bg-surface-muted text-foreground'
                                        : 'text-secondary hover:text-foreground hover:bg-surface-muted',
                                )}
                            >
                                {dict.header.moreLabel}
                                <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', isMoreOpen && 'rotate-180')} aria-hidden="true" />
                            </button>
                            {isMoreOpen && (
                                <div
                                    id="menu-altro"
                                    className="absolute left-0 mt-2 w-56 rounded-lg border border-border bg-surface p-1.5 shadow-lg grid"
                                >
                                    {dict.header.moreItems.map((item) => (
                                        <LocalizedLink
                                            key={item.routeKey}
                                            routeKey={item.routeKey}
                                            badgeClassName={ITALIAN_BADGE}
                                            aria-current={isActive(item.routeKey) ? 'page' : undefined}
                                            onClick={() => setIsMoreOpen(false)}
                                            className="rounded-md px-3 py-2 text-sm text-secondary hover:bg-surface-muted hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:font-semibold"
                                        >
                                            {item.label}
                                        </LocalizedLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    </nav>

                    {/* Azioni sempre visibili */}
                    <div className="flex items-center gap-2">
                        <LocalizedLink
                            routeKey="search"
                            aria-label={dict.header.searchLabel}
                            title={dict.header.searchLabel}
                            className="inline-flex h-10 lg:h-9 items-center justify-center gap-2 rounded-md border border-border bg-surface px-2.5 lg:pr-3 text-sm text-secondary transition-colors hover:border-foreground/30 hover:text-foreground"
                        >
                            <Search className="w-4 h-4" aria-hidden="true" />
                            <span className="hidden lg:inline">{dict.header.searchShort}</span>
                        </LocalizedLink>
                        <div className="hidden lg:flex items-center gap-2">
                            <LanguageSwitcher variant="header" />
                            <ThemeToggle className="h-9 w-9" />
                        </div>
                        <LocalizedLink
                            routeKey="sos"
                            onClick={onSosClick}
                            aria-label={dict.sosButton.fabAriaLabel}
                            title={dict.sosButton.fabAriaLabel}
                            aria-current={isSosPage ? 'page' : undefined}
                            className="inline-flex h-10 lg:h-9 items-center gap-1.5 rounded-md bg-sos px-3 text-sm font-semibold text-sos-foreground transition-colors hover:bg-sos-hover"
                        >
                            <LifeBuoy className="w-4 h-4" aria-hidden="true" />
                            {dict.header.sosLabel}
                        </LocalizedLink>
                        <button
                            type="button"
                            className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-md border border-border bg-surface"
                            aria-label={isMenuOpen ? dict.header.closeMenu : dict.header.openMenu}
                            aria-expanded={isMenuOpen}
                            aria-controls="menu-mobile"
                            onClick={() => setIsMenuOpen((o) => !o)}
                        >
                            {isMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Fuori dall'header: il backdrop-filter dell'header limiterebbe un pannello fixed alla sua altezza */}
            {isMenuOpen && (
                <nav
                    id="menu-mobile"
                    aria-label={dict.header.mobileMenuAriaLabel}
                    className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto overscroll-contain border-t border-border bg-background print:hidden"
                >
                    <div className="mx-auto max-w-2xl px-4 py-5 space-y-6">
                        <div className="grid grid-cols-2 gap-2">
                            {dict.header.navItems.map((item) => (
                                <LocalizedLink
                                    key={item.routeKey}
                                    routeKey={item.routeKey}
                                    badgeClassName={ITALIAN_BADGE}
                                    aria-current={isActive(item.routeKey) ? 'page' : undefined}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="rounded-lg border border-border bg-surface px-4 py-3 text-base font-semibold text-foreground aria-[current=page]:border-foreground/40"
                                >
                                    {item.label}
                                </LocalizedLink>
                            ))}
                        </div>

                        <section aria-labelledby="menu-argomenti" className="space-y-2">
                            <p id="menu-argomenti" className="px-1 text-xs font-semibold uppercase tracking-wider text-muted">
                                {dict.header.menuTopicsHeading}
                            </p>
                            <ul className="grid sm:grid-cols-2 gap-x-4">
                                {TOPICS.map((topic) => (
                                    <li key={topic.id}>
                                        <LocalizedLink
                                            href={topic.href}
                                            badgeClassName={ITALIAN_BADGE}
                                            onClick={() => setIsMenuOpen(false)}
                                            className="flex items-center gap-3 rounded-md px-1 py-2.5 text-sm text-foreground hover:bg-surface-muted"
                                        >
                                            <topic.icon className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                            {topic.label[locale]}
                                        </LocalizedLink>
                                    </li>
                                ))}
                                <li>
                                    <LocalizedLink
                                        routeKey="guides"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="flex items-center gap-3 rounded-md px-1 py-2.5 text-sm font-semibold text-accent hover:bg-surface-muted"
                                    >
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                        {dict.header.allTopicsLabel}
                                    </LocalizedLink>
                                </li>
                            </ul>
                        </section>

                        <section aria-labelledby="menu-altre-sezioni" className="space-y-2">
                            <p id="menu-altre-sezioni" className="px-1 text-xs font-semibold uppercase tracking-wider text-muted">
                                {dict.header.menuMoreHeading}
                            </p>
                            <ul className="grid grid-cols-2 gap-x-4">
                                {dict.header.moreItems.map((item) => (
                                    <li key={item.routeKey}>
                                        <LocalizedLink
                                            routeKey={item.routeKey}
                                            badgeClassName={ITALIAN_BADGE}
                                            onClick={() => setIsMenuOpen(false)}
                                            className="block rounded-md px-1 py-2.5 text-sm text-secondary hover:bg-surface-muted hover:text-foreground"
                                        >
                                            {item.label}
                                        </LocalizedLink>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section aria-labelledby="menu-impostazioni" className="space-y-2 border-t border-border pt-5">
                            <p id="menu-impostazioni" className="px-1 text-xs font-semibold uppercase tracking-wider text-muted">
                                {dict.header.menuSettingsHeading}
                            </p>
                            <div className="flex items-start gap-3">
                                <LanguageSwitcher variant="mobile" onSelect={() => setIsMenuOpen(false)} className="flex-1" />
                                <ThemeToggle className="h-11 w-11 shrink-0" />
                            </div>
                        </section>
                    </div>
                </nav>
            )}
        </>
    )
}
