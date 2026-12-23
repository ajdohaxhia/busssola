'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { Copy, Printer } from 'lucide-react'
import { toast } from 'sonner'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { useLocale } from '@/i18n/LocaleContext'
import { triggerConfetti } from '@/lib/confetti'
import { useGameStore } from '@/store/useGameStore'

/**
 * Le uniche parti interattive di una guida. Il resto è HTML già pronto:
 * qui non si importano mai guide, fonti o traduzioni.
 */

/** Avanzamento della lettura, subito sotto la barra in alto. */
export function ReadingProgress() {
    const barRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        let frame = 0
        const update = () => {
            frame = 0
            const { scrollHeight, clientHeight, scrollTop } = document.documentElement
            const max = scrollHeight - clientHeight
            if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollTop / max) : 0})`
        }
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update)
        }
        update()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
        }
    }, [])

    return (
        <div
            ref={barRef}
            className="fixed top-16 left-0 right-0 z-40 h-0.5 origin-left bg-accent print:hidden"
            style={{ transform: 'scaleX(0)' }}
            aria-hidden="true"
        />
    )
}

export function PrintGuideButton() {
    const locale = useLocale()
    return (
        <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-md px-1 hover:text-foreground"
        >
            <Printer className="h-4 w-4" aria-hidden="true" /> {locale === 'en' ? 'Print guide' : 'Stampa guida'}
        </button>
    )
}

export function CopyLinkButton({ url }: { url: string }) {
    const isEn = useLocale() === 'en'
    const label = isEn ? 'Copy official link' : 'Copia link ufficiale'
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={() => {
                navigator.clipboard.writeText(url)
                toast.success(isEn ? 'Link copied to clipboard' : 'Link copiato negli appunti')
            }}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-secondary hover:text-foreground print:hidden"
        >
            <Copy className="h-4 w-4" aria-hidden="true" />
        </button>
    )
}

/** Il link porta alla guida successiva (o al modulo); al clic segna solo i progressi sul dispositivo. */
export function CompleteLessonLink({
    href,
    moduleId,
    lessonId,
    isLastLesson,
    className,
    children,
}: {
    href: string
    moduleId: string
    lessonId: string
    isLastLesson: boolean
    className?: string
    children: ReactNode
}) {
    const isEn = useLocale() === 'en'
    const { completeLesson, completeModule } = useGameStore()

    const markCompleted = () => {
        completeLesson(moduleId, lessonId)
        toast.success(isEn ? 'Guide completed!' : 'Lezione Completata!', { position: 'top-center', duration: 2000 })
        if (isLastLesson) {
            completeModule(moduleId)
            triggerConfetti()
        }
    }

    return (
        <LocalizedLink href={href} onClick={markCompleted} className={className}>
            {children}
        </LocalizedLink>
    )
}
