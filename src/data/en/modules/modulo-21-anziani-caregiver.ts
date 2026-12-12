import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_21: EnglishModuleTranslation = {
    id: 'modulo-21-anziani-caregiver',
    title: 'Older Adults and Caregivers',
    subtitle: 'Digital identity, health records and social services',
    description:
        'Tools and protections for people caring for older relatives: SPID and CIE, health records and repeat prescriptions, document archives, social services and the INPS pension slip.',
    seoTitle: 'Older Adults and Caregivers: Digital Identity and Services',
    seoDescription:
        'How to get SPID or CIE for an older parent, manage medicines and health records, organise documents and ask the town for social services.',
    mainEntity: 'INPS / Ministero della Salute',
    topProcedures: [
        'SPID and CIE for an older parent',
        'Reading the INPS pension slip',
        'Medicines and the electronic health record',
        'Organising documents for a frail relative',
        'Town social services and helplines',
    ],
    italianOnlyLessons: {
        'delega-digitale': {
            id: 'delega-digitale',
            title: 'Digital Delegation',
            summary:
                'Currently available only in Italian while the INPS page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'Source https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.55214.delega-dell-identit-digitale.html returns HTTP 404.',
        },
        'invalidita-civile-base': {
            id: 'invalidita-civile-base',
            title: 'Civil Disability: Basic Claim',
            summary:
                'Currently available only in Italian while the INPS page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'Source https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.50022.invalidit-civile.html returns HTTP 404.',
        },
        'accompagnamento-orientamento': {
            id: 'accompagnamento-orientamento',
            title: 'Attendance Allowance: Orientation',
            summary:
                'Currently available only in Italian while the INPS page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'Source https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.50021.indennit-di-accompagnamento.html returns HTTP 404.',
        },
        'legge-104-orientamento': {
            id: 'legge-104-orientamento',
            title: 'Law 104: Orientation',
            summary:
                'Currently available only in Italian while the INPS page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'Source https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.49964.permessi-legge-104.html returns HTTP 404.',
        },
        'truffe-anziani-protezione': {
            id: 'truffe-anziani-protezione',
            title: 'Scams Against Older Adults',
            summary:
                'Currently available only in Italian while the Polizia di Stato page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'Source https://www.poliziadistato.it/articolo/16574f9d2a632a6111116632 returns HTTP 404.',
        },
    },
    lessons: {
        'spid-cie-anziani': {
            id: 'spid-cie-anziani',
            title: 'SPID and CIE for an Older Parent',
            seoTitle: 'SPID and CIE for an Older Parent: How to Help',
            seoDescription:
                'How to help an older relative get the digital identity needed for INPS and health services: dedicated email, identification and app setup.',
            audience: ['caregiver', 'anziani'],
            mainEntity: 'AgID',
            summary:
                'How to help an older person obtain the digital identity needed for INPS and health services.',
            synthesis:
                'Digital identity (SPID or CIE) is required to access public administration services. For a non-technical older person, the caregiver can provide operational support for creating and managing the credentials, while the identity stays the older person’s own.',
            prerequisites: ['The older person’s smartphone (or one with a dedicated SIM)', 'Valid identity document', 'Email address'],
            whenToDo:
                'When the older person needs to check their pension slip or access their health record.',
            doNow: [
                'Choose an Identity Provider (for example Poste Italiane) that offers in-person identification where possible.',
                'Create a dedicated email account for the older person if they do not have one.',
                'Register online using the older person’s details.',
                'Go with the older person to the identification step (at the post office or by webcam).',
                'Set up the app (PosteID or LepidaID) on the older person’s smartphone and explain how to authorise access.',
            ],
            steps: [
                'Choose an Identity Provider (for example Poste Italiane) that offers in-person identification where possible.',
                'Create a dedicated email account for the older person if they do not have one.',
                'Register online using the older person’s details.',
                'Go with the older person to the identification step (at the post office or by webcam).',
                'Set up the app (PosteID or LepidaID) on the older person’s smartphone and explain how to authorise access.',
            ],
            dontDo: [
                'Do not use YOUR email or YOUR phone number for another person’s SPID: each identity needs unique contact details.',
                'Do not write the password on notes stuck to the wall or near the computer.',
                'Do not take the older person’s place during identification: they must be present and consent.',
            ],
            commonErrors: [
                'Forgetting the credentials shortly after creating them.',
                'Entering the document details wrongly (expiry date, number).',
                'Not updating the app, so it fails when it is needed.',
            ],
            askHelpWhen: [
                'If the older person has motor or cognitive difficulties that prevent standard identification.',
                'If the SPID gets locked after too many wrong attempts.',
            ],
            whoCanHelp: [
                'Post offices',
                'Town hall digital desks',
                'Digital facilitators (for example Roma Facile points)',
            ],
            whereToDo: 'Online and at accredited physical desks.',
            timeToComplete: '30 minutes to register, 15 for identification.',
            practicalDisclaimer: 'Remember that SPID is personal and cannot be transferred by law.',
            checklist: [
                'Identity document and health card ready',
                'Dedicated email created',
                'Dedicated phone number ready',
                'Identification completed',
                'App configured and tested',
            ],
            faqs: [
                {
                    q: '“SPID and CIE for an Older Parent”: when is it needed?',
                    a: 'When the older person needs to check their pension slip or access their health record.',
                },
                {
                    q: '“SPID and CIE for an Older Parent”: where do I do it?',
                    a: 'Online and at accredited physical desks.',
                },
                {
                    q: '“SPID and CIE for an Older Parent”: how long does it take?',
                    a: 'Approximate time: 30 minutes to register, 15 for identification.',
                },
                {
                    q: '“SPID and CIE for an Older Parent”: what is the commonest mistake to avoid?',
                    a: 'Forgetting the credentials shortly after creating them.',
                },
            ],
            sources: [
                {
                    title: 'SPID for citizens',
                    organization: 'AgID',
                    usedFor: 'Issue procedures and identity providers',
                },
                {
                    title: 'Digital identity guide for older people',
                    organization: 'FNP CISL',
                    usedFor: 'Practical advice for older people',
                },
            ],
        },
        'amministratore-sostegno-orientamento': {
            id: 'amministratore-sostegno-orientamento',
            title: 'Amministratore di Sostegno (Legal Support Administrator)',
            seoTitle: 'Amministratore di Sostegno: How It Works',
            seoDescription:
                'How a court-appointed administrator supports an adult who can no longer manage money, contracts or health decisions, and what the role requires.',
            audience: ['caregiver', 'famiglie'],
            mainEntity: 'Tribunale',
            summary:
                'How to protect a person who is no longer independent in legal and financial decisions.',
            synthesis:
                'The Amministratore di Sostegno (AdS) is appointed by the guardianship judge to assist or replace a person who, because of illness or impairment, cannot look after their own interests. It is a less rigid tool than interdiction.',
            prerequisites: ['The relative’s frailty or incapacity', 'Medical certification of the condition'],
            whenToDo:
                'When the older person can no longer manage their bank account, sign contracts or take informed health decisions.',
            doNow: [
                'File a petition with the guardianship judge at the court of the relative’s place of residence.',
                'Close relatives can file the petition without a lawyer.',
                'State in the petition the reasons and the acts for which assistance is needed.',
                'Attend the hearing where the judge meets the person concerned (at home if necessary).',
                'After swearing in, the AdS must file a yearly report of activities and expenses with the court.',
            ],
            steps: [
                'File a petition with the guardianship judge at the court of the relative’s place of residence.',
                'Close relatives can file the petition without a lawyer.',
                'State in the petition the reasons and the acts for which assistance is needed.',
                'Attend the hearing where the judge meets the person concerned (at home if necessary).',
                'After swearing in, the AdS must file a yearly report of activities and expenses with the court.',
            ],
            dontDo: [
                'Do not use the person’s money for the administrator’s personal expenses: every expense must serve the beneficiary.',
                'Do not carry out “extraordinary administration” acts (for example selling a house) without the judge’s written authorisation.',
                'Do not think the AdS removes all rights: the person keeps capacity for everyday acts not listed in the decree.',
            ],
            commonErrors: [
                'Forgetting to attach the medical documents to the petition.',
                'Not keeping receipts and invoices for the yearly report.',
                'Acting on impulse without consulting the appointment decree.',
            ],
            askHelpWhen: [
                'If there are conflicts between siblings or relatives about who should be the administrator.',
                'If managing the estate becomes very complex (for example inheritance or debts).',
            ],
            whoCanHelp: [
                'Guardianship judge’s office (voluntary jurisdiction)',
                'Town social services',
                'Organisations defending older people’s rights',
            ],
            whereToDo: 'Court (voluntary jurisdiction office).',
            timeToComplete: '30-60 minutes for the petition, 3-6 months for the appointment.',
            practicalDisclaimer:
                'The role is usually unpaid, apart from reimbursement of documented expenses or a fair allowance set by the judge.',
            checklist: [
                'Petition completed',
                'Medical certificates attached',
                'Hearing scheduled',
                'Appointment decree received',
                'Yearly report noted',
            ],
            faqs: [
                {
                    q: '“Amministratore di Sostegno (Legal Support Administrator)”: when is it needed?',
                    a: 'When the older person can no longer manage their bank account, sign contracts or take informed health decisions.',
                },
                {
                    q: '“Amministratore di Sostegno (Legal Support Administrator)”: where do I do it?',
                    a: 'Court (voluntary jurisdiction office).',
                },
                {
                    q: '“Amministratore di Sostegno (Legal Support Administrator)”: how long does it take?',
                    a: 'Approximate time: 30-60 minutes for the petition, 3-6 months for the appointment.',
                },
                {
                    q: '“Amministratore di Sostegno (Legal Support Administrator)”: what is the commonest mistake to avoid?',
                    a: 'Forgetting to attach the medical documents to the petition.',
                },
            ],
            sources: [
                {
                    title: 'Amministratore di Sostegno',
                    organization: 'Ministero della Giustizia',
                    usedFor: 'Legal information and forms',
                },
            ],
        },
        'farmaci-fascicolo-sanitario': {
            id: 'farmaci-fascicolo-sanitario',
            title: 'Medicines and the Health Record',
            seoTitle: 'Medicines and Electronic Health Record: A Caregiver Guide',
            seoDescription:
                'How to read electronic prescriptions, show the barcode at the pharmacy, download test results and turn on alerts in the regional health record.',
            audience: ['caregiver', 'anziani'],
            mainEntity: 'Regione',
            summary:
                'How to manage electronic prescriptions, read test results and monitor therapies online.',
            synthesis:
                'The Electronic Health Record (FSE) collects the patient’s whole clinical history. For an older person, the caregiver can access it (with a delegation) to download prescriptions, book visits and check test results without leaving home.',
            prerequisites: ['Health record delegation activated', 'Caregiver’s SPID or CIE'],
            whenToDo:
                'After a medical visit, or when you need a repeat prescription for long-term medicines.',
            doNow: [
                'Log in to your Region’s FSE portal.',
                'Check the “Prescriptions” section for the NRE (electronic prescription number).',
                'Show the prescription barcode at the pharmacy directly from the smartphone.',
                'Open the “Results” section to download test results as PDF files.',
                'Turn on SMS or email alerts so you know when a new document is uploaded.',
            ],
            steps: [
                'Log in to your Region’s FSE portal.',
                'Check the “Prescriptions” section for the NRE (electronic prescription number).',
                'Show the prescription barcode at the pharmacy directly from the smartphone.',
                'Open the “Results” section to download test results as PDF files.',
                'Turn on SMS or email alerts so you know when a new document is uploaded.',
            ],
            dontDo: [
                'Do not forget that some medicines (for example narcotics or special therapies) still need the red or white paper prescription.',
                'Do not ignore the consent to consultation: without it, emergency doctors cannot see the clinical history in an emergency.',
            ],
            commonErrors: [
                'Looking for results from private facilities without an agreement (they often do not upload data to the FSE).',
                'Confusing the national FSE with the regional one (you must use the one for your Region of residence).',
                'Not updating the phone number for alerts.',
            ],
            askHelpWhen: [
                'If the delegation does not appear active although you completed the procedure.',
                'If important results from public facilities are missing.',
            ],
            whoCanHelp: [
                'The ASL choice-and-revocation office',
                'The general practitioner',
                'Technical support of the regional portal',
            ],
            whereToDo:
                'Online on the regional health portal or its app (for example Salute Lazio, Fascicolo Sanitario Lombardia).',
            timeToComplete: '10 minutes.',
            practicalDisclaimer:
                'The FSE is a free right of every citizen assisted by the National Health Service.',
            checklist: [
                'Regional portal accessed',
                'Consent to consultation given',
                'Caregiver delegation checked',
                'Electronic prescription found',
                'Result alerts turned on',
            ],
            faqs: [
                {
                    q: '“Medicines and the Health Record”: when is it needed?',
                    a: 'After a medical visit, or when you need a repeat prescription for long-term medicines.',
                },
                {
                    q: '“Medicines and the Health Record”: where do I do it?',
                    a: 'Online on the regional health portal or its app (for example Salute Lazio, Fascicolo Sanitario Lombardia).',
                },
                {
                    q: '“Medicines and the Health Record”: how long does it take?',
                    a: 'Approximate time: 10 minutes.',
                },
                {
                    q: '“Medicines and the Health Record”: what is the commonest mistake to avoid?',
                    a: 'Looking for results from private facilities without an agreement (they often do not upload data to the FSE).',
                },
            ],
            sources: [
                {
                    title: 'Electronic Health Record',
                    organization: 'Ministero della Salute',
                    usedFor: 'General information and regional links',
                },
            ],
        },
        'organizzare-documenti-familiare': {
            id: 'organizzare-documenti-familiare',
            title: 'Organising Documents for a Frail Relative',
            seoTitle: 'Organising Documents for a Frail Relative: A Simple System',
            seoDescription:
                'A practical archive split into health, administration and legal sections, with a wallet emergency card, a shared calendar and a list of useful contacts.',
            audience: ['caregiver'],
            mainEntity: 'Comune / ASL',
            summary:
                'Practical advice to build an orderly archive of medical, legal and administrative documents.',
            synthesis:
                'Caring for an older relative produces a huge amount of paper and digital data. Organising it logically saves time in emergencies and avoids missing important deadlines for benefits or protections.',
            prerequisites: ['Physical folders or secure cloud storage'],
            whenToDo: 'As soon as the care path starts, or in a calm moment.',
            doNow: [
                'Create three main sections: Health (results, exemptions), Administration (pension, utilities, taxes), Legal (identity documents, delegations, AdS).',
                'Digitise the most important documents (for example disability reports) and upload them to protected cloud storage.',
                'Prepare an “Emergency Card” with conditions, allergies and medicines, to keep in the older person’s wallet at all times.',
                'Mark every deadline in a shared calendar (document renewals, visits, car tax, benefit deadlines).',
                'Make a list of useful contacts (doctor, pharmacy, emergency numbers) to hang at home.',
            ],
            steps: [
                'Create three main sections: Health (results, exemptions), Administration (pension, utilities, taxes), Legal (identity documents, delegations, AdS).',
                'Digitise the most important documents (for example disability reports) and upload them to protected cloud storage.',
                'Prepare an “Emergency Card” with conditions, allergies and medicines, to keep in the older person’s wallet at all times.',
                'Mark every deadline in a shared calendar (document renewals, visits, car tax, benefit deadlines).',
                'Make a list of useful contacts (doctor, pharmacy, emergency numbers) to hang at home.',
            ],
            dontDo: [
                'Do not keep digital copies only: some offices still ask for the originals (especially old paper reports).',
                'Do not share passwords or sensitive documents in unsafe WhatsApp groups.',
                'Do not throw documents away without checking the retention periods.',
            ],
            commonErrors: [
                'Forgetting where the original disability report is (it is essential for every procedure).',
                'Not updating the medicine list after a change of therapy.',
                'Keeping documents in damp or hard-to-reach places.',
            ],
            askHelpWhen: [
                'If the volume of documents becomes unmanageable.',
                'If you need to rebuild the contribution history for the pension.',
            ],
            whoCanHelp: [
                'Caregiver associations',
                'Home care services',
                'Patronati (for the social security part)',
            ],
            whereToDo: 'At home, in a corner set aside as the family office.',
            timeToComplete: '2-3 hours for the initial setup.',
            practicalDisclaimer:
                'An orderly archive sharply reduces caregiver stress at critical moments.',
            checklist: [
                'Folders by topic created',
                'Emergency card completed',
                'Disability reports digitised',
                'Deadline calendar active',
                'Useful numbers hung in the kitchen',
            ],
            faqs: [
                {
                    q: '“Organising Documents for a Frail Relative”: when is it needed?',
                    a: 'As soon as the care path starts, or in a calm moment.',
                },
                {
                    q: '“Organising Documents for a Frail Relative”: where do I do it?',
                    a: 'At home, in a corner set aside as the family office.',
                },
                {
                    q: '“Organising Documents for a Frail Relative”: how long does it take?',
                    a: 'Approximate time: 2-3 hours for the initial setup.',
                },
                {
                    q: '“Organising Documents for a Frail Relative”: what is the commonest mistake to avoid?',
                    a: 'Forgetting where the original disability report is (it is essential for every procedure).',
                },
            ],
            sources: [
                {
                    title: 'Guide for family caregivers',
                    organization: 'Ministero della Salute',
                    usedFor: 'Organisational suggestions',
                },
            ],
        },
        'servizi-sociali-comunali-anziani': {
            id: 'servizi-sociali-comunali-anziani',
            title: 'Useful Numbers and Town Social Services',
            seoTitle: 'Town Social Services for Older Adults: What to Ask For',
            seoDescription:
                'How to contact the social worker, the single access point and the services a town can offer: home care, meal delivery, transport and telecare.',
            audience: ['caregiver', 'anziani'],
            mainEntity: 'Comune',
            summary: 'Which help you can ask your town for, and how to contact the social workers.',
            synthesis:
                'Town social services offer practical support to older people: home care (SAD), meal delivery, social transport and telecare. Access usually starts with an interview with the local social worker.',
            prerequisites: ['Residence in the town', 'Ordinary ISEE (often required for fees)'],
            whenToDo:
                'When the older person lives alone and needs help with cleaning, meals or transport to medical visits.',
            doNow: [
                'Find the “Social Services” or “Social Policies” section on your town’s website.',
                'Find the number of the PUA (single access point) or the social secretariat.',
                'Book an introductory interview with the social worker for your neighbourhood.',
                'Ask about regional “Caregiver Contribution” or “Caregiver Bonus” calls.',
                'Activate telecare (the pendant button to call for help after a fall).',
            ],
            steps: [
                'Find the “Social Services” or “Social Policies” section on your town’s website.',
                'Find the number of the PUA (single access point) or the social secretariat.',
                'Book an introductory interview with the social worker for your neighbourhood.',
                'Ask about regional “Caregiver Contribution” or “Caregiver Bonus” calls.',
                'Activate telecare (the pendant button to call for help after a fall).',
            ],
            dontDo: [
                'Do not be ashamed to ask for help: social services are a right and a community resource.',
                'Do not wait for an absolute emergency: waiting lists for home care can be long.',
            ],
            commonErrors: [
                'Thinking services are only for people in extreme poverty (many are open to all, with fees based on ISEE).',
                'Not knowing that a “Social Emergency Service” exists for emergencies outside office hours.',
            ],
            askHelpWhen: [
                'If the older person is at risk of social isolation.',
                'If the caregiver is close to burnout and needs relief.',
            ],
            whoCanHelp: [
                'The town social worker',
                'PUA (single access point) at the ASL',
                'Older people’s centres',
            ],
            whereToDo: 'Town hall or local social services desk.',
            timeToComplete: '15 minutes to find the contacts, 1 hour for the interview.',
            practicalDisclaimer: 'Each town has its own rules and different types of service.',
            checklist: [
                'Social worker’s number found',
                'Updated ISEE ready',
                'SAD service checked',
                'Telecare information requested',
                'Canteen or home meal service checked',
            ],
            faqs: [
                {
                    q: '“Useful Numbers and Town Social Services”: when is it needed?',
                    a: 'When the older person lives alone and needs help with cleaning, meals or transport to medical visits.',
                },
                {
                    q: '“Useful Numbers and Town Social Services”: where do I do it?',
                    a: 'Town hall or local social services desk.',
                },
                {
                    q: '“Useful Numbers and Town Social Services”: how long does it take?',
                    a: 'Approximate time: 15 minutes to find the contacts, 1 hour for the interview.',
                },
                {
                    q: '“Useful Numbers and Town Social Services”: what is the commonest mistake to avoid?',
                    a: 'Thinking services are only for people in extreme poverty (many are open to all, with fees based on ISEE).',
                },
            ],
            sources: [
                {
                    title: 'Social services for older people',
                    organization: 'Ministero del Lavoro e delle Politiche Sociali',
                    usedFor: 'National framework of social services',
                },
            ],
        },
        'cedolino-pensione-inps-anziani': {
            id: 'cedolino-pensione-inps-anziani',
            title: 'How to Read the INPS Pension Slip',
            seoTitle: 'How to Read the INPS Pension Slip',
            seoDescription:
                'Where to find the monthly pension slip, how to check the credited amount and the IBAN, and why you must never dictate an SPID PIN to a caller.',
            audience: ['anziani', 'caregiver'],
            mainEntity: 'INPS',
            summary:
                'The monthly pension slip and the “change payment details” services are in the social security file. Never give your IBAN to someone who pretends to be INPS on the phone.',
            steps: [
                'Open the social security file or the INPS Mobile app with SPID or CIE, or use an INPS delegation.',
                'Open the pension slip and compare the credited amount with the IBAN.',
                'To change the payment details, use only the INPS service in the file, never a link received by SMS.',
                'The yearly CU for the 730 tax return is available from INPS or the Revenue Agency tax drawer.',
            ],
            commonErrors: ['Confusing the pension slip with the Certificazione Unica'],
            dontDo: ['Do not dictate your SPID PIN to an “INPS operator” who calls your mobile'],
            checklist: [
                'Slip opened from the official site or app',
                'IBAN checked',
                'Open the social security file or the INPS Mobile app with SPID or CIE, or use an INPS delegation.',
                'Open the pension slip and compare the credited amount with the IBAN.',
                'To change the payment details, use only the INPS service in the file, never a link received by SMS.',
            ],
            faqs: [
                {
                    q: 'Can the caregiver see it?',
                    a: 'Yes, with an INPS delegation, not with your credentials.',
                },
                {
                    q: 'Is it needed for the 730?',
                    a: 'The tax return needs the CU, not just the pension slip. The 730/2026 calendar is on the Revenue Agency website.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Pension slip and credited amount',
                    beforeOpening: ['SPID, CIE or an INPS delegation'],
                },
                {
                    useWhen: 'If a family member manages it for you',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Citizens’ social security file',
                    organization: 'INPS',
                    usedFor: 'Pension slip and pensioner services',
                },
            ],
        },
    },
}
