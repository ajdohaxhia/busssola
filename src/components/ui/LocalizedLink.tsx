'use client'

import type { ComponentProps, ReactNode } from 'react'
import Link from 'next/link'
import { useLocale } from '@/i18n/LocaleContext'
import type { Locale } from '@/i18n/locales'
import { resolvePathForLocale, resolveStaticRoute, type StaticRouteKey } from '@/i18n/routes'
import { getDictionary } from '@/i18n/dictionaries'

type NextLinkProps = Omit<ComponentProps<typeof Link>, 'href'>

export interface LocalizedLinkProps extends NextLinkProps {
    routeKey?: StaticRouteKey
    href?: string
    locale?: Locale
    badgeClassName?: string
    hideItalianBadge?: boolean
    children: ReactNode
}

/**
 * Link centralizzato basato su `src/i18n/routes.ts`.
 * In inglese, se la destinazione non è ancora tradotta, punta esplicitamente
 * alla pagina italiana marcandola con `hrefLang="it"`, `data-it-only="true"`
 * e il badge visibile `(IT)`.
 */
export function LocalizedLink({
    routeKey,
    href,
    locale: localeProp,
    badgeClassName,
    hideItalianBadge = false,
    title,
    children,
    ...rest
}: LocalizedLinkProps) {
    const contextLocale = useLocale()
    const locale = localeProp ?? contextLocale
    const dict = getDictionary(locale)

    const resolved = routeKey
        ? resolveStaticRoute(routeKey, locale)
        : resolvePathForLocale(href ?? '/', locale)

    if (resolved.isItalianFallback) {
        return (
            <Link
                href={resolved.href}
                hrefLang="it"
                data-it-only="true"
                title={title ?? `${dict.header.italianOnlyHint.replace(/[()]/g, '')}`}
                {...rest}
            >
                {children}
                {!hideItalianBadge && (
                    <>
                        <span
                            aria-hidden="true"
                            className={
                                badgeClassName ??
                                'ml-1.5 inline-flex items-center rounded border border-border bg-surface-muted px-1 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted align-middle'
                            }
                        >
                            {dict.header.italianOnlyBadge}
                        </span>
                        <span className="sr-only"> {dict.header.italianOnlyHint}</span>
                    </>
                )}
            </Link>
        )
    }

    return (
        <Link href={resolved.href} title={title} {...rest}>
            {children}
        </Link>
    )
}
