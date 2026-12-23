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
            sources: [{ title: 'State-Regions agreement on internships (in Italian)', organization: 'Conferenza Stato-Regioni', usedFor: 'Minimum requirements' }],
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
                'Bring an identity document and your Codice Fiscale: you may be asked to show them',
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
                'Arriving without an identity document',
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
            sources: [
                {
                    title: 'Employment agencies: no copies of identity documents (in Italian)',
                    organization: 'Garante per la protezione dei dati personali',
                    usedFor: 'Copying your document at an interview',
                },
                {
                    title: 'L. 300/1970, art. 8 (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Questions employers may not ask',
                },
                {
                    title: 'D.Lgs. 276/2003, art. 10 (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Questions agencies may not ask',
                },
                {
                    title: 'D.Lgs. 198/2006, art. 27 (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Ban on rejecting candidates for pregnancy or family reasons',
                },
                {
                    title: 'What to do before hiring a domestic worker (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Documents and residence permit',
                },
                {
                    title: 'Decree on the TFR3 form (in Italian)',
                    organization: 'Ministry of Labour',
                    usedFor: 'Severance pay choice when first hired',
                },
            ],
            faqs: [
                {
                    q: 'What documents do I need if they hire me?',
                    a: 'A valid identity document and your Codice Fiscale. If you are not an EU citizen you also need your residence permit, or the receipt if you applied to renew it on time.',
                },
                {
                    q: 'What is the TFR3 form?',
                    a: 'It is the form you use to choose where your severance pay (TFR) goes when a private company hires you. If it is your first job you have 60 days: if you do not choose, you automatically join the pension fund set by your contract. You can also opt out and change your mind later.',
                },
                {
                    q: 'Can they ask at an interview whether I am pregnant or want children?',
                    a: 'No. Employers cannot look into facts that have nothing to do with the job, and the law bans them from rejecting you because of pregnancy or family. They cannot ask about politics, religion or trade unions either.',
                },
                {
                    q: 'Can they keep a copy of my identity card after an interview?',
                    a: 'Usually not. The agency can ask you to show it and note its details, but for Italy’s privacy authority (Garante privacy) a copy is excessive unless a rule requires it.',
                },
            ],
            newcomersNote:
                'Foreign nationals attending interviews should also carry their valid Permesso di soggiorno (or postal renewal receipt) if asked to confirm right to work in Italy. Use the European Europass portal above to build an Italian/English CV.',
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
                'Consult a trade-union desk to calculate unpaid wages and social security differences, and to ask for your employment to be regularised',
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
                'CAF for taxes: income tax return (730), ISEE, IMU, inheritance',
                'Patronato for pensions, NASpI, maternity, disability and family allowances',
                'Trade union for your employment contract: payslip checks, disputes, dismissals, workplace bullying',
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
                    title: 'Patronato services and free assistance (Law 152/2001, Article 8, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Free help without membership',
                },
                {
                    title: 'Services for which a contribution may be requested (Law 152/2001, Article 10, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Procedures not funded by the State',
                },
                {
                    title: 'Patronati: reference legislation (in Italian)',
                    organization: 'Ministry of Labour',
                    usedFor: 'Rules and decrees on patronati',
                },
            ],
            faqs: [
                {
                    q: 'Do I need a trade union card to get help from a Patronato?',
                    a: 'No. By law a Patronato helps everyone, including people who do not belong to any organisation.',
                },
                {
                    q: 'Does a Patronato charge a fee?',
                    a: 'Usually not: the services funded by the State are always free. For some other procedures, listed in a 2015 decree, it may ask you for a contribution: check before you sign the authorisation.',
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
                'Ask for the certificate’s protocol number (PUC) and give it to your employer if your company or your CCNL requires it',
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
                'Waiting until the second day to call the doctor (the certificate does not cover the days before the visit: only with a home visit can it start from the previous day)',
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
                    q: 'Do I have to send a paper certificate to my employer?',
                    a: 'As a rule, no: the certificate is electronic and your employer sees the attestation, without the diagnosis, through the protocol number (PUC) on the INPS portal.',
                },
                {
                    q: 'Can I leave home while on sick leave?',
                    a: 'Only outside the availability time windows. During the windows you can go out only for documented medical visits or treatments, or for justified urgent reasons.',
                },
            ],
        },
    },
}
