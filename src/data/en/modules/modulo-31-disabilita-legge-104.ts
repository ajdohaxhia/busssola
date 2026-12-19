import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_31: EnglishModuleTranslation = {
    id: 'modulo-31-disabilita-legge-104',
    title: 'Disability and Law 104',
    subtitle: 'European Disability Card, civil disability, Law 104 permits and INPS delegations',
    description:
        'The European Disability Card (CED), INPS digital delegations for caregivers, the civil disability application, Law 104 permits, where to check disability benefits and how to track an application.',
    seoTitle: 'Disability in Italy: CED, Civil Disability & Law 104',
    seoDescription:
        'How to apply for the European Disability Card and INPS civil disability, what Law 104 permits require, where disability benefits are checked and how to track your application.',
    mainEntity: 'INPS',
    topProcedures: [
        'Applying for the European Disability Card',
        'INPS delegations for caregivers',
        'Applying for INPS civil disability',
        'Law 104 permits and protections',
        'Where to check disability benefits',
        'Checking the status of a disability application',
    ],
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
        'invalidita-civile-domanda-inps': {
            id: 'invalidita-civile-domanda-inps',
            title: 'How to Apply for INPS Civil Disability',
            audience: ['disabili', 'caregiver', 'cittadini'],
            mainEntity: 'INPS',
            summary:
                'Until 31 December 2026, in provinces outside the pilot scheme, the introductory certificate must be paired with the INPS online application. From 1 January 2027 the new certificate sent by the doctor is enough. The health assessment follows. This is not an emergency procedure.',
            whatToPrepare: [
                'The receipt for the introductory medical certificate with the certificate number: ask your doctor for it',
                'SPID or CIE if you submit the application yourself; an INPS delegation if a family member submits it for you',
                'Recent clinical documents, including up-to-date specialist reports, to take to the examination',
            ],
            steps: [
                'The authorised doctor fills in and sends the introductory medical certificate to INPS.',
                'If you live in a province outside the pilot scheme and the certificate was drawn up under the old rules, submit the administrative application by 31 December 2026, including through a patronato or an approved association. After that date the certificate can no longer be used.',
                'From 1 January 2027 the new introductory medical certificate transmitted online starts the basic assessment procedure by itself: a separate application is no longer required. Exception from age 70: if the doctor certifies a chronic illness and a progressive, age-related loss of independence, the application is still needed within 90 days.',
                'Keep the protocol number and the dates of the visit or assessment on the documents, as the Institute communicates.',
                'Read the report when it arrives: benefits and protections depend on it. Appeals have the deadlines stated in the measure and on the sheet.',
                'If there is a life-threatening emergency call 112: this application does not replace health emergencies.',
            ],
            commonErrors: [
                'Submitting the application without the introductory certificate',
                'Confusing civil disability, handicap (104) and INAIL work disability',
            ],
            dontDo: [
                'Do not pay unauthorised intermediaries who promise “guaranteed reports”',
            ],
            checklist: [
                'Introductory certificate sent by the doctor',
                'INPS application filed by 31 December 2026 (old certificate)',
                'Clinical documentation attached if required',
            ],
            askHelpWhen: [
                'If the person cannot be transported to the examination: a home visit can be requested. Ask the doctor or a patronato for help.',
            ],
            faqs: [
                {
                    q: 'Are disability and law 104 the same thing?',
                    a: 'No. Civil disability concerns the economic benefits and allowances linked to the report. Law 104 (handicap) is a separate assessment, often requested together with it. Follow the items in the INPS service.',
                },
                {
                    q: 'How long does it take?',
                    a: 'Times depend on the committee and the area. Check the status of your application on the INPS services; Busssola does not set days that are not written on the sheet.',
                },
                {
                    q: 'I have an old certificate: by when must I submit the application?',
                    a: 'In provinces outside the pilot scheme, certificates drawn up under the rules in force until 31 December 2026 must be paired with the administrative application by 31 December 2026, even if the 90 days expire later. Otherwise the certificate can no longer be used (INPS Message No. 4115 of 9 December 2026).',
                },
                {
                    q: 'What changes from 1 January 2027?',
                    a: 'The new basic assessment procedure starts throughout Italy with the new introductory medical certificate transmitted online to INPS. A separate administrative application is no longer required, except for some people aged 70 or over: ask your doctor. The certificate starts the assessments for civil disability, blindness, deafness, Law 104/1992 and Law 68/1999 (targeted employment) together.',
                },
                {
                    q: 'How do I know whether my province has already moved to the reform?',
                    a: 'This matters until 31 December 2026: check the list of pilot provinces published by INPS. Milan, Rome and Turin, for example, are already in it: there the procedure starts from the new certificate, without a separate application. Naples and Bari are not: there old certificates must be paired with the application by 31 December 2026. From 1 January 2027 the reform applies throughout Italy.',
                },
                {
                    q: 'I already have a report or applied in 2026: does anything change?',
                    a: 'No. Benefits already granted are not called into question. Applications submitted by 31 December 2026 follow the rules in force before the reform.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'INPS civil disability sheet',
                    beforeOpening: [],
                },
                {
                    useWhen: 'INPS Message No. 4115/2026 (PDF)',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Patronati for the application',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Civil disability (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official website',
                },
                {
                    title: 'INPS Message No. 4115 of 9 December 2026 — Disability reform (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official website',
                },
                {
                    title: 'Disability reform: list of provinces already covered (in Italian)',
                    organization: 'INPS',
                    usedFor: 'To check whether your province has already moved to the reform',
                },
            ],
        },
        'legge-104-permessi-orientamento': {
            id: 'legge-104-permessi-orientamento',
            title: 'Law 104: Permits and Protections (Orientation)',
            audience: ['disabili', 'caregiver', 'lavoratori'],
            mainEntity: 'INPS',
            summary:
                'Permits and extraordinary leave for severe handicap are requested from INPS after the report. Requirements, days and beneficiaries are on the INPS sheet: do not copy them from hearsay.',
            steps: [
                'Check that the report recognises the handicap situation (Art. 3 of Law 104/1992) and, where relevant, its severe nature.',
                'Open the INPS services for Law 104 permits and, if it applies to you, extraordinary leave.',
                'The worker submits the online application; the employer has its own duties. Public and private sectors may differ in detail: read the sheet.',
                'Update the application if the cohabiting person, workplace or report changes.',
                'For tax benefits (vehicles, deductions) go to the AdE sheets, not the INPS benefit service.',
            ],
            commonErrors: [
                'Using permits before INPS authorisation',
                'Combining incompatible protections without reading the sheet',
            ],
            dontDo: [
                'Do not transfer your permits to a family member who is not entitled',
                'Do not use the permits for purposes other than caring for your family member: abuse can lead to dismissal for just cause',
            ],
            checklist: [
                'Law 104 report read',
                'INPS application submitted',
                'Employer informed as instructed',
            ],
            askHelpWhen: ['If your employer obstructs the use of the permits'],
            whoCanHelp: [
                'HR / personnel office',
                'Patronati',
                'Associations protecting the rights of people with disabilities',
            ],
            faqs: [
                {
                    q: 'How many days am I entitled to?',
                    a: 'Someone caring for a family member with a severe handicap normally gets 3 days of paid leave a month. Since 2022 several family members can take turns for the same person, but the total remains 3 days a month. Extraordinary leave can last up to 2 years. The figure is on the INPS Law 104 permits sheet, with distinctions for the disabled worker and the family member. Check the current year there.',
                },
                {
                    q: 'Is the ISEE required?',
                    a: 'Law 104 permits are not an ISEE benefit. Other benefits are: do not mix them up.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Assessments and related benefits',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Search for Law 104 permits and extraordinary leave',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Civil disability and related assessments (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official website',
                },
                {
                    title: 'INPS Home (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official website',
                },
                {
                    title: 'Law 104 permits (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Guide to work permits.',
                },
            ],
        },
        'agevolazioni-disabilita-orientamento': {
            id: 'agevolazioni-disabilita-orientamento',
            title: 'Disability Benefits: Where to Check Them',
            audience: ['disabili', 'famiglie', 'caregiver'],
            mainEntity: 'INPS / Ade / Comune',
            summary:
                'INPS benefits, AdE deductions, municipal transport and the CED have different rules. Each benefit is read on the sheet of the body that provides it.',
            steps: [
                'INPS: disability, allowances, Law 104, CED — the Institute’s sheets.',
                'Agenzia delle Entrate: deductions, reduced VAT, vehicles: look for the updated AdE sheets, without copying caps from commercial websites.',
                'Region/ASL: aids, rehabilitation, ticket exemptions. The FSE and the regional CUP are the channels.',
                'Comune: disabled parking permits, transport, local contributions. Municipal regulations.',
                'There is no single “disability bonus”: if a call requires an ISEE, use the official 2026 DSU.',
            ],
            commonErrors: ['Confusing ticket exemption with civil disability'],
            dontDo: ['Do not send health data to non-institutional chats'],
            checklist: [
                'Providing body identified',
                'Official sheet opened',
                'INPS: disability, allowances, Law 104, CED — the Institute’s sheets.',
                'Agenzia delle Entrate: deductions, reduced VAT, vehicles: look for the updated AdE sheets, without copying caps from commercial websites.',
                'Region/ASL: aids, rehabilitation, ticket exemptions. The FSE and the regional CUP are the channels.',
            ],
            faqs: [
                {
                    q: 'Does the CED give automatic discounts everywhere?',
                    a: 'No. INPS explains that the benefits come from agreements. Ask the business whether it is a participating provider and use the QR code.',
                },
                {
                    q: 'Is the paper report always required?',
                    a: 'For the CED, with participating providers, showing the card can exempt you from other certificates. For INPS and AdE the report is still required.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'What the CED certifies',
                    beforeOpening: [],
                },
                {
                    useWhen: 'INPS benefits',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Tax benefits to check on the AdE website',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'European Disability Card (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official website',
                },
                {
                    title: 'Civil disability (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official website',
                },
            ],
        },
        'stato-domanda-invalidita': {
            id: 'stato-domanda-invalidita',
            title: 'How to Check the Status of a Disability Application',
            audience: ['disabili', 'caregiver'],
            mainEntity: 'INPS',
            summary:
                'Protocol number, Fascicolo previdenziale and «Stato di una pratica» on the INPS website. Do not call unofficial numbers that ask for report data.',
            steps: [
                'Log in to the INPS services with SPID/CIE or with the delegation.',
                'Open the status of the disability/handicap application and the Fascicolo (personal file).',
                'Note any requests for additional documents and their deadlines.',
                'If the case has been stalled beyond what the communications indicate, contact the 803 164 / 06 164 164 Contact Centre or a patronato.',
            ],
            commonErrors: ['Losing the PEC/email address that INPS writes to'],
            dontDo: [
                'Do not forward the report to strangers who claim to “unblock” the committee',
            ],
            checklist: [
                'Protocol number to hand',
                'PEC/email address checked',
                'Log in to the INPS services with SPID/CIE or with the delegation.',
                'Open the status of the disability/handicap application and the Fascicolo (personal file).',
                'Note any requests for additional documents and their deadlines.',
            ],
            faqs: [
                {
                    q: 'Can I see the report online?',
                    a: 'When it is available, INPS publishes it in the citizen services. If it does not appear, contact a patronato or the local office.',
                },
                {
                    q: 'Is the CED visible in the same case?',
                    a: 'It is a separate application. Check the CED service and the shipping notifications.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Personal file and applications',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Disability sheet',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Fascicolo previdenziale (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official website',
                },
                {
                    title: 'Civil disability (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official website',
                },
            ],
        },
    },
}
