import type { CategoryID } from '@/types'
import { SITE_URL, withTrailingSlash } from '@/lib/seo-core'
import type { Locale } from './locales'
import { TIP_ROUTE_CONFIG } from '@/data/en/tips/routeConfig'
import { EN_TIPS_MAP } from '@/data/en/tips'
import { NEWS_EN_SLUGS } from '@/data/en/news/routeConfig'

export type StaticRouteKey =
    | 'home'
    | 'about'
    | 'contact'
    | 'sos'
    | 'privacy'
    | 'terms'
    | 'accessibility'
    | 'editorialMethod'
    | 'transparency'
    | 'help'
    | 'profile'
    | 'creator'
    | 'sitemap'
    | 'search'
    | 'notFound404'
    | 'guides'
    | 'templates'
    | 'comparisons'
    | 'comparisonSpidCieWallet'
    | 'comparisonScams'
    | 'tools'
    | 'toolProcedureFinder'
    | 'toolBenefitsFinder'
    | 'toolNetSalary'
    | 'toolThirteenthMonth'
    | 'toolElectricity'
    | 'deadlines'
    | 'deadlinesAnnual'
    | 'benefitsGuide'
    | 'iseeGuide'
    | 'pensionsGuide'
    | 'taxGuides'
    | 'taxGuideF24'
    | 'taxGuideInstalments'
    | 'schools'
    | 'schoolsParents'
    | 'paths'
    | 'glossary'
    | 'faq'
    | 'sources'
    | 'checklists'
    | 'ai'
    | 'tips'
    | 'news'

export interface StaticRouteEntry {
    key: StaticRouteKey
    it: string
    en: string
    publishedEn: boolean
    noIndex?: boolean
    /** Fase target nel piano multilingua. */
    phase: 1 | 2 | 3 | 4 | 5
}

/**
 * Unica mappa tipizzata delle rotte it <-> en.
 * Le rotte EN vengono attivate impostando `publishedEn: true` solo quando
 * la pagina inglese è tradotta integralmente.
 */
export const STATIC_ROUTES: Record<StaticRouteKey, StaticRouteEntry> = {
    home: { key: 'home', it: '/', en: '/en/', publishedEn: true, phase: 1 },
    about: { key: 'about', it: '/about/', en: '/en/about/', publishedEn: true, phase: 1 },
    contact: { key: 'contact', it: '/contact/', en: '/en/contact/', publishedEn: true, phase: 1 },
    sos: { key: 'sos', it: '/sos/', en: '/en/sos/', publishedEn: true, phase: 1 },
    privacy: { key: 'privacy', it: '/privacy/', en: '/en/privacy/', publishedEn: true, phase: 1 },
    terms: { key: 'terms', it: '/termini/', en: '/en/terms/', publishedEn: true, phase: 1 },
    accessibility: { key: 'accessibility', it: '/accessibilita/', en: '/en/accessibility/', publishedEn: true, phase: 1 },
    editorialMethod: { key: 'editorialMethod', it: '/metodo-editoriale/', en: '/en/editorial-method/', publishedEn: true, phase: 1 },
    search: { key: 'search', it: '/cerca/', en: '/en/search/', publishedEn: true, noIndex: true, phase: 1 },
    notFound404: { key: 'notFound404', it: '/404/', en: '/en/404/', publishedEn: true, noIndex: true, phase: 1 },

    transparency: { key: 'transparency', it: '/trasparenza/', en: '/en/transparency/', publishedEn: true, phase: 2 },
    help: { key: 'help', it: '/aiuto/', en: '/en/help/', publishedEn: true, phase: 2 },
    profile: { key: 'profile', it: '/profilo/', en: '/en/profile/', publishedEn: true, noIndex: true, phase: 3 },
    creator: { key: 'creator', it: '/adelajdo-haxhiaj/', en: '/en/adelajdo-haxhiaj/', publishedEn: true, phase: 3 },
    sitemap: { key: 'sitemap', it: '/mappa-del-sito/', en: '/en/sitemap/', publishedEn: true, phase: 3 },

    guides: { key: 'guides', it: '/moduli/', en: '/en/guides/', publishedEn: true, phase: 2 },
    templates: { key: 'templates', it: '/modelli/', en: '/en/templates/', publishedEn: true, phase: 2 },
    comparisons: { key: 'comparisons', it: '/confronti/', en: '/en/comparisons/', publishedEn: true, phase: 2 },
    comparisonSpidCieWallet: {
        key: 'comparisonSpidCieWallet',
        it: '/confronti/spid-cie-it-wallet/',
        en: '/en/comparisons/spid-cie-it-wallet/',
        publishedEn: true,
        phase: 2,
    },
    comparisonScams: {
        key: 'comparisonScams',
        it: '/confronti/truffe-come-riconoscerle/',
        en: '/en/comparisons/how-to-spot-scams/',
        publishedEn: true,
        phase: 2,
    },

    tools: { key: 'tools', it: '/tool/', en: '/en/tools/', publishedEn: true, phase: 3 },
    toolProcedureFinder: { key: 'toolProcedureFinder', it: '/tool/trova-procedura/', en: '/en/tools/procedure-finder/', publishedEn: true, phase: 3 },
    toolBenefitsFinder: { key: 'toolBenefitsFinder', it: '/tool/trova-bonus/', en: '/en/tools/benefits-finder/', publishedEn: true, phase: 3 },
    toolNetSalary: { key: 'toolNetSalary', it: '/tool/calcolo-stipendio-netto/', en: '/en/tools/net-salary-calculator/', publishedEn: true, phase: 3 },
    toolThirteenthMonth: { key: 'toolThirteenthMonth', it: '/tool/calcolo-tredicesima/', en: '/en/tools/thirteenth-month-pay-calculator/', publishedEn: true, phase: 3 },
    toolElectricity: { key: 'toolElectricity', it: '/tool/calcolo-consumo-elettrico/', en: '/en/tools/electricity-cost-calculator/', publishedEn: true, phase: 3 },

    deadlines: { key: 'deadlines', it: '/scadenze/', en: '/en/deadlines/', publishedEn: true, phase: 3 },
    deadlinesAnnual: { key: 'deadlinesAnnual', it: '/scadenze/2027/', en: '/en/deadlines/annual-calendar/', publishedEn: true, phase: 3 },
    benefitsGuide: { key: 'benefitsGuide', it: '/bonus-2027/', en: '/en/benefits-guide/', publishedEn: true, phase: 3 },
    iseeGuide: { key: 'iseeGuide', it: '/isee-2027/', en: '/en/isee-guide/', publishedEn: true, phase: 3 },
    pensionsGuide: { key: 'pensionsGuide', it: '/pensioni-2027/', en: '/en/pensions-guide/', publishedEn: true, phase: 3 },
    taxGuides: { key: 'taxGuides', it: '/guide/', en: '/en/tax-guides/', publishedEn: true, phase: 3 },
    taxGuideF24: { key: 'taxGuideF24', it: '/guide/f24-acconti/', en: '/en/tax-guides/f24-tax-payments/', publishedEn: true, phase: 3 },
    taxGuideInstalments: { key: 'taxGuideInstalments', it: '/guide/rateizzazione-cartelle/', en: '/en/tax-guides/tax-bill-instalments/', publishedEn: true, phase: 3 },

    schools: { key: 'schools', it: '/scuole/', en: '/en/schools/', publishedEn: true, phase: 3 },
    schoolsParents: { key: 'schoolsParents', it: '/scuole/genitori/', en: '/en/schools/parents/', publishedEn: true, phase: 3 },
    paths: { key: 'paths', it: '/percorsi/', en: '/en/paths/', publishedEn: true, phase: 3 },
    glossary: { key: 'glossary', it: '/glossario/', en: '/en/glossary/', publishedEn: true, phase: 3 },
    faq: { key: 'faq', it: '/faq/', en: '/en/faq/', publishedEn: true, phase: 3 },
    sources: { key: 'sources', it: '/fonti/', en: '/en/sources/', publishedEn: true, phase: 3 },
    checklists: { key: 'checklists', it: '/checklist/', en: '/en/checklists/', publishedEn: true, phase: 3 },
    ai: { key: 'ai', it: '/ai/', en: '/en/ai/', publishedEn: true, phase: 3 },
    tips: { key: 'tips', it: '/tips/', en: '/en/tips/', publishedEn: true, phase: 4 },
    news: { key: 'news', it: '/novita/', en: '/en/news/', publishedEn: true, phase: 5 },
}

export const CATEGORY_EN_SLUGS: Record<CategoryID, { slug: string; publishedEn: boolean }> = {
    documenti: { slug: 'documents', publishedEn: true },
    lavoro: { slug: 'work', publishedEn: true },
    casa: { slug: 'housing', publishedEn: true },
    soldi: { slug: 'money', publishedEn: true },
    bonus: { slug: 'benefits-and-isee', publishedEn: true },
    sanita: { slug: 'healthcare', publishedEn: true },
    famiglia: { slug: 'family', publishedEn: true },
    scuola: { slug: 'schools', publishedEn: true },
    sicurezza: { slug: 'security', publishedEn: true },
    truffe: { slug: 'scams', publishedEn: true },
    privacy: { slug: 'privacy', publishedEn: true },
    emergenze: { slug: 'emergencies', publishedEn: true },
    immigrazione: { slug: 'immigration', publishedEn: true },
    consumatori: { slug: 'consumers', publishedEn: true },
    mobilita: { slug: 'mobility', publishedEn: true },
    universita: { slug: 'university', publishedEn: true },
    anziani: { slug: 'older-adults', publishedEn: true },
    disabilita: { slug: 'disability', publishedEn: true },
    'casa-digitale': { slug: 'smart-home', publishedEn: true },
    giustizia: { slug: 'justice', publishedEn: true },
}

export const MODULE_EN_SLUGS: Record<string, { slug: string; publishedEn: boolean }> = {
    'modulo-01-primo-soccorso': { slug: 'digital-first-aid', publishedEn: true },
    'modulo-01b-primo-soccorso': { slug: 'digital-first-aid-cases', publishedEn: true },
    'modulo-02-account-security': { slug: 'account-security', publishedEn: true },
    'modulo-02b-account-security': { slug: 'privacy-and-security-checkup', publishedEn: true },
    'modulo-03-truffe-phishing': { slug: 'scams-and-phishing', publishedEn: true },
    'modulo-03b-truffe-phishing': { slug: 'specific-scam-cases', publishedEn: true },
    'modulo-04-sextortion-ricatti': { slug: 'sextortion-and-blackmail', publishedEn: true },
    'modulo-04b-sextortion-ricatti': { slug: 'sextortion-advanced-protocols', publishedEn: true },
    'modulo-05-grooming-minori': { slug: 'grooming-and-child-safety', publishedEn: true },
    'modulo-05b-grooming-minori': { slug: 'grooming-gaming-and-education', publishedEn: true },
    'modulo-06-stalking-doxxing': { slug: 'cyberstalking-and-doxxing', publishedEn: true },
    'modulo-06b-stalking-doxxing': { slug: 'cyberstalking-legal-protection-and-spyware', publishedEn: true },
    'modulo-07-privacy-smartphone': { slug: 'smartphone-privacy', publishedEn: true },
    'modulo-07b-privacy-smartphone': { slug: 'smartphone-privacy-advanced', publishedEn: true },
    'modulo-08-scuola-famiglia': { slug: 'school-and-digital-family', publishedEn: true },
    'modulo-08b-scuola-famiglia': { slug: 'school-and-family-deep-dive', publishedEn: true },
    'modulo-09-documenti-identita': { slug: 'identity-documents', publishedEn: true },
    'modulo-10-lavoro-disoccupazione': { slug: 'work-and-unemployment', publishedEn: true },
    'modulo-11-documenti-identita-avanzata': { slug: 'identity-documents-advanced', publishedEn: true },
    'modulo-12-lavoro-diritti': { slug: 'workers-rights', publishedEn: true },
    'modulo-13-casa-residenza': { slug: 'housing-and-residence', publishedEn: true },
    'modulo-14-soldi-banche-truffe': { slug: 'money-banking-and-scams', publishedEn: true },
    'modulo-15-sicurezza-avanzata': { slug: 'advanced-digital-security', publishedEn: true },
    'modulo-16-famiglia-minori': { slug: 'family-and-minors', publishedEn: true },
    'modulo-17-immigrazione': { slug: 'immigration-and-permits', publishedEn: true },
    'modulo-18-consumatori': { slug: 'consumer-rights', publishedEn: true },
    'modulo-19-mobilita': { slug: 'mobility-and-vehicles', publishedEn: true },
    'modulo-20-sanita-territoriale': { slug: 'healthcare-and-ssn', publishedEn: true },
    'modulo-21-anziani-caregiver': { slug: 'older-adults-and-caregivers', publishedEn: true },
    'modulo-22-universita-giovani': { slug: 'university-and-students', publishedEn: true },
    'modulo-23-bonus-isee': { slug: 'benefits-and-isee', publishedEn: true },
    'modulo-24-casa-digitale': { slug: 'smart-home-security', publishedEn: true },
    'modulo-25-fisco-cittadini': { slug: 'taxes-and-citizens', publishedEn: true },
    'modulo-26-poste-pagamenti': { slug: 'post-office-payments-and-certificates', publishedEn: true },
    'modulo-27-pensioni-previdenza': { slug: 'pensions-and-social-security', publishedEn: true },
    'modulo-28-cartelle-riscossione': { slug: 'tax-bills-and-collections', publishedEn: true },
    'modulo-29-partita-iva-forfettario': { slug: 'self-employment-and-vat', publishedEn: true },
    'modulo-30-catasto-imu-successioni': { slug: 'property-cadastre-imu-and-inheritance', publishedEn: true },
    'modulo-31-disabilita-legge-104': { slug: 'disability-and-law-104', publishedEn: true },
    'modulo-32-famiglia-avanzata': { slug: 'family-leave-living-wills-and-separation', publishedEn: true },
    'modulo-33-concorsi-pa': { slug: 'public-sector-competitions', publishedEn: true },
    'modulo-34-aire-esteri': { slug: 'aire-and-italians-abroad', publishedEn: true },
    'modulo-35-giustizia-cittadino': { slug: 'civil-justice-for-citizens', publishedEn: true },
    'modulo-36-animali-affezione': { slug: 'pets-and-registration', publishedEn: true },
    'modulo-37-impresa-camerale': { slug: 'sole-traders-and-chamber-of-commerce', publishedEn: true },
    'modulo-99-kit-checklist': { slug: 'document-kits-and-checklists', publishedEn: true },
    'cambio-residenza': { slug: 'change-of-residence', publishedEn: true },
    'cie-richiesta': { slug: 'electronic-id-card-cie', publishedEn: true },
    'telefono-rubato': { slug: 'stolen-or-lost-phone', publishedEn: true },
    'busta-paga': { slug: 'understanding-your-payslip', publishedEn: true },
    'phishing-bancario': { slug: 'bank-phishing-defence', publishedEn: true },
}

export const LEARNING_PATH_EN_SLUGS: Record<string, { slug: string; publishedEn: boolean }> = {
    'inizia-da-qui': { slug: 'start-here', publishedEn: true },
    'proteggi-account': { slug: 'protect-your-accounts', publishedEn: true },
    'sos-digitale': { slug: 'digital-sos', publishedEn: true },
    'relazioni-social': { slug: 'online-relationships-and-safety', publishedEn: true },
    'genitori-famiglie': { slug: 'parents-and-schools', publishedEn: true },
    'truffe-soldi': { slug: 'scams-and-money', publishedEn: true },
    'documenti-essenziali': { slug: 'essential-documents', publishedEn: true },
    'lavoro-e-diritti': { slug: 'work-and-rights', publishedEn: true },
}

