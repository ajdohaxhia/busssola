import { cn } from '@/lib/utils'

/** Pannello dei filtri: leggero, senza ombre, nascosto in stampa. */
export const FILTER_PANEL =
    'grid grid-cols-1 items-start gap-6 rounded-xl border border-border bg-surface p-5 text-left md:grid-cols-2 md:p-6 print:hidden'

/** Etichetta piccola sopra un campo dei filtri. */
export const FILTER_LABEL = 'flex items-center gap-1.5 text-xs font-semibold text-muted'

/** Riquadro tratteggiato per le ricerche senza risultati. */
export const EMPTY_STATE =
    'col-span-full flex flex-col items-center rounded-xl border border-dashed border-border bg-surface px-6 py-16 text-center'

/** Link testuale piccolo, in colore accento. */
export const TEXT_LINK = 'inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline underline-offset-4'

/** Filtro a pillola: quello attivo è pieno, gli altri restano leggeri. */
export function chipClass(active: boolean) {
    return cn(
        'rounded-full border px-3 py-1.5 text-sm transition-colors',
        active
            ? 'border-foreground bg-foreground text-background'
            : 'border-border bg-surface text-secondary hover:border-foreground/40 hover:text-foreground',
    )
}
