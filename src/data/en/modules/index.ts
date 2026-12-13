import type { EnglishModuleTranslation } from '../types'
import { EN_MODULO_01 } from './modulo-01-primo-soccorso'
import { EN_MODULO_01B } from './modulo-01b-primo-soccorso'
import { EN_MODULO_02 } from './modulo-02-account-security'
import { EN_MODULO_02B } from './modulo-02b-account-security'
import { EN_MODULO_04 } from './modulo-04-sextortion-ricatti'
import { EN_MODULO_04B } from './modulo-04b-sextortion-ricatti'
import { EN_MODULO_05 } from './modulo-05-grooming-minori'
import { EN_MODULO_05B } from './modulo-05b-grooming-minori'
import { EN_MODULO_06 } from './modulo-06-stalking-doxxing'
import { EN_MODULO_06B } from './modulo-06b-stalking-doxxing'
import { EN_MODULO_07 } from './modulo-07-privacy-smartphone'
import { EN_MODULO_07B } from './modulo-07b-privacy-smartphone'
import { EN_MODULO_24 } from './modulo-24-casa-digitale'
import { EN_MODULO_15 } from './modulo-15-sicurezza-avanzata'
import { EN_MODULO_08 } from './modulo-08-scuola-famiglia'
import { EN_MODULO_08B } from './modulo-08b-scuola-famiglia'
import { EN_MODULO_16 } from './modulo-16-famiglia-minori'
import { EN_MODULO_32 } from './modulo-32-famiglia-avanzata'
import { EN_MODULO_36 } from './modulo-36-animali-affezione'
import { EN_MODULO_21 } from './modulo-21-anziani-caregiver'
import { EN_MODULO_31 } from './modulo-31-disabilita-legge-104'
import { EN_MODULO_18 } from './modulo-18-consumatori'
import { EN_MODULO_19 } from './modulo-19-mobilita'
import { EN_MODULO_22 } from './modulo-22-universita-giovani'
import { EN_MODULO_26 } from './modulo-26-poste-pagamenti'
import { EN_MODULO_33 } from './modulo-33-concorsi-pa'
import { EN_MODULO_34 } from './modulo-34-aire-esteri'
import { EN_MODULO_35 } from './modulo-35-giustizia-cittadino'
import { EN_MODULO_37 } from './modulo-37-impresa-camerale'
import { EN_TELEFONO_RUBATO } from './telefono-rubato'
import { EN_MODULO_99 } from './modulo-99-kit-checklist'
import { EN_MODULO_09 } from './modulo-09-documenti-identita'
import { EN_CIE_RICHIESTA } from './cie-richiesta'
import { EN_CAMBIO_RESIDENZA } from './cambio-residenza'
import { EN_MODULO_11 } from './modulo-11-documenti-identita-avanzata'
import { EN_MODULO_17 } from './modulo-17-immigrazione'
import { EN_MODULO_13 } from './modulo-13-casa-residenza'
import { EN_MODULO_20 } from './modulo-20-sanita-territoriale'
import { EN_MODULO_10 } from './modulo-10-lavoro-disoccupazione'
import { EN_MODULO_03 } from './modulo-03-truffe-phishing'
import { EN_MODULO_03B } from './modulo-03b-truffe-phishing'
import { EN_PHISHING_BANCARIO } from './phishing-bancario'
import { EN_MODULO_14 } from './modulo-14-soldi-banche-truffe'
import { EN_MODULO_12 } from './modulo-12-lavoro-diritti'
import { EN_BUSTA_PAGA } from './busta-paga'
import { EN_MODULO_23 } from './modulo-23-bonus-isee'
import { EN_MODULO_25 } from './modulo-25-fisco-cittadini'
import { EN_MODULO_27 } from './modulo-27-pensioni-previdenza'
import { EN_MODULO_28 } from './modulo-28-cartelle-riscossione'
import { EN_MODULO_29 } from './modulo-29-partita-iva-forfettario'
import { EN_MODULO_30 } from './modulo-30-catasto-imu-successioni'

