import { DISCLAIMERS, type DisclaimerId } from '@/data/editorial/disclaimers'
import type { Locale } from '@/i18n/locales'
import { cn } from '@/lib/utils'

/** Avvertenze di legge in fondo a una pagina. I testi stanno in `src/data/editorial/disclaimers.ts`. */
export function Disclaimers({ ids, locale = 'it', className }: { ids: DisclaimerId[]; locale?: Locale; className?: string }) {
    return (
        <div className={cn('space-y-2 text-xs leading-relaxed text-muted', className)}>
            {ids.map((id) => (
                <p key={id}>{DISCLAIMERS[id].text[locale]}</p>
            ))}
        </div>
    )
}
