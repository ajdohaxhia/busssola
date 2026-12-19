import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_33: EnglishModuleTranslation = {
    id: 'modulo-33-concorsi-pa',
    title: 'Public Competitions and the Civil Service',
    subtitle: 'inPA registration, applications, CV format and reading a call',
    description:
        'How to register on inPA, send a competition application, fill in the CV format required by the portal and read a public call before applying.',
    seoTitle: 'Public Competitions in Italy: inPA Guide',
    seoDescription:
        'How to register on inPA with SPID or CIE, apply for a public competition, complete the CV format and read requirements and deadlines in the call.',
    mainEntity: 'Dipartimento della Funzione Pubblica',
    topProcedures: ['Registering on inPA', 'Applying to a competition', 'Reading a public call'],
    lessons: {
        'registrarsi-inpa': {
            id: 'registrarsi-inpa',
            title: 'How to Register on inPA',
            seoTitle: 'inPA Registration: SPID, CIE or eIDAS',
            seoDescription:
                'How to register free of charge on inpa.gov.it with SPID, CIE, CNS or eIDAS, complete your profile and add a PEC address for public competitions.',
            audience: ['lavoratori', 'cittadini'],
            mainEntity: 'Dipartimento della Funzione Pubblica',
            summary:
                'The single recruitment portal is inpa.gov.it. Registration is free with SPID, CIE, CNS or eIDAS. You search and apply for public calls there.',
            steps: [
                'Open only https://www.inpa.gov.it/.',
                'Register with SPID, CIE, CNS or eIDAS: RIPAM and ministry calls list it as the only channel.',
                'Complete your profile and CV in the portal format (a substitutive declaration under DPR 445/2000, as the calls require).',
                'Activate a PEC address in your name if the call requires it on pain of exclusion.',
                'Competition communications arrive by publication on inPA, with the value of notification if the call says so.',
            ],
            commonErrors: ['Applying by PEC to the ministry and ignoring inPA', 'Incomplete profile at the time of sending'],
            dontDo: ['Do not pay for “inPA courses” that sell access to the portal: registration is free'],
            checklist: ['inPA account active', 'PEC ready', 'CV format completed'],
            faqs: [
                {
                    q: 'Do I need a Europass CV in PDF?',
                    a: 'In typical inPA calls you do not attach a PDF CV: you fill in the format. If a call exceptionally asks for attachments, only what is written in the call on inPA applies.',
                },
                {
                    q: 'Can I use eIDAS from abroad?',
                    a: 'The calls mention SPID, CIE, CNS or eIDAS. Check on the portal whether your eIDAS scheme is accepted.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'The inPA portal', beforeOpening: [] },
                { useWhen: 'Getting SPID if you do not have it', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'inPA portal',
                    organization: 'Funzione Pubblica',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
        'domanda-concorso-inpa': {
            id: 'domanda-concorso-inpa',
            title: 'How to Apply to a Competition on inPA',
            seoTitle: 'inPA Application: Send a Competition Request',
            seoDescription:
                'How to choose a public call, fill in the format, pay the entry fee if required and confirm the application before the deadline on inPA.',
            audience: ['lavoratori'],
            mainEntity: 'inPA',
            summary:
                'Choose the call, fill in the format, pay the fee if the call requires it, then press “Confirm and send”. Without the final send the application is not submitted. The data stays in “my applications”.',
            steps: [
                'Open the call on inPA and on the body’s website (for example giustizia.it for Ministry of Justice competitions).',
                'Sign in with SPID, CIE, CNS or eIDAS, choose the competition code, fill in every section. Anything you do not declare in the format does not exist for the call, and an attached PDF does not replace it.',
                'If an entry fee is required, pay it on the portal for each code; the calls warn that it is not refundable.',
                'Send with “Confirm and send” by 23:59 on the deadline (often the thirtieth day from publication, but only the call counts).',
                'Download the receipt and a copy of the application. Rankings are published on inPA.',
            ],
            commonErrors: ['Saving the draft and not sending it', 'One payment for several competition codes'],
            dontDo: ['Do not send the application from an internet café leaving SPID open'],
            checklist: ['Call read in full', 'PEC address in your name, if the call requires it', 'Fee paid if due', 'Sending receipt'],
            faqs: [
                {
                    q: 'Can I change the application after sending?',
                    a: 'It depends on the call. While you fill it in, the data stays in “my applications” until you send. After the deadline, as a rule, no.',
                },
                {
                    q: 'Is the fee always 10 euro?',
                    a: 'No. The amount is in each call. The 10 euro example concerns specific competitions, not all of them.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'Search calls and send the application', beforeOpening: [] },
                { useWhen: 'Competitions also published on the body’s website', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'inPA',
                    organization: 'Funzione Pubblica',
                    usedFor: 'Procedure and requirements on the official site',
                },
                {
                    title: 'Ministero della Giustizia',
                    organization: 'Ministero della Giustizia',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
        'curriculum-format-inpa': {
            id: 'curriculum-format-inpa',
            title: 'CV in the inPA Format (Not PDF)',
            seoTitle: 'inPA CV Format: Fill It In Before Applying',
            seoDescription:
                'The inPA CV is a substitutive declaration. Qualifications, preferences and reserves count only if declared in the format; a PDF you attach yourself usually does not.',
            audience: ['lavoratori'],
            mainEntity: 'inPA',
            summary:
                'The inPA CV counts as a substitutive declaration. Qualifications, preferences and reserves exist only if declared in the format. A PDF you attach yourself usually does not count.',
            steps: [
                'Fill in every section (qualifications, service, licences, preferences) with verifiable dates and bodies.',
                'Do not leave the fields on preference or reserve titles empty: the calls warn that anything not in the format cannot be detected otherwise.',
                'Match the data to diplomas and contracts: in a check, documents and DPR 445/2000 apply.',
                'Update the CV in your profile before every new application.',
            ],
            commonErrors: ['Attaching a Europass CV and leaving the format empty'],
            dontDo: ['Do not declare qualifications you do not hold: that is false certification in a public act'],
            checklist: [
                'Format complete',
                'Dates consistent with the documents',
                'Fill in every section (qualifications, service, licences, preferences) with verifiable dates and bodies.',
                'Do not leave the fields on preference or reserve titles empty: the calls warn that anything not in the format cannot be detected otherwise.',
                'Match the data to diplomas and contracts: in a check, documents and DPR 445/2000 apply.',
            ],
            faqs: [
                {
                    q: 'Can I copy the CV from LinkedIn?',
                    a: 'You can use it as a draft, but the legal value lies only in what you send on inPA.',
                },
                {
                    q: 'Do I need a digital signature on the CV?',
                    a: 'The authenticated send with SPID or CIE on the portal usually replaces the signed attachment. Follow the call.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'CV format in your personal area', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'inPA',
                    organization: 'Funzione Pubblica',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
        'leggere-bando-concorso': {
            id: 'leggere-bando-concorso',
            title: 'How to Read a Public Competition Call',
            seoTitle: 'How to Read a Public Competition Call',
            seoDescription:
                'Requirements, deadlines, tests, scores and fees are only in the call published on inPA and the body’s website. An FAQ from an old competition does not apply.',
            audience: ['lavoratori'],
            mainEntity: 'inPA',
            summary:
                'Requirements, deadlines, tests, scores and fees are only in the call published on inPA and on the body’s website. An FAQ from a previous competition does not apply to the next one.',
            steps: [
                'Download the call PDF from its detail page on inPA.',
                'Mark: deadlines, entry requirements, reserves, type of tests, score for qualifications, fee, PEC.',
                'Check where the test schedule and rankings will be published (usually inPA, with the value of notification).',
                'Appeals (TAR, extraordinary appeal to the Head of State) have legal deadlines quoted in the call: do not invent them.',
            ],
            commonErrors: ['Applying without the required qualification “because they will see”'],
            dontDo: ['Do not pay for mock tests that promise official questions before publication'],
            checklist: ['Call PDF saved', 'Deadline in the calendar', 'Requirements checked'],
            faqs: [
                {
                    q: 'Does a call posted on Facebook count?',
                    a: 'No. Only inPA and the body’s institutional website count.',
                },
                {
                    q: 'Can I apply to more than one code?',
                    a: 'If the call allows it, yes, often with a fee for each code.',
                },
            ],
            officialLinksV2: [{ useWhen: 'Calls and notices', beforeOpening: [] }],
            sources: [
                {
                    title: 'inPA',
                    organization: 'Funzione Pubblica',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
    },
}
