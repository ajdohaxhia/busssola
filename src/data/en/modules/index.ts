import type { EnglishModuleTranslation } from '../types'
import { EN_MODULO_09 } from './modulo-09-documenti-identita'
import { EN_CIE_RICHIESTA } from './cie-richiesta'

export const EN_MODULES_MAP: Record<string, EnglishModuleTranslation> = {
    'modulo-09-documenti-identita': EN_MODULO_09,
    'cie-richiesta': EN_CIE_RICHIESTA,
}

export function getEnglishModuleTranslation(moduleId: string): EnglishModuleTranslation | undefined {
    return EN_MODULES_MAP[moduleId]
}
