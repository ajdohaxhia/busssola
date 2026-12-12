'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useDictionary, useLocale } from '@/i18n/LocaleContext'
import { resolveStaticRoute } from '@/i18n/routes'

export function GuideSearch({ initialQuery = '', variant = 'hero' }: { initialQuery?: string; variant?: 'hero' | 'bar' }) {
    const router = useRouter()
    const locale = useLocale()
    const dict = useDictionary()
    const [q, setQ] = useState(initialQuery)

    const searchBase = resolveStaticRoute('search', locale).href

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()
        const query = q.trim()
        router.push(query ? `${searchBase}?q=${encodeURIComponent(query)}` : searchBase)
    }

    return (
        <form onSubmit={onSubmit} className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" aria-hidden="true" />
            <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={dict.search.inputPlaceholder}
                className={
                    variant === 'hero'
                        ? 'w-full h-16 pl-14 pr-32 rounded-2xl border border-border bg-surface text-base'
                        : 'w-full h-12 pl-12 pr-24 rounded-xl border border-border bg-surface'
                }
                aria-label={dict.search.inputAriaLabel}
            />
            <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl">
                {dict.search.submitLabel}
            </Button>
        </form>
    )
}
