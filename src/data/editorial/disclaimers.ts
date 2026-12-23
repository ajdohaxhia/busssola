import type { Bilingual } from '@/data/topics'

/**
 * Avvertenze obbligatorie per ambito (AGENTS.md, §3). Testo unico per termini d’uso e guide:
 * si modifica solo qui.
 */
export type DisclaimerId = 'salute' | 'finanza' | 'legale'

export const DISCLAIMERS: Record<DisclaimerId, { label: Bilingual; text: Bilingual }> = {
    salute: {
        label: { it: 'Salute e psicologia', en: 'Health & Psychology' },
        text: {
            it: 'Contenuto puramente divulgativo e informativo. Non costituisce diagnosi medica né percorso psicoterapeutico. In caso di sofferenza psicologica acuta o emergenze, contatta il 112 o il Telefono Amico (02 2327 2327).',
            en: 'Purely educational and informational content. It does not constitute a medical diagnosis or psychotherapeutic treatment. In the event of acute psychological distress or emergencies, contact 112 or Telefono Amico (02 2327 2327).',
        },
    },
    finanza: {
        label: { it: 'Finanza personale', en: 'Personal Finance' },
        text: {
            it: 'I contenuti di Busssola sono formulati a scopo educativo e informativo e non costituiscono in alcun modo consulenza finanziaria personalizzata ai sensi del TUF. Prima di compiere scelte d’investimento, valuta il tuo profilo di rischio o consulta un consulente autonomo iscritto all’albo OCF.',
            en: 'Busssola’s content is formulated for educational and informational purposes and does not in any way constitute personalised financial advice pursuant to Italy’s Consolidated Law on Finance (TUF). Before making investment decisions, assess your risk profile or consult an independent adviser registered with OCF.',
        },
    },
    legale: {
        label: { it: 'Legale e burocratico', en: 'Legal & Bureaucracy' },
        text: {
            it: 'Busssola è una guida civica indipendente e non sostituisce gli sportelli ufficiali della Pubblica Amministrazione o l’assistenza legale professionale.',
            en: 'Busssola is an independent civic guide and does not replace official Public Administration desks or professional legal assistance.',
        },
    },
}

export const DISCLAIMER_IDS = Object.keys(DISCLAIMERS) as DisclaimerId[]

const HEALTH_CATEGORIES = new Set(['sanita', 'disabilita', 'anziani'])
/** Sextortion, adescamento e stalking: guide per chi può trovarsi in forte sofferenza psicologica. */
const HEALTH_MODULES = /^modulo-0[456]b?-/
const FINANCE_CATEGORIES = new Set(['soldi'])
const FINANCE_MODULES = new Set(['modulo-27-pensioni-previdenza'])

/** Avvertenze da mostrare in fondo a una guida, secondo il suo argomento. */
export function disclaimersForLesson(moduleId: string, category?: string): DisclaimerId[] {
    const ids: DisclaimerId[] = []
    if (HEALTH_CATEGORIES.has(category ?? '') || HEALTH_MODULES.test(moduleId)) ids.push('salute')
    if (FINANCE_CATEGORIES.has(category ?? '') || FINANCE_MODULES.has(moduleId)) ids.push('finanza')
    ids.push('legale')
    return ids
}
