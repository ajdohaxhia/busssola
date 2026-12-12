import type { EnglishModuleTranslation } from '../types'
import { EN_MODULO_09 } from './modulo-09-documenti-identita'
import { EN_CIE_RICHIESTA } from './cie-richiesta'
import { EN_CAMBIO_RESIDENZA } from './cambio-residenza'

export const EN_MODULES_MAP: Record<string, EnglishModuleTranslation> = {
    'modulo-09-documenti-identita': EN_MODULO_09,
    'cie-richiesta': EN_CIE_RICHIESTA,
    'cambio-residenza': EN_CAMBIO_RESIDENZA,
}

export function getEnglishModuleTranslation(moduleId: string): EnglishModuleTranslation | undefined {
    return EN_MODULES_MAP[moduleId]
}
