'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Phone, ExternalLink, AlertTriangle, MessageSquareHeart } from 'lucide-react'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { useDictionary } from '@/i18n/LocaleContext'

const OPEN_EVENT = 'busssola:open-sos'

/** Apre il pannello SOS (numeri di emergenza) da qualsiasi punto del sito, per esempio dal pulsante SOS del menu. */
export function openSosDialog() {
    window.dispatchEvent(new Event(OPEN_EVENT))
}

/**
 * Pannello SOS: 112, 1522, 114 e link al Centro SOS.
 * Non disegna più un pulsante fisso sopra i contenuti: si apre dal pulsante SOS sempre visibile nel menu in alto.
 */
export function SOSButton() {
    const [isOpen, setIsOpen] = useState(false)
    const dict = useDictionary()
    const closeRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        const open = () => setIsOpen(true)
        window.addEventListener(OPEN_EVENT, open)
        return () => window.removeEventListener(OPEN_EVENT, open)
    }, [])

    useEffect(() => {
        if (!isOpen) return
        const previouslyFocused = document.activeElement as HTMLElement | null
        closeRef.current?.focus()
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => {
            window.removeEventListener('keydown', onKeyDown)
            previouslyFocused?.focus?.()
        }
    }, [isOpen])

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0 bg-foreground/50"
                        />

                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 10 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 10 }}
                            className="relative w-full max-w-lg bg-surface border border-border rounded-xl overflow-hidden"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="sos-dialog-title"
                        >
                            <div className="bg-sos text-sos-foreground p-6 relative">
                                <button
                                    ref={closeRef}
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-md"
                                    aria-label={dict.sosButton.closeLabel}
                                >
                                    <X size={20} />
                                </button>
                                <div className="flex items-center gap-3 mb-2 pr-10">
                                    <AlertTriangle size={28} className="shrink-0" />
                                    <h2 id="sos-dialog-title" className="text-2xl font-display font-semibold">
                                        {dict.sosButton.dangerTitle}
                                    </h2>
                                </div>
                                <p className="text-sm text-white/90 leading-relaxed">
                                    {dict.sosButton.dangerBody}
                                </p>
                                <a
                                    href="tel:112"
                                    className="mt-5 flex items-center justify-center gap-2 w-full py-4 rounded-lg bg-white text-sos font-semibold text-lg"
                                >
                                    <Phone size={20} /> {dict.sosButton.call112}
                                </a>
                            </div>

                            <div className="p-6 space-y-3 bg-surface">
                                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                                    {dict.sosButton.otherNumbersLabel}
                                </p>
                                <a href="tel:1522" className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-surface-muted">
                                    <span>
                                        <span className="block font-semibold text-foreground">{dict.sosButton.line1522Title}</span>
                                        <span className="text-sm text-muted">{dict.sosButton.line1522Subtitle}</span>
                                    </span>
                                    <Phone size={16} className="text-sos shrink-0" />
                                </a>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <a
                                        href="https://www.1522.eu/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between px-3 py-2.5 text-xs font-medium border border-border rounded-lg hover:bg-surface-muted"
                                    >
                                        <span className="inline-flex items-center gap-1.5">
                                            <MessageSquareHeart size={14} className="text-sos shrink-0" />
                                            {dict.sosButton.chat1522Label}
                                        </span>
                                        <ExternalLink size={12} className="text-muted shrink-0" />
                                    </a>
                                    <LocalizedLink
                                        href="/moduli/modulo-06-stalking-doxxing/1522-centri-antiviolenza-reddito-liberta-tutele/"
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center justify-between px-3 py-2.5 text-xs font-medium border border-border rounded-lg hover:bg-surface-muted text-foreground"
                                    >
                                        <span>{dict.sosButton.centers1522Label}</span>
                                        <ExternalLink size={12} className="text-primary shrink-0" />
                                    </LocalizedLink>
                                </div>
                                <a href="tel:114" className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-surface-muted">
                                    <span>
                                        <span className="block font-semibold text-foreground">114</span>
                                        <span className="text-sm text-muted">{dict.sosButton.line114Subtitle}</span>
                                    </span>
                                    <Phone size={16} className="text-sos" />
                                </a>
                                <LocalizedLink
                                    routeKey="sos"
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center justify-center gap-2 w-full py-4 text-sm font-medium text-accent border border-border rounded-lg hover:bg-surface-hover"
                                >
                                    {dict.sosButton.allProtocolsCta} <ExternalLink size={14} />
                                </LocalizedLink>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    )
}
