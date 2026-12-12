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
                <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-4 mx-auto">
                    <Compass size={48} className="rotate-45" />
                </div>
                <h1 className="text-8xl font-display font-bold text-foreground/10 absolute -top-12 left-1/2 -translate-x-1/2 -z-10 select-none">
                    404
                </h1>
            </motion.div>

            <div className="space-y-4 max-w-lg">
                <h2 className="text-3xl font-display font-bold text-foreground tracking-tight">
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
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all"
                    >
                        <Home size={18} /> {dict.notFound.homeLabel}
                    </Link>
                    <Link
                        href={STATIC_ROUTES.about.en}
                        className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-6 py-3 rounded-xl font-bold hover:bg-surface-muted transition-all"
                    >
                        <Search size={18} /> {dict.notFound.tipsLabel}
                    </Link>
                    <Link
                        href={STATIC_ROUTES.home.it}
                        hrefLang="it"
                        data-it-only="true"
                        className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-6 py-3 rounded-xl font-bold hover:bg-surface-muted transition-all"
                    >
                        <Compass size={18} /> {dict.notFound.guidesLabel}
                        <span className="ml-1 rounded border border-border bg-surface-muted px-1 py-0.5 text-[10px] font-semibold uppercase text-muted" aria-hidden="true">IT</span>
                    </Link>
                </div>
            ) : (
                <div className="flex flex-wrap justify-center gap-4 pt-4">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all"
                    >
                        <Home size={18} /> {dict.notFound.homeLabel}
                    </Link>
                    <Link
                        href="/moduli"
                        className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-6 py-3 rounded-xl font-bold hover:bg-surface-muted transition-all"
                    >
                        <Search size={18} /> {dict.notFound.guidesLabel}
                    </Link>
                    <Link
                        href="/checklist"
                        className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-6 py-3 rounded-xl font-bold hover:bg-surface-muted transition-all"
                    >
                        <CheckSquare size={18} /> {dict.notFound.checklistsLabel}
                    </Link>
                    <Link
                        href="/tips"
                        className="inline-flex items-center gap-2 bg-surface border border-border text-foreground px-6 py-3 rounded-xl font-bold hover:bg-surface-muted transition-all"
                    >
                        <Zap size={18} /> {dict.notFound.tipsLabel}
                    </Link>
                </div>
            )}

            <div className="pt-12 border-t border-border w-full max-w-xs mx-auto">
                <p className="text-sm text-secondary/60 mb-4 uppercase tracking-widest font-black">{dict.notFound.emergencyEyebrow}</p>
                <Link
                    href={isEn ? STATIC_ROUTES.sos.en : STATIC_ROUTES.sos.it}
                    className="text-sos font-black flex items-center justify-center gap-2 hover:underline tracking-widest uppercase"
                >
                    {dict.notFound.sosLabel} <ArrowRight size={16} />
                </Link>
            </div>
        </Container>
    )
}
