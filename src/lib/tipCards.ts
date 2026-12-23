import type { LifeHack } from '@/types'

/** Solo i campi mostrati nell'elenco dei trucchi: il resto non va mandato al browser. */
export const tipCards = (tips: LifeHack[]) =>
    tips.map(({ slug, title, summary, category, badges }) => ({ slug, title, summary, category, badges }))
