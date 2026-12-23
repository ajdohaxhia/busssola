import type { Locale } from '@/i18n/locales'
import type { StaticRouteKey } from '@/i18n/routes'

export type LocalizedString = Record<Locale, string>

export interface SecurityAlertEntry {
    itPath: string
    isoDateRange: string
    tag: LocalizedString
    headline: LocalizedString
    summary: LocalizedString
    cta: LocalizedString
}

/**
 * Avvisi sulle truffe in corso, italiano e inglese fianco a fianco:
 * li usano la home e la pagina SOS. Date e link stanno solo qui.
 */
export const SECURITY_ALERTS_BOX = {
    updatedIsoDate: '2026-12-23',
    regionAriaLabel: {
        it: 'Avvisi di sicurezza informatica e truffe',
        en: 'Cybersecurity and scam alerts',
    },
    activeBadge: {
        it: 'Avvisi di dicembre 2026',
        en: 'December 2026 alerts',
    },
    sourcesNote: {
        it: 'Fonte: CERT-AGID',
        en: 'Source: CERT-AGID',
    },
    title: {
        it: 'Campagne di frode segnalate in Italia',
        en: 'Fraud campaigns reported in Italy',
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
            itPath: '/novita/falso-rimborso-inps-email',
            isoDateRange: '2026-12-23',
            tag: {
                it: 'Email a nome dell’INPS · 23 dic',
                en: 'Email in the name of INPS · 23 Dec',
            },
            headline: {
                it: 'Falso rimborso INPS da 730 euro: ti fanno approvare un pagamento',
                en: 'Fake €730 INPS refund: they get you to approve a payment',
            },
            summary: {
                it: 'Un operatore segue la vittima in diretta e chiede carta, CVV e conferma nell’app della banca. L’INPS non chiede mai questi dati per email o SMS.',
                en: 'An operator follows the victim live and asks for the card, CVV and approval in the banking app. INPS never asks for these by email or text message.',
            },
            cta: {
                it: 'Come riconoscere l’email',
                en: 'How to spot the email',
            },
        },
        {
            itPath: '/moduli/modulo-14-soldi-banche-truffe/come-riconoscere-finto-corriere-smishing',
            isoDateRange: '2026-12-12/2026-12-18',
            tag: {
                it: 'Regali e pacchi · 12–18 dic',
                en: 'Gifts and parcels · 12–18 Dec',
            },
            headline: {
                it: 'Finti premi di Natale e finti corrieri, anche per SMS',
                en: 'Fake Christmas prizes and fake couriers, also by text message',
            },
            summary: {
                it: 'In una settimana 22 campagne promettono premi a nome di Conad, Vodafone e altri marchi e 21 parlano di consegne, spesso a nome di BRT. Controlla il pacco sul sito del corriere, digitando tu l’indirizzo.',
                en: 'In one week, 22 campaigns promised prizes in the name of Conad, Vodafone and other brands and 21 were about deliveries, often in the name of BRT. Check your parcel on the courier’s website, typing the address yourself.',
            },
            cta: {
                it: 'Come riconoscere il finto corriere',
                en: 'How to spot a fake courier',
            },
        },
        {
            itPath: '/moduli/categoria/truffe',
            isoDateRange: '2026-12-16',
            tag: {
                it: 'Falsa convocazione · 16 dic',
                en: 'Fake summons · 16 Dec',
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
    ] satisfies readonly SecurityAlertEntry[],
    verifiedFooterNote: {
        it: 'Ogni avviso rimanda ai bollettini ufficiali delle autorità',
        en: 'Each alert links to the authorities’ official bulletins',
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
