'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, Home, Search, ArrowRight, Zap, CheckSquare } from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import type { Locale } from '@/i18n/locales'
import { getDictionary } from '@/i18n/dictionaries'
import { STATIC_ROUTES } from '@/i18n/routes'

export function NotFoundView({ locale: initialLocale = 'it' }: { locale?: Locale }) {
    const [effectiveLocale, setEffectiveLocale] = useState<Locale>(initialLocale)

    useEffect(() => {
        if (typeof window !== 'undefined' && window.location.pathname.startsWith('/en')) {
            setEffectiveLocale('en')
        }
    }, [])

    const dict = getDictionary(effectiveLocale)
    const isEn = effectiveLocale === 'en'

    return (
        <Container size="md" className="py-24 min-h-[70vh] flex flex-col items-center justify-center text-center space-y-8">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative"
            >
                <div className="w-20 h-20 bg-accent-bg rounded-2xl flex items-center justify-center text-accent mb-4 mx-auto">
                    <Compass size={40} className="rotate-45" aria-hidden="true" />
                </div>
                <h1 className="text-8xl font-display font-bold text-foreground/10 absolute -top-12 left-1/2 -translate-x-1/2 -z-10 select-none">
                    404
                </h1>
            </motion.div>

            <div className="space-y-4 max-w-lg">
                <h2 className="text-3xl font-display font-semibold text-foreground tracking-tight">
                    {dict.notFound.title}
                </h2>
                <p className="text-lg text-secondary leading-relaxed">
                    {dict.notFound.description}
                </p>
            </div>

            {isEn ? (
                <div className="flex flex-wrap justify-center gap-4 pt-4">
                    <Link
                        href={STATIC_ROUTES.home.en}
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold hover:bg-primary-hover transition-colors"
                    >
                        <Home size={18} /> {dict.notFound.homeLabel}
                    </Link>
                    <Link
                        href={STATIC_ROUTES.about.en}
                        className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-5 py-2.5 rounded-lg font-semibold hover:bg-surface-muted transition-colors"
                    >
                        <Search size={18} /> {dict.notFound.tipsLabel}
                    </Link>
                    <Link
                        href={STATIC_ROUTES.home.it}
                        hrefLang="it"
                        data-it-only="true"
                        className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-5 py-2.5 rounded-lg font-semibold hover:bg-surface-muted transition-colors"
                    >
                        <Compass size={18} /> {dict.notFound.guidesLabel}
                        <span className="ml-1 rounded border border-border bg-surface-muted px-1 py-0.5 text-[10px] font-semibold uppercase text-muted" aria-hidden="true">IT</span>
                    </Link>
                </div>
            ) : (
                <div className="flex flex-wrap justify-center gap-4 pt-4">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold hover:bg-primary-hover transition-colors"
                    >
                        <Home size={18} /> {dict.notFound.homeLabel}
                    </Link>
                    <Link
                        href="/moduli"
                        className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-5 py-2.5 rounded-lg font-semibold hover:bg-surface-muted transition-colors"
                    >
                        <Search size={18} /> {dict.notFound.guidesLabel}
                    </Link>
                    <Link
                        href="/checklist"
                        className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-5 py-2.5 rounded-lg font-semibold hover:bg-surface-muted transition-colors"
                    >
                        <CheckSquare size={18} /> {dict.notFound.checklistsLabel}
                    </Link>
                    <Link
                        href="/tips"
                        className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-5 py-2.5 rounded-lg font-semibold hover:bg-surface-muted transition-colors"
                    >
                        <Zap size={18} /> {dict.notFound.tipsLabel}
                    </Link>
                </div>
            )}

            <div className="pt-12 border-t border-border w-full max-w-xs mx-auto">
                <p className="text-sm text-muted mb-2">{dict.notFound.emergencyEyebrow}</p>
                <Link
                    href={isEn ? STATIC_ROUTES.sos.en : STATIC_ROUTES.sos.it}
                    className="text-sos font-semibold flex items-center justify-center gap-2 hover:underline"
                >
                    {dict.notFound.sosLabel} <ArrowRight size={16} />
                </Link>
            </div>
        </Container>
    )
}
