'use client'

import { cn } from '@/lib/utils'
import { formatDay } from '@/lib/formatDate'
import { useLocale } from '@/i18n/LocaleContext'
import { LocalizedLink } from '@/components/ui/LocalizedLink'

const COPY = {
    it: { note: 'Testo preparato con l’IA su fonti ufficiali', courtesy: '', checked: 'Ultimo controllo:' },
    en: {
        note: 'Text prepared and translated with AI from official sources',
        courtesy: 'This is a courtesy translation: the official Italian sources prevail.',
        checked: 'Last checked:',
    },
}

/**
 * Avviso di trasparenza sull’uso dell’IA (art. 50, par. 4, del regolamento UE 2024/1689).
 * Va all’inizio del testo, non in fondo e non solo nei termini d’uso.
 * In inglese porta anche l’avviso di traduzione di cortesia, così non servono due riquadri.
 */
export function AiNote({ checkedAt, className }: { checkedAt?: string; className?: string }) {
    const locale = useLocale()
    const copy = COPY[locale]
    return (
        <p className={cn('text-sm text-muted', className)}>
            <LocalizedLink href="/metodo-editoriale/#ia" className="underline underline-offset-4 hover:text-foreground">
                {copy.note}
            </LocalizedLink>
            {copy.courtesy && <>. {copy.courtesy}</>}
            {checkedAt && (
                <>
                    {copy.courtesy ? ' ' : ' · '}
                    {copy.checked} <time dateTime={checkedAt}>{formatDay(checkedAt, locale)}</time>
                </>
            )}
        </p>
    )
}
