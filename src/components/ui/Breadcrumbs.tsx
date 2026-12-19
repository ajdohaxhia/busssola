'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLocale } from '@/i18n/LocaleContext'
import { resolvePathForLocale, resolveStaticRoute } from '@/i18n/routes'
import { LocalizedLink } from '@/components/ui/LocalizedLink'

interface BreadcrumbItem {
    label: string
    href: string
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[]
    className?: string
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
    const locale = useLocale()
    const homeHref = resolveStaticRoute('home', locale).href

    return (
        <nav aria-label="Breadcrumb" className={cn('flex items-center text-sm text-muted', className)}>
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 list-none p-0 m-0 min-w-0" itemScope itemType="https://schema.org/BreadcrumbList">
                <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                    <Link href={homeHref} itemProp="item" className="hover:text-foreground transition-colors flex items-center gap-1">
                        <Home className="w-3.5 h-3.5" aria-hidden="true" />
                        <span itemProp="name" className="sr-only">Home</span>
                    </Link>
                    <meta itemProp="position" content="1" />
                </li>
                {items.map((item, index) => {
                    const isCurrent = index === items.length - 1
                    const resolved = !isCurrent ? resolvePathForLocale(item.href, locale) : null
                    return (
                        <li key={`${item.href}-${index}`} itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem" className="flex items-center gap-1.5 min-w-0">
                            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-muted/60" aria-hidden="true" />
                            {isCurrent ? (
                                <span className="text-foreground truncate max-w-[220px] sm:max-w-md" aria-current="page" itemProp="name">
                                    {item.label}
                                </span>
                            ) : resolved?.isItalianFallback ? (
                                <LocalizedLink href={item.href} locale={locale} itemProp="item" className="hover:text-foreground hover:underline underline-offset-4 transition-colors">
                                    <span itemProp="name">{item.label}</span>
                                </LocalizedLink>
                            ) : (
                                <Link href={resolved?.href ?? item.href} itemProp="item" className="hover:text-foreground hover:underline underline-offset-4 transition-colors">
                                    <span itemProp="name">{item.label}</span>
                                </Link>
                            )}
                            <meta itemProp="position" content={String(index + 2)} />
                        </li>
                    )
                })}
            </ol>
        </nav>
    )
}
