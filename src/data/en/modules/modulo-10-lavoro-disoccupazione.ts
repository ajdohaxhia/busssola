import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_10: EnglishModuleTranslation = {
    id: 'modulo-10-lavoro-disoccupazione',
    title: 'Work, Employment Contracts & Unemployment',
    subtitle: 'Checking NASpI payments, reporting changes, online resignations, employment contracts, leave and undeclared work',
    description:
        'Practical English guides to employment procedures in Italy: tracking NASpI unemployment payments, reporting work or income via NASpI-COM, resigning lawfully online, checking employment contracts and CCNL pay scales, maternity/paternity leave and fighting undeclared work.',
    seoTitle: 'Work & Employment in Italy: NASpI, Resignations, Contracts & Leave',
    seoDescription:
        'Clear English guides to Italian labour procedures: checking NASpI status, filing NASpI-COM updates, submitting online resignations, CCNL collective contracts, maternity/paternity leave and workers’ protections.',
    mainEntity: 'INPS / Ministry of Labour / National Labour Inspectorate (INL)',
    topProcedures: [
        'Checking your NASpI unemployment status and payment dates',
        'Reporting income or new work with NASpI-COM',
        'Submitting lawful online resignations (Dimissioni telematiche)',
        'Checking employment contracts, CCNL terms & undeclared work protections',
    ],
    relatedTemplateSlugs: ['naspi-com', 'dimissioni-telematiche'],
    lessons: {
        'naspi-stato-controllo': {
            id: 'naspi-stato-controllo',
            title: 'How to check your NASpI application status',
            seoTitle: 'Checking your NASpI unemployment status & INPS payment dates',
            seoDescription:
                'How to log in to INPS’s Fascicolo Previdenziale del Cittadino with SPID or CIE to track NASpI approval, notifications and payout dates (typically 30–45 days).',
            audience: ['workers'],
            mainEntity: 'INPS (National Social Security Institute)',
            summary:
                'How to verify whether INPS has approved your NASpI unemployment claim and check when payments will arrive.',
            prerequisites: [
                'NASpI claim already submitted',
                'SPID, CIE or CNS login credentials',
            ],
            whatToPrepare: [
                'Digital login credentials',
                'Application protocol number (optional)',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '5 minutes',
            steps: [
                'Log in to the INPS portal',
                'Open “Fascicolo Previdenziale del Cittadino” (Citizens’ Social Security File)',
                'From the left-hand menu, select “Prestazioni” (Benefits) and then “Pagamenti” (Payments)',
                'Check claim status under “Le mie domande” (My applications)',
                'Check the “Notifiche” (Notifications) section for any INPS messages',
            ],
            officialLinksV2: [
                {
                    label: 'Social Security File',
                    useWhen: 'To view your payment history and benefit application progress.',
                    beforeOpening: ['Sign in with SPID', 'Open your personal reserved area'],
                },
            ],
            commonErrors: [
                'Expecting payment the day after applying (processing usually takes 30-45 days)',
                'Ignoring “Sospensione” (Suspension) notices requesting missing paperwork',
            ],
            dontDo: [
                'Do not telephone INPS every day: processing timelines are standard',
                'Do not ignore SMS or email alerts from INPS: they may request supporting documents',
            ],
            ifYouHaveProblems: [
                'Use the online “INPS Risponde” service to query delays on your file',
                'Check that your bank verified your IBAN details properly',
            ],
            checklist: [
                'Signed in to Fascicolo Previdenziale',
                'Checked the Payments (Pagamenti) section',
                'Verified whether any additional documents were requested',
            ],
            faqs: [
                {
                    q: '“How to check your NASpI application status”: how long does it take?',
                    a: 'Indicative time: 5 minutes.',
                },
                {
                    q: '“How to check your NASpI application status”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to check your NASpI application status”: what is the most common mistake to avoid?',
                    a: 'Checking for payment the very next day after applying (approval usually takes 30-45 days).',
                },
                {
                    q: '“How to check your NASpI application status”: what should I have ready?',
                    a: 'Login credentials; claim protocol reference (optional); a previously filed NASpI claim; SPID, CIE or CNS credentials.',
                },
            ],
            sources: [
                {
                    title: 'Citizens’ Social Security File Guide (in Italian)',
                    organization: 'INPS',
                    usedFor: 'INPS portal navigation instructions',
                },
            ],
        },
        'naspi-com-variazioni': {
            id: 'naspi-com-variazioni',
            title: 'How to report changes during NASpI (NASpI-COM)',
            seoTitle: 'Filing NASpI-COM in Italy: reporting new work or income to INPS',
            seoDescription:
                'How to submit mandatory NASpI-COM updates to INPS within 30 days if you start part-time work, short contracts or self-employment while receiving NASpI.',
            audience: ['workers'],
            mainEntity: 'INPS',
            summary:
                'How to report income changes, new employment or self-employment to INPS so you do not forfeit or have to repay NASpI.',
            prerequisites: [
                'Currently receiving or having applied for NASpI',
                'New reportable change (such as starting a job or estimated annual income)',
            ],
            whatToPrepare: [
                'New employer’s details',
                'Activity start date',
                'Expected gross income for the current year',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '10 minutes',
            steps: [
                'Sign in to the INPS portal',
                'Search for the “NASpI-COM” service',
                'Select “Invio comunicazione” (Submit notification)',
                'Choose the reason for your update (such as salaried work or self-employment)',
                'Enter the required contract or income estimate details',
                'Submit the notification and save the receipt',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To submit mandatory employment or income updates to INPS.',
                    beforeOpening: ['Have your new work contract or expected earnings figure to hand'],
                },
            ],
            commonErrors: [
                'Failing to report on-call work (lavoro a chiamata) even for a single day',
                'Underestimating projected earnings (stay slightly conservative rather than too low)',
                'Submitting the update more than 30 days after the event',
            ],
            dontDo: [
                'Do not omit an active Partita IVA (Italian VAT / self-employment number) even if it generates zero income',
                'Do not assume INPS knows automatically: filing NASpI-COM is your personal legal obligation',
            ],
            ifYouHaveProblems: [
                'If the form throws an error, try a different browser or use the INPS Mobile app',
                'Ask a Patronato (state-recognised welfare advice centre) for free help',
            ],
            checklist: [
                'Submitted NASpI-COM within 30 days',
                'Entered projected gross income',
                'Downloaded and saved submission receipt',
            ],
            faqs: [
                {
                    q: '“How to report changes during NASpI (NASpI-COM)”: how long does it take?',
                    a: 'Indicative time: 10 minutes.',
                },
                {
                    q: '“How to report changes during NASpI (NASpI-COM)”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to report changes during NASpI (NASpI-COM)”: what is the most common mistake to avoid?',
                    a: 'Failing to declare on-call work even when it lasts only a single day.',
                },
                {
                    q: '“How to report changes during NASpI (NASpI-COM)”: what should I have ready?',
                    a: 'New employer’s details; start date; expected gross income for the year; active NASpI recipient status.',
                },
            ],
            sources: [
                {
                    title: 'NASpI-COM user guide (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Technical reporting instructions',
                },
            ],
        },
        'dimissioni-telematiche-guida': {
            id: 'dimissioni-telematiche-guida',
            title: 'How to submit online resignations (Dimissioni telematiche)',
            seoTitle: 'Online resignations in Italy: how to resign lawfully on Servizi Lavoro',
            seoDescription:
                'How private-sector employees resign legally in Italy via the Ministry of Labour’s Servizi Lavoro portal using SPID or CIE, notice rules and ITL validation under age 3.',
            audience: ['workers'],
            mainEntity: 'Ministry of Labour and Social Policies',
            summary:
                'The mandatory official procedure for ending a private-sector employment contract lawfully in Italy.',
            prerequisites: [
                'Active subordinate employment contract',
                'SPID or CIE credentials',
            ],
            whatToPrepare: [
                'Employer’s Codice Fiscale (tax code)',
                'Company email or PEC address',
                'Effective resignation date (the day AFTER your last day worked)',
            ],
            estimatedCosts: 'Free (when completed online yourself)',
            timeToComplete: '15 minutes',
            steps: [
                'Sign in to the Ministry of Labour’s “Servizi Lavoro” portal with SPID or CIE',
                'Select “Dimissioni Volontarie” (Voluntary Resignation)',
                'Enter your details and employer details (most fields pre-fill automatically)',
                'Select the effective date of termination (data di decorrenza)',
                'Indicate whether it is an ordinary voluntary resignation or for just cause (giusta causa)',
                'Submit the form: the system automatically emails a certified notice to your employer and the Labour Inspectorate',
            ],
            officialLinksV2: [
                {
                    label: 'Servizi Lavoro Portal',
                    useWhen: 'To submit your statutory online resignation officially.',
                    beforeOpening: ['Check the notice period required in your contract / CCNL'],
                },
            ],
            commonErrors: [
                'Entering the wrong effective date (it must be the first day you are NO LONGER working)',
                'Ignoring your contractual notice period (risking pay deductions for unworked notice)',
                'Believing a hand-signed resignation letter on paper is legally sufficient (it is void for private employees)',
            ],
            dontDo: [
                'Do not use the online form if pregnant or parenting a child under 3 years old: you must validate your resignation in person with the Territorial Labour Inspectorate (ITL)',
                'Do not forget to speak with your employer politely beforehand out of professional courtesy',
            ],
            ifYouHaveProblems: [
                'If your active contract does not appear automatically, use the “Inserimento manuale” (manual entry) option',
                'Contact a trade union (Sindacato) or Patronato for free filing assistance',
            ],
            checklist: [
                'Checked notice period in my CCNL',
                'Entered exact effective date (day after final workday)',
                'Saved confirmation email and submission ID code',
            ],
            faqs: [
                {
                    q: '“How to submit online resignations (Dimissioni telematiche)”: how long does it take?',
                    a: 'Indicative time: 15 minutes.',
                },
                {
                    q: '“How to submit online resignations (Dimissioni telematiche)”: how much does it cost?',
                    a: 'Free (when filed online yourself).',
                },
                {
                    q: '“How to submit online resignations (Dimissioni telematiche)”: what is the most common mistake to avoid?',
                    a: 'Entering the wrong effective date (you must enter the first day you are NO LONGER employed).',
                },
                {
                    q: '“How to submit online resignations (Dimissioni telematiche)”: what should I have ready?',
                    a: 'Employer tax code; company email or PEC; effective date (day AFTER final workday); active subordinate employment relationship.',
                },
            ],
            sources: [
                {
                    title: 'Regulations on online resignations (in Italian)',
                    organization: 'Ministry of Labour and Social Policies',
                    usedFor: 'Statutory termination framework',
                },
            ],
            newcomersNote:
                'Resigning without submitting this official Ministry of Labour form leaves the resignation legally ineffective unless a statutory exemption applies (for example probationary periods or domestic work). Under Law 203/2024 (in force since January 2025), prolonged unjustified absence beyond the CCNL threshold or 15 calendar days can also be treated as constructive resignation notified to the Labour Inspectorate, removing NASpI eligibility.',
        },
        'patto-servizio-personalizzato': {
            id: 'patto-servizio-personalizzato',
            title: 'Personalised Service Pact (Patto di Servizio)',
            seoTitle: 'Italy’s Patto di Servizio Personalizzato (PSP): job-centre obligations',
            seoDescription:
                'What the Patto di Servizio Personalizzato with Italy’s Centro per l’Impiego involves, training and job-search duties, and how failing to attend affects NASpI or ADI.',
            audience: ['workers'],
            mainEntity: 'Centro per l’Impiego (public job centre)',
            summary:
                'The formal agreement between jobseekers and the local public employment centre setting out training, interviews and job-search duties.',
            steps: [
                'Attend your summons from the Centro per l’Impiego (CPI) after submitting a DID',
                'Complete a skills profiling interview with an employment adviser',
                'Sign your Personalised Service Pact (Patto di Servizio Personalizzato — PSP)',
                'Fulfil all agreed commitments (training courses, interviews, active job search) to keep benefits safe',
            ],
            commonErrors: [
                'Missing a Centro per l’Impiego summons without valid justification: this can lead to cuts or complete loss of NASpI and Inclusion Allowance (ADI).',
                'Signing the agreement without reading its obligations carefully: agreed training courses and interviews become enforceable duties.',
                'Failing to update your job centre after starting new work or moving address, leaving the pact out of date.',
            ],
            checklist: [
                'Personalised Service Pact signed',
                'Copy of signed agreement saved',
                'Understand conditionality obligations for keeping NASpI / ADI',
            ],
            faqs: [
                {
                    q: '“Personalised Service Pact (Patto di Servizio)”: what is the most common mistake to avoid?',
                    a: 'Failing to attend a Centro per l’Impiego appointment without good cause: it can trigger reductions or loss of NASpI and ADI.',
                },
                {
                    q: '“Personalised Service Pact (Patto di Servizio)”: what is the first step?',
                    a: 'Attend when summoned by your CPI after releasing your DID declaration.',
                },
            ],
            sources: [
                {
                    title: 'Active labour market policies (in Italian)',
                    organization: 'Ministry of Labour and Social Policies',
                    usedFor: 'Official PSP framework and rules',
                },
            ],
            newcomersNote:
                'Under Italy’s active-inclusion rules, NASpI and Support/Inclusion benefit recipients must also keep their profile updated on the national SIISL platform (siisl.lavoro.gov.it) and sign the digital activation agreement (PAD) when prompted, alongside attending CPI interviews.',
        },
        'busta-paga-lettura': {
            id: 'busta-paga-lettura',
            title: 'How to read an Italian payslip',
            seoTitle: 'Reading an Italian payslip (busta paga): gross, net, INPS & leave',
            seoDescription:
                'How to understand the header, base pay, INPS social contributions, IRPEF tax withholdings, leave balances and TFR lines on an Italian payslip.',
            audience: ['workers'],
            summary:
                'How to read the key sections of an Italian payslip (busta paga): gross pay, take-home pay, deductions, leave balances and TFR.',
            steps: [
                'Check the top header: personal details, job grade (inquadramento) and applicable CCNL agreement',
                'Inspect the central body: basic pay, length-of-service increments (scatti di anzianità), hours worked and public holidays',
                'Check statutory deductions: employee INPS pension contributions and IRPEF personal income tax',
                'Review the footer (“piede”): accrued and taken annual leave / ROL hours, TFR accrual and net take-home pay',
            ],
            commonErrors: [
                'Checking only the final take-home amount without comparing hours, grade and base rate against your CCNL pay table.',
                'Ignoring annual leave and ROL hour balances: unused entitlements may be paid out late or go unnoticed if misrecorded.',
                'Throwing away old payslips: they are crucial evidence for disputes, TFR audits, mortgages and checking INPS contributions.',
            ],
            checklist: [
                'Net salary matches the bank transfer received',
                'Accrued annual leave balance is up to date',
                'Job classification level matches my contract',
            ],
            faqs: [
                {
                    q: '“How to read an Italian payslip”: what is the most common mistake to avoid?',
                    a: 'Looking only at net pay without checking hours worked, classification grade and base pay against your CCNL.',
                },
                {
                    q: '“How to read an Italian payslip”: what is the first step?',
                    a: 'Check the header section: personal details, grade and CCNL agreement.',
                },
            ],
            sources: [
                {
                    title: 'Guide to understanding your payslip (in Italian)',
                    organization: 'CNEL',
                    usedFor: 'Pay-statement structure overview',
                },
            ],
        },
        'contratti-lavoro-tipologie': {
            id: 'contratti-lavoro-tipologie',
            title: 'Fixed-term vs permanent employment contracts',
            seoTitle: 'Italian employment contracts: permanent, fixed-term & apprenticeships',
            seoDescription:
                'Core differences among permanent (tempo indeterminato), fixed-term (determinato, up to 24 months), apprenticeship and agency contracts in Italy.',
            audience: ['workers'],
            summary:
                'Key differences between main Italian employment contract types and the legal protections attached to each.',
            steps: [
                'Permanent (tempo indeterminato): ongoing stability, progressive dismissal protections, no end date',
                'Fixed-term (tempo determinato): fixed end date, statutory maximum of 24 months overall (bar limited legal exceptions)',
                'Apprenticeship (apprendistato): designed for young workers, includes mandatory structured training',
                'Agency work (somministrazione): hired by an accredited employment agency to work at a host company',
            ],
            commonErrors: [
                'Signing without checking the exact contract type, length, grading level and CCNL stated in writing.',
                'Accepting fixed-term renewals beyond statutory caps without asking about legal grounds (causali) or conversion rights.',
                'Mistaking an internship (tirocinio) or freelance collaboration for a subordinate employment contract with matching protections.',
            ],
            checklist: [
                'Permanent (tempo indeterminato): ongoing stability, progressive protections, no end date',
                'Fixed-term (tempo determinato): fixed end date, statutory maximum of 24 months (bar exceptions)',
                'Apprenticeship (apprendistato): designed for young workers, includes mandatory training',
                'Agency work (somministrazione): hired by an agency to work at a client company',
            ],
            faqs: [
                {
                    q: '“Fixed-term vs permanent employment contracts”: what is the most common mistake to avoid?',
                    a: 'Signing without checking the written contract type, end date, job grade and applicable CCNL.',
                },
                {
                    q: '“Fixed-term vs permanent employment contracts”: what is the first step?',
                    a: 'Permanent (tempo indeterminato): ongoing security, statutory protections and no expiry date.',
                },
            ],
            sources: [
                {
                    title: 'Employment contract types (in Italian)',
                    organization: 'Ministry of Labour and Social Policies',
                    usedFor: 'Statutory Italian labour-contract framework',
                },
            ],
        },
        'maternita-paternita-base': {
            id: 'maternita-paternita-base',
            title: 'Maternity & paternity leave basics',
            seoTitle: 'Maternity and paternity leave in Italy: mandatory months & INPS claims',
            seoDescription:
                'Statutory Italian parental rights: 5 months compulsory maternity leave, 10 working days compulsory paternity leave, optional parental leave and INPS filing before leave starts.',
            audience: ['parents'],
            mainEntity: 'INPS',
            summary:
                'Core statutory leave rights and INPS allowances for expectant and new working parents in Italy.',
            steps: [
                'Compulsory maternity leave: 5 months (ordinarily 2 months before and 3 months after childbirth)',
                'Compulsory paternity leave: 10 working days for an employed father',
                'Optional parental leave (congedo parentale): extra elective months paid at a statutory percentage',
                'Submit your online claim to INPS before the leave period begins',
            ],
            commonErrors: [
                'Submitting your INPS claim after leave has already begun: some allowances risk forfeiture for late periods.',
                'Failing to notify your employer of planned leave dates within your contract’s required notice period.',
                'Mixing up compulsory leave, optional parental leave and Assegno Unico child allowance, each of which has separate rules and forms.',
            ],
            checklist: [
                'Compulsory maternity leave: 5 months (ordinarily 2 before and 3 after birth)',
                'Compulsory paternity leave: 10 working days for employed fathers',
                'Optional parental leave: elective months paid as a percentage allowance',
                'Submit your online INPS claim before leave begins',
            ],
            faqs: [
                {
                    q: '“Maternity & paternity leave basics”: what is the most common mistake to avoid?',
                    a: 'Applying to INPS after the leave has already started: certain backdated periods risk losing benefit coverage.',
                },
                {
                    q: '“Maternity & paternity leave basics”: what is the first step?',
                    a: 'Compulsory maternity leave: 5 months (typically 2 before and 3 after delivery).',
                },
            ],
            sources: [
                {
                    title: 'Maternity and paternity leave & allowances (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Statutory leave rules and INPS allowances',
                },
            ],
            newcomersNote:
                'For employed parents, compulsory maternity leave may alternatively be used flexibly (1 month before and 4 after, or all 5 months after birth subject to specialist medical sign-off). Optional parental leave is also separate from the monthly Assegno Unico child allowance.',
        },
        'lavoro-nero-tutele': {
            id: 'lavoro-nero-tutele',
            title: 'Undeclared work (lavoro nero): risks & workers’ rights',
            seoTitle: 'Undeclared work in Italy (lavoro nero): rights and how to report',
            seoDescription:
                'Why working off the books in Italy strips INPS pension and INAIL accident cover, what evidence to preserve, and how to report employers through unions or INL.',
            audience: ['workers'],
            mainEntity: 'Ispettorato Nazionale del Lavoro (INL)',
            summary:
                'Why undeclared cash work leaves you exposed in Italy, and how you can assert pay rights or file an official complaint.',
            steps: [
                'Undeclared work gives you zero INPS pension contributions, zero INAIL workplace accident insurance and no unfair-dismissal protection',
                'If you are working off the books, you can seek contract regularisation with union support',
                'You can submit a formal inspection complaint (esposto) to the National Labour Inspectorate (INL)',
                'Keep solid evidence of actual hours and work done (messages, witnesses, photos)',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To submit a formal labour-inspection complaint for unlawful employment.',
                    beforeOpening: ['Consider seeking confidential guidance from a trade union desk first'],
                },
            ],
            commonErrors: [
                'Failing to keep evidence of work performed (messages, shift schedules, payments, witnesses): proving your claim becomes much harder later.',
                'Waiting years before acting: back-pay claims are subject to strict statutory limitation periods.',
                'Assuming having no written contract means zero rights: wages and social contributions remain legally owed for any work actually carried out.',
            ],
            checklist: [
                'Undeclared work gives no INPS pension credits, INAIL cover or dismissal safeguards',
                'If working off the books, request regularisation support from a trade union',
                'File an official inspection complaint with the National Labour Inspectorate (INL)',
                'Preserve daily evidence of hours worked (messages, witnesses, photos)',
            ],
            faqs: [
                {
                    q: '“Undeclared work (lavoro nero): risks & workers’ rights”: what is the most common mistake to avoid?',
                    a: 'Throwing away evidence of actual work done (messages, rosters, cash receipts, witnesses), which makes enforcing pay rights difficult.',
                },
                {
                    q: '“Undeclared work (lavoro nero): risks & workers’ rights”: what is the first step?',
                    a: 'Understand that undeclared work leaves you with no INPS pension contributions, no INAIL accident cover and no dismissal rights.',
                },
            ],
            sources: [
                {
                    title: 'Worker protections and inspections (in Italian)',
                    organization: 'INL (National Labour Inspectorate)',
                    usedFor: 'Official complaint channels and enforcement',
                },
            ],
        },
        'ccnl-contratto-ricerca': {
            id: 'ccnl-contratto-ricerca',
            title: 'How to find your CCNL in an employment contract',
            seoTitle: 'Finding your Italian CCNL (National Collective Agreement) on CNEL',
            seoDescription:
                'How to locate the exact CCNL and job classification grade on your Italian contract or payslip and verify pay scales and holidays on CNEL’s free archive.',
            audience: ['workers'],
            summary:
                'Italy’s CCNL (National Collective Bargaining Agreement) sets your minimum pay, holidays and notice rules. Here is how to identify which one governs your job.',
            steps: [
                'Read the opening page of your employment contract to locate its exact sector title or code',
                'Look for wording such as “si applica il CCNL Commercio” or “Metalmeccanici” alongside your grade level',
                'If you do not spot it immediately in the contract, check the header box of your monthly payslip for grade and base wage',
                'Look up the full text in CNEL’s public contract archive (Archivio Contratti) to check pay tables, 13th/14th-month bonuses and annual leave hours',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To look up the official full text of a national collective agreement.',
                    beforeOpening: ['You should check the exact CCNL name shown on your contract or payslip'],
                },
            ],
            commonErrors: [
                'Looking solely at gross pay without checking job grade, seniority increments or extra contractual months in the CCNL',
                'Confusing a supplementary company-level agreement with the national sector CCNL',
            ],
            checklist: [
                'Exact CCNL name and grading level identified',
                'Minimum pay scale checked in CNEL’s archive',
                'Read the opening page of your employment contract to spot the exact CCNL title',
                'Search for phrases like “si applica il CCNL Commercio” or “Metalmeccanici” and job level',
                'If missing at first glance, check your payslip header and base pay section',
            ],
            faqs: [
                {
                    q: 'Where can I read the official text of my CCNL for free?',
                    a: 'Inside CNEL’s public collective agreements database (cnel.it/Archivio-Contratti), or through union offices and industry association sites.',
                },
                {
                    q: 'Can an employer apply the wrong collective agreement for my duties?',
                    a: 'Both job classification and the chosen CCNL must reflect the actual business sector and tasks performed; if something looks wrong, ask a trade union or Patronato to review it.',
                },
            ],
            sources: [
                {
                    title: 'National Collective Agreements Archive — CNEL (in Italian)',
                    organization: 'CNEL',
                    usedFor: 'Official CCNL text consultation',
                },
            ],
        },
        'somma-non-imponibile-naspi-cig': {
            id: 'somma-non-imponibile-naspi-cig',
            title: 'Tax-free allowance on NASpI & CIG: when to opt out',
            seoTitle: 'Tax-free allowance on NASpI & CIG in Italy: avoiding tax clawbacks',
            seoDescription:
                'How Italy’s 2026 tax-free allowance (somma non imponibile) and tax reliefs work on NASpI, DIS-COLL and CIG under INPS Message 3649/2026, total-income limits (€20,000) and when to opt out.',
            audience: ['workers'],
            mainEntity: 'INPS',
            summary:
                'From 2026, Italy’s tax-free allowance (somma non imponibile), supplementary treatment and extra tax deduction also apply automatically to NASpI, DIS-COLL, CIG and agricultural unemployment. Thresholds depend on total annual income: here is when to keep or opt out.',
            whenToDo:
                'Before year-end payouts are credited by INPS (December 2026), if you earned other income during the same calendar year.',
            steps: [
                'Add up all annual earnings: payslip wages, INPS benefits (via your Social Security File) and other taxable income',
                'Compare your total with the thresholds in INPS Message No. 3649/2026 (starting from 20,000 euro for the tax-free allowance)',
                'If you stay below the ceiling you need do nothing: payment is credited automatically to the same IBAN as your benefit',
                'If you expect to exceed the limit, submit the online INPS opt-out notice (or visit a Patronato) before the deadline shown inside the service',
                'Keep the confirmation receipt and review Certificazione Unica 2027 before filing your tax return',
            ],
            commonErrors: [
                'Looking solely at NASpI income and forgetting salaries earned earlier or later in the same calendar year',
                'Opting out “just to be safe” without running the numbers: eligible reliefs can still be claimed back on your tax return, though several months later',
            ],
            checklist: [
                'Estimated total 2026 annual income',
                'Decision made (keep automatic payout or opt out)',
                'Opt-out receipt saved safely if submitted',
            ],
            faqs: [
                {
                    q: 'If I opt out, do I lose the relief permanently?',
                    a: 'No. If your final annual income turns out to qualify, you recover the full credit in next year’s Modello 730 or Redditi tax return.',
                },
                {
                    q: 'What happens if I do not opt out and exceed the income cap?',
                    a: 'You will have to pay back the overpaid amount as a tax balance due when filing your annual income tax return.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'To read the official thresholds and online opt-out rules.',
                    beforeOpening: ['Estimate of total 2026 annual income'],
                },
                {
                    useWhen: 'To check benefit amounts already paid to you by INPS.',
                    beforeOpening: ['SPID, CIE or CNS'],
                },
            ],
            sources: [
                {
                    title: 'INPS — Message No. 3649 of 10 November 2026 (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Tax rules on non-pension benefits and opt-out procedure',
                },
            ],
        },
        'naspi-domanda': {
            id: 'naspi-domanda',
            title: 'How to apply for NASpI unemployment benefit',
            seoTitle: 'How to apply for NASpI: INPS unemployment benefit in Italy',
            seoDescription:
                'Step-by-step guide to claiming NASpI from INPS after losing your job: 13 weeks of contributions, the 68-day deadline, IBAN details and the DID declaration.',
            audience: ['workers'],
            mainEntity: 'INPS',
            summary: 'A step-by-step guide to claiming unemployment benefit from INPS after losing your job.',
            prerequisites: [
                'Involuntary loss of employment (dismissal or contract expiry)',
                'At least 13 weeks of contributions in the last 4 years',
                'SPID, CIE or CNS credentials',
            ],
            whatToPrepare: [
                'Codice Fiscale (Italian tax code)',
                'IBAN for the payment (in your name or jointly held)',
                'Your last employment contract or dismissal letter',
                'Payslips from the last few months (just in case)',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '20-30 minutes',
            steps: [
                'Log in to the INPS website with SPID, CIE or CNS',
                'Search for the “NASpI: indennità mensile di disoccupazione” service',
                'Select “Nuova domanda” (New application) and check your personal details',
                'Fill in the fields about your last employment relationship',
                'Enter the IBAN to receive the payment',
                'Declare whether you receive other benefits or income',
                'Submit the application and download the protocol receipt. From 2026, if you request the advance for starting a business, payment is made in two instalments (70% and 30%) under the 2026 Budget Law.',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To start filling in the online application straight away',
                    beforeOpening: ['Make sure you have your SPID to hand', 'Keep your IBAN ready'],
                },
                {
                    useWhen: 'To read all the legal details and the full requirements',
                    beforeOpening: ['Useful if you are unsure about the contribution requirements'],
                },
            ],
            commonErrors: [
                'Sending the application before your last day of work (it must be done AFTER)',
                'Getting the IBAN wrong (the payment will fail)',
                'Forgetting to enter expected income if you have an open Partita IVA (VAT number)',
            ],
            dontDo: [
                'Do not wait more than 68 days from the end of your job: you would lose the right',
                'Do not close the bank account you entered before you have received the payments',
            ],
            ifYouHaveProblems: [
                'Contact the INPS Contact Centre on 803 164',
                'Go to a Patronato for free help filling in the form',
            ],
            checklist: [
                'I checked that I have at least 13 weeks of contributions; if I resigned in the 12 months before the dismissal, I have 13 weeks paid after the resignation',
                'I entered the IBAN correctly',
                'I downloaded the receipt with the protocol number',
                'I know I will have to file the DID within 15 days',
            ],
            faqs: [
                {
                    q: 'When must the NASpI application be filed?',
                    a: 'You have 68 days from the date the employment relationship ended. If you file within 8 days, unemployment benefit starts immediately; otherwise it starts the day after the application.',
                },
                {
                    q: 'What happens if I find a new job?',
                    a: 'If the job is short (under 6 months) NASpI is suspended. If you exceed certain income or duration limits, it lapses. It must always be reported to INPS through NASpI-COM.',
                },
                {
                    q: 'Does NASpI apply to public-sector employees?',
                    a: 'No, NASpI is for private-sector employees on subordinate contracts. Permanent public-sector employees are not entitled to it.',
                },
                {
                    q: 'I resigned and was then dismissed: am I entitled to NASpI?',
                    a: 'It depends. If you resigned from a permanent contract in the 12 months before the dismissal, you need at least 13 weeks of contributions accrued after that resignation. The rule does not apply, for example, to resignation for just cause or during the protected maternity and paternity period (L. 207/2024, INPS Circular No. 98/2025).',
                },
            ],
            sources: [
                {
                    title: 'NASpI — monthly unemployment benefit',
                    organization: 'INPS',
                    usedFor: 'Requirements, 13 weeks, 68 days, DID',
                },
                {
                    title: 'NASpI — institutional fact sheet',
                    organization: 'Ministry of Labour',
                    usedFor: 'Requirements and amount of the benefit',
                },
            ],
        },
        'cpi-iscrizione-guida': {
            id: 'cpi-iscrizione-guida',
            title: 'How to register at the Centro per l’Impiego (Job Centre)',
            seoTitle: 'How to register with Italy’s Centro per l’Impiego (Job Centre)',
            seoDescription:
                'How to register with Italy’s public employment services to access job offers and training: competent job centre, regional portal, SPID or CIE login and the DID.',
            audience: ['workers'],
            mainEntity: 'Ministry of Labour',
            summary:
                'How to register with the public employment services to access job offers and training courses.',
            prerequisites: [
                'Be unemployed or looking for your first job',
                'Live or be domiciled in the area covered by the job centre',
            ],
            whatToPrepare: [
                'Valid identity document',
                'Codice Fiscale (Italian tax code)',
                'Up-to-date CV',
                'Educational qualifications (diplomas, degrees, certificates)',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '20 minutes (online) + interview',
            steps: [
                'Find the Centro per l’Impiego (CPI — job centre) competent for your domicile',
                'Register on your region’s employment portal',
                'Sign in with SPID or CIE',
                'Complete your professional profile and upload your CV',
                'File the DID (Dichiarazione Immediata Disponibilità — declaration of immediate availability)',
                'Book your first appointment to sign the Personalised Service Pact',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To find the address and contact details of the nearest centre',
                    beforeOpening: ['Check the opening hours'],
                },
            ],
            commonErrors: [
                'Thinking that registration is automatic with NASpI (it must be completed with the interview)',
                'Not updating your phone contact details (you will not be called about job offers)',
            ],
            dontDo: [
                'Do not miss scheduled appointments: you risk losing your unemployed status and NASpI',
                'Do not provide false information about your work experience',
            ],
            ifYouHaveProblems: [
                'If the regional portal is not working, call your job centre’s switchboard',
                'If you have a disability, ask to speak to the “Collocamento Mirato” (targeted placement) office (Law 68/99)',
            ],
            checklist: [
                'I found my job centre',
                'I uploaded a CV in PDF format',
                'I filed the DID online',
                'I have an appointment for the Personalised Service Pact',
            ],
            sources: [
                {
                    title: 'Public employment services',
                    organization: 'Ministry of Labour',
                    usedFor: 'Description of services',
                },
            ],
            faqs: [
                {
                    q: '“How to register at the Centro per l’Impiego (Job Centre)”: how long does it take?',
                    a: 'Indicative time: 20 minutes (online) + interview.',
                },
                {
                    q: '“How to register at the Centro per l’Impiego (Job Centre)”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to register at the Centro per l’Impiego (Job Centre)”: what is the most common mistake to avoid?',
                    a: 'Thinking that registration is automatic with NASpI (it must be completed with the interview).',
                },
                {
                    q: '“How to register at the Centro per l’Impiego (Job Centre)”: what should I have ready?',
                    a: 'Valid identity document; Codice Fiscale; up-to-date CV; educational qualifications (diplomas, degrees, certificates).',
                },
            ],
        },
        'did-procedura-online': {
            id: 'did-procedura-online',
            title: 'How to file the DID (Declaration of Immediate Availability)',
            seoTitle: 'Filing the DID online in Italy: declaration of immediate availability',
            seoDescription:
                'How to declare officially that you are available for work in Italy: the SIISL or regional portal, SPID or CIE access, the receipt and the job-centre appointment.',
            audience: ['workers'],
            mainEntity: 'Ministry of Labour',
            summary:
                'The procedure to declare officially that you are available for work and obtain unemployed status.',
            prerequisites: [
                'Be without employment',
                'SPID or CIE credentials',
            ],
            whatToPrepare: [
                'Details of your last employment relationship',
                'Educational qualification',
                'Login credentials',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '10 minutes',
            steps: [
                'Log in to the SIISL portal (siisl.lavoro.gov.it) or your regional employment portal',
                'Select the “Dichiarazione di Immediata Disponibilità” service',
                'Enter the information about your last work experience',
                'Confirm your availability to take part in active labour-market measures',
                'Submit the declaration and save the receipt',
                'Remember that if you apply for NASpI, that application already counts as filing the DID',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To file the DID at national level',
                    beforeOpening: ['Use SPID to sign in'],
                },
            ],
            commonErrors: [
                'Forgetting to confirm the DID with the job centre within the deadline',
                'Not knowing that a NASpI application filed with INPS “counts” as the DID',
            ],
            dontDo: [
                'Do not file the DID if you are working on a full-time contract',
                'Do not ignore a summons from the Centro per l’Impiego after filing the DID',
            ],
            ifYouHaveProblems: [
                'If you are a foreign national and have doubts about your residence permit, contact an immigration office or a Patronato',
                'If you hit technical errors on SIISL, contact the portal’s technical support',
            ],
            checklist: [
                'I filed the DID online or through the NASpI application',
                'I kept the receipt document',
                'I checked the date for the job-centre appointment',
            ],
            sources: [
                {
                    title: 'Guide to the SIISL portal',
                    organization: 'Ministry of Labour',
                    usedFor: 'Operational instructions',
                },
            ],
            faqs: [
                {
                    q: '“How to file the DID (Declaration of Immediate Availability)”: how long does it take?',
                    a: 'Indicative time: 10 minutes.',
                },
                {
                    q: '“How to file the DID (Declaration of Immediate Availability)”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to file the DID (Declaration of Immediate Availability)”: what is the most common mistake to avoid?',
                    a: 'Forgetting to confirm the DID with the job centre within the deadline.',
                },
                {
                    q: '“How to file the DID (Declaration of Immediate Availability)”: what should I have ready?',
                    a: 'Details of your last employment relationship; educational qualification; login credentials; no current employment.',
                },
            ],
        },
        'tfr-orientamento': {
            id: 'tfr-orientamento',
            title: 'TFR (severance pay): basic orientation',
            seoTitle: 'TFR in Italy: how severance pay accrues and when to request an advance',
            seoDescription:
                'What Italy’s TFR severance pay is, how it is set aside, the 60-day choice for contracts from 1 July 2026 and the 70% advance after 8 years with the same employer.',
            audience: ['workers'],
            mainEntity: 'INPS',
            summary:
                'What the “liquidazione” is, how it is set aside and when you can request an advance.',
            steps: [
                'If the contract is signed on or after 1 July 2026, choose within 60 days of hiring whether to leave the TFR in the company or pay it into a pension fund: without a choice, automatic enrolment applies',
                'Check the amount set aside each year on your December payslip or in your Certificazione Unica',
                'If needed (documented medical expenses, buying a first home) and after at least 8 years with the same employer, you can request an advance of up to 70% of the accrued amount',
                'Receive the whole remaining amount when the employment relationship ends, according to the timescales in your CCNL',
            ],
            commonErrors: [
                'Letting the 60 days from hiring lapse (contracts from 1 July 2026) without communicating your choice: the TFR goes to the fund set by the contract',
                'Requesting a TFR advance without 8 years of seniority or without one of the grounds provided by art. 2120 c.c.',
            ],
            checklist: [
                'TFR2 form choice saved',
                'Accrued share checked on the payslip',
                'Choose whether to leave the TFR in the company or pay it into a pension fund: for contracts from 1 July 2026 you have 60 days from hiring',
                'Check the amount set aside each year on the December payslip or in the Certificazione Unica',
                'If needed (documented medical expenses, buying a first home) and after at least 8 years with the same employer, you can request an advance of up to 70% of the accrued amount',
            ],
            faqs: [
                {
                    q: 'Is TFR due even in the case of resignation or dismissal?',
                    a: 'Yes, severance pay accrues for every month of subordinate work and is paid out whatever the reason for the end of the relationship.',
                },
                {
                    q: 'How many times can I request an advance on my TFR?',
                    a: 'An advance under art. 2120 c.c. can be obtained only once during the same employment relationship, unless the CCNL provides better conditions.',
                },
            ],
            sources: [
                {
                    title: 'Severance pay (Trattamento di fine rapporto)',
                    organization: 'INPS',
                    usedFor: 'TFR rules',
                },
            ],
        },
        'malattia-certificato-telematico': {
            id: 'malattia-certificato-telematico',
            title: 'Sick leave and electronic medical certificate',
            seoTitle: 'Sick leave in Italy: electronic INPS certificate and employer notice',
            seoDescription:
                'What to do when you fall ill in Italy: medical certificate from the first day, the electronic INPS transmission with the PUC code and notifying your employer.',
            audience: ['workers'],
            mainEntity: 'INPS',
            summary: 'What to do if you fall ill: from the doctor to notifying your employer.',
            steps: [
                'Go to your GP (or to A&E in the case of hospital admission) from the very first day of sickness',
                'The doctor sends the electronic certificate to INPS and gives you the protocol number (PUC)',
                'Promptly notify your employer of the absence and the PUC, following your company’s or CCNL’s procedures',
                'Respect the availability time windows for medical inspections (for private and public employees, check the INPS circulars in force)',
            ],
            commonErrors: [
                'Being seen days later and asking for retroactive cover beyond the permitted limits (at most the previous day, and only for a home visit)',
                'Giving the wrong availability address or forgetting to report it if you are temporarily away from your residence',
            ],
            faqs: [
                {
                    q: 'Do I have to send the paper certificate to my company?',
                    a: 'As a rule no: the certificate is electronic and the employer sees the statement without the diagnosis through the PUC code on the INPS portal.',
                },
                {
                    q: 'Can I go out while on sick leave?',
                    a: 'Only outside the availability time windows, or for documented medical visits and treatments or justified urgent reasons.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'To check the certificates you have submitted',
                    beforeOpening: ['Have your Codice Fiscale to hand'],
                },
            ],
            sources: [
                {
                    title: 'Electronic sick-leave certificates',
                    organization: 'INPS',
                    usedFor: 'Sick-leave procedure',
                },
            ],
            checklist: [
                'Go to your GP (or to A&E in the case of hospital admission) from the very first day of sickness',
                'The doctor sends the electronic certificate to INPS and gives you the protocol number (PUC)',
                'Promptly notify your employer of the absence and the PUC, following your company’s or CCNL’s procedures',
                'Respect the availability time windows for medical inspections (for private and public employees, check the INPS circulars in force)',
            ],
        },
        'dis-coll-domanda': {
            id: 'dis-coll-domanda',
            title: 'How to apply for DIS-COLL (collaborator unemployment benefit)',
            seoTitle: 'How to apply for DIS-COLL in Italy: collaborator unemployment benefit',
            seoDescription:
                'DIS-COLL is the unemployment benefit for collaborators in Italy: check the INPS fact sheet, file through the correct service with SPID, CIE or CNS and track the claim.',
            audience: ['workers'],
            mainEntity: 'INPS',
            summary:
                'DIS-COLL is the unemployment benefit for collaborators. Requirements, deadlines and the application are on the INPS fact sheet: do not copy the NASpI rules.',
            steps: [
                'Open the INPS DIS-COLL fact sheet and check that you fall within the eligible groups (collaborations, not subordinate employment).',
                'Do not use the NASpI application: it is a different service.',
                'File the online application with SPID, CIE or CNS, or through a Patronato.',
                'Report changes in income or new relationships according to the instructions in the fact sheet.',
                'Check the status in your social security file (Fascicolo previdenziale).',
            ],
            commonErrors: [
                'Sending a NASpI application as a collaborator',
                'Copying the NASpI 68 days without reading the DIS-COLL rules',
            ],
            dontDo: [
                'Do not invent weeks of contributions: only those set out in the INPS fact sheet count',
            ],
            checklist: [
                'DIS-COLL fact sheet read',
                'Application sent through the correct service',
                'IBAN checked',
            ],
            faqs: [
                {
                    q: 'Is it the NASpI for co.co.co. collaborators?',
                    a: 'It is the benefit for collaborators, with its own requirements. Read only the DIS-COLL fact sheet.',
                },
                {
                    q: 'Can I apply for both?',
                    a: 'It depends on the relationships that have ended. INPS pays the benefit that is due: do not send double applications “to be safe” without reading the fact sheets.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'DIS-COLL fact sheet and application',
                    beforeOpening: ['SPID, CIE or CNS'],
                },
                {
                    useWhen: 'Claim status',
                    beforeOpening: ['SPID, CIE or CNS'],
                },
            ],
            sources: [
                {
                    title: 'DIS-COLL — unemployment benefit for collaborators',
                    organization: 'INPS',
                    usedFor: 'Eligible groups and application',
                },
            ],
        },
    },
}
