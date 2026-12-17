import type { Locale } from '@/i18n/locales'
import type { StaticRouteKey } from '@/i18n/routes'

export type LocalizedString = Record<Locale, string>

export interface DatedHighlightBullet {
    isoDate: string
    dateLabel: LocalizedString
    text: LocalizedString
}

export interface SecurityAlertEntry {
    itPath: string
    isoDateRange: string
    tag: LocalizedString
    headline: LocalizedString
    summary: LocalizedString
    cta: LocalizedString
}

/**
 * Unica fonte condivisa (IT + EN fianco a fianco) per tutti i riquadri editoriali
 * che contengono date, scadenze o bollettini temporali.
 * Vietato duplicare date o link nelle viste o nei dizionari inglesi.
 */
export const DECEMBER_HIGHLIGHT_BOX = {
    month: '2026-12',
    badge: {
        it: 'Speciale feste · Dicembre 2026',
        en: 'Holiday special · December 2026',
    },
    title: {
        it: 'Dicembre in una bussola: pagamenti e scadenze prima delle feste',
        en: 'December at a glance: payments and deadlines before the holidays',
    },
    items: [
        {
            isoDate: '2026-12-18',
            dateLabel: { it: '18 dic', en: '18 Dec' },
            text: {
                it: 'Sciopero nazionale della scuola: controlla l’avviso del tuo istituto',
                en: 'National school strike: check your school’s notice',
            },
        },
        {
            isoDate: '2026-12-23',
            dateLabel: { it: '23 dic', en: '23 Dec' },
            text: {
                it: 'Ricarica ADI anticipata per Natale',
                en: 'Early Christmas ADI payment top-up',
            },
        },
        {
            isoDate: '2026-12-28',
            dateLabel: { it: '28 dic', en: '28 Dec' },
            text: {
                it: 'Acconto IVA (il 27 è domenica)',
                en: 'VAT advance payment (the 27th falls on a Sunday)',
            },
        },
        {
            isoDate: '2026-12-31',
            dateLabel: { it: '31 dic', en: '31 Dec' },
            text: {
                it: 'Invalidità civile: abbina il vecchio certificato alla domanda',
                en: 'Civil disability: link the old certificate to the application',
            },
        },
        {
            isoDate: '2026-12-31',
            dateLabel: { it: '31 dic', en: '31 Dec' },
            text: {
                it: 'Scadono tutti gli ISEE 2026',
                en: 'All 2026 ISEE certificates expire',
            },
        },
        {
            isoDate: '2026-12-31',
            dateLabel: { it: '31 dic', en: '31 Dec' },
            text: {
                it: 'Contributi volontari INPS di luglio–settembre',
                en: 'INPS voluntary contributions for July–September',
            },
        },
    ] satisfies readonly DatedHighlightBullet[],
    calendarLink: {
        href: '/novita/calendario-civico-dicembre-2026-pensioni-adi-imu-rottamazioni',
        label: {
            it: 'Leggi il calendario completo',
            en: 'Read the full calendar',
        },
    },
    thirteenthLink: {
        routeKey: 'toolThirteenthMonth' as StaticRouteKey,
        label: {
            it: 'Calcola la tredicesima',
            en: 'Calculate 13th-month pay',
        },
    },
} as const

