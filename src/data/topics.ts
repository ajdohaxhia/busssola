import {
    Baby,
    Briefcase,
    Building2,
    Globe,
    HandCoins,
    House,
    IdCard,
    Landmark,
    Receipt,
    ShieldAlert,
    Stethoscope,
    type LucideIcon,
} from 'lucide-react'
import type { CategoryID } from '@/types'

/**
 * Argomenti principali del sito: la porta d'ingresso usata da home, menu e footer.
 * Ogni argomento rimanda a una pagina che esiste già (categoria o modulo) e a 4 pratiche
 * tra le più cercate. Gli indirizzi sono quelli italiani: `LocalizedLink` li converte
 * nella pagina inglese quando esiste.
 */

export type Bilingual = { it: string; en: string }

export interface TopicLink {
    href: string
    label: Bilingual
}

export interface Topic {
    id: string
    icon: LucideIcon
    href: string
    label: Bilingual
    blurb: Bilingual
    links: TopicLink[]
}

export const TOPICS: Topic[] = [
    {
        id: 'documenti',
        icon: IdCard,
        href: '/moduli/categoria/documenti/',
        label: { it: 'Documenti e identità digitale', en: 'Documents and digital ID' },
        blurb: { it: 'SPID, carta d’identità, residenza, passaporto.', en: 'SPID, ID card, residence, passport.' },
        links: [
            { href: '/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid/', label: { it: 'Richiedere lo SPID', en: 'Get SPID' } },
            { href: '/moduli/cie-richiesta/richiesta-rinnovo-cie/', label: { it: 'Carta d’identità elettronica', en: 'Electronic ID card' } },
            { href: '/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr/', label: { it: 'Cambio di residenza', en: 'Change of residence' } },
            { href: '/moduli/modulo-11-documenti-identita-avanzata/richiesta-rinnovo-passaporto/', label: { it: 'Passaporto', en: 'Passport' } },
        ],
    },
    {
        id: 'lavoro',
        icon: Briefcase,
        href: '/moduli/categoria/lavoro/',
        label: { it: 'Lavoro e disoccupazione', en: 'Work and unemployment' },
        blurb: { it: 'NASpI, DID, dimissioni, busta paga.', en: 'NASpI, DID, resignation, payslip.' },
        links: [
            { href: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-domanda-naspi/', label: { it: 'Domanda NASpI', en: 'NASpI application' } },
            { href: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-did-online/', label: { it: 'DID online', en: 'DID online' } },
            { href: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-dimissioni-telematiche/', label: { it: 'Dimissioni online', en: 'Resigning online' } },
            { href: '/moduli/modulo-10-lavoro-disoccupazione/come-leggere-la-busta-paga/', label: { it: 'Leggere la busta paga', en: 'Reading your payslip' } },
        ],
    },
    {
        id: 'fisco',
        icon: Receipt,
        href: '/moduli/categoria/soldi/',
        label: { it: 'Tasse, 730 e cartelle', en: 'Taxes, 730 and tax bills' },
        blurb: { it: 'Dichiarazione, F24, cartelle, pagoPA.', en: 'Tax return, F24, tax bills, pagoPA.' },
        links: [
            { href: '/moduli/modulo-25-fisco-cittadini/730-precompilato-orientamento-base/', label: { it: '730 precompilato', en: 'Pre-filled 730' } },
            { href: '/moduli/modulo-28-cartelle-riscossione/come-rateizzare-cartelle-agenzia-entrate-riscossione/', label: { it: 'Rateizzare le cartelle', en: 'Paying tax bills in instalments' } },
            { href: '/moduli/modulo-09-documenti-identita/come-pagare-avviso-pagopa/', label: { it: 'Pagare un avviso pagoPA', en: 'Paying a pagoPA notice' } },
            { href: '/moduli/modulo-25-fisco-cittadini/secondo-acconto-imposte-f24-novembre/', label: { it: 'Acconti delle imposte', en: 'Tax advance payments' } },
        ],
    },
    {
        id: 'impresa',
        icon: Building2,
        href: '/moduli/modulo-29-partita-iva-forfettario/',
        label: { it: 'Partita IVA e impresa', en: 'Self-employment and business' },
        blurb: { it: 'Aprire la partita IVA, visura, forfettario.', en: 'VAT number, company record, flat-rate scheme.' },
        links: [
            { href: '/moduli/modulo-29-partita-iva-forfettario/come-aprire-partita-iva-agenzia-entrate/', label: { it: 'Aprire la partita IVA', en: 'Opening a VAT number' } },
            { href: '/moduli/modulo-37-impresa-camerale/come-ottenere-la-visura-camerale/', label: { it: 'Visura camerale', en: 'Company register extract' } },
            { href: '/moduli/modulo-37-impresa-camerale/aprire-impresa-individuale-orientamento/', label: { it: 'Aprire un’impresa individuale', en: 'Starting a sole proprietorship' } },
            { href: '/moduli/modulo-29-partita-iva-forfettario/fatturazione-elettronica-2027-specifiche-1-10-codice-rf21/', label: { it: 'Fattura elettronica 2027', en: 'E-invoicing 2027' } },
        ],
    },
    {
        id: 'bonus',
        icon: HandCoins,
        href: '/moduli/categoria/bonus/',
        label: { it: 'Bonus e ISEE', en: 'Benefits and ISEE' },
        blurb: { it: 'ISEE, Assegno Unico, bonus e sostegni.', en: 'ISEE, child benefit, bonuses and support.' },
        links: [
            { href: '/moduli/modulo-23-bonus-isee/isee-cose-e-quando-serve/', label: { it: 'Cos’è l’ISEE e quando serve', en: 'What ISEE is and when you need it' } },
            { href: '/modelli/assegno-unico/', label: { it: 'Assegno Unico', en: 'Universal child benefit' } },
            { href: '/modelli/carta-dedicata-a-te/', label: { it: 'Carta Dedicata a te', en: 'Carta Dedicata a te' } },
            { href: '/moduli/modulo-13-casa-residenza/bonus-sociali-energia-gas-acqua/', label: { it: 'Bonus luce, gas e acqua', en: 'Utility bill bonuses' } },
        ],
    },
    {
        id: 'casa',
        icon: House,
        href: '/moduli/categoria/casa/',
        label: { it: 'Casa e bollette', en: 'Home and utility bills' },
        blurb: { it: 'Utenze, IMU, catasto, successioni.', en: 'Utilities, IMU, land registry, inheritance.' },
        links: [
            { href: '/moduli/modulo-13-casa-residenza/come-fare-voltura-luce-gas/', label: { it: 'Voltura di luce e gas', en: 'Transferring utility contracts' } },
            { href: '/moduli/modulo-18-consumatori/come-cambiare-fornitore-luce-o-gas-arera/', label: { it: 'Cambiare fornitore', en: 'Switching supplier' } },
            { href: '/moduli/modulo-30-catasto-imu-successioni/imu-imposta-municipale-orientamento/', label: { it: 'IMU', en: 'IMU property tax' } },
            { href: '/moduli/modulo-30-catasto-imu-successioni/come-richiedere-visura-catastale-online/', label: { it: 'Visura catastale', en: 'Land registry extract' } },
        ],
    },
    {
        id: 'pensioni',
        icon: Landmark,
        href: '/moduli/modulo-27-pensioni-previdenza/',
        label: { it: 'Pensioni', en: 'Pensions' },
        blurb: { it: 'Requisiti, contributi, domanda INPS.', en: 'Requirements, contributions, INPS claims.' },
        links: [
            { href: '/moduli/modulo-27-pensioni-previdenza/pensione-vecchiaia-e-anticipata-differenze/', label: { it: 'Vecchiaia o anticipata', en: 'Old-age or early pension' } },
            { href: '/moduli/modulo-27-pensioni-previdenza/come-consultare-estratto-contributivo-inps/', label: { it: 'Estratto contributivo', en: 'Contribution statement' } },
            { href: '/moduli/modulo-27-pensioni-previdenza/ape-sociale-domanda-verifica-2026/', label: { it: 'APE sociale', en: 'APE sociale' } },
            { href: '/pensioni-2027/', label: { it: 'Pensioni 2027', en: 'Pensions 2027' } },
        ],
    },
    {
        id: 'famiglia',
        icon: Baby,
        href: '/moduli/categoria/famiglia/',
        label: { it: 'Famiglia e scuola', en: 'Family and school' },
        blurb: { it: 'Congedi, nido, iscrizioni, figli online.', en: 'Leave, nursery, enrolment, children online.' },
        links: [
            { href: '/moduli/modulo-32-famiglia-avanzata/come-chiedere-congedo-parentale-inps/', label: { it: 'Congedo parentale', en: 'Parental leave' } },
            { href: '/moduli/modulo-23-bonus-isee/bonus-asilo-nido/', label: { it: 'Bonus asilo nido', en: 'Nursery bonus' } },
            { href: '/moduli/modulo-08-scuola-famiglia/iscrizione-scuola-online-guida/', label: { it: 'Iscrizione a scuola', en: 'School enrolment' } },
            { href: '/moduli/modulo-32-famiglia-avanzata/nuovo-bonus-mamme-2026-requisiti-domanda-inps/', label: { it: 'Bonus mamme', en: 'Working mothers bonus' } },
        ],
    },
    {
        id: 'salute',
        icon: Stethoscope,
        href: '/moduli/categoria/sanita/',
        label: { it: 'Salute e disabilità', en: 'Health and disability' },
        blurb: { it: 'Medico, vaccini, invalidità, legge 104.', en: 'Doctor, vaccines, disability, Law 104.' },
        links: [
            { href: '/moduli/modulo-20-sanita-territoriale/scelta-e-revoca-medico-di-base/', label: { it: 'Scegliere il medico di base', en: 'Choosing a GP' } },
            { href: '/moduli/modulo-31-disabilita-legge-104/come-fare-domanda-invalidita-civile-inps/', label: { it: 'Invalidità civile', en: 'Civil disability claim' } },
            { href: '/moduli/modulo-31-disabilita-legge-104/legge-104-permessi-e-tutele-orientamento/', label: { it: 'Legge 104', en: 'Law 104' } },
            { href: '/moduli/modulo-20-sanita-territoriale/vaccinazione-autunno-fse-prenotazione/', label: { it: 'Vaccinazioni', en: 'Vaccinations' } },
        ],
    },
    {
        id: 'stranieri',
        icon: Globe,
        href: '/moduli/categoria/immigrazione/',
        label: { it: 'Stranieri e italiani all’estero', en: 'Foreign residents and Italians abroad' },
        blurb: { it: 'Permesso di soggiorno, cittadinanza, AIRE.', en: 'Residence permit, citizenship, AIRE.' },
        links: [
            { href: '/moduli/modulo-17-immigrazione/kit-postale-permesso-soggiorno/', label: { it: 'Permesso di soggiorno', en: 'Residence permit' } },
            { href: '/moduli/modulo-17-immigrazione/cittadinanza-italiana-orientamento-base/', label: { it: 'Cittadinanza italiana', en: 'Italian citizenship' } },
            { href: '/moduli/modulo-11-documenti-identita-avanzata/richiesta-codice-fiscale-per-stranieri/', label: { it: 'Codice fiscale', en: 'Tax code' } },
            { href: '/moduli/modulo-34-aire-esteri/come-iscriversi-all-aire-su-fast-it/', label: { it: 'Iscrizione all’AIRE', en: 'AIRE registration' } },
        ],
    },
    {
        id: 'sicurezza',
        icon: ShieldAlert,
        href: '/moduli/categoria/truffe/',
        label: { it: 'Truffe e sicurezza online', en: 'Scams and online safety' },
        blurb: { it: 'Phishing, account rubati, telefono perso.', en: 'Phishing, hacked accounts, lost phones.' },
        links: [
            { href: '/moduli/phishing-bancario/riconoscere-phishing-bancario/', label: { it: 'Riconoscere il phishing', en: 'Spotting phishing' } },
            { href: '/moduli/modulo-01-primo-soccorso/cosa-fare-primi-10-minuti-account-rubato/', label: { it: 'Account rubato', en: 'Hacked account' } },
            { href: '/moduli/modulo-15-sicurezza-avanzata/guida-autenticazione-due-fattori-2fa/', label: { it: 'Verifica in due passaggi', en: 'Two-step verification' } },
            { href: '/moduli/telefono-rubato/telefono-rubato-cosa-fare/', label: { it: 'Telefono rubato', en: 'Stolen phone' } },
        ],
    },
]

/** Le pratiche più cercate, mostrate sotto la ricerca in home. */
export const POPULAR_TASKS: TopicLink[] = [
    { href: '/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid/', label: { it: 'SPID', en: 'SPID' } },
    { href: '/moduli/modulo-23-bonus-isee/isee-cose-e-quando-serve/', label: { it: 'ISEE', en: 'ISEE' } },
    { href: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-domanda-naspi/', label: { it: 'NASpI', en: 'NASpI' } },
    { href: '/moduli/modulo-25-fisco-cittadini/730-precompilato-orientamento-base/', label: { it: '730', en: '730' } },
    { href: '/moduli/cie-richiesta/richiesta-rinnovo-cie/', label: { it: 'Carta d’identità', en: 'ID card' } },
    { href: '/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr/', label: { it: 'Residenza', en: 'Residence' } },
    { href: '/moduli/modulo-37-impresa-camerale/come-ottenere-la-visura-camerale/', label: { it: 'Visura camerale', en: 'Company extract' } },
    { href: '/moduli/modulo-17-immigrazione/kit-postale-permesso-soggiorno/', label: { it: 'Permesso di soggiorno', en: 'Residence permit' } },
]

/** Guide speciali e confronti: pagine lunghe che raccolgono un tema intero. */
export const SPECIAL_GUIDES: TopicLink[] = [
    { href: '/isee-2027/', label: { it: 'ISEE 2027', en: 'ISEE 2027' } },
    { href: '/bonus-2027/', label: { it: 'Bonus 2027', en: 'Benefits 2027' } },
    { href: '/pensioni-2027/', label: { it: 'Pensioni 2027', en: 'Pensions 2027' } },
    { href: '/guide/f24-acconti/', label: { it: 'F24 e acconti', en: 'F24 and tax advances' } },
    { href: '/confronti/spid-cie-it-wallet/', label: { it: 'SPID, CIE o IT-Wallet?', en: 'SPID, CIE or IT-Wallet?' } },
    { href: '/confronti/truffe-come-riconoscerle/', label: { it: 'Come riconoscere le truffe', en: 'How to spot scams' } },
]

/* ------------------------------------------------------------------ */
/* Catalogo delle guide: ogni modulo finisce sotto uno degli argomenti */
/* ------------------------------------------------------------------ */

/** Gruppo extra del catalogo per i moduli che non rientrano negli 11 argomenti. */
export const OTHER_TOPIC = {
    id: 'altro',
    label: { it: 'Consumatori, mobilità e giustizia', en: 'Consumers, transport and justice' },
} as const

const TOPIC_BY_CATEGORY: Partial<Record<CategoryID, string>> = {
    documenti: 'documenti',
    lavoro: 'lavoro',
    soldi: 'fisco',
    bonus: 'bonus',
    casa: 'casa',
    famiglia: 'famiglia',
    scuola: 'famiglia',
    universita: 'famiglia',
    sanita: 'salute',
    disabilita: 'salute',
    anziani: 'salute',
    immigrazione: 'stranieri',
    truffe: 'sicurezza',
    sicurezza: 'sicurezza',
    privacy: 'sicurezza',
    emergenze: 'sicurezza',
}

/** Moduli che stanno meglio in un argomento diverso dalla loro categoria. */
const TOPIC_BY_MODULE: Record<string, string> = {
    'modulo-29-partita-iva-forfettario': 'impresa',
    'modulo-37-impresa-camerale': 'impresa',
    'modulo-27-pensioni-previdenza': 'pensioni',
    'modulo-34-aire-esteri': 'stranieri',
    'modulo-24-casa-digitale': 'sicurezza',
}

export function topicIdForModule(moduleId: string, category?: string): string {
    return TOPIC_BY_MODULE[moduleId] ?? TOPIC_BY_CATEGORY[category as CategoryID] ?? OTHER_TOPIC.id
}

export interface CatalogGroup<T> {
    id: string
    label: Bilingual
    icon?: LucideIcon
    items: T[]
}

/** Raggruppa i moduli per argomento, nell'ordine degli argomenti; i gruppi vuoti spariscono. */
export function groupModulesByTopic<T extends { id: string; category?: string }>(modules: T[]): CatalogGroup<T>[] {
    const groups: CatalogGroup<T>[] = [
        ...TOPICS.map((topic) => ({ id: topic.id, label: topic.label, icon: topic.icon, items: [] as T[] })),
        { id: OTHER_TOPIC.id, label: OTHER_TOPIC.label, items: [] as T[] },
    ]
    for (const mod of modules) {
        const topicId = topicIdForModule(mod.id, mod.category)
        ;(groups.find((g) => g.id === topicId) ?? groups[groups.length - 1]).items.push(mod)
    }
    return groups.filter((g) => g.items.length > 0)
}
