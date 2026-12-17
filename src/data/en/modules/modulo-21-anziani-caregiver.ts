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
        'delega-digitale': {
            id: 'delega-digitale',
            title: 'Digital delegation',
            seoTitle: 'Digital delegation for INPS and Agenzia delle Entrate: helping a relative',
            seoDescription:
                'How a caregiver can legally manage an older relative’s INPS and tax services with their own SPID or CIE through the official digital identity delegation.',
            audience: ['caregiver', 'anziani'],
            mainEntity: 'INPS',
            summary:
                'Legally managing online services on behalf of a family member through the “digital identity delegation”.',
            synthesis:
                'Digital delegation lets a caregiver access public administration portals (INPS, Agenzia delle Entrate) using their OWN SPID or CIE on behalf of the family member who grants it. It is the correct legal tool for someone who cannot use technology.',
            prerequisites: [
                'SPID/CIE for both the delegating person and the delegate (or physical presence at the desk)',
            ],
            whenToDo:
                'When an older person wants a son or daughter to manage their pension or taxes online in an official way.',
            doNow: [
                'Download the delegation form from the INPS website or from the website of the body concerned.',
                'Fill in the form with the details of both parties (delegating person and delegate).',
                'If the delegating person has SPID, they can create the delegation online from the MyINPS area.',
                'If the delegating person does not have SPID, they must go to the desk in person with the delegate (or send the form by PEC if unable to do so for health reasons).',
                'Once active, the delegate can choose “Accedi come delegato” (sign in as delegate) at login.',
            ],
            steps: [
                'Download the delegation form from the INPS website or from the website of the body concerned.',
                'Fill in the form with the details of both parties (delegating person and delegate).',
                'If the delegating person has SPID, they can create the delegation online from the MyINPS area.',
                'If the delegating person does not have SPID, they must go to the desk in person with the delegate (or send the form by PEC if unable to do so for health reasons).',
                'Once active, the delegate can choose “Accedi come delegato” (sign in as delegate) at login.',
            ],
            dontDo: [
                'Do not use your parent’s passwords to sign in: use the official delegation for traceability and security.',
                'Do not think that one delegation covers every body: INPS and Agenzia delle Entrate have separate procedures.',
                'Do not force the issue: the delegating person can revoke the delegation at any time.',
            ],
            commonErrors: [
                'Forgetting to attach the identity documents to the paper form.',
                'Thinking that digital delegation replaces a legal power of attorney (they serve different purposes).',
                'Not stating an expiry date (if you want the delegation to be temporary).',
            ],
            askHelpWhen: [
                'If the family member lacks legal capacity (a support administrator is needed).',
                'If the delegation is not accepted by the system.',
            ],
            whoCanHelp: ['INPS desks', 'Agenzia delle Entrate (online services)', 'Patronati'],
            whereToDo: 'MyINPS portals, Agenzia delle Entrate or physical desks.',
            timeToComplete: '20 minutes online, 1 hour at the desk.',
            practicalDisclaimer: 'You can be a delegate for a maximum of 5 people (for INPS).',
            sources: [
                {
                    title: 'Digital identity delegation',
                    organization: 'INPS',
                    usedFor: 'Official INPS guide to delegation.',
                },
            ],
            checklist: [
                'Form downloaded',
                'Identity documents photocopied',
                'Delegating person’s MyINPS access checked',
                'Delegation sent or submitted',
                'Activation confirmation received',
            ],
            faqs: [
                {
                    q: '“Digital delegation”: when do I need this?',
                    a: 'When an older person wants a son or daughter to manage their pension or taxes online in an official way.',
                },
                {
                    q: '“Digital delegation”: where do I do it?',
                    a: 'MyINPS portals, Agenzia delle Entrate or physical desks.',
                },
                {
                    q: '“Digital delegation”: how long does it take?',
                    a: 'Indicative time: 20 minutes online, 1 hour at the desk.',
                },
                {
                    q: '“Digital delegation”: what is the most common mistake to avoid?',
                    a: 'Forgetting to attach the identity documents to the paper form.',
                },
            ],
        },
        'invalidita-civile-base': {
            id: 'invalidita-civile-base',
            title: 'Civil disability: basic application',
            seoTitle: 'Civil disability in Italy: how to file the basic application',
            seoDescription:
                'How to apply for civil disability in Italy: the GP certificate, the 31 December 2026 deadline for old certificates and the new INPS procedure from 2027.',
            audience: ['caregiver', 'anziani', 'disabili'],
            mainEntity: 'INPS',
            summary:
                'How to ask INPS to recognise a civil disability: what to do by 31 December 2026 and what changes from 1 January 2027.',
            synthesis:
                'Civil disability is the official recognition of difficulty in carrying out everyday activities. It is the precondition for benefits such as the attendance allowance, exemption from health-service co-payments (ticket) and Law 104 permits.',
            prerequisites: ['Electronic medical certificate (issued by the GP)'],
            whenToDo: 'When health conditions significantly reduce a person’s independence.',
            doNow: [
                'Go to your GP and ask for the “certificato medico introduttivo” (introductory medical certificate), which is subject to a fee. The doctor sends it to INPS online.',
                'Before you leave, ask the doctor whether that certificate already starts the request or whether you must also submit an application to INPS. Get the receipt with the certificate number.',
                'Do you have a certificate issued under the old rules, in a province that has not yet moved to the reform (for example Naples or Bari)? Submit the application to INPS by 31 December 2026, online with SPID or through a Patronato. After that date the certificate is no longer valid, even if the 90 days have not run out.',
                'From 1 January 2027 the new certificate sent by the doctor is normally enough throughout Italy: a separate application is no longer needed.',
                'Exception from age 70: if the doctor certifies a chronic illness and a progressive, age-related loss of independence, you still need to submit the application to INPS too, within 90 days of the certificate.',
                'Wait for the appointment for the examination and take all recent medical documents with you.',
                'Receive the report (verbale) at home by post or in your social security inbox.',
            ],
            steps: [
                'Go to your GP and ask for the “certificato medico introduttivo” (introductory medical certificate), which is subject to a fee. The doctor sends it to INPS online.',
                'Before you leave, ask the doctor whether that certificate already starts the request or whether you must also submit an application to INPS. Get the receipt with the certificate number.',
                'Do you have a certificate issued under the old rules, in a province that has not yet moved to the reform (for example Naples or Bari)? Submit the application to INPS by 31 December 2026, online with SPID or through a Patronato. After that date the certificate is no longer valid, even if the 90 days have not run out.',
                'From 1 January 2027 the new certificate sent by the doctor is normally enough throughout Italy: a separate application is no longer needed.',
                'Exception from age 70: if the doctor certifies a chronic illness and a progressive, age-related loss of independence, you still need to submit the application to INPS too, within 90 days of the certificate.',
                'Wait for the appointment for the examination and take all recent medical documents with you.',
                'Receive the report (verbale) at home by post or in your social security inbox.',
            ],
            dontDo: [
                'Do not go to the examination without all the original and recent medical documentation.',
                'Do not wait until your health deteriorates too far: the bureaucracy is slow (several months).',
                'Do not forget to request recognition of disabled status (Law 104) at the same time.',
            ],
            commonErrors: [
                'Letting 31 December 2026 pass with an old certificate and no application: the certificate can no longer be used.',
                'Submitting the application before you have the doctor’s certificate.',
                'Not taking up-to-date specialist reports to the examination.',
                'Getting the IBAN wrong for the payment of any financial benefits.',
            ],
            askHelpWhen: [
                'If disability is denied or recognised at a lower percentage than expected (an appeal is possible).',
                'If the person cannot be transported to the examination (request for a home visit).',
            ],
            whoCanHelp: [
                'Patronati (recommended given the complexity)',
                'Disability associations (ANMIC, UIC, etc.)',
                'The GP (medico di medicina generale)',
            ],
            whereToDo: 'At your GP. If you also need the application, on the INPS website or through a Patronato.',
            timeToComplete: '1 hour for the paperwork, 3-6 months for the outcome.',
            practicalDisclaimer:
                'Watch 31 December 2026: in provinces that have not yet moved to the reform, old certificates without an application are no longer valid after that date, even if 90 days have not passed.',
            sources: [
                {
                    title: 'Civil disability',
                    organization: 'INPS',
                    usedFor: 'Procedure and benefits.',
                },
                {
                    title: 'INPS Message No. 4115 of 9 December 2026 — Disability reform',
                    organization: 'INPS',
                    usedFor: 'Deadline of 31 December 2026 and new procedure from 2027',
                },
                {
                    title: 'Disability reform: list of provinces already covered',
                    organization: 'INPS',
                    usedFor: 'To check whether your province has already moved to the reform',
                },
                {
                    title: 'Disability over 70: INPS instructions',
                    organization: 'INPS',
                    usedFor: 'Rule for people aged 70 or over',
                },
            ],
            checklist: [
                'Introductory medical certificate obtained',
                'Certificate code obtained',
                'Application submitted to INPS, if required',
                'Medical file organised for the examination',
                'Report received and checked',
            ],
            faqs: [
                {
                    q: '“Civil disability: basic application”: when do I need this?',
                    a: 'When health conditions significantly reduce a person’s independence.',
                },
                {
                    q: '“Civil disability: basic application”: where do I do it?',
                    a: 'At your GP. If you also need the application, on the INPS website or through a Patronato.',
                },
                {
                    q: '“Civil disability: basic application”: how long does it take?',
                    a: 'Indicative time: 1 hour for the paperwork, 3-6 months for the outcome.',
                },
                {
                    q: '“Civil disability: basic application”: what is the most common mistake to avoid?',
                    a: 'Letting 31 December 2026 pass with an old certificate and no application: the certificate can no longer be used.',
                },
            ],
        },
        'accompagnamento-orientamento': {
            id: 'accompagnamento-orientamento',
            title: 'Attendance allowance (indennità di accompagnamento): orientation',
            seoTitle: 'Attendance allowance in Italy: requirements and how to apply',
            seoDescription:
                'What Italy’s indennità di accompagnamento is and how to claim it for someone who is not self-sufficient: requirements, INPS application, AP70 form and the Prestazione Universale top-up.',
            audience: ['caregiver', 'anziani', 'disabili'],
            mainEntity: 'INPS',
            summary:
                'What the attendance allowance is and how to claim it for someone who is not self-sufficient.',
            synthesis:
                'The attendance allowance is a financial support paid by INPS (around €531 per month) to people who are unable to walk without the help of an attendant or cannot carry out everyday acts. It does not depend on income. Under the new “Prestazione Universale” (D.Lgs. 29/2024), for people over 80 who are severely non-self-sufficient with a social-health ISEE of up to €6,000, a supplementary allowance of up to €850 per month is added to pay carers or home services.',
            prerequisites: ['Electronic medical certificate requesting the attendance allowance'],
            whenToDo: 'When an older person loses basic physical or cognitive independence.',
            doNow: [
                'Check with the doctor whether the grounds for the claim are stated in the introductory certificate.',
                'Submit the application to INPS (together with the disability application if it has not been made yet).',
                'Prepare the documentation showing the need for continuous assistance.',
                'After the examination, if the outcome is positive, submit form AP70 on the INPS website for the payment details.',
                'Check the monthly credit (a fixed annual amount, revalued each year).',
            ],
            steps: [
                'Check with the doctor whether the grounds for the claim are stated in the introductory certificate.',
                'Submit the application to INPS (together with the disability application if it has not been made yet).',
                'Prepare the documentation showing the need for continuous assistance.',
                'After the examination, if the outcome is positive, submit form AP70 on the INPS website for the payment details.',
                'Check the monthly credit (a fixed annual amount, revalued each year).',
            ],
            dontDo: [
                'Do not think that being “old” is enough: a certified disabling condition is required.',
                'Do not forget that the allowance is suspended during free admission to an institution for more than 29 days.',
            ],
            commonErrors: [
                'Confusing the attendance allowance with the disability pension (which does have income limits).',
                'Not reporting periods of hospital or institutional admission to INPS, risking having to repay the sums.',
            ],
            askHelpWhen: [
                'If the application is rejected despite obvious non-self-sufficiency.',
                'If you have doubts about completing form AP70.',
            ],
            whoCanHelp: [
                'Patronati',
                'Older people’s associations',
                'A private medico legale (for advice before the examination)',
            ],
            whereToDo: 'Online (INPS website) or through a Patronato.',
            timeToComplete: '30 minutes for the application, 3-6 months to wait for the report.',
            practicalDisclaimer:
                'The allowance amount is the same for everyone and is exempt from IRPEF.',
            sources: [
                {
                    title: 'Attendance allowance',
                    organization: 'INPS',
                    usedFor: 'Requirements and how to apply.',
                },
            ],
            checklist: [
                'Medical certificate with the attendance allowance box ticked',
                'INPS application sent',
                'Examination attended',
                'Positive report received',
                'Form AP70 submitted',
            ],
            faqs: [
                {
                    q: '“Attendance allowance (indennità di accompagnamento): orientation”: when do I need this?',
                    a: 'When an older person loses basic physical or cognitive independence.',
                },
                {
                    q: '“Attendance allowance (indennità di accompagnamento): orientation”: where do I do it?',
                    a: 'Online (INPS website) or through a Patronato.',
                },
                {
                    q: '“Attendance allowance (indennità di accompagnamento): orientation”: how long does it take?',
                    a: 'Indicative time: 30 minutes for the application, 3-6 months to wait for the report.',
                },
                {
                    q: '“Attendance allowance (indennità di accompagnamento): orientation”: what is the most common mistake to avoid?',
                    a: 'Confusing the attendance allowance with the disability pension (which does have income limits).',
                },
            ],
        },
        'legge-104-orientamento': {
            id: 'legge-104-orientamento',
            title: 'Law 104: orientation',
            seoTitle: 'Law 104 in Italy: paid leave and tax relief for caregivers',
            seoDescription:
                'How Law 104/92 works for people caring for a relative with severe disability: 3 days of paid monthly leave, extraordinary leave up to 2 years, reduced VAT and INPS application.',
            audience: ['caregiver', 'lavoratori', 'disabili'],
            mainEntity: 'INPS',
            summary:
                'How paid work leave and tax relief work for people caring for a relative with severe disability.',
            synthesis:
                'Law 104/92 protects people with disabilities and those who care for them. Article 3, paragraph 3 (severe disability) gives the right to 3 days of paid monthly leave and to extraordinary leave of up to 2 years for the employed caregiver.',
            prerequisites: ['Disability report recognising art. 3, paragraph 3'],
            whenToDo: 'As soon as you obtain the report recognising the severity of the disability.',
            doNow: [
                'Submit the “Permessi Legge 104” (paid caregiver leave) application to INPS through the online portal or a Patronato.',
                'Tell your employer that you intend to use the leave (attaching the INPS receipt).',
                'Check the tax reliefs (4% VAT on cars and technical aids, IRPEF deductions).',
                'If necessary, request extraordinary leave (to care for the family member you live with).',
                'Keep a copy of the report for buying goods with reduced VAT.',
            ],
            steps: [
                'Submit the “Permessi Legge 104” (paid caregiver leave) application to INPS through the online portal or a Patronato.',
                'Tell your employer that you intend to use the leave (attaching the INPS receipt).',
                'Check the tax reliefs (4% VAT on cars and technical aids, IRPEF deductions).',
                'If necessary, request extraordinary leave (to care for the family member you live with).',
                'Keep a copy of the report for buying goods with reduced VAT.',
            ],
            dontDo: [
                'Do not use Law 104 leave for personal purposes other than assistance: it is grounds for dismissal for just cause.',
                'Do not think that civil disability and Law 104 are the same thing: two separate recognitions are needed (even if requested at the same examination).',
            ],
            commonErrors: [
                'Not submitting the application to INPS in the belief that giving the report to the employer is enough.',
                'Forgetting that extraordinary leave requires cohabitation (living in the same property).',
                'Getting the reduced VAT calculation wrong on online purchases.',
            ],
            askHelpWhen: [
                'If your employer obstructs the use of the leave.',
                'If you need to change the family member being cared for (single reference person).',
            ],
            whoCanHelp: ['HR / personnel office', 'Patronati', 'Disability rights associations'],
            whereToDo: 'INPS website and notification to your employer.',
            timeToComplete: '20 minutes for the online application.',
            practicalDisclaimer:
                'Since 2022 the “single reference person” (referente unico) has been abolished: several family members can care for the same person, but the total remains 3 days per month.',
            sources: [
                {
                    title: 'Law 104 leave',
                    organization: 'INPS',
                    usedFor: 'Guide to employment leave.',
                },
            ],
            checklist: [
                'Art. 3, paragraph 3 report obtained',
                'Leave application submitted to INPS',
                'Employer notified',
                'Reduced VAT checked for purchases',
                'Residence checked (for extraordinary leave)',
            ],
            faqs: [
                {
                    q: '“Law 104: orientation”: when do I need this?',
                    a: 'As soon as you obtain the report recognising the severity of the disability.',
                },
                {
                    q: '“Law 104: orientation”: where do I do it?',
                    a: 'INPS website and notification to your employer.',
                },
                {
                    q: '“Law 104: orientation”: how long does it take?',
                    a: 'Indicative time: 20 minutes for the online application.',
                },
                {
                    q: '“Law 104: orientation”: what is the most common mistake to avoid?',
                    a: 'Not submitting the application to INPS in the belief that giving the report to the employer is enough.',
                },
            ],
        },
        'truffe-anziani-protezione': {
            id: 'truffe-anziani-protezione',
            title: 'Scams against older adults',
            seoTitle: 'Scams against older people in Italy: how to recognise and prevent them',
            seoDescription:
                'How to recognise and prevent the most common scams against older people in Italy, both in person and by phone: fake technicians, fake accidents and fake grandchildren, and when to call 112.',
            audience: ['anziani', 'caregiver'],
            mainEntity: 'Polizia di Stato',
            summary:
                'How to recognise and prevent the most common scams, both in person and by telephone.',
            synthesis:
                'Scams against older people often exploit emotion or kindness. Knowing the scammers’ techniques (fake utility technician, fake accident, fake grandchild) is the first line of defence. The golden rule is: be suspicious and always check with a trusted person.',
            prerequisites: ['Suspicion of an unusual request'],
            whenToDo:
                'Always, as prevention, or immediately if you receive a suspicious visit or call.',
            doNow: [
                'Do not open the door to strangers claiming they need to check meters or refund money.',
                'If you receive a call about a relative in difficulty, hang up and call the relative yourself on their usual number.',
                'Never hand over money or jewellery to anyone who turns up at your home, even if they say they were sent by official bodies or by your children.',
                'Install a caller-display system on your landline (if available).',
                'If in doubt, call 112 straight away to check.',
            ],
            steps: [
                'Do not open the door to strangers claiming they need to check meters or refund money.',
                'If you receive a call about a relative in difficulty, hang up and call the relative yourself on their usual number.',
                'Never hand over money or jewellery to anyone who turns up at your home, even if they say they were sent by official bodies or by your children.',
                'Install a caller-display system on your landline (if available).',
                'If in doubt, call 112 straight away to check.',
            ],
            dontDo: [
                'Do not give sensitive information over the phone (bank codes, whether you live alone, the times you go out).',
                'Do not feel guilty about seeming “rude” by closing the door or hanging up: your safety comes first.',
                'Do not be ashamed if you have been scammed: report it immediately to help others avoid the same mistake.',
            ],
            commonErrors: [
                'Believing the uniform: sometimes scammers wear fake police clothing.',
                'Thinking that utility company technicians (electricity or gas) turn up unannounced asking for money (they never do).',
                'Acting on impulse because of the anxiety caused by a false piece of news.',
            ],
            askHelpWhen: [
                'If someone insists on coming into your home.',
                'If you have handed over money or data and realise the mistake.',
            ],
            whoCanHelp: [
                'Carabinieri / Polizia di Stato (112)',
                'Relatives and neighbours',
                'Local older people’s associations',
            ],
            whereToDo: 'At home.',
            timeToComplete: 'Ongoing (prevention).',
            practicalDisclaimer:
                'The police never ask for money to resolve paperwork or accidents.',
            sources: [
                {
                    title: 'Scams against older people: police advice',
                    organization: 'Polizia di Stato',
                    usedFor: 'Anti-scam handbook.',
                },
            ],
            checklist: [
                'Peephole used',
                'Grandchild’s number called to verify',
                'No data given over the phone',
                'Unknown technicians not let in',
                '112 number memorised',
            ],
            faqs: [
                {
                    q: '“Scams against older adults”: when do I need this?',
                    a: 'Always, as prevention, or immediately if you receive a suspicious visit or call.',
                },
                {
                    q: '“Scams against older adults”: where do I do it?',
                    a: 'At home.',
                },
                {
                    q: '“Scams against older adults”: how long does it take?',
                    a: 'Indicative time: ongoing (prevention).',
                },
                {
                    q: '“Scams against older adults”: what is the most common mistake to avoid?',
                    a: 'Believing the uniform: sometimes scammers wear fake police clothing.',
                },
            ],
        },
    },
}
