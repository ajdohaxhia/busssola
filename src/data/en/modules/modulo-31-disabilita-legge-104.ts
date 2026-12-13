import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_31: EnglishModuleTranslation = {
    id: 'modulo-31-disabilita-legge-104',
    title: 'Disability and Law 104',
    subtitle: 'European Disability Card and INPS delegations for caregivers',
    description:
        'The European Disability Card (Disability Card) and INPS digital identity delegations for caregivers. The civil disability, law 104 and tax benefit lessons stay in Italian while their INPS pages return errors.',
    seoTitle: 'Disability: European Disability Card and INPS Delegations',
    seoDescription:
        'How to apply for the European Disability Card on the INPS website, what it proves, and how a caregiver gets a limited, revocable INPS delegation.',
    mainEntity: 'INPS',
    topProcedures: [
        'Applying for the European Disability Card',
        'INPS delegations for caregivers',
    ],
    italianOnlyLessons: {
        'invalidita-civile-domanda-inps': {
            id: 'invalidita-civile-domanda-inps',
            title: 'How to Apply for INPS Civil Disability',
            summary:
                'Currently available only in Italian while the INPS page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'Source https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.invalidita-civile.html returns HTTP 404.',
        },
        'legge-104-permessi-orientamento': {
            id: 'legge-104-permessi-orientamento',
            title: 'Law 104: Permits and Protections (Orientation)',
            summary:
                'Currently available only in Italian while the INPS page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'The lesson sources include https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.invalidita-civile.html, which returns HTTP 404.',
        },
        'agevolazioni-disabilita-orientamento': {
            id: 'agevolazioni-disabilita-orientamento',
            title: 'Disability Benefits: Where to Check Them',
            summary:
                'Currently available only in Italian while the INPS page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'The lesson sources include https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.invalidita-civile.html, which returns HTTP 404.',
        },
        'stato-domanda-invalidita': {
            id: 'stato-domanda-invalidita',
            title: 'How to Check the Status of a Disability Application',
            summary:
                'Currently available only in Italian while the INPS page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'The lesson sources include https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.invalidita-civile.html, which returns HTTP 404.',
        },
    },
    lessons: {
        'carta-europea-disabilita-2026': {
            id: 'carta-europea-disabilita-2026',
            title: 'European Disability Card: INPS Application',
            seoTitle: 'European Disability Card: How to Apply on INPS',
            seoDescription:
                'Who can request the Disability Card on the INPS website, which documents and photo you need, the 60-day deadline and how the QR code is checked.',
            audience: ['disabili', 'caregiver'],
            mainEntity: 'INPS',
            summary:
                'The CED (Disability Card) is requested online from INPS. It is valid for up to ten years and in any case while the condition lasts. The procedure must end within 60 days of the complete application.',
            steps: [
                'Read the INPS sheet “European Disability Card”: it covers medium or severe disability and non-self-sufficiency under Annex 3 of DPCM 159/2013.',
                'Apply with SPID level 2, CIE or CNS, or through the delegated associations ANMIC, ENS, UIC and ANFFAS.',
                'Upload the digital ID photo as the procedure requires. INPS checks your status in its archives; in some cases you must attach a disability document.',
                'Wait for the email or SMS updates. The card is produced by the Istituto Poligrafico and sent by post.',
                'Show it with an identity document: the QR code lets the other party verify it. It cannot be transferred.',
            ],
            commonErrors: [
                'Applying without a condition already recorded in the INPS archives',
                'Lending the card to a companion',
            ],
            dontDo: ['Do not pay websites that claim to “speed up” the Disability Card'],
            checklist: ['INPS sheet read', 'Photo uploaded', 'Protocol number saved'],
            faqs: [
                {
                    q: 'Do I need an ISEE?',
                    a: 'The INPS sheet sets no income requirement for issuing the card. The actual benefits depend on public and private agreements.',
                },
                {
                    q: 'Does it replace the disability report?',
                    a: 'Under the sheet, showing the card exempts you from other disability certificates towards participating providers. Keep the INPS reports anyway for other procedures.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'CED / Disability Card sheet',
                    useWhen: 'To read the requirements and start the application.',
                    beforeOpening: ['SPID, CIE or CNS', 'Digital ID photo'],
                },
                {
                    label: 'How to apply and approved associations',
                    useWhen: 'If you apply through an association, or need the step-by-step guide.',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'European Disability Card',
                    organization: 'INPS',
                    usedFor: 'Application procedure and requirements',
                },
                {
                    title: 'INPS — Disability and Disability Card',
                    organization: 'INPS',
                    usedFor: 'Application channels and approved associations',
                },
            ],
        },
        'caregiver-deleghe-inps-disabilita': {
            id: 'caregiver-deleghe-inps-disabilita',
            title: 'INPS Delegations for Caregivers',
            seoTitle: 'INPS Delegation for Caregivers: How It Works',
            seoDescription:
                'How a caregiver gets a limited INPS delegation instead of using someone else’s SPID, which services it covers and when to revoke it.',
            audience: ['caregiver', 'disabili', 'anziani'],
            mainEntity: 'INPS',
            summary:
                'You delegate the INPS digital identity; you do not share SPID PINs and passwords. A delegation has a scope and a duration, and must be revoked when it is no longer needed.',
            steps: [
                'Use the INPS delegation services (website or desk, following the Institute’s instructions).',
                'State the delegate, the scope (which services) and the duration.',
                'If the person cannot use SPID, check the permitted registration channels for the delegation (including associations for the CED).',
                'The delegate acts with their own credentials, within the limits of the delegation.',
                'Revoke it as soon as the need ends.',
            ],
            commonErrors: ['Sharing the SPID OTP “because it is family”'],
            dontDo: ['Do not leave unlimited delegations on a phone you do not control'],
            checklist: [
                'Delegation active and limited',
                'Revocation planned',
                'Use the INPS delegation services (website or desk, following the Institute’s instructions).',
                'State the delegate, the scope (which services) and the duration.',
                'If the person cannot use SPID, check the permitted registration channels for the delegation (including associations for the CED).',
            ],
            faqs: [
                {
                    q: 'Does the delegation work for the Revenue Agency?',
                    a: 'No. Each body has its own system (Revenue Agency, INPS, Region). The INPS delegation covers INPS services.',
                },
                {
                    q: 'Does a patronato replace the delegation?',
                    a: 'A patronato acts as an approved intermediary under its own rules. It is a different channel from a family delegation.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'INPS digital identity delegation',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Delegation services and desk',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'INPS',
                    organization: 'INPS',
                    usedFor: 'Delegation procedure and services',
                },
            ],
        },
    },
}
