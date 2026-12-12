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
            title: 'Transferring Pet Ownership',
            seoTitle: 'Pet Ownership Transfer: Registry and Documents',
            seoDescription:
                'How a sale or gift is recorded in the veterinary registry, why a private contract is not enough and what happens with feral cat colonies.',
            audience: ['cittadini'],
            mainEntity: 'ASL / Ministero della Salute',
            summary:
                'The sale and the new owner are recorded in the registry. Without the update you stay responsible. The vet or ASL performs the procedure in SINAC or the BDN.',
            steps: [
                'Buyer and seller go to the vet or ASL with identity documents, following local instructions.',
                'The owner and the place where the animal is kept are updated in the national or regional system.',
                'A WhatsApp message or a private “contract” without registration is not enough.',
                'Ask for a copy or confirmation of the new registration.',
            ],
            commonErrors: ['Giving the dog away while it stays registered to the donor'],
            dontDo: ['Do not abandon the animal: it is a crime, and also a registry offence'],
            checklist: [
                'Registry updated',
                'New owner with identity document',
                'Buyer and seller go to the vet or ASL with identity documents, following local instructions.',
                'The owner and the place where the animal is kept are updated in the national or regional system.',
                'A WhatsApp message or a private “contract” without registration is not enough.',
            ],
            faqs: [
                {
                    q: 'Do I need a notary?',
                    a: 'No. You need the veterinary registry. Any private contract does not replace registration.',
                },
                {
                    q: 'What about feral cat colonies?',
                    a: 'The Ministry mentions colony and facility registries in SINAC. Management is up to the town and the ASL, not to a private citizen alone.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'I&R / companion animals framework',
                    useWhen: 'To read the rules before transferring the animal.',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'I&R system',
                    organization: 'Ministero della Salute',
                    usedFor: 'Ownership transfer rules',
                },
            ],
        },
    },
}