export const SECURITY_ALERTS_BOX = {
    updatedIsoDate: '2026-12-17',
    regionAriaLabel: {
        it: 'Allerte di sicurezza informatica e truffe in corso',
        en: 'Ongoing cybersecurity and scam alerts',
    },
    activeBadge: {
        it: 'Allerta attiva · 17 dicembre 2026',
        en: 'Active alert · 17 December 2026',
    },
    sourcesNote: {
        it: 'Fonti: CERT-AGID ed Europol',
        en: 'Sources: CERT-AGID and Europol',
    },
    title: {
        it: 'Campagne di frode e sicurezza in corso in Italia',
        en: 'Ongoing fraud and security campaigns in Italy',
    },
    matrixRouteKey: 'comparisonScams' as StaticRouteKey,
    matrixCta: {
        it: 'Matrice truffe & phishing ↗',
        en: 'Scams & phishing matrix ↗',
    },
    defenceGuideHref: '/moduli/modulo-03-truffe-phishing',
    defenceGuideCta: {
        it: 'Guida difesa',
        en: 'Defence guide',
    },
    alerts: [
        {
            itPath: '/novita/falsa-convocazione-polizia-postale-europol-72-ore-email-dicembre-2026',
            isoDateRange: '2026-12-16',
            tag: {
                it: 'Falsa convocazione via email · 16 dic',
                en: 'Fake summons by email · 16 Dec',
            },
            headline: {
                it: 'Finta lettera di Polizia Postale ed Europol: «rispondi entro 72 ore»',
                en: 'Fake letter from Polizia Postale and Europol: “reply within 72 hours”',
            },
            summary: {
                it: 'Un PDF accusa di reati gravissimi e minaccia l’arresto. È falso: non rispondere, non pagare e segnalalo su commissariatodips.it.',
                en: 'A PDF accuses you of very serious crimes and threatens arrest. It is fake: do not reply, do not pay, and report it at commissariatodips.it.',
            },
            cta: {
                it: 'Cosa fare se l’hai ricevuta',
                en: 'What to do if you received it',
            },
        },
        {
            itPath: '/novita/mintsloader-pec-falsi-solleciti-2026',
            isoDateRange: '2026-12-14/15',
            tag: {
                it: 'Malware via PEC · 14 dic',
                en: 'Malware by PEC · 14 Dec',
            },
            headline: {
                it: 'Falsi solleciti di pagamento con «Scarica Fattura»',
                en: 'Fake payment reminders with a “Scarica Fattura” button',
            },
            summary: {
                it: 'Centinaia di PEC violate inviano uno ZIP che installa MintsLoader sui computer Windows. La PEC non garantisce che l’allegato sia sicuro.',
                en: 'Hundreds of hacked PEC mailboxes send a ZIP file that installs MintsLoader on Windows computers. PEC does not guarantee that an attachment is safe.',
            },
            cta: {
                it: 'Come riconoscere il messaggio',
                en: 'How to spot the message',
            },
        },
        {
            itPath: '/novita/falsa-pec-bancoposta-bonifico-in-attesa-di-conferma-phishing-dicembre-2026',
            isoDateRange: '2026-11-30/2026-12-09',
            tag: {
                it: 'Phishing via PEC · BancoPosta',
                en: 'Phishing by PEC · BancoPosta',
            },
            headline: {
                it: '«Bonifico in attesa di conferma»: ruba l’accesso a Poste',
                en: '“Transfer awaiting confirmation”: it steals your Poste login',
            },
            summary: {
                it: 'Una finta PEC di BancoPosta porta a una copia della pagina di accesso di Poste Italiane. Entra solo dall’app o digitando tu l’indirizzo.',
                en: 'A fake BancoPosta PEC leads to a copy of the Poste Italiane login page. Log in only from the app or by typing the address yourself.',
            },
            cta: {
                it: 'Controlla i segnali',
                en: 'Check the warning signs',
            },
        },
    ] satisfies readonly SecurityAlertEntry[],
    verifiedFooterNote: {
        it: 'Tutti i contenuti sono verificati con riferimenti diretti ai bollettini ufficiali delle autorità',
        en: 'All content is verified with direct references to the official bulletins issued by the authorities',
    },
    reportKitHref: '/modelli/segnalazione-truffa-polizia-postale',
    reportKitCta: {
        it: 'Kit segnalazione truffa',
        en: 'Scam reporting kit',
    },
    homeSosCta: {
        it: 'Sei già caduto in una truffa? Apri il Centro SOS →',
        en: 'Already caught in a scam? Open the SOS Centre →',
    },
    sosNewsCta: {
        it: 'Tutti i bollettini e avvisi 2026 →',
        en: 'All 2026 bulletins & alerts →',
    },
} as const
