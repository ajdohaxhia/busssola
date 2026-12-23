import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_34: EnglishModuleTranslation = {
    id: 'modulo-34-aire-esteri',
    title: 'AIRE and Italians Abroad',
    subtitle: 'Registration, SPID from abroad, voting and consular services',
    description:
        'How to register with AIRE on Fast-It, get SPID while living abroad, vote from abroad and use consular services for documents.',
    seoTitle: 'AIRE and Italians Abroad: Registration and Services',
    seoDescription:
        'How to register with AIRE on Fast-It, obtain SPID from abroad, vote by post as an AIRE voter and get consular documents and certificates.',
    mainEntity: 'Ministero degli Affari Esteri',
    topProcedures: ['Registering with AIRE', 'SPID from abroad', 'Voting from abroad'],
    lessons: {
        'iscrizione-aire-fast-it': {
            id: 'iscrizione-aire-fast-it',
            title: 'How to Register with AIRE (Fast-It)',
            seoTitle: 'AIRE Registration on Fast-It: Step by Step',
            seoDescription:
                'Who must register with AIRE after 12 months abroad, how to send the application on Fast-It and how long the consulate takes to update the registry.',
            audience: ['cittadini'],
            mainEntity: 'Ministero degli Affari Esteri',
            summary:
                'Anyone living abroad for more than 12 months must register with AIRE. You apply on the Fast-It portal. Creating an account is not registration: you must send the registry application.',
            steps: [
                'Open the MAECI page on AIRE and the Fast-It consular services portal.',
                'Register (with SPID too, if available) and go to Consular registry and AIRE > registration request. The data must match your passport or Italian birth record. Have proof of your foreign residence ready, in case the consulate asks for it.',
                'Creating the account does not register you with AIRE: complete and send the application. For households, spouses or parents sign, unless SPID access applies under consular instructions.',
                'After the check, the consulate enters you in the register and sends the data to your last municipality within 180 days (MAECI). Registration runs from the complete application: if documents are missing, add them within 30 days. The municipality’s AIRE update can take variable time.',
                'Follow the status on the portal; acceptance is not automatic. Then report changes of address and civil status, always through Fast-It; if you move back to Italy, declare it to the municipality.',
            ],
            commonErrors: [
                'Stopping at the Fast-It registration',
                'Names or dates in American format instead of day/month/year',
            ],
            dontDo: [
                'Do not keep your residence in Italy if you live permanently abroad: AIRE registration is a duty described by the Interior Ministry and MAECI. It is free; if you do not register, the municipality can impose fines.',
            ],
            checklist: ['Application sent, not just the account', 'Documents identical to the Italian record', 'Consular email monitored'],
            faqs: [
                {
                    q: 'Do I have 90 days?',
                    a: 'DAIT says to contact the consulate within 90 days of leaving Italy, but you can (and must) regularise later too. Registration can also be made ex officio.',
                },
                {
                    q: 'What is it for?',
                    a: 'Consular documents, voting, and removal from the Italian resident register. MAECI and the Interior Ministry link it to services for residents abroad.',
                },
                {
                    q: 'Who does not have to register?',
                    a: 'People staying abroad for less than 12 months, seasonal workers, and State staff serving abroad with their cohabiting family members, in the cases listed by MAECI. Since 19 February 2026 (Law no. 11/2026) registration is optional for people who keep their tax domicile in Italy and work abroad for the European Union or for international organisations that Italy belongs to.',
                },
                {
                    q: 'As an AIRE registrant, can I get a CIE in Italy?',
                    a: 'Yes. Since 1 June 2026 you can apply at any Italian municipality, with clearance from your AIRE municipality (DAIT circular no. 54/2026), or at the consulate; the card can be delivered in Italy or abroad. The paper identity card has not been valid for travel abroad since 3 August 2026; in Italy, if it has not expired, you can still use it until 31 January 2027.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'What AIRE and Fast-It are', beforeOpening: [] },
                { useWhen: 'Registration, cancellation and voting (Interior Ministry)', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'AIRE — MAECI',
                    organization: 'Ministero degli Affari Esteri',
                    usedFor: 'Procedure and requirements on the official site',
                },
                {
                    title: 'AIRE registration and voting',
                    organization: 'Ministero dell’Interno — DAIT',
                    usedFor: 'Procedure and requirements on the official site',
                },
                {
                    title: 'Law no. 11 of 19 January 2026',
                    organization: 'Gazzetta Ufficiale',
                    usedFor: 'Exclusions and optional AIRE registration',
                },
                {
                    title: 'DAIT circular no. 54/2026',
                    organization: 'Ministero dell’Interno — DAIT',
                    usedFor: 'CIE for AIRE registrants at any municipality',
                },
            ],
        },
        'spid-dall-estero': {
            id: 'spid-dall-estero',
            title: 'SPID from Abroad',
            seoTitle: 'SPID for Italians Living Abroad',
            seoDescription:
                'How Italian citizens abroad get SPID for the Revenue Agency, INPS and Fast-It, compare identity providers and complete remote identification.',
            audience: ['cittadini'],
            mainEntity: 'AgID',
            summary:
                'Italian citizens abroad can get SPID for the Revenue Agency, INPS and Fast-It. Compare providers on spid.gov.it and the Revenue Agency instructions for people outside Italy.',
            steps: [
                'Open spid.gov.it and compare providers (Identity Providers) and identification methods.',
                'If you are an AIRE registrant, check on the AgID or provider site how residents abroad are handled (remote identification or at the consulate, depending on the provider).',
                'Use an Italian document, health card or tax code, and a personal mobile phone and email.',
                'With SPID you access Fast-It, the Revenue Agency and INPS. The Revenue Agency notes that residents abroad use SPID, CIE or CNS for the reserved area.',
                'Support: the SPID helpdesk or your Identity Provider, not unofficial chats.',
            ],
            commonErrors: ['Using a foreign work email that you lose when you change employer'],
            dontDo: ['Do not buy “ready-made SPID” from private sellers'],
            checklist: ['Provider chosen on spid.gov.it', 'Identification completed', 'Provider app installed'],
            faqs: [
                {
                    q: 'Is CIE enough without SPID?',
                    a: 'Many services accept CIE. Fast-It and some providers are simpler with SPID: check the portal you need.',
                },
                {
                    q: 'I am an AIRE registrant: can my Italian municipality issue SPID?',
                    a: 'SPID is issued by AgID-accredited providers, not by the registry office. The municipality manages AIRE, not digital identity.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'Compare providers and methods', beforeOpening: [] },
                { useWhen: 'SPID support', beforeOpening: [] },
                { useWhen: 'Fast-It consular services', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'SPID',
                    organization: 'AgID',
                    usedFor: 'Procedure and requirements on the official site',
                },
                {
                    title: 'AIRE',
                    organization: 'MAECI',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
        'voto-estero-orientamento': {
            id: 'voto-estero-orientamento',
            title: 'Voting from Abroad: An Overview',
            seoTitle: 'Voting from Abroad as an AIRE Voter',
            seoDescription:
                'How AIRE voters vote by post in the foreign constituency for political elections and referendums, and how to opt to vote in Italy.',
            audience: ['cittadini'],
            mainEntity: 'MAECI / Interno',
            summary:
                'AIRE registrants on the electoral roll vote by post in the foreign constituency for political elections and referendums (l. 459/2001). You can opt to vote in Italy.',
            steps: [
                'Check that you are registered with AIRE and on the electoral roll (MAECI: you must be 18).',
                'For the Chamber, Senate and national constitutional or repeal referendums, voting abroad is by post under the MAECI page.',
                'If you want to vote in Italy, send the option to the consulate by 31 December of the year before the natural end of the legislature; for early elections or referendums, within 10 days of the call (art. 4 l. 459/2001, as reported by MAECI).',
                'If you were left off the list, MAECI describes admission to vote if you prove AIRE registration or that registration or update was requested by 31 December of the previous year, with an application to the consulate within 11 days before the vote in Italy.',
                'For European elections the rules differ (polling stations in EU countries): read the DAIT or MAECI page for that vote.',
            ],
            commonErrors: ['Waiting for the envelope and not updating the AIRE address'],
            dontDo: ['Do not sign blank ballot papers or vote for other people'],
            checklist: [
                'AIRE address updated on Fast-It',
                'Option deadlines noted if you want to vote in Italy',
                'Check that you are registered with AIRE and on the electoral roll (MAECI: you must be 18).',
                'For the Chamber, Senate and national constitutional or repeal referendums, voting abroad is by post under the MAECI page.',
                'If you want to vote in Italy, send the option to the consulate by 31 December of the year before the natural end of the legislature; for early elections or referendums, within 10 days of the call (art. 4 l. 459/2001, as reported by MAECI).',
            ],
            faqs: [
                {
                    q: 'Do I get the envelope at home?',
                    a: 'For national political elections and referendums, AIRE voters vote by post. Timing and delivery depend on the consulate: update your address.',
                },
                {
                    q: 'Can I vote both abroad and in Italy?',
                    a: 'No: either the foreign envelope or the option for Italy, under the MAECI deadlines.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'Political elections and referendums abroad', beforeOpening: [] },
                { useWhen: 'Interior Ministry: rolls and voting methods', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'Voting abroad — political elections and referendums',
                    organization: 'MAECI',
                    usedFor: 'Procedure and requirements on the official site',
                },
                {
                    title: 'AIRE and the right to vote',
                    organization: 'Ministero dell’Interno — DAIT',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
        'servizi-consolari-documenti-estero': {
            id: 'servizi-consolari-documenti-estero',
            title: 'Consular Documents and Services Abroad',
            seoTitle: 'Consular Services for Italians Abroad',
            seoDescription:
                'Passport, civil status and AIRE are handled by the competent consulate and Fast-It. AIRE registration is the basis for many services, as MAECI and the Interior Ministry explain.',
            audience: ['cittadini'],
            mainEntity: 'MAECI',
            summary:
                'Passport, civil status and AIRE are handled with the competent consulate and Fast-It. AIRE registration is the basis for many services, as MAECI and the Interior Ministry explain.',
            steps: [
                'Find the consular office for the district where you live (MAECI website).',
                'Book document services under that consulate’s instructions; many steps start from Fast-It.',
                'For the CIE, if you are an AIRE registrant, check whether it is issued at the consulate or the municipality: the rules come from the Interior Ministry and the CIE portal.',
                'Keep SPID for the Revenue Agency (730, tax drawer) and INPS, even from abroad.',
            ],
            commonErrors: ['Contacting the wrong consulate for your district'],
            dontDo: ['Do not send original passports to non-consular addresses'],
            checklist: [
                'Competent consulate identified',
                'AIRE registration in progress or complete',
                'Find the consular office for the district where you live (MAECI website).',
                'Book document services under that consulate’s instructions; many steps start from Fast-It.',
                'For the CIE, if you are an AIRE registrant, check whether it is issued at the consulate or the municipality: the rules come from the Interior Ministry and the CIE portal.',
            ],
            faqs: [
                {
                    q: 'Can I file a 730 tax return from abroad?',
                    a: 'Yes, from the Revenue Agency reserved area with SPID, CIE or CNS, according to the Agency. Tax residence and filing duties depend on your situation: check with the Agency, not only the AIRE registry.',
                },
                {
                    q: 'Does AIRE remove my doctor in Italy?',
                    a: 'National health service cover depends on health residence and any voluntary registrations. Ask the local health authority of your last address and read salute.gov.it: do not assume automatic effects.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'Services for Italians abroad', beforeOpening: [] },
                { useWhen: 'CIE — Interior Ministry portal', beforeOpening: [] },
                { useWhen: 'Tax services from abroad', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'AIRE MAECI',
                    organization: 'MAECI',
                    usedFor: 'Procedure and requirements on the official site',
                },
                {
                    title: 'CIE',
                    organization: 'Ministero dell’Interno',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
    },
}
