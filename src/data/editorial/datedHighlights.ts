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
            isoDate: '2026-12-15',
            dateLabel: { it: '15 dic', en: '15 Dec' },
            text: {
                it: 'Domande Rottamazione enti locali e prima tranche ADI',
                en: 'Local-authority tax settlement applications and first ADI (Inclusion Allowance) tranche',
            },
        },
        {
            isoDate: '2026-12-16',
            dateLabel: { it: '16 dic', en: '16 Dec' },
            text: {
                it: 'Saldo IMU 2026',
                en: '2026 IMU property tax balance',
            },
        },
        {
            isoDate: '2026-12-16',
            dateLabel: { it: '16 dic', en: '16 Dec' },
            text: {
                it: 'Primo acquisto con la Carta «Dedicata a te»',
                en: 'First purchase with the Carta «Dedicata a te»',
            },
        },
        {
            isoDate: '2026-12-16/17',
            dateLabel: { it: '16-17 dic', en: '16–17 Dec' },
            text: {
                it: 'Assegno unico, domande senza variazioni',
                en: 'Assegno unico (Universal Child Allowance), applications with no changes',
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
    updatedIsoDate: '2026-11-29',
    regionAriaLabel: {
        it: 'Allerte di sicurezza informatica e truffe in corso',
        en: 'Ongoing cybersecurity and scam alerts',
    },
    activeBadge: {
        it: 'Allerta attiva · 29 Novembre 2026',
        en: 'Active alert · 29 November 2026',
    },
    sourcesNote: {
        it: 'Fonti: CERT-AgID, Agenzia Entrate & Polizia Postale',
        en: 'Sources: CERT-AgID, Agenzia delle Entrate & Polizia Postale',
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
            itPath: '/novita/allerta-phishing-cie-rimborsi-irpef-agenzia-entrate-cert-agid-novembre-2026',
            isoDateRange: '2026-11-26/27',
            tag: {
                it: 'Phishing CIE & Rimborsi IRPEF · 26-27 Nov',
                en: 'CIE Phishing & IRPEF Refunds · 26–27 Nov',
            },
            headline: {
                it: 'Falsa schermata CIE livello 2 e finti rimborsi su carte',
                en: 'Fake CIE level-2 screen and fake card refunds',
            },
            summary: {
                it: 'Avvisi Agenzia delle Entrate e CERT-AgID: siti clone rubano numero CIE e password con pannello live e chiedono CVV carta per falsi rimborsi IRPEF.',
                en: 'Agenzia delle Entrate and CERT-AgID warnings: clone sites steal CIE numbers and passwords via a live panel and ask for card CVVs for fake IRPEF refunds.',
            },
            cta: {
                it: 'Cosa fare e verifica domini',
                en: 'What to do and domain check',
            },
        },
        {
            itPath: '/novita/allerta-cert-agid-clickfix-cloudflare-infocamere-campagne-novembre-2026',
            isoDateRange: '2026-11',
            tag: {
                it: 'ClickFix, InfoCamere & APK · Bollettino CERT-AgID',
                en: 'ClickFix, InfoCamere & APK · CERT-AgID Bulletin',
            },
            headline: {
                it: 'Finti CAPTCHA Cloudflare, InfoCamere e finta App IO',
                en: 'Fake Cloudflare CAPTCHAs, InfoCamere and fake App IO',
            },
            summary: {
                it: '129 campagne settimanali: popup “ClickFix” chiedono di incollare comandi PowerShell (RAT Olympic), falso portale InfoCamere e falsi .apk Android.',
                en: '129 weekly campaigns: “ClickFix” popups ask users to paste PowerShell commands (RAT Olympic), alongside a fake InfoCamere portal and fake Android .apk files.',
            },
            cta: {
                it: 'Leggi il bollettino e contromisure',
                en: 'Read bulletin and countermeasures',
            },
        },
        {
            itPath: '/novita/allerta-black-friday-polizia-postale-false-pec-rimborsi-irap-agenzia-entrate',
            isoDateRange: '2026-11',
            tag: {
                it: 'False PEC IRAP, Black Friday & Quishing',
                en: 'Fake IRAP PECs, Black Friday & Quishing',
            },
            headline: {
                it: 'False PEC fiscali, store clone e adesivi QR truffa',
                en: 'Fake tax PEC emails, clone stores and scam QR stickers',
            },
            summary: {
                it: 'Ondate di PEC con finti rimborsi IRAP, negozi clone di fine novembre e adesivi QR manomessi su parcometri e finte multe PagoPA o SEND.',
                en: 'Waves of PEC emails with fake IRAP refunds, late-November clone stores, and tampered QR stickers on parking meters or fake PagoPA or SEND fines.',
            },
            cta: {
                it: 'Regole anti-frode',
                en: 'Anti-fraud rules',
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
