import type { EnglishModuleTranslation } from '../types'

export const EN_CAMBIO_RESIDENZA: EnglishModuleTranslation = {
    id: 'cambio-residenza',
    title: 'Change of Residence',
    subtitle: 'Updating your official municipal residence via ANPR or Comune counter',
    description: 'Complete guide to declaring a change of residence online or at your local municipal office.',
    seoTitle: 'How to change your registered residence in Italy (ANPR)',
    seoDescription:
        'Step-by-step guide to declaring a change of residence in Italy via ANPR (National Resident Population Register): required property details, SPID/CIE access, free filing and 45-day check.',
    mainEntity: 'ANPR (National Resident Population Register)',
    topProcedures: ['How to change your registered residence'],
    relatedTemplateSlugs: ['cambio-residenza'],
    lessons: {
        'cambio-residenza-procedura': {
            id: 'cambio-residenza-procedura',
            title: 'How to change your registered residence',
            seoTitle: 'How to declare a change of residence in Italy (ANPR)',
            seoDescription:
                'How to register a new habitual address via the ANPR portal in 20 minutes: free procedure, required lease or cadastral details and 45-day Municipal Police check.',
            audience: ['residents & citizens', 'families'],
            mainEntity: 'ANPR',
            summary:
                'Residenza (registered habitual residence) is where you permanently live. Here is how to regularise your registration in a few steps.',
            prerequisites: [
                'SPID (Italy’s Public Digital Identity System), CIE (Electronic Identity Card) or CNS (National Services Card)',
                'Details of the new property',
            ],
            whatToPrepare: [
                'Cadastral property details (dati catastali: foglio, particella and subalterno)',
                'Tenancy agreement or deed of ownership / occupancy title',
                'Identity documents of family members',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '20 minutes online',
            steps: [
                'Log in to the ANPR (National Resident Population Register) portal with your digital identity',
                'Select “Registry Services” (“Servizi Anagrafici”) → “Change of Residence” (“Cambio di Residenza”)',
                'Enter the details of your new home',
                'Declare your occupancy title (owner, tenant or hosted guest)',
                'Add the members of your household unit moving with you',
                'Submit the application and save the protocol reference number',
                'Wait for the verification check by the Polizia Locale (municipal police, within 45 days)',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To submit the official change-of-residence declaration online.',
                    beforeOpening: ['SPID / CIE'],
                },
            ],
            commonErrors: [
                'Incomplete residential address details',
                'Incorrect cadastral property details',
            ],
            dontDo: [
                'Do not declare a registered residence where you do not actually live habitually',
            ],
            ifYouHaveProblems: [
                'Contact the Anagrafe (municipal registry office) of your Comune',
            ],
            checklist: [
                'Application submitted',
                'Protocol number saved',
                'Address check completed',
            ],
            faqs: [
                {
                    q: 'What happens if I am not available for the residence verification check?',
                    a: 'The application may be rejected and your registered residence will not be confirmed.',
                },
                {
                    q: '“How to change your registered residence”: how long does it take?',
                    a: 'Indicative time: 20 minutes online.',
                },
                {
                    q: '“How to change your registered residence”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to change your registered residence”: what is the most common mistake to avoid?',
                    a: 'Incomplete address details.',
                },
            ],
            sources: [
                {
                    title: 'ANPR Official Portal (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Online residence declaration procedure',
                },
            ],
            newcomersNote:
                'On the ANPR website today, the form is located under “Area cittadino” → “Cambio di residenza”. Any adult household member included in the declaration must confirm the request from their own ANPR account before submission. Non-EU citizens must hold a valid Permesso di soggiorno (or renewal receipt) and note that initial municipal registration in Italy for newcomers normally starts in person at the Comune’s Anagrafe desk unless you are already recorded in ANPR.',
        },
    },
}