export const EN_MODULES_MAP: Record<string, EnglishModuleTranslation> = {
    'modulo-01-primo-soccorso': EN_MODULO_01,
    'modulo-01b-primo-soccorso': EN_MODULO_01B,
    'modulo-02-account-security': EN_MODULO_02,
    'modulo-02b-account-security': EN_MODULO_02B,
    'modulo-04-sextortion-ricatti': EN_MODULO_04,
    'modulo-04b-sextortion-ricatti': EN_MODULO_04B,
    'modulo-05-grooming-minori': EN_MODULO_05,
    'modulo-05b-grooming-minori': EN_MODULO_05B,
    'modulo-06-stalking-doxxing': EN_MODULO_06,
    'modulo-06b-stalking-doxxing': EN_MODULO_06B,
    'modulo-07-privacy-smartphone': EN_MODULO_07,
    'modulo-07b-privacy-smartphone': EN_MODULO_07B,
    'modulo-24-casa-digitale': EN_MODULO_24,
    'modulo-15-sicurezza-avanzata': EN_MODULO_15,
    'modulo-08-scuola-famiglia': EN_MODULO_08,
    'modulo-08b-scuola-famiglia': EN_MODULO_08B,
    'modulo-16-famiglia-minori': EN_MODULO_16,
    'modulo-32-famiglia-avanzata': EN_MODULO_32,
    'modulo-36-animali-affezione': EN_MODULO_36,
    'modulo-21-anziani-caregiver': EN_MODULO_21,
    'modulo-31-disabilita-legge-104': EN_MODULO_31,
    'modulo-18-consumatori': EN_MODULO_18,
    'modulo-19-mobilita': EN_MODULO_19,
    'modulo-22-universita-giovani': EN_MODULO_22,
    'modulo-26-poste-pagamenti': EN_MODULO_26,
    'modulo-33-concorsi-pa': EN_MODULO_33,
    'modulo-34-aire-esteri': EN_MODULO_34,
    'modulo-35-giustizia-cittadino': EN_MODULO_35,
    'modulo-37-impresa-camerale': EN_MODULO_37,
    'modulo-99-kit-checklist': EN_MODULO_99,
    'modulo-09-documenti-identita': EN_MODULO_09,
    'cie-richiesta': EN_CIE_RICHIESTA,
    'cambio-residenza': EN_CAMBIO_RESIDENZA,
    'modulo-11-documenti-identita-avanzata': EN_MODULO_11,
    'modulo-17-immigrazione': EN_MODULO_17,
    'modulo-13-casa-residenza': EN_MODULO_13,
    'modulo-20-sanita-territoriale': EN_MODULO_20,
    'modulo-10-lavoro-disoccupazione': EN_MODULO_10,
    'modulo-12-lavoro-diritti': EN_MODULO_12,
    'busta-paga': EN_BUSTA_PAGA,
    'modulo-03-truffe-phishing': EN_MODULO_03,
    'modulo-03b-truffe-phishing': EN_MODULO_03B,
    'phishing-bancario': EN_PHISHING_BANCARIO,
    'modulo-14-soldi-banche-truffe': EN_MODULO_14,
    'modulo-23-bonus-isee': EN_MODULO_23,
    'modulo-25-fisco-cittadini': EN_MODULO_25,
    'modulo-27-pensioni-previdenza': EN_MODULO_27,
    'modulo-28-cartelle-riscossione': EN_MODULO_28,
    'modulo-29-partita-iva-forfettario': EN_MODULO_29,
    'modulo-30-catasto-imu-successioni': EN_MODULO_30,
    'telefono-rubato': EN_TELEFONO_RUBATO,
}

export function getEnglishModuleTranslation(moduleId: string): EnglishModuleTranslation | undefined {
    return EN_MODULES_MAP[moduleId]
}
