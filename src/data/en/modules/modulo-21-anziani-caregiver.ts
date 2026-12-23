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
            sources: [
                {
                    title: 'Can I activate an identity for a relative? (in Italian)',
                    organization: 'SPID Help Desk',
                    usedFor: 'Phone, email and helping a relative',
                },
                {
                    title: 'SPID, Public Digital Identity System (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Identity providers and documents required',
                },
                {
                    title: 'PosteID: frequently asked questions (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Accepted documents, expiry dates and annual fee',
                },
            ],
            faqs: [
                {
                    q: 'Does my father’s SPID need a phone number in his name?',
                    a: 'No, but he must be the one using it and it must be different from the one on your own SPID. The same goes for the email address.',
                },
                {
                    q: 'My father still has a paper identity card: can he get SPID?',
                    a: 'Not with Poste, since 4 August 2026: he needs an electronic identity card, a driving licence or a passport, plus his health card (tessera sanitaria).',
                },
                {
                    q: 'My father’s identity card has no expiry date: what should I enter for SPID?',
                    a: 'With Poste, enter 01/01/2099, both when you register him and when you update the document.',
                },
                {
                    q: 'How do I find out when SPID expires?',
                    a: 'With Poste the date is in the PosteID app or in the personal area on posteid.poste.it: it is the deadline for paying the annual fee, which people aged 75 or over do not pay. If the identity document expires instead, access stops until you enter the new one.',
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
                'Do not ignore the consent to consultation: without it, the doctors treating you cannot see your clinical history, except in a serious emergency in which you cannot respond.',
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
            sources: [
                {
                    title: 'Electronic Health Record',
                    organization: 'Ministero della Salute',
                    usedFor: 'General information and regional links',
                },
                {
                    title: 'Frequently asked questions on the Electronic Health Record (in Italian)',
                    organization: 'Garante per la protezione dei dati personali',
                    usedFor: 'Consent, hiding documents and who cannot have access',
                },
                {
                    title: 'Privacy notice on the Electronic Health Record (in Italian)',
                    organization: 'Ministero della Salute',
                    usedFor: 'Emergency access and delegations',
                },
            ],
            faqs: [
                {
                    q: 'I have not given consent: can the emergency department open the record?',
                    a: 'Yes, if you are unable to respond and there is a serious and immediate risk. Staff first see the summary written by the family doctor and, if needed, the rest, but never the documents you have hidden.',
                },
                {
                    q: 'How many people can I delegate for my health record?',
                    a: 'Up to three, including people outside the family. The delegation lasts two years, can be renewed and you can withdraw it whenever you like. You decide whether to show only the documents or allow everything.',
                },
                {
                    q: 'Can I hide a test result from other doctors?',
                    a: 'Yes, it is called “oscuramento”: only you and whoever wrote it can see it. Other doctors do not know that you have hidden something, and you can change your mind at any time.',
                },
                {
                    q: 'Can my employer or insurance company see my health record?',
                    a: 'No. Expert assessors and doctors who assess fitness for work are excluded too.',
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
            title: 'Social services for older people: who to ask for help',
            seoTitle: 'Town Social Services for Older Adults: What to Ask For',
            seoDescription: 'What help an older person can ask for in Italy: home care, meals, transport and telecare from the Comune, the PUA access point and how to book the interview.',
            audience: ['caregiver', 'anziani'],
            mainEntity: 'Comune',
            summary: 'What help an older person can ask for from the Comune and the single access point (PUA), how to book the interview and what to bring.',
            synthesis: 'The Comune’s social services help older people at home: home care, meals, transport and telecare. It starts with an interview with the social worker. When health care is needed too, the contact point is the PUA, in the community health centres (Case della comunità).',
            prerequisites: ['Residence in the town', 'Ordinary ISEE (often required for fees)'],
            whenToDo:
                'When the older person lives alone and needs help with cleaning, meals or transport to medical visits.',
            doNow: [
                'Look for “Servizi sociali” on your Comune’s website and the number of the social helpdesk (segretariato sociale).',
                'Ask where the PUA (single access point) is: it is based in the Case della comunità and brings social and health services together.',
                'Book an interview with the social worker for your area.',
                'Ask which services are available: help at home, meals, transport, telecare, contributions for carers.',
                'Bring your ISEE (income and assets indicator): it often decides how much you pay.',
            ],
            steps: [
                'Look for “Servizi sociali” on your Comune’s website and the number of the social helpdesk (segretariato sociale).',
                'Ask where the PUA (single access point) is: it is based in the Case della comunità and brings social and health services together.',
                'Book an interview with the social worker for your area.',
                'Ask which services are available: help at home, meals, transport, telecare, contributions for carers.',
                'Bring your ISEE (income and assets indicator): it often decides how much you pay.',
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
                'The Comune’s social worker',
                'PUA (single access point), in the Case della comunità',
                'Older people’s centres',
            ],
            whereToDo: 'Town hall or local social services desk.',
            timeToComplete: '15 minutes to find the contacts, 1 hour for the interview.',
            practicalDisclaimer: 'Each town has its own rules and different types of service.',
            checklist: [
                'Social services number found',
                'ISEE up to date',
                'Asked about home care',
                'Asked about meals and transport',
                'Asked about telecare',
            ],
            faqs: [
                {
                    q: 'Should I go to the Comune or the PUA?',
                    a: 'If you need practical help at home, start with the Comune. If there are also long-term illnesses and loss of independence, ask the family doctor to refer you to the PUA, where social and health needs are assessed together.',
                },
                {
                    q: 'Do I have to pay?',
                    a: 'It depends on the Comune and the service: many charge a share based on ISEE. Ask about fees at the interview.',
                },
                {
                    q: 'Is there financial help for people over 80?',
                    a: 'There is the INPS Prestazione Universale: 850 euros a month to pay for care, on top of the attendance allowance. You need a socio-health ISEE of up to 6,000 euros and very serious care needs. The law provides for it until 31 December 2026: for 2027 check the INPS page.',
                },
            ],
            sources: [
                {
                    title: 'Single access points and assessment (Legislative Decree 29/2024, Article 27, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Who can use the PUA and how',
                },
                {
                    title: 'Prestazione Universale for older people who are not self-sufficient (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Requirements, amount and duration',
                },
            ],
        },
        'cedolino-pensione-inps-anziani': {
            id: 'cedolino-pensione-inps-anziani',
            title: 'INPS pension slip: how to read every line',
            seoTitle: 'Italian INPS pension slip (cedolino): how to read it',
            seoDescription: 'Read your Italian pension slip: gross and net, tax and recovery lines, 2027 payment dates, access for relatives and how to spot fake INPS messages.',
            audience: ['anziani', 'caregiver'],
            mainEntity: 'INPS',
            summary: 'Read it online with SPID or CIE: compare gross and net and check the deductions. January 2027 payment: 4 January at post offices, 5 January at banks.',
            synthesis: 'The slip shows how much you receive and why the amount changes: gross, deductions (taxes, surcharges, adjustments, recoveries) and net. It is not the Certificazione Unica.',
            whenToDo: 'Every month, especially in January and March, when the amount often changes.',
            whereToDo: 'INPS website (MyINPS), also from a smartphone, with SPID, CIE or CNS.',
            timeToComplete: '5–10 minutes.',
            estimatedCosts: 'Free',
            whatToPrepare: [
                'SPID, CIE or CNS (or a delegation, if you help a relative)',
                'Last month’s slip, to compare',
                'Your current payment details',
            ],
            doNow: [
                'Open last month’s slip',
                'Check the net amount, deductions and payment date',
            ],
            steps: [
                'Open the “Cedolino della pensione” service on the INPS website (also from a smartphone) with SPID, CIE, CNS or eIDAS. In MyINPS you can also switch on free email delivery.',
                'Choose the month and compare “Pensione lorda” (gross) with “Importo netto del pagamento” (net paid): the difference is the deductions.',
                'Read the tax lines: IRPEF, regional and municipal surcharges “a debito” (as a rule 11 instalments, January to November), the municipal surcharge advance (9 instalments, March to November) and any “Conguaglio IRPEF a debito” (tax adjustment).',
                'Check the other lines: “Recupero indebiti” (overpayments), “Recupero obbligatorio” (usually a court garnishment), “Trattenuta obbligatoria” (for example a salary-backed loan), “Contributo associativo” (union fee).',
                'Check the payment date and method. January is paid on the second banking day: in 2027, 4 January at post offices and 5 January at banks, unless the budget law changes it.',
                'To change account use only the INPS service “Cambiare le coordinate di accredito della pensione”, never a link received by text or email.',
            ],
            commonErrors: [
                'Confusing the monthly slip with the Certificazione Unica',
                'Looking only at the net amount: surcharges and adjustments explain many differences',
                'Not reading the year next to each line: it may refer to the previous year',
            ],
            dontDo: [
                'Do not give PINs, passwords, one-time codes or your IBAN to anyone who calls or writes claiming to be INPS',
                'Do not click links in texts or emails about confirming data or refunds: INPS does not send them',
                'Do not use the pensioner’s login: helpers use a delegation',
            ],
            ifYouHaveProblems: [
                'A recovery you do not understand: read the INPS letter, check “Visualizzazione indebiti” and, if it does not add up, go to a Patronato',
                'The pension has not arrived: check your payment details and call the Contact Center',
                'You think you gave details to a scammer: change your passwords, tell your bank and report it to the police',
            ],
            askHelpWhen: [
                'You find deductions you do not recognise',
                'A relative can no longer use online services: consider a delegation or, if needed, a support administrator',
            ],
            whoCanHelp: [
                'INPS Contact Center: 803 164 from landlines, 06 164 164 from mobiles',
                'Patronati',
                'INPS office by appointment',
            ],
            officialLinksV2: [
                {
                    useWhen: 'View the pension slip',
                    beforeOpening: ['SPID, CIE, CNS or an INPS delegation'],
                },
                {
                    useWhen: 'If a family member takes care of it',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Certificazione Unica and other services',
                    beforeOpening: ['SPID, CIE or CNS'],
                },
            ],
            checklist: [
                'Slip opened from the official INPS website',
                'Gross, net and deductions checked',
                'Payment date and method checked',
                'Payment details correct',
                'Delegation set up if a relative helps you',
            ],
            faqs: [
                {
                    q: 'When is the pension paid in 2027?',
                    a: 'INPS calendar (value date): 4 January at post offices and 5 at banks, 1 February, 1 March, 1 April, 3 May, 1 June, 1 July, 2 August, 1 September, 1 October, 2 November, 1 December. January may change with the budget law.',
                },
                {
                    q: 'Why is the January 2027 pension different?',
                    a: 'The provisional 3.2% revaluation applies (at a reduced rate for higher pensions). The slip also shows IRPEF, surcharges and any 2026 adjustments: refunds are paid in January; debts are recovered in January and February, or until November if the yearly pension is up to €18,000 and the debt exceeds €100.',
                },
                {
                    q: 'Is the slip needed for the 730 tax return?',
                    a: 'No: the return needs the Certificazione Unica. The CU 2027 must be delivered by 16 March 2027.',
                },
                {
                    q: 'Can a relative see the slip?',
                    a: 'Yes, with an INPS digital identity delegation. Each person can have one delegate and a delegate can help at most three people (the limit does not apply to guardians and support administrators).',
                },
                {
                    q: 'How do I check without SPID or CIE?',
                    a: 'Call 803 164 (landline) or 06 164 164 (mobile), ask for the “Cedolino” and give your tax code: the details are posted to your home.',
                },
                {
                    q: 'Can I collect the pension in cash?',
                    a: 'Only if the total does not exceed €1,000 net. Above that you must give INPS an account.',
                },
                {
                    q: 'Why is there no IRPEF line?',
                    a: 'If tax credits are equal to or higher than the tax due, no withholding is applied.',
                },
            ],
            sources: [
                {
                    title: 'Pensioners: the January 2027 pension slip (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Access, 2027 payments, cash, revaluation, adjustments',
                },
                {
                    title: 'The June 2026 slip: deductions on pensions (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Lines on the slip',
                },
                {
                    title: 'Pension slip service page (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Online service',
                },
                {
                    title: 'Digital identity delegation (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Access by a relative',
                },
                {
                    title: 'Smishing with AI: scams are getting more dangerous (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Fake messages',
                },
                {
                    title: 'Guide to automated phone services (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Slip by post via the Contact Center',
                },
                {
                    title: 'D.P.R. 322/1998, art. 4: Certificazione Unica (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'CU delivered by 16 March',
                },
                {
                    title: 'Citizens’ social security file (in Italian)',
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
        },
        'accompagnamento-orientamento': {
            id: 'accompagnamento-orientamento',
            title: 'Attendance allowance (indennità di accompagnamento): amount, requirements and application',
            seoTitle: 'Attendance allowance in Italy: requirements and how to apply',
            seoDescription: 'Italy’s indennità di accompagnamento is 551.53 euros a month in 2026, with no income or age limit. Who can get it and how to ask INPS for it.',
            audience: ['caregiver', 'anziani', 'disabili'],
            mainEntity: 'INPS',
            summary: 'In 2026 the attendance allowance is 551.53 euros a month, with no income or age limit. Who can get it and how to ask INPS for it.',
            synthesis: 'The attendance allowance is INPS support of 551.53 euros a month in 2026, paid for 12 months. It is for people with a recognised total disability who cannot walk without permanent help, or who need continuous care for everyday activities. Income and age do not count. From the age of 80, with a socio-health ISEE of up to 6,000 euros and very serious needs, the Prestazione Universale can be added: about 850 euros a month to pay for care.',
            prerequisites: [
                'Total civil disability (100%) recognised in the report',
                'Inability to walk without permanent help, or a need for continuous care in everyday activities',
                'Stable residence in Italy; for non-EU nationals, a residence permit of at least one year',
            ],
            whenToDo: 'When a person can no longer walk or carry out everyday activities alone.',
            doNow: [
                'Ask the certifying doctor for the introductory medical certificate: it must state that the person cannot walk without help or cannot carry out everyday activities alone.',
                'In the provinces outside the pilot scheme, link the certificate to the application on the INPS website or through a patronato by 31 December 2026. From 1 January 2027 the new certificate sent by the doctor is enough across Italy; from the age of 70, ask the doctor whether an application is needed too.',
                'Take to the examination the recent clinical documents that show the need for continuous care.',
                'Read the report: it arrives by registered letter or PEC and stays in the INPS “Cassetta postale online”.',
                'Complete the payment details on the INPS website, if you did not enter them in the application: hospital stays, any work and the account to be paid into.',
            ],
            steps: [
                'Ask the certifying doctor for the introductory medical certificate: it must state that the person cannot walk without help or cannot carry out everyday activities alone.',
                'In the provinces outside the pilot scheme, link the certificate to the application on the INPS website or through a patronato by 31 December 2026. From 1 January 2027 the new certificate sent by the doctor is enough across Italy; from the age of 70, ask the doctor whether an application is needed too.',
                'Take to the examination the recent clinical documents that show the need for continuous care.',
                'Read the report: it arrives by registered letter or PEC and stays in the INPS “Cassetta postale online”.',
                'Complete the payment details on the INPS website, if you did not enter them in the application: hospital stays, any work and the account to be paid into.',
            ],
            dontDo: [
                'Do not think that being old is enough: a recognised disability is needed.',
                'Do not forget hospital stays: after 29 days of admission fully paid by the State, payment stops.',
            ],
            commonErrors: [
                'Confusing the attendance allowance with the disability pension (which does have income limits).',
                'Not reporting periods of hospital or institutional admission to INPS, risking having to repay the sums.',
            ],
            askHelpWhen: [
                'If the application is rejected and the person really needs continuous help.',
                'If you do not know which details to enter for payment.',
            ],
            whoCanHelp: [
                'Patronati',
                'Older people’s associations',
                'A private medico legale (for advice before the examination)',
            ],
            whereToDo: 'With the certifying doctor, then on the INPS website or at a patronato.',
            timeToComplete: 'From a complete payment request, INPS has 45 days to decide. Waiting times for the examination vary from area to area.',
            practicalDisclaimer: 'While one application is under way you cannot submit another for the same benefit, except for a worsening of the condition.',
            sources: [
                {
                    title: 'Attendance allowance for people with civil disability (in Italian)',
                    organization: 'INPS',
                    usedFor: '2026 amount, requirements, payment and compatibility',
                },
                {
                    title: 'Message No. 4115 of 9 December 2026: disability reform (in Italian)',
                    organization: 'INPS',
                    usedFor: 'What changes in the application from 2027',
                },
                {
                    title: 'Decreto Anziani: Prestazione Universale (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Additional support from the age of 80',
                },
            ],
            checklist: [
                'Introductory certificate sent by the doctor',
                'INPS application sent, if needed',
                'Examination attended',
                'Report received',
                'Payment details completed',
            ],
            faqs: [
                {
                    q: 'Does the attendance allowance depend on income or ISEE?',
                    a: 'No. Only health conditions count: there are no income or age limits.',
                },
                {
                    q: 'When does payment start?',
                    a: 'As a rule, from the month after the application. The medical board can state another date in the report.',
                },
                {
                    q: 'Can people who receive the attendance allowance work?',
                    a: 'Yes. INPS considers it compatible with work, employed or self-employed, and with a special driving licence.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'For the application and its status',
                    beforeOpening: [],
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
        },
    },
}
