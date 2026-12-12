'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'
import { THEME_STORAGE_KEY } from '@/lib/theme'
import { useDictionary } from '@/i18n/LocaleContext'

function applyTheme(dark: boolean) {
    document.documentElement.classList.toggle('dark', dark)
    const meta = document.querySelector('meta[name="theme-color"]:not([media])')
    if (meta) meta.setAttribute('content', dark ? '#0B0B0C' : '#FAFAFA')
}

/** Pulsante tema chiaro/scuro: la scelta viene salvata e ha la precedenza sul sistema. */
export function ThemeToggle({ className }: { className?: string }) {
    const [dark, setDark] = useState<boolean | null>(null)
    const dict = useDictionary()

    useEffect(() => {
        setDark(document.documentElement.classList.contains('dark'))
        const mq = window.matchMedia('(prefers-color-scheme: dark)')
        const onChange = (e: MediaQueryListEvent) => {
            if (localStorage.getItem(THEME_STORAGE_KEY)) return
            applyTheme(e.matches)
            setDark(e.matches)
        }
        mq.addEventListener('change', onChange)
        return () => mq.removeEventListener('change', onChange)
    }, [])

    const toggle = () => {
        const next = !dark
        applyTheme(next)
        setDark(next)
        try {
            localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light')
        } catch {
            /* archiviazione non disponibile: il tema vale solo per questa pagina */
        }
    }

    const label = dark ? dict.theme.activateLight : dict.theme.activateDark
    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={label}
            title={label}
            className={cn(
                'inline-flex items-center justify-center rounded-md border border-border bg-surface text-secondary transition-colors hover:border-foreground/30 hover:text-foreground',
                className,
            )}
        >
            {/* Prima dell'idratazione mostriamo entrambe le icone via CSS, così non c'è salto */}
            <Moon className={cn('h-4 w-4', dark === null ? 'dark:hidden' : dark && 'hidden')} aria-hidden="true" />
            <Sun className={cn('h-4 w-4', dark === null ? 'hidden dark:block' : !dark && 'hidden')} aria-hidden="true" />
        </button>
    )
}