export const TEACHER_PLAN_EN_SLUGS: Record<string, { slug: string; publishedEn: boolean }> = {
    'phishing-e-truffe-online': { slug: 'phishing-and-online-scams', publishedEn: true },
    cyberbullismo: { slug: 'cyberbullying-spot-and-respond', publishedEn: true },
    'privacy-smartphone': { slug: 'smartphone-privacy', publishedEn: true },
    'password-e-autenticazione-a-due-fattori': { slug: 'passwords-2fa-and-passkeys', publishedEn: true },
    'relazioni-online-grooming-e-sextortion': { slug: 'online-relationships-grooming-and-sextortion', publishedEn: true },
    'cittadinanza-digitale-spid-cie': { slug: 'digital-citizenship-spid-cie-and-app-io', publishedEn: true },
    'truffe-nei-marketplace': { slug: 'buying-and-selling-safely-online', publishedEn: true },
    'intelligenza-artificiale-e-deepfake': { slug: 'artificial-intelligence-and-deepfakes', publishedEn: true },
    'fonti-e-fact-checking': { slug: 'reliable-sources-and-fact-checking', publishedEn: true },
    'sharenting-e-foto-dei-minori': { slug: 'sharenting-and-child-photos-online', publishedEn: true },
}

export interface DynamicSlugMapping {
    itPath: string
    enPath: string
    publishedEn: boolean
    noIndex?: boolean
}

/**
 * Registri dinamici popolati nelle Fasi 2-5 mano a mano che lezioni, modelli,
 * trucchi e novità vengono tradotti per intero.
 */
