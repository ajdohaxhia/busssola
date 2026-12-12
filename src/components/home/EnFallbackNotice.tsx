'use client'

import { useEffect, useState } from 'react'
import { Info, X } from 'lucide-react'
import { useDictionary } from '@/i18n/LocaleContext'
import { EN_FALLBACK_SESSION_KEY } from '@/components/layout/LanguageSwitcher'

/**
 * Mostrato solo client-side quando l'utente arriva su `/en/` dal selettore lingua
 * di una pagina italiana che non ha ancora una versione inglese.
 */
export function EnFallbackNotice() {
    const [fromPath, setFromPath] = useState<string | null>(null)
    const dict = useDictionary().languageSwitcher

    useEffect(() => {
        try {
            const stored = window.sessionStorage.getItem(EN_FALLBACK_SESSION_KEY)
            if (stored) {
                setFromPath(stored)
                window.sessionStorage.removeItem(EN_FALLBACK_SESSION_KEY)
            }
        } catch {
            // ignore storage errors
        }
    }, [])

    if (!fromPath) return null

    return (
        <aside
            role="status"
            aria-live="polite"
            className="flex items-start justify-between gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-4 text-sm text-foreground"
        >
            <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="space-y-1">
                    <p className="font-semibold">{dict.fallbackBannerTitle}</p>
                    <p className="text-secondary">
                        {dict.fallbackBannerBody}{' '}
                        <span className="font-mono text-xs text-muted">({fromPath})</span>
                    </p>
                </div>
            </div>
            <button
                type="button"
                onClick={() => setFromPath(null)}
                aria-label={dict.fallbackBannerDismiss}
                className="rounded-md p-1 text-secondary hover:bg-surface hover:text-foreground"
            >
                <X className="h-4 w-4" aria-hidden="true" />
            </button>
        </aside>
    )
}
