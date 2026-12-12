import type { EnglishModuleTranslation } from '../types'
import { EN_MODULO_09 } from './modulo-09-documenti-identita'

export const EN_MODULES_MAP: Record<string, EnglishModuleTranslation> = {
    'modulo-09-documenti-identita': EN_MODULO_09,
}

export function getEnglishModuleTranslation(moduleId: string): EnglishModuleTranslation | undefined {
    return EN_MODULES_MAP[moduleId]
}
