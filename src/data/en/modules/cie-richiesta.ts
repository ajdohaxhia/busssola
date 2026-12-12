import type { EnglishModuleTranslation } from '../types'

export const EN_CIE_RICHIESTA: EnglishModuleTranslation = {
    id: 'cie-richiesta',
    title: 'Electronic Identity Card (CIE)',
    subtitle: 'Applying for, renewing or replacing Italy’s Electronic Identity Card',
    description: 'Complete guide to requesting, renewing and replacing a lost CIE (Electronic Identity Card).',
    seoTitle: 'How to get or renew an Italian Electronic Identity Card (CIE)',
    seoDescription:
        'Step-by-step guide to applying for or renewing Italy’s CIE (Carta d’Identità Elettronica): documents, ICAO photo, fees (~€22), 180-day window and delivery in 6 working days.',
    mainEntity: 'Ministry of the Interior',
    topProcedures: ['How to request or renew a CIE'],
    relatedTemplateSlugs: ['cie'],
    lessons: {
        'cie-richiesta-rinnovo': {
            id: 'cie-richiesta-rinnovo',
            title: 'How to request or renew a CIE',
            seoTitle: 'How to apply for or renew a CIE (Electronic Identity Card)',
            seoDescription:
                'How to book a municipal appointment on the Ministry CIE Portal, prepare an ICAO passport photo, pay the fee (~€22) and receive your CIE in 6 working days.',
            audience: ['residents & citizens'],
            mainEntity: 'Ministry of the Interior',
            summary:
                'The CIE (Carta d’Identità Elettronica, Italy’s Electronic Identity Card) is the primary official identity document. Here is how to apply for it at your Comune (local municipality).',
            prerequisites: [
                'Codice Fiscale (Italian tax identification code)',
                'Booked appointment at your Comune (municipality)',
            ],
            whatToPrepare: [
                'Old identity card (or police report if lost or stolen)',
                'Recent passport-size photograph',
                'Tessera Sanitaria (Italian Health Insurance Card)',
                'Cash or payment card for municipal administrative fees',
            ],
            estimatedCosts: 'Around €22 (varies slightly by municipality)',
            timeToComplete: '15 minutes at the municipal desk',
            steps: [
                'Open the Ministry’s CIE Appointment Portal (Prenotazioni CIE)',
                'Register and book an appointment at your Comune',
                'Attend your appointment on the scheduled day with the required documents',
                'Provide your passport photo and biometric data (fingerprints)',
                'Pay the administrative and card fees',
                'Receive your card by post within 6 working days',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To book an appointment and check municipal fees and requirements.',
                    beforeOpening: ['SPID (Italy’s Public Digital Identity System) or CIE'],
                    warning: 'Online booking via the ministerial portal is available only if your Comune has joined the service.',
                },
            ],
            commonErrors: [
                'Bringing a photograph that does not meet ICAO passport standards',
                'Forgetting to bring your previous identity card',
                'Not booking an appointment in advance (mandatory in most municipalities)',
            ],
            dontDo: [
                'Do not wait until your card expires if you have international travel planned',
            ],
            ifYouHaveProblems: [
                'Contact the Anagrafe (municipal registry office) of your Comune',
            ],
            checklist: [
                'Appointment booked',
                'Compliant passport photograph ready',
                'Tessera Sanitaria ready',
                'Cash or payment card ready for fees',
                'Police report ready (if lost or stolen)',
            ],
            faqs: [
                {
                    q: 'How early can I renew my CIE?',
                    a: 'You can apply to renew your CIE from 180 days before its expiry date.',
                },
                {
                    q: 'How much does it cost?',
                    a: 'The fixed State fee is €16.79, plus municipal administrative fees set by each Comune.',
                },
            ],
            sources: [
                {
                    title: 'CIE Official Portal (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Official information and municipal appointment bookings',
                },
            ],
            newcomersNote:
                'Foreign nationals who hold registered municipal residence (residenza anagrafica) and a valid Permesso di soggiorno (or EU registration certificate) can apply for an Italian CIE at their Comune. Only one ICAO-compliant passport photo is required. Once issued, the CIE can also be used with the CieID app to log into Italian public-sector websites and activate IT-Wallet on App IO.',
        },
    },
}