export const LESSON_ROUTES: Record<string, DynamicSlugMapping> = {
    'modulo-09-documenti-identita/spid-request': {
        itPath: '/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid/',
        enPath: '/en/guides/identity-documents/how-to-get-spid/',
        publishedEn: true,
    },
    'modulo-09-documenti-identita/spid-recovery': {
        itPath: '/moduli/modulo-09-documenti-identita/come-recuperare-credenziali-spid/',
        enPath: '/en/guides/identity-documents/recover-spid-credentials/',
        publishedEn: true,
    },
    'modulo-09-documenti-identita/anpr-residenza': {
        itPath: '/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr/',
        enPath: '/en/guides/identity-documents/online-change-of-residence-anpr/',
        publishedEn: true,
    },
    'modulo-09-documenti-identita/cie-puk-recovery': {
        itPath: '/moduli/modulo-09-documenti-identita/recuperare-pin-puk-cie/',
        enPath: '/en/guides/identity-documents/recover-cie-pin-puk/',
        publishedEn: true,
    },
    'modulo-09-documenti-identita/pagopa-payment': {
        itPath: '/moduli/modulo-09-documenti-identita/come-pagare-avviso-pagopa/',
        enPath: '/en/guides/identity-documents/how-to-pay-pagopa-notice/',
        publishedEn: true,
    },
    'modulo-09-documenti-identita/it-wallet-documenti-digitali': {
        itPath: '/moduli/modulo-09-documenti-identita/come-usare-it-wallet-app-io/',
        enPath: '/en/guides/identity-documents/how-to-use-it-wallet-app-io/',
        publishedEn: true,
    },
    'cie-richiesta/cie-richiesta-rinnovo': {
        itPath: '/moduli/cie-richiesta/richiesta-rinnovo-cie/',
        enPath: '/en/guides/electronic-id-card-cie/request-renew-cie/',
        publishedEn: true,
    },
    'cambio-residenza/cambio-residenza-procedura': {
        itPath: '/moduli/cambio-residenza/come-fare-cambio-residenza/',
        enPath: '/en/guides/change-of-residence/how-to-change-residence/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/passaporto-richiesta': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/richiesta-rinnovo-passaporto/',
        enPath: '/en/guides/identity-documents-advanced/request-renew-passport/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/cambio-residenza-online': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/cambio-residenza-online-avanzata/',
        enPath: '/en/guides/identity-documents-advanced/online-change-of-residence/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/certificati-anagrafici-online': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/certificati-anagrafici-online-gratuiti/',
        enPath: '/en/guides/identity-documents-advanced/online-registry-certificates/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/codice-fiscale-richiesta': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/richiesta-duplicato-codice-fiscale/',
        enPath: '/en/guides/identity-documents-advanced/tax-code-request-duplicate/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/tessera-sanitaria-europea': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/tessera-sanitaria-europea-team/',
        enPath: '/en/guides/identity-documents-advanced/european-health-insurance-card/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/cie-pin-puk-smarriti': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/recupero-pin-puk-cie-smarriti/',
        enPath: '/en/guides/identity-documents-advanced/lost-cie-pin-puk/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/spid-recupero-credenziali': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/recupero-credenziali-spid/',
        enPath: '/en/guides/identity-documents-advanced/recover-spid-credentials/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/pec-guida-pratica': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/pec-posta-elettronica-certificata-quando-serve/',
        enPath: '/en/guides/identity-documents-advanced/pec-certified-email-guide/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/firma-digitale-guida': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/firma-digitale-cos-e-quando-usarla/',
        enPath: '/en/guides/identity-documents-advanced/qualified-digital-signature-guide/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/passaporto-minori': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/passaporto-per-minori-come-richiederlo/',
        enPath: '/en/guides/identity-documents-advanced/passports-for-minors/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/documento-smarrito-rubato': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/cosa-fare-documento-identita-smarrito-rubato/',
        enPath: '/en/guides/identity-documents-advanced/lost-or-stolen-id-document/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/codice-fiscale-stranieri': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/richiesta-codice-fiscale-per-stranieri/',
        enPath: '/en/guides/identity-documents-advanced/tax-code-for-foreign-citizens/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/spid-scelta-provider': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/come-scegliere-provider-spid/',
        enPath: '/en/guides/identity-documents-advanced/choosing-a-spid-provider/',
        publishedEn: true,
    },
    'modulo-11-documenti-identita-avanzata/it-wallet-documenti-digitali-app-io': {
        itPath: '/moduli/modulo-11-documenti-identita-avanzata/it-wallet-documenti-digitali-app-io/',
        enPath: '/en/guides/identity-documents-advanced/it-wallet-digital-documents-app-io/',
        publishedEn: true,
    },
    'modulo-17-immigrazione/permesso-soggiorno-base': {
        itPath: '/moduli/modulo-17-immigrazione/permesso-di-soggiorno-orientamento-base/',
        enPath: '/en/guides/immigration-and-permits/residence-permit-basics/',
        publishedEn: true,
    },
    'modulo-17-immigrazione/rinnovo-permesso-documenti': {
        itPath: '/moduli/modulo-17-immigrazione/rinnovo-permesso-documenti-comuni/',
        enPath: '/en/guides/immigration-and-permits/renewing-your-residence-permit/',
        publishedEn: true,
    },
    'modulo-17-immigrazione/kit-postale-guida': {
        itPath: '/moduli/modulo-17-immigrazione/kit-postale-permesso-soggiorno/',
        enPath: '/en/guides/immigration-and-permits/postal-kit-residence-permit/',
        publishedEn: true,
    },
    'modulo-17-immigrazione/codice-fiscale-stranieri-immigrazione': {
        itPath: '/moduli/modulo-17-immigrazione/codice-fiscale-per-stranieri/',
        enPath: '/en/guides/immigration-and-permits/tax-code-for-foreign-nationals/',
        publishedEn: true,
    },
    'modulo-17-immigrazione/residenza-stranieri': {
        itPath: '/moduli/modulo-17-immigrazione/residenza-per-cittadini-stranieri/',
        enPath: '/en/guides/immigration-and-permits/registered-residence-for-foreign-citizens/',
        publishedEn: true,
    },
    'modulo-17-immigrazione/tessera-sanitaria-ssn': {
        itPath: '/moduli/modulo-17-immigrazione/tessera-sanitaria-iscrizione-ssn-stranieri/',
        enPath: '/en/guides/immigration-and-permits/health-card-ssn-registration/',
        publishedEn: true,
    },
    'modulo-17-immigrazione/ricongiungimento-familiare': {
        itPath: '/moduli/modulo-17-immigrazione/ricongiungimento-familiare-orientamento/',
        enPath: '/en/guides/immigration-and-permits/family-reunification-overview/',
        publishedEn: true,
    },
    'modulo-17-immigrazione/permesso-ue-lungo-periodo': {
        itPath: '/moduli/modulo-17-immigrazione/permesso-soggiorno-ue-lungo-periodo-ex-carta/',
        enPath: '/en/guides/immigration-and-permits/eu-long-term-residence-permit/',
        publishedEn: true,
    },
    'modulo-17-immigrazione/conversione-permesso': {
        itPath: '/moduli/modulo-17-immigrazione/conversione-permesso-soggiorno-orientamento/',
        enPath: '/en/guides/immigration-and-permits/converting-your-residence-permit/',
        publishedEn: true,
    },
    'modulo-17-immigrazione/cittadinanza-base': {
        itPath: '/moduli/modulo-17-immigrazione/cittadinanza-italiana-orientamento-base/',
        enPath: '/en/guides/immigration-and-permits/italian-citizenship-overview/',
        publishedEn: true,
    },
    'modulo-17-immigrazione/titoli-soggiorno-sito-interno': {
        itPath: '/moduli/modulo-17-immigrazione/titoli-di-soggiorno-dove-verificarli-interno/',
        enPath: '/en/guides/immigration-and-permits/checking-official-residence-permits-info/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/contratto-affitto-controllo': {
        itPath: '/moduli/modulo-13-casa-residenza/come-controllare-contratto-affitto/',
        enPath: '/en/guides/housing-and-residence/how-to-check-a-tenancy-contract/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/registrazione-locazione': {
        itPath: '/moduli/modulo-13-casa-residenza/come-registrare-contratto-locazione/',
        enPath: '/en/guides/housing-and-residence/how-to-register-a-tenancy-contract/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/voltura-luce-gas': {
        itPath: '/moduli/modulo-13-casa-residenza/come-fare-voltura-luce-gas/',
        enPath: '/en/guides/housing-and-residence/how-to-transfer-electricity-and-gas/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/subentro-utenze': {
        itPath: '/moduli/modulo-13-casa-residenza/come-fare-subentro-utenze/',
        enPath: '/en/guides/housing-and-residence/how-to-reactivate-closed-utilities/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/gestione-cauzione-non-restituita': {
        itPath: '/moduli/modulo-13-casa-residenza/come-gestire-cauzione-non-restituita/',
        enPath: '/en/guides/housing-and-residence/unreturned-security-deposit/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/condominio-spese': {
        itPath: '/moduli/modulo-13-casa-residenza/spese-condominiali-ordinarie-straordinarie/',
        enPath: '/en/guides/housing-and-residence/condominium-ordinary-and-extraordinary-costs/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/orientamento-sfratto': {
        itPath: '/moduli/modulo-13-casa-residenza/cosa-fare-dopo-uno-sfratto/',
        enPath: '/en/guides/housing-and-residence/what-to-do-after-eviction/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/bonus-affitto-comunali': {
        itPath: '/moduli/modulo-13-casa-residenza/come-cercare-bonus-affitto-comunali/',
        enPath: '/en/guides/housing-and-residence/municipal-rent-assistance-schemes/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/tari-cambio-casa': {
        itPath: '/moduli/modulo-13-casa-residenza/come-fare-tari-dopo-cambio-casa/',
        enPath: '/en/guides/housing-and-residence/how-to-update-tari-waste-tax/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/isee-documenti-necessari': {
        itPath: '/moduli/modulo-13-casa-residenza/isee-documenti-necessari-per-domanda/',
        enPath: '/en/guides/housing-and-residence/isee-required-documents/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/bonus-sociali-energia': {
        itPath: '/moduli/modulo-13-casa-residenza/bonus-sociali-energia-gas-acqua/',
        enPath: '/en/guides/housing-and-residence/social-utility-bonuses/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/residenza-senza-dimora': {
        itPath: '/moduli/modulo-13-casa-residenza/residenza-senza-dimora-fittizia/',
        enPath: '/en/guides/housing-and-residence/residence-without-fixed-address/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/imu-e-visura-dopo-trasloco': {
        itPath: '/moduli/modulo-13-casa-residenza/imu-e-visura-catastale-dopo-trasloco/',
        enPath: '/en/guides/housing-and-residence/imu-and-cadastral-search-after-moving/',
        publishedEn: true,
    },
    'modulo-13-casa-residenza/riscaldamento-zone-climatiche': {
        itPath: '/moduli/modulo-13-casa-residenza/accensione-riscaldamento-condominio-zone-climatiche/',
        enPath: '/en/guides/housing-and-residence/condominium-heating-climate-zones/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/scelta-revoca-medico': {
        itPath: '/moduli/modulo-20-sanita-territoriale/scelta-e-revoca-medico-di-base/',
        enPath: '/en/guides/healthcare-and-ssn/choosing-or-changing-your-gp/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/fascicolo-sanitario-elettronico': {
        itPath: '/moduli/modulo-20-sanita-territoriale/fascicolo-sanitario-elettronico-guida/',
        enPath: '/en/guides/healthcare-and-ssn/electronic-health-record-fse/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/ricetta-elettronica': {
        itPath: '/moduli/modulo-20-sanita-territoriale/ricetta-elettronica-come-funziona/',
        enPath: '/en/guides/healthcare-and-ssn/electronic-prescriptions/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/esenzioni-ticket': {
        itPath: '/moduli/modulo-20-sanita-territoriale/esenzioni-ticket-sanitario-guida/',
        enPath: '/en/guides/healthcare-and-ssn/healthcare-fee-exemptions/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/prenotare-visite-cup': {
        itPath: '/moduli/modulo-20-sanita-territoriale/come-prenotare-visite-cup/',
        enPath: '/en/guides/healthcare-and-ssn/booking-ssn-visits-cup/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/guardia-medica': {
        itPath: '/moduli/modulo-20-sanita-territoriale/guardia-medica-continuita-assistenziale/',
        enPath: '/en/guides/healthcare-and-ssn/guardia-medica-out-of-hours/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/consultorio-servizi': {
        itPath: '/moduli/modulo-20-sanita-territoriale/consultorio-familiare-cosa-offre/',
        enPath: '/en/guides/healthcare-and-ssn/consultorio-familiare-clinics/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/cps-csm-orientamento': {
        itPath: '/moduli/modulo-20-sanita-territoriale/cps-csm-salute-mentale-orientamento/',
        enPath: '/en/guides/healthcare-and-ssn/public-mental-health-centres-cps-csm/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/numero-116117': {
        itPath: '/moduli/modulo-20-sanita-territoriale/numero-116117-quando-chiamare/',
        enPath: '/en/guides/healthcare-and-ssn/medical-helpline-116117/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/tessera-sanitaria-smarrita': {
        itPath: '/moduli/modulo-20-sanita-territoriale/tessera-sanitaria-smarrita-cosa-fare/',
        enPath: '/en/guides/healthcare-and-ssn/lost-or-stolen-tessera-sanitaria/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/invalidita-civile-orientamento': {
        itPath: '/moduli/modulo-20-sanita-territoriale/invalidita-civile-orientamento-sanitario/',
        enPath: '/en/guides/healthcare-and-ssn/civil-disability-overview/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/scelta-pediatra-ssn': {
        itPath: '/moduli/modulo-20-sanita-territoriale/come-scegliere-o-cambiare-il-pediatra/',
        enPath: '/en/guides/healthcare-and-ssn/choosing-an-ssn-paediatrician/',
        publishedEn: true,
    },
    'modulo-20-sanita-territoriale/vaccinazione-autunno-fse': {
        itPath: '/moduli/modulo-20-sanita-territoriale/vaccinazione-autunno-fse-prenotazione/',
        enPath: '/en/guides/healthcare-and-ssn/autumn-flu-covid-vaccination/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/naspi-domanda': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-domanda-naspi/',
        enPath: '/en/guides/work-and-unemployment/how-to-apply-for-naspi/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/naspi-stato-controllo': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/come-controllare-stato-naspi/',
        enPath: '/en/guides/work-and-unemployment/check-naspi-application-status/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/naspi-com-variazioni': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/come-comunicare-variazioni-naspi/',
        enPath: '/en/guides/work-and-unemployment/report-changes-naspi-com/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/dimissioni-telematiche-guida': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-dimissioni-telematiche/',
        enPath: '/en/guides/work-and-unemployment/submit-online-resignation/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/cpi-iscrizione-guida': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/come-iscriversi-centro-impiego/',
        enPath: '/en/guides/work-and-unemployment/registering-at-the-job-centre/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/did-procedura-online': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-did-online/',
        enPath: '/en/guides/work-and-unemployment/online-availability-declaration-did/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/patto-servizio-personalizzato': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/patto-di-servizio-personalizzato-psp/',
        enPath: '/en/guides/work-and-unemployment/personalised-service-pact/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/busta-paga-lettura': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/come-leggere-la-busta-paga/',
        enPath: '/en/guides/work-and-unemployment/how-to-read-an-italian-payslip/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/tfr-orientamento': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/tfr-trattamento-fine-rapporto-come-funziona/',
        enPath: '/en/guides/work-and-unemployment/severance-pay-tfr-basics/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/contratti-lavoro-tipologie': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/differenza-contratto-determinato-indeterminato/',
        enPath: '/en/guides/work-and-unemployment/fixed-term-vs-permanent-contracts/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/malattia-certificato-telematico': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/malattia-lavoro-certificato-medico-inps/',
        enPath: '/en/guides/work-and-unemployment/sick-leave-and-electronic-certificate/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/maternita-paternita-base': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/congedo-maternita-paternita-guida-base/',
        enPath: '/en/guides/work-and-unemployment/maternity-and-paternity-leave-basics/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/lavoro-nero-tutele': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/lavoro-nero-cosa-rischiano-aziende-tutele-lavoratori/',
        enPath: '/en/guides/work-and-unemployment/undeclared-work-rights-and-risks/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/ccnl-contratto-ricerca': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/come-trovare-ccnl-nel-contratto-di-lavoro/',
        enPath: '/en/guides/work-and-unemployment/how-to-find-your-ccnl/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/dis-coll-domanda': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-domanda-dis-coll/',
        enPath: '/en/guides/work-and-unemployment/how-to-apply-for-dis-coll/',
        publishedEn: true,
    },
    'modulo-10-lavoro-disoccupazione/somma-non-imponibile-naspi-cig': {
        itPath: '/moduli/modulo-10-lavoro-disoccupazione/somma-non-imponibile-naspi-cig-rinuncia/',
        enPath: '/en/guides/work-and-unemployment/tax-free-allowance-naspi-cig-opt-out/',
        publishedEn: true,
    },
    'modulo-12-lavoro-diritti/busta-paga-lettura-guida': {
        itPath: '/moduli/modulo-12-lavoro-diritti/come-leggere-busta-paga/',
        enPath: '/en/guides/workers-rights/how-to-read-a-basic-payslip/',
        publishedEn: true,
    },
    'modulo-12-lavoro-diritti/tfr-controllo-guida': {
        itPath: '/moduli/modulo-12-lavoro-diritti/come-controllare-tfr/',
        enPath: '/en/guides/workers-rights/how-to-check-your-tfr/',
        publishedEn: true,
    },
    'modulo-12-lavoro-diritti/documenti-colloquio-preparazione': {
        itPath: '/moduli/modulo-12-lavoro-diritti/come-preparare-documenti-colloquio/',
        enPath: '/en/guides/workers-rights/job-interview-documents/',
        publishedEn: true,
    },
    'modulo-12-lavoro-diritti/scelta-caf-patronato-sindacato': {
        itPath: '/moduli/modulo-12-lavoro-diritti/come-capire-serve-caf-patronato-sindacato/',
        enPath: '/en/guides/workers-rights/caf-patronato-or-trade-union/',
        publishedEn: true,
    },
    'modulo-12-lavoro-diritti/contratto-lavoro-controllo-guida': {
        itPath: '/moduli/modulo-12-lavoro-diritti/cosa-controllare-contratto-lavoro/',
        enPath: '/en/guides/workers-rights/employment-contract-checks/',
        publishedEn: true,
    },
    'modulo-12-lavoro-diritti/malattia-certificato-medico-guida': {
        itPath: '/moduli/modulo-12-lavoro-diritti/guida-malattia-lavoro/',
        enPath: '/en/guides/workers-rights/sick-leave-and-medical-certificate/',
        publishedEn: true,
    },
    'modulo-12-lavoro-diritti/stage-tirocinio-diritti-guida': {
        itPath: '/moduli/modulo-12-lavoro-diritti/diritti-stage-tirocinio/',
        enPath: '/en/guides/workers-rights/internship-minimum-rights/',
        publishedEn: true,
    },
    'modulo-12-lavoro-diritti/lavoro-nero-orientamento-guida': {
        itPath: '/moduli/modulo-12-lavoro-diritti/aiuto-lavoro-nero/',
        enPath: '/en/guides/workers-rights/undeclared-work-guidance/',
        publishedEn: true,
    },
    'busta-paga/busta-paga-basi': {
        itPath: '/moduli/busta-paga/leggere-busta-paga/',
        enPath: '/en/guides/understanding-your-payslip/core-payslip-lines/',
        publishedEn: true,
    },
    'modulo-03-truffe-phishing/phishing-basics': {
        itPath: '/moduli/modulo-03-truffe-phishing/riconoscere-phishing-basi/',
        enPath: '/en/guides/scams-and-phishing/how-to-spot-phishing/',
        publishedEn: true,
    },
    'modulo-03-truffe-phishing/phishing-pagopa': {
        itPath: '/moduli/modulo-03-truffe-phishing/phishing-pagopa-riconoscere-avvisi-falsi/',
        enPath: '/en/guides/scams-and-phishing/how-to-spot-fake-pagopa-notices/',
        publishedEn: true,
    },
    'modulo-03-truffe-phishing/falsi-rilevatori-truffe-ia': {
        itPath: '/moduli/modulo-03-truffe-phishing/perche-non-fidarsi-falsi-rilevatori-truffe-ia/',
        enPath: '/en/guides/scams-and-phishing/why-not-to-trust-fake-ai-scam-checkers/',
        publishedEn: true,
    },
    'modulo-03-truffe-phishing/quishing-qr-code-truffe': {
        itPath: '/moduli/modulo-03-truffe-phishing/quishing-qr-code-truffe-parcometri-multe/',
        enPath: '/en/guides/scams-and-phishing/quishing-fake-qr-codes-parking-and-fines/',
        publishedEn: true,
    },
    'modulo-03-truffe-phishing/malware-apk-falso-app-io-pec-truffa': {
        itPath: '/moduli/modulo-03-truffe-phishing/difendersi-da-file-apk-falsa-app-io-e-false-pec-fiscali/',
        enPath: '/en/guides/scams-and-phishing/fake-io-app-apk-and-fake-tax-pec-emails/',
        publishedEn: true,
    },
    'modulo-03-truffe-phishing/phishing-cie-clickfix-infocamere': {
        itPath: '/moduli/modulo-03-truffe-phishing/difendersi-da-finto-login-cie-clickfix-cloudflare-e-phishing-infocamere/',
        enPath: '/en/guides/scams-and-phishing/fake-cie-login-clickfix-and-infocamere-phishing/',
        publishedEn: true,
    },
    'modulo-03b-truffe-phishing/vinted-wallet-scam': {
        itPath: '/moduli/modulo-03b-truffe-phishing/truffa-vinted-finto-supporto-link-sms/',
        enPath: '/en/guides/specific-scam-cases/vinted-fake-support-sms-scam/',
        publishedEn: true,
    },
    'modulo-03b-truffe-phishing/smishing-fake-courier': {
        itPath: '/moduli/modulo-03b-truffe-phishing/truffa-sms-finto-corriere-pacco-giacenza/',
        enPath: '/en/guides/specific-scam-cases/fake-courier-held-parcel-smishing/',
        publishedEn: true,
    },
    'modulo-03b-truffe-phishing/marketplace-buyer-protection': {
        itPath: '/moduli/modulo-03b-truffe-phishing/truffa-marketplace-acquisto-non-ricevuto/',
        enPath: '/en/guides/specific-scam-cases/marketplace-buyer-scam-item-not-received/',
        publishedEn: true,
    },
    'phishing-bancario/phishing-bancario-riconoscere': {
        itPath: '/moduli/phishing-bancario/riconoscere-phishing-bancario/',
        enPath: '/en/guides/bank-phishing-defence/recognise-bank-phishing/',
        publishedEn: true,
    },
    'modulo-14-soldi-banche-truffe/bloccare-carta-clonata': {
        itPath: '/moduli/modulo-14-soldi-banche-truffe/come-bloccare-una-carta-clonata/',
        enPath: '/en/guides/money-banking-and-scams/block-a-cloned-card/',
        publishedEn: true,
    },
    'modulo-14-soldi-banche-truffe/disconoscere-operazione-bancaria': {
        itPath: '/moduli/modulo-14-soldi-banche-truffe/come-disconoscere-operazione-bancaria-rimborso/',
        enPath: '/en/guides/money-banking-and-scams/dispute-an-unauthorised-bank-transaction/',
        publishedEn: true,
    },
    'modulo-14-soldi-banche-truffe/reagire-bonifico-truffa': {
        itPath: '/moduli/modulo-14-soldi-banche-truffe/reagire-bonifico-truffa-primi-10-minuti/',
        enPath: '/en/guides/money-banking-and-scams/react-to-a-scam-bank-transfer/',
        publishedEn: true,
    },
    'modulo-14-soldi-banche-truffe/capire-chiamata-banca-falsa': {
        itPath: '/moduli/modulo-14-soldi-banche-truffe/come-capire-se-una-chiamata-della-banca-e-falsa/',
        enPath: '/en/guides/money-banking-and-scams/spot-a-fake-bank-call/',
        publishedEn: true,
    },
    'modulo-14-soldi-banche-truffe/contestare-pagamento-paypal': {
        itPath: '/moduli/modulo-14-soldi-banche-truffe/come-contestare-un-pagamento-paypal/',
        enPath: '/en/guides/money-banking-and-scams/dispute-a-paypal-payment/',
        publishedEn: true,
    },
    'modulo-14-soldi-banche-truffe/reagire-truffa-marketplace': {
        itPath: '/moduli/modulo-14-soldi-banche-truffe/come-reagire-a-truffa-marketplace-vinted-ebay-subito/',
        enPath: '/en/guides/money-banking-and-scams/react-to-a-marketplace-scam/',
        publishedEn: true,
    },
    'modulo-14-soldi-banche-truffe/riconoscere-finto-corriere': {
        itPath: '/moduli/modulo-14-soldi-banche-truffe/come-riconoscere-finto-corriere-smishing/',
        enPath: '/en/guides/money-banking-and-scams/spot-a-fake-courier-message/',
        publishedEn: true,
    },
    'modulo-14-soldi-banche-truffe/salvare-prove-truffa-online': {
        itPath: '/moduli/modulo-14-soldi-banche-truffe/come-salvare-prove-di-una-truffa-online/',
        enPath: '/en/guides/money-banking-and-scams/preserve-evidence-of-an-online-scam/',
        publishedEn: true,
    },
    'modulo-14-soldi-banche-truffe/truffa-trading-online': {
        itPath: '/moduli/modulo-14-soldi-banche-truffe/truffa-trading-online-investimenti-falsi/',
        enPath: '/en/guides/money-banking-and-scams/online-trading-and-investment-scams/',
        publishedEn: true,
    },
    // --- FASE 3: Modulo 23 (Bonus, ISEE e Agevolazioni) ---
    'modulo-23-bonus-isee/isee-cose-serve': {
        itPath: '/moduli/modulo-23-bonus-isee/isee-cose-e-quando-serve/',
        enPath: '/en/guides/benefits-and-isee/what-is-isee-and-when-you-need-it/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/bonus-sociali-luce-gas': {
        itPath: '/moduli/modulo-23-bonus-isee/bonus-sociali-luce-gas-acqua/',
        enPath: '/en/guides/benefits-and-isee/social-electricity-gas-and-water-bonuses/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/assegno-unico': {
        itPath: '/moduli/modulo-23-bonus-isee/assegno-unico-universale/',
        enPath: '/en/guides/benefits-and-isee/assegno-unico-child-allowance/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/bonus-nido': {
        itPath: '/moduli/modulo-23-bonus-isee/bonus-asilo-nido/',
        enPath: '/en/guides/benefits-and-isee/nursery-fee-bonus-asilo-nido/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/dsu-precompilata': {
        itPath: '/moduli/modulo-23-bonus-isee/come-preparare-dsu-precompilata-isee/',
        enPath: '/en/guides/benefits-and-isee/how-to-prepare-precompiled-dsu-isee/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/documenti-necessari-isee': {
        itPath: '/moduli/modulo-23-bonus-isee/documenti-necessari-per-isee/',
        enPath: '/en/guides/benefits-and-isee/documents-needed-for-isee/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/isee-universitario-guida': {
        itPath: '/moduli/modulo-23-bonus-isee/isee-universitario-come-funziona/',
        enPath: '/en/guides/benefits-and-isee/university-isee-how-it-works/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/carta-acquisti-guida': {
        itPath: '/moduli/modulo-23-bonus-isee/carta-acquisti-requisiti-domanda/',
        enPath: '/en/guides/benefits-and-isee/carta-acquisti-prepaid-card/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/adi-sfl-orientamento': {
        itPath: '/moduli/modulo-23-bonus-isee/assegno-inclusione-adi-sfl-differenze/',
        enPath: '/en/guides/benefits-and-isee/assegno-di-inclusione-adi-and-sfl/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/stato-domanda-inps-controllo': {
        itPath: '/moduli/modulo-23-bonus-isee/come-controllare-stato-domanda-inps/',
        enPath: '/en/guides/benefits-and-isee/check-inps-benefit-claim-status/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/correzione-errori-isee': {
        itPath: '/moduli/modulo-23-bonus-isee/come-correggere-errori-isee-dsu/',
        enPath: '/en/guides/benefits-and-isee/how-to-correct-isee-dsu-errors/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/differenze-tipi-isee': {
        itPath: '/moduli/modulo-23-bonus-isee/differenza-isee-ordinario-corrente-universitario/',
        enPath: '/en/guides/benefits-and-isee/types-of-isee-which-one-you-need/',
        publishedEn: true,
    },
    'modulo-23-bonus-isee/isee-corrente-quando-servire': {
        itPath: '/moduli/modulo-23-bonus-isee/isee-corrente-quando-farlo-e-come/',
        enPath: '/en/guides/benefits-and-isee/current-isee-when-to-apply/',
        publishedEn: true,
    },
    // --- FASE 3: Modulo 25 (Fisco e Cittadini) ---
    'modulo-25-fisco-cittadini/730-precompilato-base': {
        itPath: '/moduli/modulo-25-fisco-cittadini/730-precompilato-orientamento-base/',
        enPath: '/en/guides/taxes-and-citizens/precompiled-730-tax-return-calendar/',
        publishedEn: true,
    },
    'modulo-25-fisco-cittadini/cu-dove-trovarla': {
        itPath: '/moduli/modulo-25-fisco-cittadini/certificazione-unica-cu-dove-si-scarica/',
        enPath: '/en/guides/taxes-and-citizens/certificazione-unica-cu-where-to-find-it/',
        publishedEn: true,
    },
    'modulo-25-fisco-cittadini/cassetto-fiscale-cos-e': {
        itPath: '/moduli/modulo-25-fisco-cittadini/cassetto-fiscale-agenzia-entrate-cosa-contiene/',
        enPath: '/en/guides/taxes-and-citizens/cassetto-fiscale-online-tax-drawer/',
        publishedEn: true,
    },
    'modulo-25-fisco-cittadini/rimborsi-agenzia-entrate': {
        itPath: '/moduli/modulo-25-fisco-cittadini/rimborsi-agenzia-entrate-come-riceverli/',
        enPath: '/en/guides/taxes-and-citizens/italian-tax-refunds-iban/',
        publishedEn: true,
    },
    'modulo-25-fisco-cittadini/canone-tv-esonero': {
        itPath: '/moduli/modulo-25-fisco-cittadini/canone-tv-casi-di-esonero-domanda/',
        enPath: '/en/guides/taxes-and-citizens/canone-tv-licence-exemption/',
        publishedEn: true,
    },
    'modulo-25-fisco-cittadini/codice-fiscale-fiscale-focus': {
        itPath: '/moduli/modulo-25-fisco-cittadini/codice-fiscale-tessera-sanitaria-servizi-fiscali/',
        enPath: '/en/guides/taxes-and-citizens/codice-fiscale-medical-tax-relief/',
        publishedEn: true,
    },
    'modulo-25-fisco-cittadini/appuntamento-agenzia-entrate': {
        itPath: '/moduli/modulo-25-fisco-cittadini/come-prenotare-appuntamento-agenzia-entrate/',
        enPath: '/en/guides/taxes-and-citizens/book-agenzia-entrate-appointment/',
        publishedEn: true,
    },
    'modulo-25-fisco-cittadini/servizi-fiscali-spid-cie': {
        itPath: '/moduli/modulo-25-fisco-cittadini/usare-spid-cie-per-servizi-fiscali/',
        enPath: '/en/guides/taxes-and-citizens/use-spid-or-cie-for-tax-services/',
        publishedEn: true,
    },
    'modulo-25-fisco-cittadini/ravvedimento-operoso-orientamento': {
        itPath: '/moduli/modulo-25-fisco-cittadini/ravvedimento-operoso-orientamento-agenzia-entrate/',
        enPath: '/en/guides/taxes-and-citizens/ravvedimento-operoso-late-tax-payment/',
        publishedEn: true,
    },
    'modulo-25-fisco-cittadini/secondo-acconto-imposte-f24': {
        itPath: '/moduli/modulo-25-fisco-cittadini/secondo-acconto-imposte-f24-novembre/',
        enPath: '/en/guides/taxes-and-citizens/second-tax-instalment-f24/',
        publishedEn: true,
    },
    'modulo-25-fisco-cittadini/controlli-bancari-fisco-diritti': {
        itPath: '/moduli/modulo-25-fisco-cittadini/controlli-fisco-conti-correnti-autorizzazione-diritti/',
        enPath: '/en/guides/taxes-and-citizens/bank-account-tax-audits-safeguards/',
        publishedEn: true,
    },
    // --- FASE 3: Modulo 27 (Pensioni e previdenza) ---
    'modulo-27-pensioni-previdenza/domanda-pensione-inps': {
        itPath: '/moduli/modulo-27-pensioni-previdenza/come-fare-domanda-pensione-inps/',
        enPath: '/en/guides/pensions-and-social-security/how-to-apply-for-inps-pension/',
        publishedEn: true,
    },
    'modulo-27-pensioni-previdenza/pensione-vecchiaia-vs-anticipata': {
        itPath: '/moduli/modulo-27-pensioni-previdenza/pensione-vecchiaia-e-anticipata-differenze/',
        enPath: '/en/guides/pensions-and-social-security/old-age-vs-early-retirement-pension/',
        publishedEn: true,
    },
    'modulo-27-pensioni-previdenza/ape-sociale-orientamento-2026': {
        itPath: '/moduli/modulo-27-pensioni-previdenza/ape-sociale-domanda-verifica-2026/',
        enPath: '/en/guides/pensions-and-social-security/ape-sociale-eligibility-check/',
        publishedEn: true,
    },
    'modulo-27-pensioni-previdenza/estratto-contributivo-inps': {
        itPath: '/moduli/modulo-27-pensioni-previdenza/come-consultare-estratto-contributivo-inps/',
        enPath: '/en/guides/pensions-and-social-security/check-inps-contribution-record/',
        publishedEn: true,
    },
    'modulo-27-pensioni-previdenza/ricostituzione-pensione-inps': {
        itPath: '/moduli/modulo-27-pensioni-previdenza/come-chiedere-ricostituzione-pensione-inps/',
        enPath: '/en/guides/pensions-and-social-security/request-pension-recalculation-ricostituzione/',
        publishedEn: true,
    },
    'modulo-27-pensioni-previdenza/riscatto-laurea-orientamento': {
        itPath: '/moduli/modulo-27-pensioni-previdenza/riscatto-laurea-inps-orientamento/',
        enPath: '/en/guides/pensions-and-social-security/university-degree-buyback-inps/',
        publishedEn: true,
    },
    'modulo-27-pensioni-previdenza/cu-inps-pensionati-730': {
        itPath: '/moduli/modulo-27-pensioni-previdenza/certificazione-unica-inps-pensionati-730/',
        enPath: '/en/guides/pensions-and-social-security/inps-cu-and-modello-730-for-pensioners/',
        publishedEn: true,
    },
    'modulo-27-pensioni-previdenza/fascicolo-previdenziale-inps': {
        itPath: '/moduli/modulo-27-pensioni-previdenza/fascicolo-previdenziale-del-cittadino-inps/',
        enPath: '/en/guides/pensions-and-social-security/inps-citizen-social-security-file/',
        publishedEn: true,
    },
    'modulo-27-pensioni-previdenza/cedolino-pensione-tredicesima-dicembre': {
        itPath: '/moduli/modulo-27-pensioni-previdenza/cedolino-pensione-dicembre-tredicesima-bonus-154/',
        enPath: '/en/guides/pensions-and-social-security/december-pension-payslip-bonus/',
        publishedEn: true,
    },
    'modulo-27-pensioni-previdenza/notifiche-send-indebiti-ricongiunzione': {
        itPath: '/moduli/modulo-27-pensioni-previdenza/notifiche-inps-su-send-e-ricongiunzione-casse-private/',
        enPath: '/en/guides/pensions-and-social-security/inps-send-notices-and-fund-aggregations/',
        publishedEn: true,
    },
    // --- FASE 3: Modulo 28 (Cartelle e riscossione AdeR) ---
    'modulo-28-cartelle-riscossione/consultare-cartelle-ader': {
        itPath: '/moduli/modulo-28-cartelle-riscossione/come-consultare-cartelle-agenzia-entrate-riscossione/',
        enPath: '/en/guides/tax-bills-and-collections/check-tax-bills-ader/',
        publishedEn: true,
    },
    'modulo-28-cartelle-riscossione/pagare-cartelle-ader': {
        itPath: '/moduli/modulo-28-cartelle-riscossione/come-pagare-cartelle-agenzia-entrate-riscossione/',
        enPath: '/en/guides/tax-bills-and-collections/pay-ader-tax-bill/',
        publishedEn: true,
    },
    'modulo-28-cartelle-riscossione/rateizzare-cartelle-ader': {
        itPath: '/moduli/modulo-28-cartelle-riscossione/come-rateizzare-cartelle-agenzia-entrate-riscossione/',
        enPath: '/en/guides/tax-bills-and-collections/split-ader-tax-bill-instalments/',
        publishedEn: true,
    },
    'modulo-28-cartelle-riscossione/sgravio-autotutela-cartelle': {
        itPath: '/moduli/modulo-28-cartelle-riscossione/sgravio-autotutela-cartella-non-dovuta/',
        enPath: '/en/guides/tax-bills-and-collections/debt-cancellation-sgravio-autotutela/',
        publishedEn: true,
    },
    'modulo-28-cartelle-riscossione/cartella-non-riconosciuta': {
        itPath: '/moduli/modulo-28-cartelle-riscossione/cosa-fare-se-non-riconosci-il-debito-della-cartella/',
        enPath: '/en/guides/tax-bills-and-collections/unrecognised-ader-tax-debt/',
        publishedEn: true,
    },
    'modulo-28-cartelle-riscossione/ader-area-riservata-deleghe': {
        itPath: '/moduli/modulo-28-cartelle-riscossione/area-riservata-ader-deleghe-e-app-equiclick/',
        enPath: '/en/guides/tax-bills-and-collections/ader-reserved-area-delegations-equiclick/',
        publishedEn: true,
    },
    'modulo-28-cartelle-riscossione/rottamazione-quinquies-orientamento': {
        itPath: '/moduli/modulo-28-cartelle-riscossione/rottamazione-quinquies-2026-orientamento/',
        enPath: '/en/guides/tax-bills-and-collections/rottamazione-quinquies-guide/',
        publishedEn: true,
    },
    'modulo-28-cartelle-riscossione/rottamazione-quater-sesta-rata-tolleranza': {
        itPath: '/moduli/modulo-28-cartelle-riscossione/rottamazione-quater-sesta-rata-tolleranza-versamenti/',
        enPath: '/en/guides/tax-bills-and-collections/rottamazione-november-deadlines-grace-days/',
        publishedEn: true,
    },
    // --- FASE 3: Modulo 29 (Partita IVA e forfettario) ---
    'modulo-29-partita-iva-forfettario/aprire-partita-iva': {
        itPath: '/moduli/modulo-29-partita-iva-forfettario/come-aprire-partita-iva-agenzia-entrate/',
        enPath: '/en/guides/self-employment-and-vat/how-to-open-partita-iva/',
        publishedEn: true,
    },
    'modulo-29-partita-iva-forfettario/regime-forfettario-orientamento': {
        itPath: '/moduli/modulo-29-partita-iva-forfettario/regime-forfettario-requisiti-orientamento/',
        enPath: '/en/guides/self-employment-and-vat/regime-forfetario-overview/',
        publishedEn: true,
    },
    'modulo-29-partita-iva-forfettario/f24-titolari-piva': {
        itPath: '/moduli/modulo-29-partita-iva-forfettario/f24-telematico-titolari-partita-iva/',
        enPath: '/en/guides/self-employment-and-vat/electronic-f24-partita-iva/',
        publishedEn: true,
    },
    'modulo-29-partita-iva-forfettario/chiusura-variazione-piva': {
        itPath: '/moduli/modulo-29-partita-iva-forfettario/chiusura-e-variazione-partita-iva/',
        enPath: '/en/guides/self-employment-and-vat/update-or-close-partita-iva/',
        publishedEn: true,
    },
    'modulo-29-partita-iva-forfettario/iscrizione-gestione-separata': {
        itPath: '/moduli/modulo-29-partita-iva-forfettario/iscrizione-gestione-separata-inps-orientamento/',
        enPath: '/en/guides/self-employment-and-vat/register-inps-gestione-separata/',
        publishedEn: true,
    },
    'modulo-29-partita-iva-forfettario/comunicazione-unica-impresa': {
        itPath: '/moduli/modulo-29-partita-iva-forfettario/comunicazione-unica-impresa-camera-commercio/',
        enPath: '/en/guides/self-employment-and-vat/comunicazione-unica-business-registration/',
        publishedEn: true,
    },
    'modulo-29-partita-iva-forfettario/concordato-preventivo-biennale-cpb': {
        itPath: '/moduli/modulo-29-partita-iva-forfettario/concordato-preventivo-biennale-cpb-regole-scadenze/',
        enPath: '/en/guides/self-employment-and-vat/two-year-tax-settlement-cpb/',
        publishedEn: true,
    },
    'modulo-29-partita-iva-forfettario/fatturazione-elettronica-specifiche-1-10': {
        itPath: '/moduli/modulo-29-partita-iva-forfettario/fatturazione-elettronica-2027-specifiche-1-10-codice-rf21/',
        enPath: '/en/guides/self-employment-and-vat/electronic-invoicing-specifications-v1-10-rf21/',
        publishedEn: true,
    },
    // --- FASE 3: Modulo 30 (Catasto, IMU e successioni) ---
    'modulo-30-catasto-imu-successioni/visura-catastale-online': {
        itPath: '/moduli/modulo-30-catasto-imu-successioni/come-richiedere-visura-catastale-online/',
        enPath: '/en/guides/property-cadastre-imu-and-inheritance/visura-catastale-online/',
        publishedEn: true,
    },
    'modulo-30-catasto-imu-successioni/imu-orientamento': {
        itPath: '/moduli/modulo-30-catasto-imu-successioni/imu-imposta-municipale-orientamento/',
        enPath: '/en/guides/property-cadastre-imu-and-inheritance/imu-property-tax-overview/',
        publishedEn: true,
    },
    'modulo-30-catasto-imu-successioni/successione-telematica-ade': {
        itPath: '/moduli/modulo-30-catasto-imu-successioni/dichiarazione-successione-telematica-agenzia-entrate/',
        enPath: '/en/guides/property-cadastre-imu-and-inheritance/electronic-inheritance-declaration/',
        publishedEn: true,
    },
    'modulo-30-catasto-imu-successioni/voltura-catastale-web-2026': {
        itPath: '/moduli/modulo-30-catasto-imu-successioni/voltura-catastale-web-dal-2026/',
        enPath: '/en/guides/property-cadastre-imu-and-inheritance/online-cadastral-transfer-voltura-web/',
        publishedEn: true,
    },
    'modulo-30-catasto-imu-successioni/dati-catastali-per-atti': {
        itPath: '/moduli/modulo-30-catasto-imu-successioni/dati-catastali-per-contratti-e-imu/',
        enPath: '/en/guides/property-cadastre-imu-and-inheritance/cadastral-data-for-contracts-imu-isee/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 01 (Primo Soccorso Digitale) ---
    'modulo-01-primo-soccorso/account-hacked-10min': {
        itPath: '/moduli/modulo-01-primo-soccorso/cosa-fare-primi-10-minuti-account-rubato/',
        enPath: '/en/guides/digital-first-aid/stolen-account-first-10-minutes/',
        publishedEn: true,
    },
    'modulo-01-primo-soccorso/otp-shared-sos': {
        itPath: '/moduli/modulo-01-primo-soccorso/cosa-fare-se-hai-dato-codici-otp/',
        enPath: '/en/guides/digital-first-aid/shared-otp-codes-what-to-do/',
        publishedEn: true,
    },
    // --- FASE 4: Moduli trattenuti integralmente (Blocco 4B) ---
    'modulo-05-grooming-minori/grooming-phases': {
        itPath: '/moduli/modulo-05-grooming-minori/fasi-adescamento-online-grooming/',
        enPath: '/en/guides/grooming-and-child-safety/phases-of-online-grooming/',
        publishedEn: true,
    },
    'modulo-05-grooming-minori/gaming-grooming-safety': {
        itPath: '/moduli/modulo-05-grooming-minori/grooming-nel-gaming-e-chat-vocali/',
        enPath: '/en/guides/grooming-and-child-safety/gaming-and-voice-chat-risks/',
        publishedEn: true,
    },
    'modulo-05b-grooming-minori/grooming-indicators-kids': {
        itPath: '/moduli/modulo-05b-grooming-minori/grooming-regola-segreto-brutto-bambini/',
        enPath: '/en/guides/grooming-gaming-and-education/the-bad-secret-rule/',
        publishedEn: true,
    },
    'modulo-05b-grooming-minori/child-fear-silent-crisis': {
        itPath: '/moduli/modulo-05b-grooming-minori/cosa-fare-se-minore-ha-paura-e-tace/',
        enPath: '/en/guides/grooming-gaming-and-education/when-a-child-fears-and-stays-silent/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 08 (Scuola e famiglia digitale) ---
    'modulo-08-scuola-famiglia/digital-pact-family': {
        itPath: '/moduli/modulo-08-scuola-famiglia/come-creare-un-patto-digitale-famiglia/',
        enPath: '/en/guides/school-and-digital-family/family-digital-pact/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/parental-control-setup': {
        itPath: '/moduli/modulo-08-scuola-famiglia/come-impostare-parental-control-realistico/',
        enPath: '/en/guides/school-and-digital-family/parental-control-setup/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/iscrizione-scuola-online': {
        itPath: '/moduli/modulo-08-scuola-famiglia/iscrizione-scuola-online-guida/',
        enPath: '/en/guides/school-and-digital-family/online-school-enrolment/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/pagopa-scuola': {
        itPath: '/moduli/modulo-08-scuola-famiglia/pagopa-scuola-pagamenti-elettronici/',
        enPath: '/en/guides/school-and-digital-family/pagopa-for-schools/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/libri-cedole-scuola': {
        itPath: '/moduli/modulo-08-scuola-famiglia/libri-di-testo-cedole-e-rimborsi/',
        enPath: '/en/guides/school-and-digital-family/textbooks-and-book-vouchers/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/mensa-trasporto-scolastico': {
        itPath: '/moduli/modulo-08-scuola-famiglia/mensa-e-trasporto-scolastico-iscrizione/',
        enPath: '/en/guides/school-and-digital-family/school-canteen-and-transport/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/cyberbullismo-cosa-fare': {
        itPath: '/moduli/modulo-08-scuola-famiglia/cyberbullismo-come-intervenire/',
        enPath: '/en/guides/school-and-digital-family/cyberbullying-what-to-do/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/sexting-minori-orientamento': {
        itPath: '/moduli/modulo-08-scuola-famiglia/sexting-tra-minori-rischi-e-prevenzione/',
        enPath: '/en/guides/school-and-digital-family/sexting-between-minors/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/grooming-scuola': {
        itPath: '/moduli/modulo-08-scuola-famiglia/grooming-adescamento-online-minori/',
        enPath: '/en/guides/school-and-digital-family/grooming-at-school/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/privacy-foto-minori': {
        itPath: '/moduli/modulo-08-scuola-famiglia/privacy-e-condivisione-foto-minori-online/',
        enPath: '/en/guides/school-and-digital-family/children-photo-privacy/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/segnalazione-contenuti-online': {
        itPath: '/moduli/modulo-08-scuola-famiglia/come-segnalare-contenuti-inappropriati-online/',
        enPath: '/en/guides/school-and-digital-family/reporting-online-content/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/bullismo-protocollo-scuola': {
        itPath: '/moduli/modulo-08-scuola-famiglia/bullismo-protocollo-e-azioni-della-scuola/',
        enPath: '/en/guides/school-and-digital-family/bullying-school-protocol/',
        publishedEn: true,
    },
    'modulo-08-scuola-famiglia/dsa-bes-orientamento': {
        itPath: '/moduli/modulo-08-scuola-famiglia/dsa-bes-orientamento-base-per-famiglie/',
        enPath: '/en/guides/school-and-digital-family/dsa-and-bes-basics/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 08b (Scuola e famiglia, approfondimento) ---
    'modulo-08b-scuola-famiglia/sharenting-risks': {
        itPath: '/moduli/modulo-08b-scuola-famiglia/sharenting-rischi-pubblicare-foto-figli-online/',
        enPath: '/en/guides/school-and-family-deep-dive/sharenting-risks/',
        publishedEn: true,
    },
    'modulo-08b-scuola-famiglia/family-digital-agreement': {
        itPath: '/moduli/modulo-08b-scuola-famiglia/patto-digitale-famiglia-regole-condivise/',
        enPath: '/en/guides/school-and-family-deep-dive/family-digital-agreement/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 16 (Famiglia e minori) ---
    'modulo-16-famiglia-minori/cyberbullismo-24-ore': {
        itPath: '/moduli/modulo-16-famiglia-minori/cyberbullismo-prime-24-ore-cosa-fare/',
        enPath: '/en/guides/family-and-minors/cyberbullying-first-24-hours/',
        publishedEn: true,
    },
    'modulo-16-famiglia-minori/ricatto-sessuale-minori': {
        itPath: '/moduli/modulo-16-famiglia-minori/parlare-a-un-figlio-vittima-di-ricatto/',
        enPath: '/en/guides/family-and-minors/talking-to-a-blackmailed-child/',
        publishedEn: true,
    },
    'modulo-16-famiglia-minori/gaming-chat-rischi': {
        itPath: '/moduli/modulo-16-famiglia-minori/gaming-e-chat-vocali-rischi-reali/',
        enPath: '/en/guides/family-and-minors/gaming-and-voice-chat-risks/',
        publishedEn: true,
    },
    'modulo-16-famiglia-minori/parental-control-realistico': {
        itPath: '/moduli/modulo-16-famiglia-minori/parental-control-realistico-guida/',
        enPath: '/en/guides/family-and-minors/realistic-parental-controls/',
        publishedEn: true,
    },
    'modulo-16-famiglia-minori/sharenting-rischi': {
        itPath: '/moduli/modulo-16-famiglia-minori/sharenting-e-foto-di-minori-online/',
        enPath: '/en/guides/family-and-minors/sharenting-and-children-photos/',
        publishedEn: true,
    },
    'modulo-16-famiglia-minori/segnalare-contenuti-dannosi': {
        itPath: '/moduli/modulo-16-famiglia-minori/segnalare-contenuti-dannosi-numeri-utili/',
        enPath: '/en/guides/family-and-minors/reporting-harmful-content/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 32 (Famiglia avanzata) ---
    'modulo-32-famiglia-avanzata/congedo-parentale-inps': {
        itPath: '/moduli/modulo-32-famiglia-avanzata/come-chiedere-congedo-parentale-inps/',
        enPath: '/en/guides/family-leave-living-wills-and-separation/parental-leave-inps/',
        publishedEn: true,
    },
    'modulo-32-famiglia-avanzata/congedo-paternita-obbligatorio': {
        itPath: '/moduli/modulo-32-famiglia-avanzata/congedo-di-paternita-obbligatorio-inps/',
        enPath: '/en/guides/family-leave-living-wills-and-separation/mandatory-paternity-leave/',
        publishedEn: true,
    },
    'modulo-32-famiglia-avanzata/dat-testamento-biologico': {
        itPath: '/moduli/modulo-32-famiglia-avanzata/disposizioni-anticipate-di-trattamento-dat/',
        enPath: '/en/guides/family-leave-living-wills-and-separation/advance-healthcare-directives/',
        publishedEn: true,
    },
    'modulo-32-famiglia-avanzata/separazione-consensuale-orientamento': {
        itPath: '/moduli/modulo-32-famiglia-avanzata/separazione-consensuale-orientamento-giustizia/',
        enPath: '/en/guides/family-leave-living-wills-and-separation/consensual-separation-basics/',
        publishedEn: true,
    },
    'modulo-32-famiglia-avanzata/assegno-unico-e-congedi': {
        itPath: '/moduli/modulo-32-famiglia-avanzata/assegno-unico-e-congedi-non-confonderli/',
        enPath: '/en/guides/family-leave-living-wills-and-separation/child-allowance-vs-leave/',
        publishedEn: true,
    },
    'modulo-32-famiglia-avanzata/nuovo-bonus-mamme-2026': {
        itPath: '/moduli/modulo-32-famiglia-avanzata/nuovo-bonus-mamme-2026-requisiti-domanda-inps/',
        enPath: '/en/guides/family-leave-living-wills-and-separation/new-working-mothers-bonus/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 36 (Animali d'affezione) ---
    'modulo-36-animali-affezione/anagrafe-animali-affezione': {
        itPath: '/moduli/modulo-36-animali-affezione/anagrafe-animali-da-compagnia-ministero-salute/',
        enPath: '/en/guides/pets-and-registration/pet-registry/',
        publishedEn: true,
    },
    'modulo-36-animali-affezione/microchip-e-passaporto-animale': {
        itPath: '/moduli/modulo-36-animali-affezione/microchip-e-documenti-animale-da-compagnia/',
        enPath: '/en/guides/pets-and-registration/microchip-and-pet-documents/',
        publishedEn: true,
    },
    'modulo-36-animali-affezione/smarrimento-animale-anagrafe': {
        itPath: '/moduli/modulo-36-animali-affezione/cosa-fare-se-smarisci-un-animale-identificato/',
        enPath: '/en/guides/pets-and-registration/lost-pet-registry/',
        publishedEn: true,
    },
    'modulo-36-animali-affezione/passaggio-proprieta-animale': {
        itPath: '/moduli/modulo-36-animali-affezione/passaggio-di-proprieta-animale-da-compagnia/',
        enPath: '/en/guides/pets-and-registration/pet-ownership-transfer/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 21 (Anziani e caregiver) ---
    'modulo-21-anziani-caregiver/spid-cie-anziani': {
        itPath: '/moduli/modulo-21-anziani-caregiver/spid-cie-per-genitore-anziano/',
        enPath: '/en/guides/older-adults-and-caregivers/spid-and-cie-for-an-older-parent/',
        publishedEn: true,
    },
    'modulo-21-anziani-caregiver/delega-digitale': {
        itPath: '/moduli/modulo-21-anziani-caregiver/delega-digitale-inps-sanita/',
        enPath: '/en/guides/older-adults-and-caregivers/digital-delegation/',
        publishedEn: true,
    },
    'modulo-21-anziani-caregiver/invalidita-civile-base': {
        itPath: '/moduli/modulo-21-anziani-caregiver/invalidita-civile-domanda-base/',
        enPath: '/en/guides/older-adults-and-caregivers/civil-disability-claim/',
        publishedEn: true,
    },
    'modulo-21-anziani-caregiver/accompagnamento-orientamento': {
        itPath: '/moduli/modulo-21-anziani-caregiver/indennita-di-accompagnamento-guida/',
        enPath: '/en/guides/older-adults-and-caregivers/attendance-allowance/',
        publishedEn: true,
    },
    'modulo-21-anziani-caregiver/legge-104-orientamento': {
        itPath: '/moduli/modulo-21-anziani-caregiver/legge-104-permessi-e-agevolazioni/',
        enPath: '/en/guides/older-adults-and-caregivers/law-104-permits/',
        publishedEn: true,
    },
    'modulo-21-anziani-caregiver/amministratore-sostegno-orientamento': {
        itPath: '/moduli/modulo-21-anziani-caregiver/amministratore-di-sostegno-come-funziona/',
        enPath: '/en/guides/older-adults-and-caregivers/legal-support-administrator/',
        publishedEn: true,
    },
    'modulo-21-anziani-caregiver/truffe-anziani-protezione': {
        itPath: '/moduli/modulo-21-anziani-caregiver/truffe-agli-anziani-prevenzione/',
        enPath: '/en/guides/older-adults-and-caregivers/scams-against-older-adults/',
        publishedEn: true,
    },
    'modulo-21-anziani-caregiver/farmaci-fascicolo-sanitario': {
        itPath: '/moduli/modulo-21-anziani-caregiver/fascicolo-sanitario-e-farmaci-anziani/',
        enPath: '/en/guides/older-adults-and-caregivers/medicines-and-health-record/',
        publishedEn: true,
    },
    'modulo-21-anziani-caregiver/organizzare-documenti-familiare': {
        itPath: '/moduli/modulo-21-anziani-caregiver/come-organizzare-documenti-familiare-fragile/',
        enPath: '/en/guides/older-adults-and-caregivers/organising-relative-documents/',
        publishedEn: true,
    },
    'modulo-21-anziani-caregiver/servizi-sociali-comunali-anziani': {
        itPath: '/moduli/modulo-21-anziani-caregiver/numeri-utili-e-servizi-sociali-anziani/',
        enPath: '/en/guides/older-adults-and-caregivers/town-social-services/',
        publishedEn: true,
    },
    'modulo-21-anziani-caregiver/cedolino-pensione-inps-anziani': {
        itPath: '/moduli/modulo-21-anziani-caregiver/come-leggere-il-cedolino-pensione-inps/',
        enPath: '/en/guides/older-adults-and-caregivers/reading-the-inps-pension-slip/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 31 (Disabilità e legge 104) ---
    'modulo-31-disabilita-legge-104/invalidita-civile-domanda-inps': {
        itPath: '/moduli/modulo-31-disabilita-legge-104/come-fare-domanda-invalidita-civile-inps/',
        enPath: '/en/guides/disability-and-law-104/civil-disability-application/',
        publishedEn: true,
    },
    'modulo-31-disabilita-legge-104/legge-104-permessi-orientamento': {
        itPath: '/moduli/modulo-31-disabilita-legge-104/legge-104-permessi-e-tutele-orientamento/',
        enPath: '/en/guides/disability-and-law-104/law-104-permits-and-protections/',
        publishedEn: true,
    },
    'modulo-31-disabilita-legge-104/carta-europea-disabilita-2026': {
        itPath: '/moduli/modulo-31-disabilita-legge-104/carta-europea-disabilita-domanda-inps/',
        enPath: '/en/guides/disability-and-law-104/european-disability-card/',
        publishedEn: true,
    },
    'modulo-31-disabilita-legge-104/caregiver-deleghe-inps-disabilita': {
        itPath: '/moduli/modulo-31-disabilita-legge-104/deleghe-inps-per-caregiver-e-disabilita/',
        enPath: '/en/guides/disability-and-law-104/inps-delegations-for-caregivers/',
        publishedEn: true,
    },
    'modulo-31-disabilita-legge-104/agevolazioni-disabilita-orientamento': {
        itPath: '/moduli/modulo-31-disabilita-legge-104/agevolazioni-disabilita-dove-verificarle/',
        enPath: '/en/guides/disability-and-law-104/disability-benefits-where-to-check/',
        publishedEn: true,
    },
    'modulo-31-disabilita-legge-104/stato-domanda-invalidita': {
        itPath: '/moduli/modulo-31-disabilita-legge-104/controllare-stato-domanda-invalidita-e-104/',
        enPath: '/en/guides/disability-and-law-104/disability-application-status/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 18 (Diritti dei consumatori) ---
    'modulo-18-consumatori/reso-online': {
        itPath: '/moduli/modulo-18-consumatori/reso-online-come-funziona/',
        enPath: '/en/guides/consumer-rights/online-returns/',
        publishedEn: true,
    },
    'modulo-18-consumatori/garanzia-legale': {
        itPath: '/moduli/modulo-18-consumatori/garanzia-legale-2-anni/',
        enPath: '/en/guides/consumer-rights/legal-guarantee/',
        publishedEn: true,
    },
    'modulo-18-consumatori/pacco-smarrito': {
        itPath: '/moduli/modulo-18-consumatori/pacco-smarrito-o-danneggiato-cosa-fare/',
        enPath: '/en/guides/consumer-rights/lost-or-damaged-parcel/',
        publishedEn: true,
    },
    'modulo-18-consumatori/prodotto-difettoso': {
        itPath: '/moduli/modulo-18-consumatori/prodotto-difettoso-cosa-fare/',
        enPath: '/en/guides/consumer-rights/faulty-product/',
        publishedEn: true,
    },
    'modulo-18-consumatori/chargeback-pagamento': {
        itPath: '/moduli/modulo-18-consumatori/chargeback-contestare-pagamento-carta/',
        enPath: '/en/guides/consumer-rights/card-chargeback/',
        publishedEn: true,
    },
    'modulo-18-consumatori/paypal-reclamo': {
        itPath: '/moduli/modulo-18-consumatori/come-fare-reclamo-paypal/',
        enPath: '/en/guides/consumer-rights/paypal-claim/',
        publishedEn: true,
    },
    'modulo-18-consumatori/truffa-marketplace': {
        itPath: '/moduli/modulo-18-consumatori/vinted-subito-marketplace-evitare-truffe/',
        enPath: '/en/guides/consumer-rights/marketplace-scams/',
        publishedEn: true,
    },
    'modulo-18-consumatori/recesso-14-giorni': {
        itPath: '/moduli/modulo-18-consumatori/recesso-entro-14-giorni-guida/',
        enPath: '/en/guides/consumer-rights/14-day-withdrawal/',
        publishedEn: true,
    },
    'modulo-18-consumatori/reclamo-telefonico-agcom': {
        itPath: '/moduli/modulo-18-consumatori/reclamo-operatore-telefonico-conciliaweb-agcom/',
        enPath: '/en/guides/consumer-rights/telecom-complaint-conciliaweb/',
        publishedEn: true,
    },
    'modulo-18-consumatori/bollette-contestate': {
        itPath: '/moduli/modulo-18-consumatori/bollette-luce-gas-contestate-cosa-fare/',
        enPath: '/en/guides/consumer-rights/disputed-energy-bills/',
        publishedEn: true,
    },
    'modulo-18-consumatori/abbonamenti-non-richiesti': {
        itPath: '/moduli/modulo-18-consumatori/disattivare-abbonamenti-non-richiesti-smartphone/',
        enPath: '/en/guides/consumer-rights/unwanted-subscriptions/',
        publishedEn: true,
    },
    'modulo-18-consumatori/salvare-prove-acquisto': {
        itPath: '/moduli/modulo-18-consumatori/come-salvare-prove-acquisto-scontrini/',
        enPath: '/en/guides/consumer-rights/proof-of-purchase/',
        publishedEn: true,
    },
    'modulo-18-consumatori/switching-fornitore-arera': {
        itPath: '/moduli/modulo-18-consumatori/come-cambiare-fornitore-luce-o-gas-arera/',
        enPath: '/en/guides/consumer-rights/switching-energy-supplier/',
        publishedEn: true,
    },
    'modulo-18-consumatori/reclamo-conciliazione-arera': {
        itPath: '/moduli/modulo-18-consumatori/reclamo-e-conciliazione-arera/',
        enPath: '/en/guides/consumer-rights/arera-complaint-and-conciliation/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 19 (Mobilità e veicoli) ---
    'modulo-19-mobilita/leggere-verbale-multa': {
        itPath: '/moduli/modulo-19-mobilita/multa-come-leggere-il-verbale/',
        enPath: '/en/guides/mobility-and-vehicles/reading-a-fine/',
        publishedEn: true,
    },
    'modulo-19-mobilita/pagare-multa-online': {
        itPath: '/moduli/modulo-19-mobilita/pagare-multa-online-guida/',
        enPath: '/en/guides/mobility-and-vehicles/pay-a-fine-online/',
        publishedEn: true,
    },
    'modulo-19-mobilita/multa-ricorso': {
        itPath: '/moduli/modulo-19-mobilita/multe-pagare-o-fare-ricorso/',
        enPath: '/en/guides/mobility-and-vehicles/fine-appeal/',
        publishedEn: true,
    },
    'modulo-19-mobilita/patente-rinnovo': {
        itPath: '/moduli/modulo-19-mobilita/patente-rinnovo-procedura/',
        enPath: '/en/guides/mobility-and-vehicles/licence-renewal/',
        publishedEn: true,
    },
    'modulo-19-mobilita/patente-punti-verifica': {
        itPath: '/moduli/modulo-19-mobilita/patente-punti-e-verifica/',
        enPath: '/en/guides/mobility-and-vehicles/licence-points/',
        publishedEn: true,
    },
    'modulo-19-mobilita/bollo-auto-guida': {
        itPath: '/moduli/modulo-19-mobilita/bollo-auto-pagamento-scadenze/',
        enPath: '/en/guides/mobility-and-vehicles/car-tax/',
        publishedEn: true,
    },
    'modulo-19-mobilita/cambio-residenza-patente': {
        itPath: '/moduli/modulo-19-mobilita/cambio-residenza-su-patente-libretto/',
        enPath: '/en/guides/mobility-and-vehicles/address-change-on-licence/',
        publishedEn: true,
    },
    'modulo-19-mobilita/pass-disabili-richiesta': {
        itPath: '/moduli/modulo-19-mobilita/pass-disabili-guida-richiesta/',
        enPath: '/en/guides/mobility-and-vehicles/disabled-parking-permit/',
        publishedEn: true,
    },
    'modulo-19-mobilita/passaggio-proprieta-veicolo': {
        itPath: '/moduli/modulo-19-mobilita/veicolo-venduto-passaggio-proprieta/',
        enPath: '/en/guides/mobility-and-vehicles/vehicle-ownership-transfer/',
        publishedEn: true,
    },
    'modulo-19-mobilita/assicurazione-rca-controlli': {
        itPath: '/moduli/modulo-19-mobilita/assicurazione-rca-cosa-controllare/',
        enPath: '/en/guides/mobility-and-vehicles/car-insurance-checks/',
        publishedEn: true,
    },
    'modulo-19-mobilita/ztl-notifiche-guida': {
        itPath: '/moduli/modulo-19-mobilita/ztl-e-notifiche-multe/',
        enPath: '/en/guides/mobility-and-vehicles/ztl-cameras-and-notices/',
        publishedEn: true,
    },
    'modulo-19-mobilita/portale-automobilista-servizi': {
        itPath: '/moduli/modulo-19-mobilita/portale-dell-automobilista-guida-servizi/',
        enPath: '/en/guides/mobility-and-vehicles/motorist-portal-services/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 22 (Università e giovani) ---
    'modulo-22-universita-giovani/isee-universitario': {
        itPath: '/moduli/modulo-22-universita-giovani/isee-universitario-guida-pratica/',
        enPath: '/en/guides/university-and-students/university-isee/',
        publishedEn: true,
    },
    'modulo-22-universita-giovani/borse-studio-regionali': {
        itPath: '/moduli/modulo-22-universita-giovani/borse-di-studio-regionali-universita/',
        enPath: '/en/guides/university-and-students/regional-study-grants/',
        publishedEn: true,
    },
    'modulo-22-universita-giovani/alloggi-studenti-cerca': {
        itPath: '/moduli/modulo-22-universita-giovani/alloggi-studenti-cerca-casa/',
        enPath: '/en/guides/university-and-students/student-housing/',
        publishedEn: true,
    },
    'modulo-22-universita-giovani/cv-primo-lavoro-giovani': {
        itPath: '/moduli/modulo-22-universita-giovani/cv-primo-lavoro-guida-giovani/',
        enPath: '/en/guides/university-and-students/first-job-cv/',
        publishedEn: true,
    },
    'modulo-22-universita-giovani/tasse-universitarie-guida': {
        itPath: '/moduli/modulo-22-universita-giovani/tasse-universitarie-scadenze-e-rate/',
        enPath: '/en/guides/university-and-students/university-tuition-fees/',
        publishedEn: true,
    },
    'modulo-22-universita-giovani/rinuncia-sospensione-studi': {
        itPath: '/moduli/modulo-22-universita-giovani/rinuncia-o-sospensione-studi-universitari/',
        enPath: '/en/guides/university-and-students/withdrawing-or-suspending/',
        publishedEn: true,
    },
    'modulo-22-universita-giovani/stage-tirocini-guida': {
        itPath: '/moduli/modulo-22-universita-giovani/stage-e-tirocini-come-funzionano/',
        enPath: '/en/guides/university-and-students/internships/',
        publishedEn: true,
    },
    'modulo-22-universita-giovani/garanzia-giovani-orientamento': {
        itPath: '/moduli/modulo-22-universita-giovani/garanzia-giovani-come-iscriversi/',
        enPath: '/en/guides/university-and-students/youth-guarantee/',
        publishedEn: true,
    },
    'modulo-22-universita-giovani/erasmus-documenti-base': {
        itPath: '/moduli/modulo-22-universita-giovani/erasmus-documenti-e-preparazione/',
        enPath: '/en/guides/university-and-students/erasmus-documents/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 26 (Poste, pagamenti e certificati) ---
    'modulo-26-poste-pagamenti/pagopa-sicuro': {
        itPath: '/moduli/modulo-26-poste-pagamenti/come-usare-pagopa-sicuro/',
        enPath: '/en/guides/post-office-payments-and-certificates/pay-with-pagopa/',
        publishedEn: true,
    },
    'modulo-26-poste-pagamenti/app-io-guida': {
        itPath: '/moduli/modulo-26-poste-pagamenti/guida-app-io-servizi-pubblici/',
        enPath: '/en/guides/post-office-payments-and-certificates/io-app/',
        publishedEn: true,
    },
    'modulo-26-poste-pagamenti/pec-disdetta-reclamo': {
        itPath: '/moduli/modulo-26-poste-pagamenti/come-usare-pec-disdetta-reclamo/',
        enPath: '/en/guides/post-office-payments-and-certificates/pec-cancellations/',
        publishedEn: true,
    },
    'modulo-26-poste-pagamenti/raccomandata-ar-guida': {
        itPath: '/moduli/modulo-26-poste-pagamenti/come-fare-raccomandata-ar-poste/',
        enPath: '/en/guides/post-office-payments-and-certificates/registered-mail/',
        publishedEn: true,
    },
    'modulo-26-poste-pagamenti/posteid-spid-recupero': {
        itPath: '/moduli/modulo-26-poste-pagamenti/recupero-credenziali-posteid-spid/',
        enPath: '/en/guides/post-office-payments-and-certificates/posteid-recovery/',
        publishedEn: true,
    },
    'modulo-26-poste-pagamenti/bollettini-pagopa-differenze': {
        itPath: '/moduli/modulo-26-poste-pagamenti/differenza-bollettini-avvisi-pagopa/',
        enPath: '/en/guides/post-office-payments-and-certificates/slips-vs-pagopa/',
        publishedEn: true,
    },
    'modulo-26-poste-pagamenti/f24-orientamento-base': {
        itPath: '/moduli/modulo-26-poste-pagamenti/modello-f24-spiegazione-base/',
        enPath: '/en/guides/post-office-payments-and-certificates/f24-basics/',
        publishedEn: true,
    },
    'modulo-26-poste-pagamenti/iban-verifica-bonifici': {
        itPath: '/moduli/modulo-26-poste-pagamenti/verifica-iban-sicurezza-bonifici/',
        enPath: '/en/guides/post-office-payments-and-certificates/iban-checks/',
        publishedEn: true,
    },
    'modulo-26-poste-pagamenti/deleghe-semplici-guida': {
        itPath: '/moduli/modulo-26-poste-pagamenti/come-scrivere-delega-semplice/',
        enPath: '/en/guides/post-office-payments-and-certificates/simple-delegation/',
        publishedEn: true,
    },
    'modulo-26-poste-pagamenti/autocertificazioni-guida': {
        itPath: '/moduli/modulo-26-poste-pagamenti/come-fare-autocertificazione-valida/',
        enPath: '/en/guides/post-office-payments-and-certificates/self-certification/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 33 (Concorsi e PA) ---
    'modulo-33-concorsi-pa/registrarsi-inpa': {
        itPath: '/moduli/modulo-33-concorsi-pa/come-registrarsi-al-portale-inpa/',
        enPath: '/en/guides/public-sector-competitions/register-on-inpa/',
        publishedEn: true,
    },
    'modulo-33-concorsi-pa/domanda-concorso-inpa': {
        itPath: '/moduli/modulo-33-concorsi-pa/come-fare-domanda-di-concorso-su-inpa/',
        enPath: '/en/guides/public-sector-competitions/apply-on-inpa/',
        publishedEn: true,
    },
    'modulo-33-concorsi-pa/curriculum-format-inpa': {
        itPath: '/moduli/modulo-33-concorsi-pa/curriculum-format-inpa-non-pdf/',
        enPath: '/en/guides/public-sector-competitions/inpa-cv-format/',
        publishedEn: true,
    },
    'modulo-33-concorsi-pa/leggere-bando-concorso': {
        itPath: '/moduli/modulo-33-concorsi-pa/come-leggere-un-bando-di-concorso-pubblico/',
        enPath: '/en/guides/public-sector-competitions/reading-a-public-call/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 34 (AIRE e italiani all'estero) ---
    'modulo-34-aire-esteri/iscrizione-aire-fast-it': {
        itPath: '/moduli/modulo-34-aire-esteri/come-iscriversi-all-aire-su-fast-it/',
        enPath: '/en/guides/aire-and-italians-abroad/aire-registration/',
        publishedEn: true,
    },
    'modulo-34-aire-esteri/spid-dall-estero': {
        itPath: '/moduli/modulo-34-aire-esteri/come-ottenere-spid-dall-estero/',
        enPath: '/en/guides/aire-and-italians-abroad/spid-from-abroad/',
        publishedEn: true,
    },
    'modulo-34-aire-esteri/voto-estero-orientamento': {
        itPath: '/moduli/modulo-34-aire-esteri/voto-all-estero-aire-orientamento/',
        enPath: '/en/guides/aire-and-italians-abroad/voting-from-abroad/',
        publishedEn: true,
    },
    'modulo-34-aire-esteri/servizi-consolari-documenti-estero': {
        itPath: '/moduli/modulo-34-aire-esteri/documenti-e-servizi-consolari-all-estero/',
        enPath: '/en/guides/aire-and-italians-abroad/consular-services/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 35 (Giustizia del cittadino) ---
    'modulo-35-giustizia-cittadino/patrocinio-spese-stato': {
        itPath: '/moduli/modulo-35-giustizia-cittadino/patrocinio-a-spese-dello-stato-come-chiederlo/',
        enPath: '/en/guides/civil-justice-for-citizens/legal-aid/',
        publishedEn: true,
    },
    'modulo-35-giustizia-cittadino/mediazione-civile-orientamento': {
        itPath: '/moduli/modulo-35-giustizia-cittadino/mediazione-civile-orientamento-giustizia/',
        enPath: '/en/guides/civil-justice-for-citizens/civil-mediation/',
        publishedEn: true,
    },
    'modulo-35-giustizia-cittadino/giudice-di-pace-orientamento': {
        itPath: '/moduli/modulo-35-giustizia-cittadino/giudice-di-pace-quando-rivolgersi/',
        enPath: '/en/guides/civil-justice-for-citizens/justice-of-the-peace/',
        publishedEn: true,
    },
    'modulo-35-giustizia-cittadino/dove-trovare-uffici-giudiziari': {
        itPath: '/moduli/modulo-35-giustizia-cittadino/come-trovare-uffici-giudiziari-su-giustizia-it/',
        enPath: '/en/guides/civil-justice-for-citizens/finding-court-offices/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 37 (Impresa e visura camerale) ---
    'modulo-37-impresa-camerale/visura-camerale-come-ottenerla': {
        itPath: '/moduli/modulo-37-impresa-camerale/come-ottenere-la-visura-camerale/',
        enPath: '/en/guides/sole-traders-and-chamber-of-commerce/getting-a-company-report/',
        publishedEn: true,
    },
    'modulo-37-impresa-camerale/impresa-individuale-orientamento': {
        itPath: '/moduli/modulo-37-impresa-camerale/aprire-impresa-individuale-orientamento/',
        enPath: '/en/guides/sole-traders-and-chamber-of-commerce/opening-a-sole-trader/',
        publishedEn: true,
    },
    'modulo-37-impresa-camerale/leggere-visura-camerale': {
        itPath: '/moduli/modulo-37-impresa-camerale/come-leggere-una-visura-camerale/',
        enPath: '/en/guides/sole-traders-and-chamber-of-commerce/reading-a-company-report/',
        publishedEn: true,
    },
    'modulo-37-impresa-camerale/pec-impresa-e-camera': {
        itPath: '/moduli/modulo-37-impresa-camerale/pec-obbligatoria-impresa-e-registro/',
        enPath: '/en/guides/sole-traders-and-chamber-of-commerce/business-pec/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 99 (Kit e checklist) ---
    'modulo-99-kit-checklist/kit-documenti-personali': {
        itPath: '/moduli/modulo-99-kit-checklist/kit-documenti-personali/',
        enPath: '/en/guides/document-kits-and-checklists/personal-document-kit/',
        publishedEn: true,
    },
    'modulo-99-kit-checklist/kit-sicurezza-account': {
        itPath: '/moduli/modulo-99-kit-checklist/kit-sicurezza-account/',
        enPath: '/en/guides/document-kits-and-checklists/account-security-kit/',
        publishedEn: true,
    },
    'modulo-99-kit-checklist/kit-telefono-rubato': {
        itPath: '/moduli/modulo-99-kit-checklist/kit-telefono-rubato-emergenza/',
        enPath: '/en/guides/document-kits-and-checklists/stolen-phone-kit/',
        publishedEn: true,
    },
    // --- FASE 4: Moduli trattenuti integralmente (Blocco 4A) ---
    'modulo-01b-primo-soccorso/doxxing-sos': {
        itPath: '/moduli/modulo-01b-primo-soccorso/doxxing-rimuovere-indirizzo-telefono-online/',
        enPath: '/en/guides/digital-first-aid-cases/doxxing-remove-address-phone/',
        publishedEn: true,
    },
    'modulo-01b-primo-soccorso/sim-swap-sos': {
        itPath: '/moduli/modulo-01b-primo-soccorso/sim-swapping-cosa-fare-emergenza/',
        enPath: '/en/guides/digital-first-aid-cases/sim-swapping-emergency/',
        publishedEn: true,
    },
    'modulo-01b-primo-soccorso/email-hacked-sos': {
        itPath: '/moduli/modulo-01b-primo-soccorso/email-compromessa-cosa-fare-subito/',
        enPath: '/en/guides/digital-first-aid-cases/compromised-email-first-30-minutes/',
        publishedEn: true,
    },
    'telefono-rubato/telefono-rubato-primi-passi': {
        itPath: '/moduli/telefono-rubato/telefono-rubato-cosa-fare/',
        enPath: '/en/guides/stolen-or-lost-phone/first-10-minutes-stolen-phone/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 02 (Sicurezza Account e Password) ---
    'modulo-02-account-security/password-strategy': {
        itPath: '/moduli/modulo-02-account-security/creare-password-sicure-strategia/',
        enPath: '/en/guides/account-security/creating-strong-passwords/',
        publishedEn: true,
    },
    'modulo-02-account-security/2fa-activation': {
        itPath: '/moduli/modulo-02-account-security/come-attivare-autenticazione-due-fattori-2fa/',
        enPath: '/en/guides/account-security/how-to-enable-2fa/',
        publishedEn: true,
    },
    'modulo-02-account-security/passkey-guide': {
        itPath: '/moduli/modulo-02-account-security/come-usare-le-passkey-guida-pratica/',
        enPath: '/en/guides/account-security/how-to-use-passkeys/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 02b (Checkup Privacy & Sicurezza) ---
    'modulo-02b-account-security/google-privacy-audit': {
        itPath: '/moduli/modulo-02b-account-security/google-privacy-checkup-guida-completa/',
        enPath: '/en/guides/privacy-and-security-checkup/google-privacy-checkup/',
        publishedEn: true,
    },
    'modulo-02b-account-security/data-breach-response': {
        itPath: '/moduli/modulo-02b-account-security/data-breach-violazione-dati-cosa-fare/',
        enPath: '/en/guides/privacy-and-security-checkup/data-breach-response/',
        publishedEn: true,
    },
    'modulo-02b-account-security/digital-inheritance-setup': {
        itPath: '/moduli/modulo-02b-account-security/eredita-digitale-contatto-erede-dati/',
        enPath: '/en/guides/privacy-and-security-checkup/digital-inheritance-legacy-contact/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 04 (Sextortion e Ricatti Sessuali) ---
    'modulo-04-sextortion-ricatti/sextortion-what-is': {
        itPath: '/moduli/modulo-04-sextortion-ricatti/sextortion-riconoscere-il-ricatto/',
        enPath: '/en/guides/sextortion-and-blackmail/sextortion-recognising-blackmail/',
        publishedEn: true,
    },
    'modulo-04-sextortion-ricatti/revenge-porn-legal': {
        itPath: '/moduli/modulo-04-sextortion-ricatti/revenge-porn-diritti-legali-rimozione/',
        enPath: '/en/guides/sextortion-and-blackmail/revenge-porn-legal-rights/',
        publishedEn: true,
    },
    'modulo-04-sextortion-ricatti/stopncii-technical': {
        itPath: '/moduli/modulo-04-sextortion-ricatti/stopncii-bloccare-foto-intime-online/',
        enPath: '/en/guides/sextortion-and-blackmail/stopncii-block-intimate-photos/',
        publishedEn: true,
    },
    'modulo-04-sextortion-ricatti/paying-blackmail-risks': {
        itPath: '/moduli/modulo-04-sextortion-ricatti/perche-non-pagare-mai-ricatto-sextortion/',
        enPath: '/en/guides/sextortion-and-blackmail/why-never-pay-blackmail/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 04b (Sextortion Avanzata) ---
    'modulo-04b-sextortion-ricatti/catfishing-indicators': {
        itPath: '/moduli/modulo-04b-sextortion-ricatti/catfishing-come-riconoscere-profili-falsi/',
        enPath: '/en/guides/sextortion-advanced-protocols/spotting-catfish-profiles/',
        publishedEn: true,
    },
    'modulo-04b-sextortion-ricatti/preserving-digital-evidence': {
        itPath: '/moduli/modulo-04b-sextortion-ricatti/come-salvare-prove-digitali-valore-legale/',
        enPath: '/en/guides/sextortion-advanced-protocols/saving-legal-digital-evidence/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 06 (Cyberstalking e Doxxing) ---
    'modulo-06-stalking-doxxing/cyberstalking-logic': {
        itPath: '/moduli/modulo-06-stalking-doxxing/cyberstalking-assedio-digitale/',
        enPath: '/en/guides/cyberstalking-and-doxxing/cyberstalking-digital-harassment/',
        publishedEn: true,
    },
    'modulo-06-stalking-doxxing/stalking-safety-plan': {
        itPath: '/moduli/modulo-06-stalking-doxxing/piano-sicurezza-digitale-personale-stalking/',
        enPath: '/en/guides/cyberstalking-and-doxxing/personal-digital-safety-plan/',
        publishedEn: true,
    },
    'modulo-06-stalking-doxxing/ex-partner-shared-accounts': {
        itPath: '/moduli/modulo-06-stalking-doxxing/ex-partner-account-condivisi-sicurezza/',
        enPath: '/en/guides/cyberstalking-and-doxxing/ex-partner-shared-accounts/',
        publishedEn: true,
    },
    'modulo-06-stalking-doxxing/risorse-1522-rete-antiviolenza-sostegni': {
        itPath: '/moduli/modulo-06-stalking-doxxing/1522-centri-antiviolenza-reddito-liberta-tutele/',
        enPath: '/en/guides/cyberstalking-and-doxxing/1522-helpline-centres-reddito-di-liberta/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 06b (Cyberstalking, tutele legali e spyware) ---
    'modulo-06b-stalking-doxxing/cyberstalking-legal-steps': {
        itPath: '/moduli/modulo-06b-stalking-doxxing/ammonimento-del-questore-come-funziona-stalking/',
        enPath: '/en/guides/cyberstalking-legal-protection-and-spyware/questore-warning-against-stalking/',
        publishedEn: true,
    },
    'modulo-06b-stalking-doxxing/unwanted-tracker-detection': {
        itPath: '/moduli/modulo-06b-stalking-doxxing/rilevamento-tracker-sconosciuti-airtag-stalking/',
        enPath: '/en/guides/cyberstalking-legal-protection-and-spyware/unknown-trackers-airtag/',
        publishedEn: true,
    },
    'modulo-06b-stalking-doxxing/spyware-check-guide': {
        itPath: '/moduli/modulo-06b-stalking-doxxing/come-capire-se-hai-virus-spia-spyware-smartphone/',
        enPath: '/en/guides/cyberstalking-legal-protection-and-spyware/check-for-spyware/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 07 (Privacy e smartphone) ---
    'modulo-07-privacy-smartphone/app-permissions-audit': {
        itPath: '/moduli/modulo-07-privacy-smartphone/permessi-app-privacy-smartphone/',
        enPath: '/en/guides/smartphone-privacy/app-permissions-audit/',
        publishedEn: true,
    },
    'modulo-07-privacy-smartphone/public-private-choice': {
        itPath: '/moduli/modulo-07-privacy-smartphone/profilo-pubblico-privato-differenze-sicurezza/',
        enPath: '/en/guides/smartphone-privacy/public-vs-private-profile/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 07b (Privacy smartphone avanzata) ---
    'modulo-07b-privacy-smartphone/app-permission-audit': {
        itPath: '/moduli/modulo-07b-privacy-smartphone/audit-permessi-app-microfono-fotocamera/',
        enPath: '/en/guides/smartphone-privacy-advanced/permission-audit-microphone-camera/',
        publishedEn: true,
    },
    'modulo-07b-privacy-smartphone/iphone-lost-protocol': {
        itPath: '/moduli/modulo-07b-privacy-smartphone/iphone-rubato-modalita-smarrito-procedura/',
        enPath: '/en/guides/smartphone-privacy-advanced/lost-iphone-emergency-protocol/',
        publishedEn: true,
    },
    'modulo-07b-privacy-smartphone/android-lost-protocol': {
        itPath: '/moduli/modulo-07b-privacy-smartphone/android-perso-trova-mio-dispositivo-guida/',
        enPath: '/en/guides/smartphone-privacy-advanced/lost-android-lock-locate/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 24 (Casa digitale e smart home) ---
    'modulo-24-casa-digitale/wifi-sicuro': {
        itPath: '/moduli/modulo-24-casa-digitale/wifi-casa-sicuro/',
        enPath: '/en/guides/smart-home-security/home-wifi-security/',
        publishedEn: true,
    },
    'modulo-24-casa-digitale/dispositivi-iot-privacy': {
        itPath: '/moduli/modulo-24-casa-digitale/iot-e-privacy-casa/',
        enPath: '/en/guides/smart-home-security/iot-privacy/',
        publishedEn: true,
    },
    'modulo-24-casa-digitale/sicurezza-domotica': {
        itPath: '/moduli/modulo-24-casa-digitale/sicurezza-sistemi-domotica/',
        enPath: '/en/guides/smart-home-security/smart-lock-alarm-security/',
        publishedEn: true,
    },
    'modulo-24-casa-digitale/gestione-tecnologica-abitazione': {
        itPath: '/moduli/modulo-24-casa-digitale/gestione-tecnologica-abitazione-manutenzione/',
        enPath: '/en/guides/smart-home-security/home-tech-maintenance/',
        publishedEn: true,
    },
    // --- FASE 4: Modulo 15 (Sicurezza digitale avanzata) ---
    'modulo-15-sicurezza-avanzata/password-manager': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/guida-gestore-password/',
        enPath: '/en/guides/advanced-digital-security/password-manager/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/2fa-autenticazione-due-fattori': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/guida-autenticazione-due-fattori-2fa/',
        enPath: '/en/guides/advanced-digital-security/two-factor-authentication-2fa/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/passkey-guida': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/passkey-guida-pratica-sicurezza/',
        enPath: '/en/guides/advanced-digital-security/passkeys-guide/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/email-compromessa': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/cosa-fare-email-compromessa-violata/',
        enPath: '/en/guides/advanced-digital-security/compromised-email-first-steps/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/recupero-account-major': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/recupero-account-google-apple-meta/',
        enPath: '/en/guides/advanced-digital-security/recover-google-apple-meta-accounts/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/smartphone-rubato': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/cosa-fare-smartphone-rubato-perso/',
        enPath: '/en/guides/advanced-digital-security/stolen-or-lost-smartphone/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/sim-swap-protezione': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/sim-swap-truffa-come-proteggersi/',
        enPath: '/en/guides/advanced-digital-security/sim-swap-protection/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/spyware-stalkerware': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/spyware-stalkerware-riconoscere-rimuovere/',
        enPath: '/en/guides/advanced-digital-security/spyware-and-stalkerware/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/doxxing-protezione': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/doxxing-come-difendersi/',
        enPath: '/en/guides/advanced-digital-security/doxxing-defence/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/data-breach-controllo': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/data-breach-come-sapere-se-dati-rubati/',
        enPath: '/en/guides/advanced-digital-security/data-breach-check/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/backup-3-2-1': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/backup-3-2-1-spiegato-semplice/',
        enPath: '/en/guides/advanced-digital-security/backup-3-2-1-rule/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/privacy-smartphone-impostazioni': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/privacy-smartphone-impostazioni-essenziali/',
        enPath: '/en/guides/advanced-digital-security/smartphone-privacy-settings/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/watermark-documenti': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/come-mettere-watermark-documenti-identita/',
        enPath: '/en/guides/advanced-digital-security/document-watermark/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/invio-sicuro-documenti': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/come-inviare-documenti-modo-sicuro/',
        enPath: '/en/guides/advanced-digital-security/send-documents-safely/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/pulizia-sessioni-digitale': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/pulizia-sessioni-google-apple-meta/',
        enPath: '/en/guides/advanced-digital-security/session-cleanup-google-apple-meta/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/controllo-app-collegate': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/controllo-app-e-servizi-collegati/',
        enPath: '/en/guides/advanced-digital-security/connected-apps-audit/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/verifica-mail-falsa': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/come-verificare-una-mail-falsa/',
        enPath: '/en/guides/advanced-digital-security/spot-a-fake-email/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/dns-sicuro-vpn': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/dns-sicuro-e-vpn-quando-servono/',
        enPath: '/en/guides/advanced-digital-security/secure-dns-and-vpn/',
        publishedEn: true,
    },
    'modulo-15-sicurezza-avanzata/browser-privacy-settings': {
        itPath: '/moduli/modulo-15-sicurezza-avanzata/browser-privacy-settings-configurazione/',
        enPath: '/en/guides/advanced-digital-security/browser-privacy-settings/',
        publishedEn: true,
    },
}
export const TEMPLATE_ROUTES: Record<string, DynamicSlugMapping> = {
    // --- FASE 4: nuovi template ---
    'carta-europea-disabilita': {
        itPath: '/modelli/carta-europea-disabilita/',
        enPath: '/en/templates/disability-card/',
        publishedEn: true,
    },
    'congedo-parentale': {
        itPath: '/modelli/congedo-parentale/',
        enPath: '/en/templates/parental-leave/',
        publishedEn: true,
    },
    'inpa-concorso': {
        itPath: '/modelli/inpa-concorso/',
        enPath: '/en/templates/inpa-competition/',
        publishedEn: true,
    },
    'iscrizione-aire': {
        itPath: '/modelli/iscrizione-aire/',
        enPath: '/en/templates/aire-registration/',
        publishedEn: true,
    },
    'patrocinio-a-spese-dello-stato': {
        itPath: '/modelli/patrocinio-a-spese-dello-stato/',
        enPath: '/en/templates/legal-aid/',
        publishedEn: true,
    },
    'visura-camerale': {
        itPath: '/modelli/visura-camerale/',
        enPath: '/en/templates/company-report/',
        publishedEn: true,
    },
    'cambio-fornitore-energia': {
        itPath: '/modelli/cambio-fornitore-energia/',
        enPath: '/en/templates/switching-energy-supplier/',
        publishedEn: true,
    },
    'reclamo-garante-privacy-deepfake': {
        itPath: '/modelli/reclamo-garante-privacy-deepfake/',
        enPath: '/en/templates/privacy-complaint-deepfake/',
        publishedEn: true,
    },
    'tutela-violenza-1522-reddito-liberta': {
        itPath: '/modelli/tutela-violenza-1522-reddito-liberta/',
        enPath: '/en/templates/violence-support-1522/',
        publishedEn: true,
    },
    'blocco-telemarketing-registro-opposizioni': {
        itPath: '/modelli/blocco-telemarketing-registro-opposizioni/',
        enPath: '/en/templates/telemarketing-opt-out/',
        publishedEn: true,
    },
    'invalidita-caregiver': {
        itPath: '/modelli/invalidita-caregiver/',
        enPath: '/en/templates/civil-disability-caregiver/',
        publishedEn: true,
    },
    spid: {
        itPath: '/modelli/spid/',
        enPath: '/en/templates/spid/',
        publishedEn: true,
    },
    'it-wallet': {
        itPath: '/modelli/it-wallet/',
        enPath: '/en/templates/it-wallet/',
        publishedEn: true,
    },
    cie: {
        itPath: '/modelli/cie/',
        enPath: '/en/templates/cie/',
        publishedEn: true,
    },
    passaporto: {
        itPath: '/modelli/passaporto/',
        enPath: '/en/templates/passport/',
        publishedEn: true,
    },
    'cambio-residenza': {
        itPath: '/modelli/cambio-residenza/',
        enPath: '/en/templates/change-of-residence/',
        publishedEn: true,
    },
    pagopa: {
        itPath: '/modelli/pagopa/',
        enPath: '/en/templates/pagopa/',
        publishedEn: true,
    },
    pec: {
        itPath: '/modelli/pec/',
        enPath: '/en/templates/pec/',
        publishedEn: true,
    },
    'fse-scelta-medico': {
        itPath: '/modelli/fse-scelta-medico/',
        enPath: '/en/templates/fse-family-doctor/',
        publishedEn: true,
    },
    'permesso-soggiorno': {
        itPath: '/modelli/permesso-soggiorno/',
        enPath: '/en/templates/residence-permit/',
        publishedEn: true,
    },
    cittadinanza: {
        itPath: '/modelli/cittadinanza/',
        enPath: '/en/templates/citizenship/',
        publishedEn: true,
    },
    'denuncia-furto': {
        itPath: '/modelli/denuncia-furto/',
        enPath: '/en/templates/theft-or-loss-report/',
        publishedEn: true,
    },
    'contratto-affitto': {
        itPath: '/modelli/contratto-affitto/',
        enPath: '/en/templates/rental-contract-registration/',
        publishedEn: true,
    },
    'volture-utenze': {
        itPath: '/modelli/volture-utenze/',
        enPath: '/en/templates/utility-transfers/',
        publishedEn: true,
    },
    'naspi-com': {
        itPath: '/modelli/naspi-com/',
        enPath: '/en/templates/naspi-com/',
        publishedEn: true,
    },
    'dimissioni-telematiche': {
        itPath: '/modelli/dimissioni-telematiche/',
        enPath: '/en/templates/online-resignation/',
        publishedEn: true,
    },
    naspi: {
        itPath: '/modelli/naspi/',
        enPath: '/en/templates/naspi/',
        publishedEn: true,
    },
    'did-cpi': {
        itPath: '/modelli/did-cpi/',
        enPath: '/en/templates/did-cpi/',
        publishedEn: true,
    },
    'cedolare-secca': {
        itPath: '/modelli/cedolare-secca/',
        enPath: '/en/templates/cedolare-secca/',
        publishedEn: true,
    },
    'patente-crediti-cantieri': {
        itPath: '/modelli/patente-crediti-cantieri/',
        enPath: '/en/templates/construction-site-credit-licence/',
        publishedEn: true,
    },
    'disconoscimento-operazioni-bancarie-frode': {
        itPath: '/modelli/disconoscimento-operazioni-bancarie-frode/',
        enPath: '/en/templates/bank-fraud-chargeback/',
        publishedEn: true,
    },
    'segnalazione-truffa-polizia-postale': {
        itPath: '/modelli/segnalazione-truffa-polizia-postale/',
        enPath: '/en/templates/online-scam-police-report/',
        publishedEn: true,
    },
    // --- FASE 3: Templates (Bonus, ISEE, Fisco, Pensioni, Catasto & IMU) ---
    'isee-dsu-mini': {
        itPath: '/modelli/isee-dsu-mini/',
        enPath: '/en/templates/isee-dsu-mini/',
        publishedEn: true,
    },
    'assegno-unico': {
        itPath: '/modelli/assegno-unico/',
        enPath: '/en/templates/assegno-unico/',
        publishedEn: true,
    },
    'bonus-sociali': {
        itPath: '/modelli/bonus-sociali/',
        enPath: '/en/templates/social-utility-bonuses/',
        publishedEn: true,
    },
    '730-precompilato': {
        itPath: '/modelli/730-precompilato/',
        enPath: '/en/templates/precompiled-730/',
        publishedEn: true,
    },
    '730-1-otto-cinque-due': {
        itPath: '/modelli/730-1-otto-cinque-due/',
        enPath: '/en/templates/modello-730-1-tax-allocations/',
        publishedEn: true,
    },
    'redditi-pf': {
        itPath: '/modelli/redditi-pf/',
        enPath: '/en/templates/modello-redditi-pf/',
        publishedEn: true,
    },
    'certificazione-unica': {
        itPath: '/modelli/certificazione-unica/',
        enPath: '/en/templates/certificazione-unica-cu/',
        publishedEn: true,
    },
    'delega-inps': {
        itPath: '/modelli/delega-inps/',
        enPath: '/en/templates/inps-digital-delegation/',
        publishedEn: true,
    },
    'domanda-pensione-inps': {
        itPath: '/modelli/domanda-pensione-inps/',
        enPath: '/en/templates/inps-pension-application/',
        publishedEn: true,
    },
    'ape-sociale-2026': {
        itPath: '/modelli/ape-sociale-2026/',
        enPath: '/en/templates/ape-sociale/',
        publishedEn: true,
    },
    'estratto-contributivo': {
        itPath: '/modelli/estratto-contributivo/',
        enPath: '/en/templates/inps-contribution-statement/',
        publishedEn: true,
    },
    'cartelle-ader': {
        itPath: '/modelli/cartelle-ader/',
        enPath: '/en/templates/ader-tax-bills/',
        publishedEn: true,
    },
    'aprire-partita-iva': {
        itPath: '/modelli/aprire-partita-iva/',
        enPath: '/en/templates/opening-partita-iva/',
        publishedEn: true,
    },
    'visura-catastale': {
        itPath: '/modelli/visura-catastale/',
        enPath: '/en/templates/visura-catastale/',
        publishedEn: true,
    },
    'successione-telematica': {
        itPath: '/modelli/successione-telematica/',
        enPath: '/en/templates/inheritance-declaration/',
        publishedEn: true,
    },
    'saldo-imu-calcolo-f24': {
        itPath: '/modelli/saldo-imu-calcolo-f24/',
        enPath: '/en/templates/imu-balance-f24-calculation/',
        publishedEn: true,
    },
    'assegno-inclusione': {
        itPath: '/modelli/assegno-inclusione/',
        enPath: '/en/templates/assegno-inclusione/',
        publishedEn: true,
    },
    'carta-dedicata-a-te': {
        itPath: '/modelli/carta-dedicata-a-te/',
        enPath: '/en/templates/carta-dedicata-a-te/',
        publishedEn: true,
    },
    'rateizzazione-ader': {
        itPath: '/modelli/rateizzazione-ader/',
        enPath: '/en/templates/ader-tax-bill-instalments/',
        publishedEn: true,
    },
    'esenzione-canone-rai-non-detenzione': {
        itPath: '/modelli/esenzione-canone-rai-non-detenzione/',
        enPath: '/en/templates/tv-licence-exemption-declaration/',
        publishedEn: true,
    },
    'bonus-natale-100-euro': {
        itPath: '/modelli/bonus-natale-100-euro/',
        enPath: '/en/templates/christmas-bonus-allowance/',
        publishedEn: true,
    },
}
export const TIP_ROUTES: Record<string, DynamicSlugMapping> = Object.fromEntries(
    Object.entries(TIP_ROUTE_CONFIG).map(([itSlug, cfg]) => [
        itSlug,
        {
            itPath: `/tips/${itSlug}/`,
            enPath: `/en/tips/${cfg.enSlug}/`,
            publishedEn: cfg.publishedEn && Boolean(EN_TIPS_MAP[itSlug]),
        },
    ]),
)
/** Updates without an English slug stay in the Italian archive. */
export const NEWS_ROUTES: Record<string, DynamicSlugMapping> = Object.fromEntries(
    Object.entries(NEWS_EN_SLUGS).map(([itSlug, enSlug]) => [
        itSlug,
        { itPath: `/novita/${itSlug}/`, enPath: `/en/news/${enSlug}/`, publishedEn: true },
    ]),
)

export interface RoutePair {
    it: string
    en: string
    publishedEn: boolean
    noIndex?: boolean
}

function allPairs(): RoutePair[] {
    const pairs: RoutePair[] = Object.values(STATIC_ROUTES).map((r) => ({
        it: r.it,
        en: r.en,
        publishedEn: r.publishedEn,
        noIndex: r.noIndex,
    }))

    for (const [cat, cfg] of Object.entries(CATEGORY_EN_SLUGS)) {
        pairs.push({
            it: `/moduli/categoria/${cat}/`,
            en: `/en/guides/category/${cfg.slug}/`,
            publishedEn: cfg.publishedEn,
        })
    }
    for (const [id, cfg] of Object.entries(MODULE_EN_SLUGS)) {
        pairs.push({
            it: `/moduli/${id}/`,
            en: `/en/guides/${cfg.slug}/`,
            publishedEn: cfg.publishedEn,
        })
    }
    for (const [id, cfg] of Object.entries(LEARNING_PATH_EN_SLUGS)) {
        pairs.push({
            it: `/percorsi/${id}/`,
            en: `/en/paths/${cfg.slug}/`,
            publishedEn: cfg.publishedEn,
        })
    }
    for (const [slug, cfg] of Object.entries(TEACHER_PLAN_EN_SLUGS)) {
        pairs.push({
            it: `/scuole/piani/${slug}/`,
            en: `/en/schools/lesson-plans/${cfg.slug}/`,
            publishedEn: cfg.publishedEn,
        })
    }
    for (const dynamicMap of [LESSON_ROUTES, TEMPLATE_ROUTES, TIP_ROUTES, NEWS_ROUTES]) {
        for (const entry of Object.values(dynamicMap)) {
            pairs.push({
                it: withTrailingSlash(entry.itPath),
                en: withTrailingSlash(entry.enPath),
                publishedEn: entry.publishedEn,
                noIndex: entry.noIndex,
            })
        }
    }

    return pairs
}

const PAIRS = allPairs()
const BY_IT = new Map(PAIRS.map((p) => [p.it, p]))
const BY_EN = new Map(PAIRS.filter((p) => p.publishedEn).map((p) => [p.en, p]))

export function normalizePathname(pathname: string): string {
    if (!pathname) return '/'
    const [pathOnly, hash] = pathname.split('#')
    const [rawPath, query] = pathOnly.split('?')
    const normalized = withTrailingSlash(rawPath.startsWith('/') ? rawPath : `/${rawPath}`)
    return `${normalized}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`
}

function stripSuffix(pathname: string): string {
    return withTrailingSlash(pathname.split('#')[0].split('?')[0] || '/')
}

export function getLocaleFromPathname(pathname: string | null | undefined): Locale {
    if (!pathname) return 'it'
    return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'it'
}

export function isLessonPathForLocale(pathname: string | null | undefined): boolean {
    if (!pathname) return false
    return (
        /^\/moduli\/(?!categoria\/)[^/]+\/(?!lezione\/?$)[^/]+\/?$/.test(pathname) ||
        /^\/en\/guides\/(?!category\/)[^/]+\/[^/]+\/?$/.test(pathname)
    )
}

export function resolveStaticRoute(
    key: StaticRouteKey,
    locale: Locale,
): { href: string; isItalianFallback: boolean } {
    const entry = STATIC_ROUTES[key]
    if (locale === 'it') return { href: entry.it, isItalianFallback: false }
    if (entry.publishedEn) return { href: entry.en, isItalianFallback: false }
    return { href: entry.it, isItalianFallback: true }
}

/**
 * Converte un path italiano noto verso il locale corrente.
 * Se in inglese la pagina non è ancora pubblicata, restituisce l'URL italiano
 * con `isItalianFallback: true` così `<LocalizedLink>` può segnalarlo esplicitamente.
 */
export function resolvePathForLocale(
    itPathOrHash: string,
    locale: Locale,
): { href: string; isItalianFallback: boolean } {
    if (!itPathOrHash.startsWith('/')) {
        return { href: itPathOrHash, isItalianFallback: false }
    }
    const [pathAndQuery, hash] = itPathOrHash.split('#')
    const [rawPath, query] = pathAndQuery.split('?')
    const normalizedPath = withTrailingSlash(rawPath)
    const suffix = `${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`

    if (locale === 'it') {
        return { href: `${normalizedPath}${suffix}`, isItalianFallback: false }
    }

    const pair = BY_IT.get(normalizedPath) ?? BY_EN.get(normalizedPath)
    if (pair?.publishedEn) {
        return { href: `${pair.en}${suffix}`, isItalianFallback: false }
    }

    return { href: `${normalizedPath}${suffix}`, isItalianFallback: true }
}

export function getAlternateLanguagesForPath(
    pathname: string,
): { it: string; en: string; 'x-default': string } | undefined {
    const clean = stripSuffix(pathname)
    const pair = clean === '/en/' || clean.startsWith('/en/') ? BY_EN.get(clean) : BY_IT.get(clean)
    if (!pair || !pair.publishedEn || pair.noIndex) return undefined

    const itUrl = `${SITE_URL}${pair.it}`
    const enUrl = `${SITE_URL}${pair.en}`
    return {
        it: itUrl,
        en: enUrl,
        'x-default': itUrl,
    }
}

export function getLanguageSwitchTarget(
    pathname: string | null | undefined,
    targetLocale: Locale,
): { href: string; translated: boolean; isFallbackHome: boolean } {
    const clean = stripSuffix(pathname || '/')
    const currentLocale = getLocaleFromPathname(clean)

    if (currentLocale === targetLocale) {
        return { href: clean, translated: true, isFallbackHome: false }
    }

    if (targetLocale === 'en') {
        const pair = BY_IT.get(clean)
        if (pair?.publishedEn) {
            return { href: pair.en, translated: true, isFallbackHome: false }
        }
        return { href: STATIC_ROUTES.home.en, translated: false, isFallbackHome: true }
    }

    const pair = BY_EN.get(clean)
    if (pair) {
        return { href: pair.it, translated: true, isFallbackHome: false }
    }
    return { href: STATIC_ROUTES.home.it, translated: false, isFallbackHome: true }
}

export function getPublishedEnStaticRoutes(): StaticRouteEntry[] {
    return Object.values(STATIC_ROUTES).filter((route) => route.publishedEn)
}

export function getAllRoutePairs(): RoutePair[] {
    return PAIRS
}

export function getPublishedModuleEnSlug(moduleId: string): string | undefined {
    const cfg = MODULE_EN_SLUGS[moduleId]
    return cfg?.publishedEn ? cfg.slug : undefined
}

export function getModuleIdByEnSlug(enSlug: string): string | undefined {
    return Object.entries(MODULE_EN_SLUGS).find(([, cfg]) => cfg.publishedEn && cfg.slug === enSlug)?.[0]
}

export function getCategoryIdByEnSlug(enSlug: string): CategoryID | undefined {
    return (Object.keys(CATEGORY_EN_SLUGS) as CategoryID[]).find(
        (id) => CATEGORY_EN_SLUGS[id].publishedEn && CATEGORY_EN_SLUGS[id].slug === enSlug,
    )
}

export function getPublishedEnModuleIds(): string[] {
    return Object.entries(MODULE_EN_SLUGS)
        .filter(([, cfg]) => cfg.publishedEn)
        .map(([id]) => id)
}

export function getLessonEnSlug(moduleId: string, lessonId: string): string | undefined {
    const entry = LESSON_ROUTES[`${moduleId}/${lessonId}`]
    if (!entry?.publishedEn) return undefined
    const segments = entry.enPath.replace(/\/$/, '').split('/')
    return segments[segments.length - 1]
}

export function getPublishedEnTemplateSlugs(): string[] {
    return Object.entries(TEMPLATE_ROUTES)
        .filter(([, entry]) => entry.publishedEn)
        .map(([slug]) => slug)
}

export function getTemplateEnSlug(itSlug: string): string | undefined {
    const entry = TEMPLATE_ROUTES[itSlug]
    if (!entry?.publishedEn) return undefined
    const segments = entry.enPath.replace(/\/$/, '').split('/')
    return segments[segments.length - 1]
}

export function getTemplateItSlugByEnSlug(enSlug: string): string | undefined {
    return Object.entries(TEMPLATE_ROUTES).find(([, entry]) => {
        if (!entry.publishedEn) return false
        const segments = entry.enPath.replace(/\/$/, '').split('/')
        return segments[segments.length - 1] === enSlug
    })?.[0]
}

export function getPublishedEnPathIds(): string[] {
    return Object.entries(LEARNING_PATH_EN_SLUGS)
        .filter(([, cfg]) => cfg.publishedEn)
        .map(([id]) => id)
}

export function getPathEnSlug(pathId: string): string | undefined {
    const cfg = LEARNING_PATH_EN_SLUGS[pathId]
    return cfg?.publishedEn ? cfg.slug : undefined
}

export function getPathIdByEnSlug(enSlug: string): string | undefined {
    return Object.entries(LEARNING_PATH_EN_SLUGS).find(([, cfg]) => cfg.publishedEn && cfg.slug === enSlug)?.[0]
}

export function getPublishedEnTeacherPlanSlugs(): string[] {
    return Object.entries(TEACHER_PLAN_EN_SLUGS)
        .filter(([, cfg]) => cfg.publishedEn)
        .map(([slug]) => slug)
}

export function getTeacherPlanEnSlug(itSlug: string): string | undefined {
    const cfg = TEACHER_PLAN_EN_SLUGS[itSlug]
    return cfg?.publishedEn ? cfg.slug : undefined
}

export function getTeacherPlanSlugByEnSlug(enSlug: string): string | undefined {
    return Object.entries(TEACHER_PLAN_EN_SLUGS).find(([, cfg]) => cfg.publishedEn && cfg.slug === enSlug)?.[0]
}
