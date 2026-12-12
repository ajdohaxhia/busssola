'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ChevronDown, Compass, Menu, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FestiveGarland, FestiveHat } from '@/components/ui/Festive'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { useDictionary, useLocale } from '@/i18n/LocaleContext'
import { resolveStaticRoute } from '@/i18n/routes'

export function Header() {
    const pathname = usePathname()
    const locale = useLocale()
    const dict = useDictionary()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isMoreItOpen, setIsMoreItOpen] = useState(false)
    const moreItRef = useRef<HTMLDivElement>(null)

    const isEn = locale === 'en'
    const sosResolved = resolveStaticRoute('sos', locale)
    const isSosActive = pathname === sosResolved.href || pathname === sosResolved.href.replace(/\/$/, '')

    const translatedNavItems = isEn
        ? dict.header.navItems.filter((item) => !resolveStaticRoute(item.routeKey, locale).isItalianFallback)
        : dict.header.navItems
    const italianOnlyNavItems = isEn
        ? dict.header.navItems.filter((item) => resolveStaticRoute(item.routeKey, locale).isItalianFallback)
        : []

    useEffect(() => {
        setIsMoreItOpen(false)
        setIsMenuOpen(false)
    }, [pathname])

    useEffect(() => {
        if (!isMoreItOpen) return
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsMoreItOpen(false)
        }
        const onPointerDown = (e: MouseEvent) => {
            if (moreItRef.current && !moreItRef.current.contains(e.target as Node)) {
                setIsMoreItOpen(false)
            }
        }
        window.addEventListener('keydown', onKeyDown)
        window.addEventListener('mousedown', onPointerDown)
        return () => {
            window.removeEventListener('keydown', onKeyDown)
            window.removeEventListener('mousedown', onPointerDown)
        }
    }, [isMoreItOpen])

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-18 flex items-center justify-between gap-2">
                <LocalizedLink
                    routeKey="home"
                    className="flex items-center gap-2.5 shrink-0"
                    onClick={() => setIsMenuOpen(false)}
                    aria-label={dict.brand.homeAriaLabel}
                >
                    <span className="relative w-9 h-9 flex items-center justify-center bg-foreground text-background rounded-md">
                        <Compass className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
                        <FestiveHat />
                    </span>
                    <span className="flex flex-col leading-none">
                        <span className="font-display text-lg font-semibold tracking-tight text-foreground">
                            {dict.brand.name}
                        </span>
                        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                            {dict.brand.tagline}
                        </span>
                    </span>
                </LocalizedLink>

                <nav aria-label={dict.header.navAriaLabel} className="hidden lg:flex items-center gap-0.5 xl:gap-1">
                    <LanguageSwitcher variant="header" />
                    <ThemeToggle className="mr-1 h-9 w-9" />
                    <LocalizedLink
                        routeKey="search"
                        aria-label={dict.header.searchLabel}
                        title={dict.header.searchLabel}
                        className="mr-1 inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-secondary transition-colors hover:border-foreground/30 hover:text-foreground"
                    >
                        <Search className="w-4 h-4" aria-hidden="true" />
                    </LocalizedLink>
                    {translatedNavItems.map((item) => {
                        const target = resolveStaticRoute(item.routeKey, locale)
                        const trimmedHref = target.href.replace(/\/$/, '')
                        const isActive =
                            pathname === target.href ||
                            pathname === trimmedHref ||
                            (trimmedHref.length > 1 && pathname?.startsWith(`${trimmedHref}/`))
                        return (
                            <LocalizedLink
                                key={item.routeKey}
                                routeKey={item.routeKey}
                                badgeClassName="ml-1 inline-flex items-center rounded border border-border px-1 py-0 text-[9px] font-semibold uppercase tracking-wider text-muted align-middle"
                                aria-current={isActive ? 'page' : undefined}
                                className={cn(
                                    'px-2 xl:px-2.5 py-2 text-sm font-medium transition-colors whitespace-nowrap',
                                    isActive
                                        ? 'text-foreground underline decoration-accent decoration-2 underline-offset-[10px]'
                                        : 'text-secondary hover:text-foreground',
                                )}
                            >
                                {item.label}
                            </LocalizedLink>
                        )
                    })}
                    <LocalizedLink
                        routeKey="sos"
                        className={cn(
                            'ml-1.5 px-2.5 py-2 text-sm font-semibold whitespace-nowrap',
                            isSosActive ? 'text-sos underline decoration-sos decoration-2 underline-offset-[10px]' : 'text-sos hover:text-sos-hover',
                        )}
                    >
                        {dict.header.sosLabel}
                    </LocalizedLink>

                    {isEn && italianOnlyNavItems.length > 0 && (
                        <div ref={moreItRef} className="relative ml-2 pl-2 border-l border-border">
                            <button
                                type="button"
                                aria-expanded={isMoreItOpen}
                                aria-controls="more-in-italian-menu"
                                onClick={() => setIsMoreItOpen((v) => !v)}
                                className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-secondary hover:text-foreground hover:border-foreground/30 transition-colors whitespace-nowrap"
                            >
                                More in Italian
                                <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', isMoreItOpen && 'rotate-180')} aria-hidden="true" />
                            </button>
                            {isMoreItOpen && (
                                <div
                                    id="more-in-italian-menu"
                                    className="absolute right-0 mt-2 w-60 rounded-xl border border-border bg-surface p-2 shadow-lg z-50 grid gap-0.5"
                                >
                                    <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                                        More in Italian
                                    </p>
                                    {italianOnlyNavItems.map((item) => (
                                        <LocalizedLink
                                            key={item.routeKey}
                                            routeKey={item.routeKey}
                                            onClick={() => setIsMoreItOpen(false)}
                                            badgeClassName="ml-auto inline-flex items-center rounded border border-border px-1 py-0 text-[9px] font-semibold uppercase text-muted"
                                            className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-secondary hover:bg-surface-muted hover:text-foreground"
                                        >
                                            {item.label}
                                        </LocalizedLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </nav>

                <div className="flex lg:hidden items-center gap-2">
                    <ThemeToggle className="h-10 w-10" />
                    <LocalizedLink
                        routeKey="search"
                        aria-label={dict.header.searchLabel}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-secondary"
                    >
                        <Search className="w-5 h-5" aria-hidden="true" />
                    </LocalizedLink>
                    <LocalizedLink
                        routeKey="sos"
                        className="px-3 py-2 rounded-md text-xs font-semibold text-sos border border-sos/30"
                    >
                        {dict.header.sosLabel}
                    </LocalizedLink>
                    <button
                        type="button"
                        className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-border bg-surface"
                        aria-label={isMenuOpen ? dict.header.closeMenu : dict.header.openMenu}
                        aria-expanded={isMenuOpen}
                        aria-controls="menu-mobile"
                        onClick={() => setIsMenuOpen((o) => !o)}
                    >
                        {isMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <nav
                    id="menu-mobile"
                    aria-label={dict.header.mobileMenuAriaLabel}
                    className="lg:hidden border-t border-border bg-surface p-4 grid gap-1"
                >
                    <LanguageSwitcher
                        variant="mobile"
                        onSelect={() => setIsMenuOpen(false)}
                        className="mb-2"
                    />
                    {translatedNavItems.map((item) => (
                        <LocalizedLink
                            key={item.routeKey}
                            routeKey={item.routeKey}
                            onClick={() => setIsMenuOpen(false)}
                            className="px-4 py-3 rounded-md text-sm font-medium text-foreground hover:bg-surface-muted"
                        >
                            {item.label}
                        </LocalizedLink>
                    ))}
                    <LocalizedLink
                        routeKey="sos"
                        onClick={() => setIsMenuOpen(false)}
                        className="mt-1 px-4 py-3 rounded-md text-sm font-semibold text-sos border border-sos/30 text-center"
                    >
                        {dict.header.sosMobileCta}
                    </LocalizedLink>

                    {isEn && italianOnlyNavItems.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-border grid gap-1">
                            <p className="px-4 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
                                More in Italian
                            </p>
                            {italianOnlyNavItems.map((item) => (
                                <LocalizedLink
                                    key={item.routeKey}
                                    routeKey={item.routeKey}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="px-4 py-2.5 rounded-md text-sm font-medium text-secondary hover:bg-surface-muted flex items-center justify-between"
                                >
                                    {item.label}
                                </LocalizedLink>
                            ))}
                        </div>
                    )}
                </nav>
            )}
            <FestiveGarland />
        </header>
    )
}
