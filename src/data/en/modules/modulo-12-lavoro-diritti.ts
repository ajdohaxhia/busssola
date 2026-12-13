import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_12: EnglishModuleTranslation = {
    id: 'modulo-12-lavoro-diritti',
    title: 'Workers’ Rights & Workplace Safeguards',
    subtitle: 'Reading payslips, checking job contracts, interview preparation and reporting undeclared work',
    description:
        'Practical English guides to core workplace rights in Italy: understanding your monthly payslip (cedolino), checking an employment contract before signing, preparing documents for job interviews and asserting legal rights against undeclared work.',
    seoTitle: 'Workers’ Rights in Italy: Payslips, Contracts & Undeclared Work',
    seoDescription:
        'Clear English guides to workers’ protections in Italy: reading your monthly payslip, verifying CCNL, pay and probation clauses before signing a contract, and reporting off-the-books work.',
    mainEntity: 'Ministry of Labour / INL / CNEL',
    topProcedures: [
        'How to read a basic Italian payslip (cedolino)',
        'What to check in an Italian employment contract before signing',
        'Preparing documents for an Italian job interview',
        'Undeclared work: guidance and legal protections',
    ],
    lessons: {
        'stage-tirocinio-diritti-guida': {
            id: 'stage-tirocinio-diritti-guida',
            title: 'Internships (stage / tirocinio): minimum rights',
            seoTitle: 'Internships in Italy: Pay, Insurance and Hours',
            seoDescription: 'Your rights during an Italian extracurricular internship: minimum regional allowance, tutors, INAIL insurance, hours and the training plan.',
            audience: ['workers'],
            mainEntity: 'Conferenza Stato-Regioni',
            summary: 'Know your rights during an internship: allowance, insurance and hours.',
            prerequisites: ['Start of an extracurricular internship'],
            whatToPrepare: ['Individual training plan (Progetto Formativo Individuale, PFI)', 'Internship agreement (convenzione di tirocinio)'],
            estimatedCosts: 'Free',
            timeToComplete: '15 minutes',
            steps: [
                'Check that the minimum allowance matches the amount set by your Region',
                'Check that you have both a company tutor and a tutor from the promoting body',
                'Make sure you are covered by INAIL accident insurance and third-party liability insurance',
                'Keep to the hours set out in the training plan',
                'Remember that an internship is not an employment relationship',
            ],
            officialLinksV2: [{ label: 'Internship guidelines (in Italian)', useWhen: 'To check national and regional rules', beforeOpening: [] }],
            commonErrors: [
                'Confusing an internship with a job (there is no right to paid holiday or sick pay)',
                'Doing tasks that do not match the training plan',
                'Working without a tutor',
            ],
            dontDo: [
                'Do not accept unpaid internships (if extracurricular)',
                'Do not let yourself be used in place of employees at peak times or to cover staff on holiday',
            ],
            ifYouHaveProblems: [
                'Contact the promoting body (for example the university or the Centro per l’Impiego, the public job centre)',
                'Report any abuse to the Ispettorato del Lavoro (labour inspectorate)',
            ],
            checklist: ['Training plan signed', 'Minimum allowance guaranteed', 'Insurance active', 'Tutor assigned'],
            faqs: [
                { q: '“Internships: minimum rights”: how long does it take?', a: 'Approximate time: 15 minutes.' },
                { q: '“Internships: minimum rights”: how much does it cost?', a: 'Free.' },
                { q: '“Internships: minimum rights”: what is the most common mistake to avoid?', a: 'Confusing an internship with a job (there is no right to paid holiday or sick pay).' },
                { q: '“Internships: minimum rights”: what should I have to hand?', a: 'Individual training plan (PFI); internship agreement; start of an extracurricular internship.' },
            ],
            sources: [{ title: 'State-Regions agreement on internships (in Italian)', organization: 'Conferenza Stato-Regioni', usedFor: 'Minimum requirements' }],
        },
        'busta-paga-lettura-guida': {
            id: 'busta-paga-lettura-guida',
            title: 'How to read a basic payslip',
            seoTitle: 'Reading your Italian payslip (busta paga / cedolino) step by step',
            seoDescription:
                'How to read an Italian cedolino: top header (level & CCNL), main pay body, INPS & IRPEF deductions, accrued leave footer and verifying bank payment.',
            audience: ['workers'],
            mainEntity: 'CNEL',
            summary:
                'Learn how to decode the key lines on your Italian pay statement (cedolino): gross salary, take-home pay, deductions and annual leave.',
            prerequisites: [
                'Hold an employment contract (contratto di lavoro subordinato)',
                'Receive regular monthly payslips (paper or PDF)',
            ],
            whatToPrepare: [
                'Your most recent payslip',
                'Your employment contract to verify your classification grade',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '15 minutes',
            steps: [
                'Check the header (“Testata”): verify personal details, grading level, job title and base pay',
                'Check the main body (“Corpo”): review hours worked, overtime, family allowances and bonuses',
                'Check deductions (“Trattenute”): INPS social security contributions and IRPEF income tax withholdings',
                'Check the footer (“Piede”): verify net pay due and accrued/remaining holiday and ROL leave balances',
                'Match “Netto a pagare” (net pay due) against the bank transfer received in your account',
            ],
            officialLinksV2: [
                {
                    label: 'Tax deductions guide',
                    useWhen: 'To understand how family tax allowances and personal tax details work.',
                    beforeOpening: ['Have your Codice Fiscale ready'],
                },
            ],
            commonErrors: [
                'Confusing “Lordo” (gross pay) with “Netto” (take-home pay)',
                'Failing to verify whether leave days deducted match days actually taken',
                'Ignoring unexplained drops or swings in monthly take-home pay',
            ],
            dontDo: [
                'Do not discard old payslips: you need them for pensions, mortgages and loans',
                'Do not sign a payslip as “payment received” before the bank transfer has actually cleared',
            ],
            ifYouHaveProblems: [
                'Ask HR or the company’s payroll consultant (Consulente del Lavoro) for a breakdown',
                'Visit a trade union (Sindacato) for an official calculation check',
            ],
            checklist: [
                'Personal details are accurate',
                'Classification grade matches my contract',
                'Hours worked match my shifts',
                'Net amount matches bank transfer',
                'Remaining annual leave balance is up to date',
            ],
            faqs: [
                {
                    q: '“How to read a basic payslip”: how long does it take?',
                    a: 'Indicative time: 15 minutes.',
                },
                {
                    q: '“How to read a basic payslip”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to read a basic payslip”: what is the most common mistake to avoid?',
                    a: 'Confusing “Lordo” (gross salary) with “Netto” (net take-home pay).',
                },
                {
                    q: '“How to read a basic payslip”: what should I have ready?',
                    a: 'Latest payslip received; employment contract to check your grade; active employment contract; regular paper or digital cedolino.',
                },
            ],
            sources: [
                {
                    title: 'Guide to reading your payslip (in Italian)',
                    organization: 'CNEL',
                    usedFor: 'Standard pay-statement terminology',
                },
            ],
        },
        'documenti-colloquio-preparazione': {
            id: 'documenti-colloquio-preparazione',
            title: 'Preparing documents for a job interview',
            seoTitle: 'What documents to bring to a job interview in Italy',
            seoDescription:
                'How to prepare an Italian job interview folder: updated printed CV copies (Europass), ID document & Codice Fiscale, qualification certificates and questions.',
            audience: ['workers'],
            mainEntity: 'Ministry of Labour and Social Policies',
            summary:
                'What to bring to an Italian job interview to make an organised, professional impression.',
            prerequisites: [
                'Have a confirmed interview appointment',
            ],
            whatToPrepare: [
                'Printed copies of your updated CV',
                'Identity document and Codice Fiscale',
                'Original or copy training certificates and diplomas (where relevant)',
                'Work portfolio (if applicable)',
                'Pen and small notebook for notes',
            ],
            estimatedCosts: 'A few euros for printing',
            timeToComplete: '30 minutes preparation',
            steps: [
                'Update your CV and print at least 2 copies (one for you, one for the interviewer)',
                'Assemble a neat document folder keeping everything in order',
                'Carry a copy of your ID and Codice Fiscale (sometimes needed for building security check-in)',
                'If your CV mentions specialist training certificates, bring copies along',
                'Write down questions you want to ask the company in your notebook',
            ],
            officialLinksV2: [
                {
                    label: 'Europass CV template',
                    useWhen: 'To build a standard CV format recognised across Europe.',
                    beforeOpening: ['You can fill it in online and download a clean PDF'],
                },
            ],
            commonErrors: [
                'Bringing an outdated CV or one with spelling errors',
                'Forgetting a copy of your identity document',
                'Hunting for PDFs on your phone at the last second because nothing was printed',
            ],
            dontDo: [
                'Do not hand over crumpled or dog-eared pages',
                'Do not assume the interviewer already printed your CV beforehand',
            ],
            ifYouHaveProblems: [
                'If you do not own a printer, visit a local print shop (copisteria) or public library',
                'If you lost a degree certificate, request an official replacement certificate from your school or university',
            ],
            checklist: [
                'Updated CV printed neatly',
                'Valid identity document packed',
                'Clean folder organised',
                'Working pen included',
                'Venue address and interviewer’s name noted',
            ],
            faqs: [
                {
                    q: '“Preparing documents for a job interview”: how long does it take?',
                    a: 'Indicative time: 30 minutes preparation.',
                },
                {
                    q: '“Preparing documents for a job interview”: how much does it cost?',
                    a: 'A few euros for printing.',
                },
                {
                    q: '“Preparing documents for a job interview”: what is the most common mistake to avoid?',
                    a: 'Bringing an outdated CV or one with typos.',
                },
                {
                    q: '“Preparing documents for a job interview”: what should I have ready?',
                    a: 'Printed copies of your updated CV; identity card and Codice Fiscale; certificates or diplomas if applicable; work portfolio if relevant.',
                },
            ],
            sources: [
                {
                    title: 'Job search guide (in Italian)',
                    organization: 'Ministero del Lavoro',
                    usedFor: 'Career preparation tips',
                },
            ],
            newcomersNote:
                'Foreign nationals attending interviews should also carry their valid Permesso di soggiorno (or postal renewal receipt) if asked to confirm right to work in Italy. The Italian source now points to the Ministry of Labour; use the European Europass portal above to build an Italian/English CV.',
        },
        'contratto-lavoro-controllo-guida': {
            id: 'contratto-lavoro-controllo-guida',
            title: 'Employment contracts: what to check before signing',
            seoTitle: 'Checking an Italian job contract before signing: RAL, CCNL & probation',
            seoDescription:
                'Essential clauses to inspect in an Italian employment offer before signing: contract type, CCNL & job grade, RAL, 13th/14th pay months, probation period and notice.',
            audience: ['workers'],
            mainEntity: 'Ministry of Labour and Social Policies',
            summary:
                'The crucial terms to check carefully before signing a new employment contract in Italy.',
            prerequisites: [
                'Written draft job offer / contract received',
            ],
            whatToPrepare: [
                'Identity document',
                'Codice Fiscale',
                'Calculator or net-salary estimator to check gross vs net pay',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '20 minutes',
            steps: [
                'Check the contract type (permanent — indeterminato, fixed-term — determinato, or apprenticeship)',
                'Verify the applicable CCNL collective agreement and grading level (livello di inquadramento)',
                'Check gross annual pay (RAL — Retribuzione Annua Lorda) and number of annual pay months (13 or 14)',
                'Check the exact duration of the probation period (periodo di prova)',
                'Verify the stated workplace location and weekly working hours',
            ],
            officialLinksV2: [
                {
                    label: 'CNEL Contracts Archive',
                    useWhen: 'To read the full text and pay tables of your CCNL collective agreement.',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Signing a contract without checking what monthly net take-home pay works out to',
                'Overlooking overly broad non-compete covenants (clausole di non concorrenza)',
                'Forgetting to check required resignation notice periods',
            ],
            dontDo: [
                'Do not feel rushed into signing on the spot: you are entitled to read the written draft calmly at home',
                'Do not rely on verbal promises of bonuses or pay rises: unless written into the contract, they are hard to enforce',
            ],
            ifYouHaveProblems: [
                'If the contract omits any recognised CCNL, ask the employer for clarification',
                'Ask a trade-union specialist to review the draft before you sign',
            ],
            checklist: [
                'RAL gross annual pay stated clearly',
                'Classification grade matches actual duties',
                'Probation period length clear',
                'Workplace address clearly stated',
            ],
            faqs: [
                {
                    q: '“Employment contracts: what to check before signing”: how long does it take?',
                    a: 'Indicative time: 20 minutes.',
                },
                {
                    q: '“Employment contracts: what to check before signing”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“Employment contracts: what to check before signing”: what is the most common mistake to avoid?',
                    a: 'Signing without estimating what your monthly take-home pay will be.',
                },
                {
                    q: '“Employment contracts: what to check before signing”: what should I have ready?',
                    a: 'Identity document; Codice Fiscale; gross-to-net calculator; draft contract received.',
                },
            ],
            sources: [
                {
                    title: 'Employment contract types (in Italian)',
                    organization: 'Ministry of Labour and Social Policies',
                    usedFor: 'Statutory Italian contract rules',
                },
            ],
        },
        'lavoro-nero-orientamento-guida': {
            id: 'lavoro-nero-orientamento-guida',
            title: 'Undeclared work (lavoro nero): guidance & help',
            seoTitle: 'Undeclared work in Italy (lavoro nero): evidence, unions & INL',
            seoDescription:
                'What to do if you are working off the books or under-declared in Italy: preserving proof, union back-pay calculations, INL inspection complaints and 117.',
            audience: ['workers'],
            mainEntity: 'Ispettorato Nazionale del Lavoro (INL)',
            summary:
                'What to do and where to seek help if you are working in Italy without a formal contract or with irregular pay.',
            prerequisites: [
                'Fully or partially undeclared working arrangement',
            ],
            whatToPrepare: [
                'Evidence proving your employment relationship (photos, chats, rosters, witnesses)',
                'Written log of days and hours worked',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '15 minutes',
            steps: [
                'Discreetly save every piece of evidence proving your presence and work at the workplace',
                'Never sign documents you do not understand or blank sheets of paper',
                'Consult a trade-union desk to calculate unpaid wages and social security differences',
                'Consider filing a formal inspection request with the National Labour Inspectorate (INL)',
                'If you suffer a workplace injury, always tell A&E staff the full truth about how and where it happened',
            ],
            officialLinksV2: [
                {
                    label: 'National Labour Inspectorate',
                    useWhen: 'To submit an official complaint reporting unlawful employment practices.',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Assuming having no written contract leaves you with no rights (rights also exist for de facto employment)',
                'Waiting years before taking action (wage claims face statutory limitation periods)',
                'Deleting messages or work records',
            ],
            dontDo: [
                'Do not threaten an employer yourself: pursue claims through union or legal channels',
                'Do not accept verbal informal settlements without independent legal advice',
            ],
            ifYouHaveProblems: [
                'Contact 117 (Guardia di Finanza) for urgent financial/tax irregularity reports',
                'Seek advice from an employment lawyer or a trade-union disputes office (ufficio vertenze)',
            ],
            checklist: [
                'Evidence safely backed up',
                'Attendance and hours log written down',
                'Union advice sought',
                'Formal complaint prepared if required',
            ],
            faqs: [
                {
                    q: '“Undeclared work (lavoro nero): guidance & help”: how long does it take?',
                    a: 'Indicative time: 15 minutes.',
                },
                {
                    q: '“Undeclared work (lavoro nero): guidance & help”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“Undeclared work (lavoro nero): guidance & help”: what is the most common mistake to avoid?',
                    a: 'Thinking you have no rights without a written contract (de facto employees still have statutory rights).',
                },
                {
                    q: '“Undeclared work (lavoro nero): guidance & help”: what should I have ready?',
                    a: 'Proof of the working relationship (photos, messages, witnesses); log of days and hours worked; details of the irregular arrangement.',
                },
            ],
            sources: [
                {
                    title: 'Guide to workers’ rights (in Italian)',
                    organization: 'Ispettorato Nazionale del Lavoro (INL)',
                    usedFor: 'Statutory enforcement protections',
                },
            ],
        },
        'tfr-controllo-guida': {
            id: 'tfr-controllo-guida',
            title: 'How to check your TFR (severance pay)',
            seoTitle: 'How to check your TFR in Italy: accrued severance pay and where it is',
            seoDescription:
                'Find out how much TFR severance pay you have accrued in Italy and where it is held: payslip lines, INPS Treasury Fund for companies over 50 employees and pension funds.',
            audience: ['workers'],
            mainEntity: 'INPS',
            summary: 'Find out how much severance pay (TFR) you have accrued and where it is held.',
            prerequisites: ['At least 6 months of seniority', 'SPID or CIE credentials'],
            whatToPrepare: ['Your payslips for the year', 'Your Certificazione Unica (CU) for the previous year'],
            estimatedCosts: 'Free',
            timeToComplete: '10 minutes',
            steps: [
                'Look for the “Fondo TFR” or “Accantonamento annuo” line on your payslip (usually at the bottom)',
                'Check whether you chose to leave your TFR in the company or pay it into a pension fund',
                'If the company has more than 50 employees, log in to the INPS website to see the “Fondo Tesoreria”',
                'If you have a pension fund, log in to the fund’s reserved area to see the balance',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To check the TFR paid into the INPS Treasury Fund',
                    beforeOpening: ['Sign in with SPID'],
                },
            ],
            commonErrors: [
                'Thinking that the TFR on your payslip is already net of tax (it will be taxed at the end)',
                'Forgetting that you chose a pension fund years earlier',
            ],
            dontDo: [
                'Do not request an advance on your TFR unless you have at least 8 years of service (except in exceptional cases)',
                'Do not worry too much if you do not see the total balance on every payslip: some companies show only the monthly increase',
            ],
            ifYouHaveProblems: [
                'If the company does not pay the TFR into the fund you chose, report it to your union representative immediately',
                'If the company goes bankrupt, contact the INPS Guarantee Fund',
            ],
            checklist: [
                'I know where my TFR is set aside',
                'I checked the amount accrued in the last year',
                'I know the procedure for requesting a possible advance',
            ],
            sources: [
                {
                    title: 'TFR Guarantee Fund',
                    organization: 'INPS',
                    usedFor: 'Protections in the event of insolvency',
                },
            ],
            faqs: [
                {
                    q: '“How to check your TFR (severance pay)”: how long does it take?',
                    a: 'Indicative time: 10 minutes.',
                },
                {
                    q: '“How to check your TFR (severance pay)”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to check your TFR (severance pay)”: what is the most common mistake to avoid?',
                    a: 'Thinking that the TFR on your payslip is already net of tax (it will be taxed at the end).',
                },
                {
                    q: '“How to check your TFR (severance pay)”: what should I have ready?',
                    a: 'Your payslips for the year; Certificazione Unica (CU) for the previous year; at least 6 months of seniority; SPID or CIE credentials.',
                },
            ],
        },
        'scelta-caf-patronato-sindacato': {
            id: 'scelta-caf-patronato-sindacato',
            title: 'How to tell whether you need a CAF, Patronato or trade union',
            seoTitle: 'CAF, Patronato or trade union in Italy: which office you need',
            seoDescription:
                'A quick guide to telling Italy’s CAF, Patronato and trade union apart: tax returns (730), ISEE and IMU at the CAF, pensions and NASpI at the Patronato, contract disputes at the union.',
            audience: ['workers'],
            mainEntity: 'Ministry of Labour',
            summary:
                'A quick guide to telling the different assistance bodies apart and choosing the right one for your needs.',
            prerequisites: ['A need for tax, social security or employment assistance'],
            whatToPrepare: ['A clear description of the problem or the application to be handled'],
            estimatedCosts: 'Variable (often free for members or at reduced rates)',
            timeToComplete: '5 minutes of reading',
            steps: [
                'Choose the **CAF** for TAX matters: income tax return (730), ISEE, IMU, inheritance',
                'Choose the **Patronato** for SOCIAL SECURITY matters: pensions, NASpI, maternity, disability, family allowances',
                'Choose the **trade union** for CONTRACTUAL matters: payslip checks, disputes, dismissals, mobbing',
                'Check whether the body you have chosen requires an appointment or membership (card)',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To find a Patronato recognised by INPS',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Going to the CAF to ask about your pension (you need the Patronato)',
                'Going to the Patronato to file your 730 (you need the CAF)',
                'Thinking they are all State bodies (they are private bodies with agreements or linked to the social partners)',
            ],
            dontDo: [
                'Do not pay large sums for procedures that should be free by law (such as NASpI)',
                'Do not give blank authorisations without understanding what you are signing',
            ],
            ifYouHaveProblems: [
                'If you are not satisfied with the assistance, you can revoke the authorisation and go to another office',
                'Always check reviews or ask people you know in order to find reliable offices',
            ],
            checklist: [
                'I understand the difference between the three bodies',
                'I have identified the one suited to my procedure',
                'I have checked whether an appointment is needed',
            ],
            sources: [
                {
                    title: 'Rules governing Patronati',
                    organization: 'Ministry of Labour',
                    usedFor: 'Definition of roles',
                },
            ],
            faqs: [
                {
                    q: '“How to tell whether you need a CAF, Patronato or trade union”: how long does it take?',
                    a: 'Indicative time: 5 minutes of reading.',
                },
                {
                    q: '“How to tell whether you need a CAF, Patronato or trade union”: how much does it cost?',
                    a: 'Variable (often free for members or at reduced rates).',
                },
                {
                    q: '“How to tell whether you need a CAF, Patronato or trade union”: what is the most common mistake to avoid?',
                    a: 'Going to the CAF to ask about your pension (you need the Patronato).',
                },
                {
                    q: '“How to tell whether you need a CAF, Patronato or trade union”: what should I have ready?',
                    a: 'A clear description of the problem or the application to be handled; a need for tax, social security or employment assistance.',
                },
            ],
        },
        'malattia-certificato-medico-guida': {
            id: 'malattia-certificato-medico-guida',
            title: 'Sick leave and medical certificate',
            seoTitle: 'Sick leave in Italy: obligations, availability windows and inspections',
            seoDescription:
                'What to do when you cannot work for health reasons in Italy: notify your employer, get the electronic certificate from your GP, keep the protocol number and stay available for inspections.',
            audience: ['workers'],
            mainEntity: 'INPS',
            summary:
                'What to do when you cannot go to work for health reasons: obligations, time windows and medical inspections.',
            prerequisites: ['Being on sick leave'],
            whatToPrepare: ['Tessera Sanitaria (health card)', 'Your full availability address'],
            estimatedCosts: 'Free (basic medical visit)',
            timeToComplete: '1 hour (for the visit)',
            steps: [
                'Notify your employer of the absence promptly',
                'Go to your GP on the first day of sickness',
                'Make sure the doctor sends the electronic certificate to INPS',
                'Ask for the certificate’s protocol number',
                'Stay available at home during the time windows for the medical inspection',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To check that the doctor has sent the certificate correctly',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Forgetting to notify your employer by email or phone',
                'Leaving home during the availability time windows (10-12 and 17-19 for private-sector employees)',
                'Waiting until the second day to call the doctor',
            ],
            dontDo: [
                'Do not take it for granted that the doctor will send the certificate without examining you',
                'Do not forget to tell the doctor if your sick-leave address is different from your residence',
            ],
            ifYouHaveProblems: [
                'If your GP is unavailable, contact the out-of-hours medical service (Guardia Medica)',
                'If your absence at the medical inspection is disputed, you have 10 days to justify it',
            ],
            checklist: [
                'Employer notified',
                'Medical visit done',
                'Protocol number received',
                'Availability time windows known',
            ],
            sources: [
                {
                    title: 'Rules on sick leave',
                    organization: 'INPS',
                    usedFor: 'Rules on medical inspections',
                },
            ],
            faqs: [
                {
                    q: '“Sick leave and medical certificate”: how long does it take?',
                    a: 'Indicative time: 1 hour (for the visit).',
                },
                {
                    q: '“Sick leave and medical certificate”: how much does it cost?',
                    a: 'Free (basic medical visit).',
                },
                {
                    q: '“Sick leave and medical certificate”: what is the most common mistake to avoid?',
                    a: 'Forgetting to notify your employer by email or phone.',
                },
                {
                    q: '“Sick leave and medical certificate”: what should I have ready?',
                    a: 'Tessera Sanitaria; full availability address; being on sick leave.',
                },
            ],
        },
    },
}
