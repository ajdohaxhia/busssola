'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Globe } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLocale, useDictionary } from '@/i18n/LocaleContext'
import { getLanguageSwitchTarget } from '@/i18n/routes'

export const EN_FALLBACK_SESSION_KEY = 'busssola-en-fallback-from'

interface LanguageSwitcherProps {
    variant?: 'header' | 'mobile'
    onSelect?: () => void
    className?: string
}

export function LanguageSwitcher({
    variant = 'header',
    onSelect,
    className,
}: LanguageSwitcherProps) {
    const pathname = usePathname()
    const locale = useLocale()
    const dict = useDictionary()

    const itTarget = getLanguageSwitchTarget(pathname, 'it')
    const enTarget = getLanguageSwitchTarget(pathname, 'en')

    const markEnFallbackIfNeeded = () => {
        if (!enTarget.translated && typeof window !== 'undefined') {
            try {
                window.sessionStorage.setItem(EN_FALLBACK_SESSION_KEY, pathname || '/')
            } catch {
                // ignore storage errors in private mode
            }
        }
        onSelect?.()
    }

    if (variant === 'mobile') {
        return (
            <div
                className={cn('rounded-lg border border-border bg-background/60 p-3 space-y-2', className)}
                role="group"
                aria-label={dict.languageSwitcher.groupAriaLabel}
            >
                <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        {dict.languageSwitcher.groupAriaLabel}
                    </span>
                    <div className="inline-flex rounded-md border border-border bg-surface p-0.5">
                        {locale === 'it' ? (
                            <span
                                aria-current="true"
                                className="rounded px-2.5 py-1 text-xs font-semibold bg-foreground text-background"
                            >
                                {dict.languageSwitcher.itLabel}
                            </span>
                        ) : (
                            <Link
                                href={itTarget.href}
                                hrefLang="it"
                                lang="it"
                                data-language-switch="it"
                                onClick={onSelect}
                                aria-label={dict.languageSwitcher.switchToItTitle}
                                className="rounded px-2.5 py-1 text-xs font-semibold text-secondary hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                            >
                                {dict.languageSwitcher.itLabel}
                            </Link>
                        )}

                        {locale === 'en' ? (
                            <span
                                aria-current="true"
                                className="rounded px-2.5 py-1 text-xs font-semibold bg-foreground text-background"
                            >
                                {dict.languageSwitcher.enLabel}
                            </span>
                        ) : (
                            <Link
                                href={enTarget.href}
                                hrefLang="en"
                                lang="en"
                                data-language-switch="en"
                                onClick={markEnFallbackIfNeeded}
                                aria-label={
                                    enTarget.translated
                                        ? dict.languageSwitcher.switchToEnTitle
                                        : dict.languageSwitcher.fallbackToEnHomeTitle
                                }
                                title={
                                    enTarget.translated
                                        ? dict.languageSwitcher.switchToEnTitle
                                        : dict.languageSwitcher.fallbackToEnHomeTitle
                                }
                                className="rounded px-2.5 py-1 text-xs font-semibold text-secondary hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                            >
                                {dict.languageSwitcher.enLabel}
                                {!enTarget.translated && (
                                    <span className="ml-1 text-[10px] font-normal text-muted" aria-hidden="true">
                                        ↗
                                    </span>
                                )}
                            </Link>
                        )}
                    </div>
                </div>
                {locale === 'it' && !enTarget.translated && (
                    <p className="text-xs text-muted">{dict.languageSwitcher.fallbackMobileNote}</p>
                )}
            </div>
        )
    }

    return (
        <div
            role="group"
            aria-label={dict.languageSwitcher.groupAriaLabel}
            className={cn(
                'mr-1 inline-flex items-center rounded-md border border-border bg-surface p-0.5 text-xs font-semibold',
                className,
            )}
        >
            {locale === 'it' ? (
                <span
                    aria-current="true"
                    className="rounded px-2 py-1.5 leading-none bg-foreground text-background"
                >
                    {dict.languageSwitcher.itLabel}
                </span>
            ) : (
                <Link
                    href={itTarget.href}
                    hrefLang="it"
                    lang="it"
                    data-language-switch="it"
                    onClick={onSelect}
                    aria-label={dict.languageSwitcher.switchToItTitle}
                    title={dict.languageSwitcher.switchToItTitle}
                    className="rounded px-2 py-1.5 leading-none text-secondary transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent"
                >
                    {dict.languageSwitcher.itLabel}
                </Link>
            )}

            {locale === 'en' ? (
                <span
                    aria-current="true"
                    className="rounded px-2 py-1.5 leading-none bg-foreground text-background"
                >
                    {dict.languageSwitcher.enLabel}
                </span>
            ) : (
                <Link
                    href={enTarget.href}
                    hrefLang="en"
                    lang="en"
                    data-language-switch="en"
                    onClick={markEnFallbackIfNeeded}
                    aria-label={
                        enTarget.translated
                            ? dict.languageSwitcher.switchToEnTitle
                            : dict.languageSwitcher.fallbackToEnHomeTitle
                    }
                    title={
                        enTarget.translated
                            ? dict.languageSwitcher.switchToEnTitle
                            : dict.languageSwitcher.fallbackToEnHomeTitle
                    }
                    className="group relative rounded px-2 py-1.5 leading-none text-secondary transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent"
                >
                    <span>{dict.languageSwitcher.enLabel}</span>
                    {!enTarget.translated && (
                        <>
                            <span className="ml-0.5 text-[10px] text-muted" aria-hidden="true">
                                ↗
                            </span>
                            <span
                                role="tooltip"
                                className="pointer-events-none invisible absolute right-0 top-full z-50 mt-2 w-60 rounded-lg border border-border bg-surface p-2.5 text-[11px] font-normal leading-snug text-secondary shadow-lg opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-visible:visible group-focus-visible:opacity-100"
                            >
                                {dict.languageSwitcher.fallbackToEnHomeTitle}
                            </span>
                        </>
                    )}
                </Link>
            )}
        </div>
    )
}
