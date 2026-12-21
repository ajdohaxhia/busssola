import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_36: EnglishModuleTranslation = {
    id: 'modulo-36-animali-affezione',
    title: 'Companion Animals',
    subtitle: 'Identification, registration and ownership transfers',
    description:
        'Identification and registration of companion animals in the Ministry of Health national system (I&R / SINAC). The microchip and the registry are handled by a vet and the local health authority (ASL), not by yourself.',
    seoTitle: 'Pet Registry in Italy: Microchip and Ownership Rules',
    seoDescription:
        'How companion animals are registered in the SINAC system, what to do if a pet goes missing, and how to transfer ownership at the vet or ASL.',
    mainEntity: 'Ministero della Salute',
    topProcedures: [
        'Registering a companion animal',
        'Microchip and travel documents',
        'Reporting a missing pet',
        'Transferring pet ownership',
    ],
    lessons: {
        'anagrafe-animali-affezione': {
            id: 'anagrafe-animali-affezione',
            title: 'Companion Animal Registry',
            seoTitle: 'Companion Animal Registry: How Registration Works',
            seoDescription:
                'The Ministry of Health runs the I&R and SINAC systems: the vet or the ASL veterinary service registers your dog, cat or ferret, not a private website.',
            audience: ['cittadini', 'famiglie'],
            mainEntity: 'Ministero della Salute',
            summary:
                'The Ministry of Health runs the I&R system and, for companion animals, the SINAC. Registration is done by a vet or the ASL veterinary service, not by a private website.',
            steps: [
                'Read the Ministry of Health page on the identification and registration system (I&R). For dogs, cats and other companion animals the Ministry points to the SINAC / companion animals section, separate from the livestock BDN.',
                'Go to a veterinary surgeon or to the ASL veterinary service: electronic identification (microchip) and registration are the official channel.',
                'At identification the owner, the place where the animal is kept and the animal are registered. Keep the form you are given.',
                'Sale, loss and death must be reported under the regional and SINAC rules, usually through a vet or the citizen portal where active (SPID access).',
                'Check on your Region or ASL website whether the SINAC citizen portal is already open: not all Regions offer the same online services.',
            ],
            commonErrors: [
                'Buying a do-it-yourself microchip that is not registered',
                'Leaving the dog unregistered in the registry',
            ],
            dontDo: ['Do not use apps that are not linked to vetinfo or the ASL as an “official registry”'],
            checklist: ['Vet or ASL contacted', 'Microchip and registration done', 'Form kept'],
            faqs: [
                {
                    q: 'Is registration mandatory for cats?',
                    a: 'Duties and species (dogs, cats, ferrets, etc.) depend on national and regional rules. The Ministry describes SINAC as the system for companion animals: confirm with the ASL and your local regulation.',
                },
                {
                    q: 'Can I register on the Ministry website by myself?',
                    a: 'The Ministry explains that I&R and SINAC are managed by veterinary services and authorised vets. Where provided, citizens log in only to report events (loss, death), not to replace identification.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'I&R system and SINAC link',
                    useWhen: 'To read the official framework before contacting the vet or ASL.',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'I&R system — Ministry of Health',
                    organization: 'Ministero della Salute',
                    usedFor: 'Official identification and registration rules',
                },
            ],
        },
        'microchip-e-passaporto-animale': {
            id: 'microchip-e-passaporto-animale',
            title: 'Microchip and Pet Documents',
            seoTitle: 'Microchip and Pet Documents: What You Need',
            seoDescription:
                'Certified electronic identification for companion animals, the European pet passport requested from the veterinary services, and ownership updates.',
            audience: ['cittadini'],
            mainEntity: 'Ministero della Salute / ASL',
            summary:
                'Certified electronic identification is the system provided for companion animals. The European passport, if you need to travel, is requested from the veterinary services.',
            steps: [
                'Have the microchip implanted by an authorised vet and registered in the registry.',
                'For travel in the EU, ask the ASL or vet which documents (passport, vaccinations) you need: the health rules are on the Ministry of Health website, animals / travel section.',
                'If you sell the animal, the registry must be updated: without a transfer of ownership the animal stays in your name.',
                'If the animal is already identified in a regional database, ask the ASL whether it has been merged into SINAC.',
            ],
            commonErrors: ['Travelling abroad with only the vaccination booklet from a private practice'],
            dontDo: ['Do not remove a microchip by yourself “to sell the animal without a trace”: that is unlawful'],
            checklist: [
                'Microchip in the registry',
                'Travel documents checked with the ASL if you travel',
                'Have the microchip implanted by an authorised vet and registered in the registry.',
                'For travel in the EU, ask the ASL or vet which documents (passport, vaccinations) you need: the health rules are on the Ministry of Health website, animals / travel section.',
                'If you sell the animal, the registry must be updated: without a transfer of ownership the animal stays in your name.',
            ],
            faqs: [
                {
                    q: 'Is the health booklet enough?',
                    a: 'In Italy the official identification is the microchip in the registry. The practice booklet is useful but does not replace the BDN or SINAC.',
                },
                {
                    q: 'How much does it cost?',
                    a: 'ASL and private vet fees vary. Ask the ASL: Busssola does not publish price lists.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'National identification framework',
                    useWhen: 'To read the national rules on microchips and registration.',
                    beforeOpening: [],
                },
                {
                    label: 'Health portal for other health sheets',
                    useWhen: 'For other health services, such as the electronic health record.',
                    beforeOpening: ['SPID, CIE or CNS if the service requires login'],
                },
            ],
            sources: [
                {
                    title: 'I&R system',
                    organization: 'Ministero della Salute',
                    usedFor: 'Official identification rules',
                },
            ],
        },
        'smarrimento-animale-anagrafe': {
            id: 'smarrimento-animale-anagrafe',
            title: 'What to Do If Your Pet Goes Missing',
            seoTitle: 'Missing Pet: Report It to the Registry',
            seoDescription:
                'Report the loss to the registry through the vet, the ASL or the SINAC citizen portal, and check who can read the microchip to find you.',
            audience: ['cittadini'],
            mainEntity: 'ASL / Ministero della Salute',
            summary:
                'Report the loss to the registry (vet, ASL or SINAC citizen portal where active). The microchip lets whoever finds the animal trace you.',
            steps: [
                'Inform the ASL veterinary service or the vet who manages the record immediately.',
                'If your Region has the SINAC citizen portal, report the loss with SPID (some Regions describe theft, loss, finding and death).',
                'Also inform the local police if your town regulation requires it.',
                'When the animal comes back, have the report closed in the registry.',
            ],
            commonErrors: ['Waiting days before reporting, which defeats the purpose of the microchip'],
            dontDo: ['Do not post only on social media without informing the ASL'],
            checklist: [
                'ASL or vet informed',
                'Registry report filed',
                'Inform the ASL veterinary service or the vet who manages the record immediately.',
                'If your Region has the SINAC citizen portal, report the loss with SPID (some Regions describe theft, loss, finding and death).',
                'Also inform the local police if your town regulation requires it.',
            ],
            faqs: [
                {
                    q: 'Who can read the microchip?',
                    a: 'Vets, the ASL, kennels and police forces authorised on the system. That is why the registration must be up to date.',
                },
                {
                    q: 'What about an emergency?',
                    a: 'If the animal is injured, call a vet. The 112 does not replace the registry but responds to road accidents or danger.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'National traceability system',
                    useWhen: 'To read how identification and traceability work.',
                    beforeOpening: [],
                },
                {
                    label: 'Only if there is immediate danger',
                    useWhen: 'For road accidents or a danger to people.',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'I&R system',
                    organization: 'Ministero della Salute',
                    usedFor: 'Traceability and registry rules',
                },
            ],
        },
        'passaggio-proprieta-animale': {
            id: 'passaggio-proprieta-animale',
            title: 'Changing the registered owner of a dog or cat in Italy',
            seoTitle: 'Transferring a pet in Italy: registry steps and deadlines',
            seoDescription: 'How to transfer a dog or cat in Italy: check the microchip, the transfer form, who files it, regional deadlines and what you risk if you skip it.',
            audience: ['cittadini'],
            mainEntity: 'ASL and the companion animal registry',
            summary: 'You change the owner in the registry (ASL, town hall or vet, depending on the Region). Until you do, you remain the registered keeper.',
            synthesis: 'Handing a pet to someone else, even without payment, must be reported to the companion animal registry. Forms, offices and deadlines differ between Regions: for dogs, for example, 10 days in Friuli Venezia Giulia and 15 in Emilia-Romagna.',
            whenToDo: 'Straight away, when the animal changes hands: do not wait for the regional deadline.',
            whereToDo: 'ASL veterinary service, town hall or accredited vet, depending on your Region’s rules.',
            estimatedCosts: 'Fees vary by Region and ASL',
            prerequisites: [
                'Dog microchipped and registered (for cats it depends on the Region)',
            ],
            whatToPrepare: [
                'ID of the person giving and the person receiving',
                'Microchip number and, if you have them, health booklet or passport',
                'Your Region’s or ASL’s transfer form, usually signed by both',
            ],
            steps: [
                'Check the microchip is registered: ask your vet or the ASL; in Regions using SINAC you can search the code with “Ricerca Animale” on sinac.vetinfo.it.',
                'Ask the ASL veterinary service or the town hall which form to use and who files it.',
                'Fill in the form with both people’s details and the microchip number: usually both of you sign it.',
                'File it under local rules: in Lazio the new owner files it at any ASL (the old owner need not attend if a copy of their ID is attached); in Tuscany the person giving the animal reports it to their own health authority.',
                'Meet your Region’s deadline (for dogs, for example, 10 days in Friuli Venezia Giulia, 15 to the town hall in Emilia-Romagna): better do it at once.',
                'Get confirmation of the new registration, hand over the booklet or passport and ask your vet whether the passport needs updating.',
            ],
            commonErrors: [
                'Giving the dog away while it stays registered to the old owner',
                'Thinking a message or private agreement without registration is enough',
                'Handing over a dog with no microchip or registration',
            ],
            dontDo: [
                'Do not abandon the animal: it is a crime punished with up to one year’s detention or a fine of €5,000–10,000 (more if on a road)',
                'Do not hand over the animal and put off registration: you remain the registered keeper',
            ],
            ifYouHaveProblems: [
                'The new owner lives in another Region: the animal must be registered there too (from Lazio, for example, within 15 days)',
                'The other person does not cooperate: ask the ASL what you can file on your own',
                'The microchip is registered to someone you do not know: ask the ASL veterinary service to check',
            ],
            askHelpWhen: [
                'The registered owner has died: ask the ASL which documents are needed',
                'You will take the animal abroad after the transfer: ask your vet about the passport and requirements',
            ],
            whoCanHelp: [
                'ASL veterinary service',
                'Town hall dog registry office',
                'Your vet',
            ],
            practicalDisclaimer: 'Rules, forms, deadlines and fees change from Region to Region: follow your local ones.',
            checklist: [
                'Microchip registered and owner verified',
                'Transfer form filled in and signed',
                'Transfer filed within the regional deadline',
                'Confirmation of the new registration kept',
                'Booklet or passport handed to the new owner',
            ],
            faqs: [
                {
                    q: 'Do I need a notary to give away a dog?',
                    a: 'No: what counts is the registry entry. A written agreement between private people can help but does not replace it.',
                },
                {
                    q: 'How soon must the dog transfer be done?',
                    a: 'It depends on the Region: for example 10 days in Friuli Venezia Giulia and 15 in Emilia-Romagna. The national SINAC decree sets 7 days, but it applies 120 days after the Ministry’s instructions: ask your ASL.',
                },
                {
                    q: 'What do I risk if I do not do it?',
                    a: 'You remain the registered keeper. National law (D.Lgs. 134/2022) provides €50–500 for not reporting changes under the SINAC rules; Regions have their own rules and penalties.',
                },
                {
                    q: 'Do cats need registering too?',
                    a: 'It depends on the Region: in Lazio registering cats is voluntary (unless for commercial purposes); in Tuscany a microchipped cat must be registered.',
                },
                {
                    q: 'How do I check the transfer was recorded?',
                    a: 'Ask the office that recorded it for confirmation. With “Ricerca Animale” on SINAC, where used, you can check that the microchip is in the registry.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'SINAC national companion animal registry (in Italian)',
                    ente: 'Italian Ministry of Health',
                    useWhen: 'Check the microchip registration in Regions that use SINAC',
                    beforeOpening: ['Microchip number'],
                },
            ],
            sources: [
                {
                    title: 'D.Lgs. 5 August 2022, n. 134, arts. 16 and 20 (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'SINAC, reporting changes and penalties',
                },
                {
                    title: 'Health Ministry Decree of 2 November 2023: I&R system and SINAC (in Italian)',
                    organization: 'Official Gazette',
                    usedFor: '7-day registration and when it applies',
                },
                {
                    title: 'National companion animal database (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Regions using it and search',
                },
                {
                    title: 'Companion animals: change of owner (in Italian)',
                    organization: 'Lazio Region',
                    usedFor: 'Transfer at the ASL; cats',
                },
                {
                    title: 'Companion animal registry (in Italian)',
                    organization: 'Tuscany Region',
                    usedFor: 'Report by the person giving the animal; microchipped cats',
                },
                {
                    title: 'Regional Law 27/2000, art. 11: giving away a dog (in Italian)',
                    organization: 'Emilia-Romagna Region',
                    usedFor: '15-day deadline to the town hall',
                },
                {
                    title: 'Dogs: SINAC registration (in Italian)',
                    organization: 'Friuli Venezia Giulia Region',
                    usedFor: 'Registration before transfer and 10 days',
                },
                {
                    title: 'Regional companion animal database (in Italian)',
                    organization: 'Lombardy Region',
                    usedFor: 'Checking a microchip with “Ricerca Animale”',
                },
                {
                    title: 'Criminal Code, art. 727: abandoning animals (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Penalties for abandonment',
                },
            ],
        },
    },
}
