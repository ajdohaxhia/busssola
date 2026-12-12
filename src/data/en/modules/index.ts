import type { EnglishModuleTranslation } from '../types'
import { EN_MODULO_09 } from './modulo-09-documenti-identita'
import { EN_CIE_RICHIESTA } from './cie-richiesta'
import { EN_CAMBIO_RESIDENZA } from './cambio-residenza'
import { EN_MODULO_11 } from './modulo-11-documenti-identita-avanzata'
import { EN_MODULO_17 } from './modulo-17-immigrazione'
import { EN_MODULO_13 } from './modulo-13-casa-residenza'

export const EN_MODULES_MAP: Record<string, EnglishModuleTranslation> = {
    'modulo-09-documenti-identita': EN_MODULO_09,
    'cie-richiesta': EN_CIE_RICHIESTA,
    'cambio-residenza': EN_CAMBIO_RESIDENZA,
    'modulo-11-documenti-identita-avanzata': EN_MODULO_11,
    'modulo-17-immigrazione': EN_MODULO_17,
    'modulo-13-casa-residenza': EN_MODULO_13,
}

export function getEnglishModuleTranslation(moduleId: string): EnglishModuleTranslation | undefined {
    return EN_MODULES_MAP[moduleId]
}
