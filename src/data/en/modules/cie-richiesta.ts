import type { EnglishModuleTranslation } from '../types'

export const EN_CIE_RICHIESTA: EnglishModuleTranslation = {
    id: 'cie-richiesta',
    title: 'Electronic Identity Card (CIE)',
    subtitle: 'Applying for, renewing or replacing Italy’s Electronic Identity Card',
    description: 'How to apply for, renew or replace the Italian electronic identity card: cost, documents, validity and what to do if you lose it.',
    seoTitle: 'Italian Electronic Identity Card (CIE): how to get it',
    seoDescription:
        'How to apply for or renew Italy’s electronic identity card (CIE): €16.79 plus any municipal fee, documents, photo, validity and delivery in 6 working days.',
    mainEntity: 'Ministry of the Interior',
    topProcedures: ['How to request or renew a CIE'],
    relatedTemplateSlugs: [],
    lessons: {
        'cie-richiesta-rinnovo': {
            id: 'cie-richiesta-rinnovo',
            title: 'Italian electronic identity card (CIE): application, renewal and cost',
            seoTitle: 'Italian identity card (CIE): apply, renew and cost',
            seoDescription:
                'Apply for or renew the Italian electronic identity card (CIE): €16.79 plus any municipal fee, what to bring, how long it lasts and what to do if you lose it.',
            audience: ['residents & citizens'],
            mainEntity: 'Ministry of the Interior',
            summary:
                'You apply for the CIE (Carta d’Identità Elettronica) at your Comune (municipality). It costs 16.79 euros plus any municipal fee and arrives within 6 working days. If you still have a paper identity card you can apply now.',
            whenToDo:
                'When your card is about to expire, if it is lost, stolen or damaged, or if you still have a paper one.',
            whereToDo:
                'At the Comune where you are registered, or at another one. Italians registered with AIRE can also apply at the consulate.',
            estimatedCosts: '16.79 euros, plus fixed and administrative fees if the Comune charges them',
            timeToComplete: 'One visit to the Comune; the card arrives within 6 working days',
            whatToPrepare: [
                'Your old identity card, or the police report if it was lost or stolen',
                'A recent passport-format photo',
                'Your codice fiscale (tax code) or Tessera Sanitaria (health insurance card)',
                'If this is your first card: another valid ID, or two witnesses',
            ],
            steps: [
                'Book the appointment on your Comune’s website, or with Agenda CIE (prenotazionicie.interno.gov.it) if your Comune uses it.',
                'Bring the printed photo; you don’t need it if you have already uploaded it to Agenda CIE.',
                'At the desk, hand in your old card and check with the clerk that your details are correct.',
                'Give your fingerprints and, if you wish, record your choice on organ donation.',
                'Choose whether to have it delivered to an address or collect it at the Comune. You can name someone to collect it for you.',
                'Keep the form they give you: it contains the first half of the PIN and PUK codes, which you need for online services.',
            ],
            officialLinksV2: [
                {
                    useWhen: 'For the current rules, photo requirements and support.',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Bringing a photo that is not in passport format',
                'Going to the Comune without an appointment where one is required',
                'Throwing away the form with the first half of the PIN and PUK',
            ],
            dontDo: [
                'Don’t travel abroad with a paper identity card: it has not been valid for travel since 3 August 2026',
                'Don’t wait for the expiry date if you have a trip planned',
            ],
            ifYouHaveProblems: [
                'For the appointment and your registry details, call your Comune’s registry office (anagrafe)',
                'For the CIE and online services, the Ministry’s helpdesk is on 06 4298 5699 or at cie.cittadini@interno.it',
            ],
            checklist: [
                'Appointment booked',
                'Passport-format photo',
                'Old card or police report',
                'Tax code or health card',
                'Payment: 16.79 euros plus any municipal fee',
            ],
            faqs: [
                {
                    q: 'How much does the electronic identity card cost?',
                    a: '16.79 euros, plus fixed and administrative fees if the Comune charges them: the final amount varies from one municipality to another.',
                },
                {
                    q: 'How early can I renew it?',
                    a: 'From 180 days before it expires. If you still have a paper card, you can apply for the CIE at any time.',
                },
                {
                    q: 'How long does it last?',
                    a: 'For adults, 10 years at most. For children under 3 it expires on the first birthday after 3 years from issue; from 3 to 18, on the first birthday after 5 years. Since 30 July 2026, people who are at least 70 when they apply normally receive a card with no expiry date.',
                },
                {
                    q: 'Is the paper identity card still valid?',
                    a: 'Not for travel abroad, since 3 August 2026. In Italy, if it has not expired, you can use it until 31 January 2027 for healthcare, pensions, banks, post offices and public offices. On 22 December 2026 the Government approved an extension to 31 December 2027 for fundamental rights and healthcare, not yet published in the Gazzetta Ufficiale.',
                },
                {
                    q: 'I lost my CIE or it was stolen: what do I do?',
                    a: 'Report it to the police, then block the card by calling 800 098558: they will ask for the details of the police report. To get a new one, book an appointment at the Comune.',
                },
                {
                    q: 'I have to travel and there is no time: what can I do?',
                    a: 'If you have a passport, use that. In urgent cases, until 31 December 2027, the mayor can issue a provisional document valid for up to 6 months, including for travel abroad, but some countries may not accept it.',
                },
            ],
            sources: [
                {
                    title: 'Issue and renewal of the CIE in Italy (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Cost, documents, validity, renewal and delivery',
                },
                {
                    title: 'CIE support: blocking a lost or stolen card, PIN and PUK (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Helpline numbers and blocking the card',
                },
                {
                    title: 'Decree-Law No. 108 of 26 June 2026, art. 11, as converted by Law 142/2026 (in Italian)',
                    organization: 'Gazzetta Ufficiale',
                    usedFor: 'Validity of the paper card and provisional document',
                },
                {
                    title: 'DAIT circular No. 60/2026: CIE with no expiry date from age 70 (PDF, in Italian)',
                    organization: 'Ministry of the Interior — DAIT',
                    usedFor: 'Validity of the card for people aged 70 or over',
                },
            ],
            newcomersNote:
                'Foreign nationals who hold registered municipal residence (residenza anagrafica) and a valid Permesso di soggiorno (or EU registration certificate) can apply for an Italian CIE at their Comune. Only one ICAO-compliant passport photo is required. Once issued, the CIE can also be used with the CieID app to log into Italian public-sector websites and activate IT-Wallet on App IO.',
        },
    },
}
