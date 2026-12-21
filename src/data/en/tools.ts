import type { BenefitCriterion } from '@/data/tools/benefitsData'
import type { CivicProcedureItem } from '@/data/tools/proceduresData'

/**
 * English copy and data overlays for the four Busssola tool pages that were
 * held back in Phase 3. Every threshold, amount, date, law reference and URL
 * mirrors the Italian source page; only the display language changes.
 */

type EnFaq = { question: string; answer: string }

export const EN_NET_SALARY_TOOL = {
    seoTitle: 'Net Salary Calculator from RAL (Italy, 2026) — Busssola',
    seoDescription:
        'Calculate your Italian net monthly and annual salary from gross annual pay (RAL) with 2026 IRPEF rates, 9.19% IVS contributions and TUIR deductions.',
    keywords: [
        'net salary calculator Italy',
        'RAL to net pay',
        'Italian salary after tax calculator',
        'IRPEF 2026 calculator',
        'net monthly salary Italy',
        'Italian payslip simulator',
        'stipendio netto in English',
    ],
    breadcrumbCurrent: 'Net Salary Calculator',
    badge: 'Payslip Simulator',
    title: 'Net Salary Calculator from Gross Annual Pay (RAL)',
    description:
        'Simulate your net monthly pay (over 12, 13 or 14 months) and your net annual income from your gross annual salary (RAL). Includes 2026 IRPEF rates (23%, 33%, 43%), IVS contributions, employee tax deductions and the fiscal wedge cut.',
    courtesyNotice:
        'This is a courtesy translation of an Italian payroll simulator. It models Italian tax and social-security rules only and is for general information, not tax advice. Official Italian sources and your own payslip prevail.',
    appName: 'Busssola Net Salary Calculator',
    appDescription:
        'Simulator for annual and monthly net salary from gross annual pay (RAL) under Italian tax law, automatically translated into English.',
    faqHeading: 'Net salary in Italy: frequently asked questions',
    faqs: [
        {
            question: 'How is net salary calculated from RAL?',
            answer:
                'The simulator first deducts employee IVS social-security contributions (9.19%, or 5.84% for apprentices). It then applies the 2026 IRPEF brackets to the remaining taxable income, subtracts the employee deduction under art. 13 TUIR and the fiscal wedge deduction (L. 207/2024), and finally subtracts regional and municipal surcharges. The exempt wedge allowance and the supplementary tax treatment are added back to the net amount.',
        },
        {
            question: 'Which IRPEF rates does the calculator use?',
            answer:
                'It uses the three 2026 IRPEF brackets: 23% up to €28,000, 33% from €28,001 to €50,000 and 43% above €50,000 (Budget Law 199/2025, art. 1, paragraph 3). The Italian page labels these as “IRPEF 2026”.',
        },
        {
            question: 'Does the calculator include the 2024 “Bonus Natale”?',
            answer:
                'No. The one-off €100 Christmas bonus introduced for 2024 is not part of this simulator, exactly as on the Italian page. The calculation covers ordinary salary, deductions, the wedge cut and surcharges only.',
        },
        {
            question: 'Why does net monthly pay change with 13 or 14 instalments?',
            answer:
                'Annual net income stays the same, but it is divided by the number of monthly instalments you select. With 13 or 14 months, each ordinary payslip is lower because the thirteenth (and fourteenth) month adds an extra payment. The thirteenth month itself is paid without the monthly employee tax deduction.',
        },
        {
            question: 'Are regional and municipal surcharges exact?',
            answer:
                'No. The tool applies a single average regional rate for the region you select plus a flat ~0.8% municipal rate. Many Italian regions and municipalities actually use brackets, exemptions and thresholds, so treat the surcharge line as an estimate.',
        },
    ] as EnFaq[],
    disclaimerTitle: 'Methodological transparency note:',
    disclaimerBody:
        'This simulator applies the 2026 three-bracket IRPEF rates (23%, 33%, 43%), the formulas of art. 13 TUIR and the fiscal wedge cut (L. 207/2024): an extra deduction up to €40,000, an exempt allowance up to €20,000 and the supplementary tax treatment. It is an estimate: regional and municipal surcharges use single average rates, while many regions and municipalities apply brackets and exemption thresholds. It does not account for severance pay (TFR) taxed separately, travel allowances, fringe benefits or deductions for other family members.',
} as const

export const EN_THIRTEENTH_MONTH_TOOL = {
    seoTitle: 'Net 13th-Month Pay Calculator (Tredicesima, Italy) — Busssola',
    seoDescription:
        'Calculate your net Italian thirteenth-month salary (tredicesima) from monthly gross pay or RAL, with accrued months, IVS contributions and 2026 IRPEF rates.',
    keywords: [
        'thirteenth month calculator Italy',
        'tredicesima net pay',
        'net Christmas bonus Italy',
        'Italian 13th month salary',
        'RAL thirteenth month',
        'IRPEF 2026 thirteenth month',
        'when is tredicesima paid',
    ],
    breadcrumbCurrent: 'Thirteenth-Month Pay Calculator',
    badge: 'Christmas Bonus Pay',
    title: 'Net Thirteenth-Month Pay Calculator from Salary or RAL',
    description:
        'Calculate your net thirteenth-month pay (tredicesima) from your monthly gross salary or RAL. A transparent formula based on accrued twelfths (months worked out of 12), 9.19% IVS contributions and 2026 IRPEF rates (23%, 33%, 43%).',
    courtesyNotice:
        'This is a courtesy translation of an Italian payroll simulator. It models Italian payroll rules only and is for general information, not tax advice. Official Italian sources and your own payslip prevail.',
    appName: 'Busssola Net Thirteenth-Month Pay Calculator',
    appDescription:
        'Simulator for gross and net thirteenth-month pay in Italy, with monthly accrual and a breakdown of social-security and tax withholding, translated into English.',
    faqHeading: 'Thirteenth-month pay in Italy: frequently asked questions',
    faqs: [
        {
            question: 'How is the thirteenth month calculated?',
            answer:
                'Gross thirteenth-month pay is calculated by multiplying monthly gross pay by the number of months worked in the calendar year (counting as a full month any period of at least 15 calendar days) and dividing the result by 12. From that gross figure the simulator subtracts employee IVS social-security contributions (9.19%, or 5.84% for apprentices) and IRPEF withholding at the applicable marginal rate.',
        },
        {
            question: 'Why is net thirteenth-month pay lower than a normal payslip?',
            answer:
                'By law, the thirteenth month does not qualify for employee tax deductions (art. 13 TUIR) or family-member deductions (art. 12 TUIR). Those annual tax benefits are already spread across the 12 ordinary payslips. As a result, IRPEF on the Christmas bonus is withheld at the full marginal rate.',
        },
        {
            question: 'When is the thirteenth month paid?',
            answer:
                'In the public sector and schools (NoiPA) it is normally credited between 14 and 16 December through a special payroll run. In the private sector (Commerce, Metalworking and other CCNLs) it is paid by Christmas Eve (20–24 December). INPS pensioners receive it with the December pension instalment on the first banking day of the month.',
        },
        {
            question: 'Who is entitled to the thirteenth month?',
            answer:
                'All employees are entitled — permanent and fixed-term, full-time and part-time, apprentices, in both the private and public sector — as well as all pensioners. It does not apply to self-employed workers, VAT-registered professionals, freelancers, project collaborators or trainees.',
        },
        {
            question: 'Do sickness, maternity or injury periods accrue thirteenth-month pay?',
            answer:
                'Yes. Compulsory maternity and paternity leave, sickness and workplace injury regularly accrue thirteenth-month twelfths. By contrast, optional parental leave, unpaid leave and strike periods do not accrue Christmas-bonus twelfths.',
        },
    ] as EnFaq[],
    sourcesHeading: 'Legal basis and primary official sources',
    sourcesIntro:
        'Thirteenth-month pay (Christmas bonus) is governed by the Italian Civil Code, national collective labour agreements (CCNL) and the Consolidated Income Tax Act (TUIR):',
    sources: [
        {
            badge: 'Normattiva source',
            title: 'D.P.R. 917/1986 — TUIR (Arts. 12 and 13)',
            note: 'Rules on employee and family-member tax deductions (excluded from the 13th month).',
            href: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1986-12-22;917',
        },
        {
            badge: 'INPS source',
            title: 'INPS — Christmas bonus and pension payslip',
            note: 'Payment of the thirteenth month to pensioners and IVS contribution management for employees.',
            href: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.cedolino-della-pensione-50615.cedolino-della-pensione.html',
        },
        {
            badge: 'NoiPA / MEF source',
            title: 'NoiPA — Special salary and thirteenth-month runs',
            note: 'Calendar for the joint December salary and Christmas bonus payment in the public sector.',
            href: 'https://noipa.mef.gov.it/',
        },
    ],
} as const

export const EN_BENEFITS_TOOL = {
    seoTitle: 'Benefits & ISEE Finder for Italy (2026) — Busssola',
    seoDescription:
        'Answer five questions on household size, ISEE band and work status to see which Italian benefits may apply, from Assegno Unico to ADI and utility discounts.',
    keywords: [
        'Italian benefits finder',
        'ISEE benefits calculator Italy',
        'Assegno Unico English',
        'Carta Dedicata a Te requirements',
        'Italian family allowances 2026',
        'ADI inclusion allowance Italy',
        'bonus social bills Italy',
    ],
    breadcrumbCurrent: 'Benefits Finder',
    badge: 'Benefits Orientation',
    title: 'Find Your Public Benefits and Allowances',
    description:
        'Set your household composition, ISEE band and employment status to see in real time which Italian economic supports and discounts you may be entitled to under the rules currently in force.',
    courtesyNotice:
        'This is a courtesy translation. Eligibility rules, ISEE thresholds and official INPS/.gov.it links refer to the Italian system; always confirm details on the official entity’s website before applying. Official Italian sources prevail.',
    appName: 'Busssola Benefits Finder',
    appDescription:
        'Anonymous orientation questionnaire that identifies Italian public benefits and economic supports a household may be entitled to, translated into English.',
    faqHeading: 'Italian benefits and ISEE: frequently asked questions',
    faqs: [
        {
            question: 'What is ISEE and why does it matter?',
            answer:
                'ISEE (Equivalent Economic Situation Indicator) is the Italian indicator of a household’s economic situation, based on income, assets and household size. Almost all the benefits in this finder use ISEE thresholds to decide who is entitled and how much they receive.',
        },
        {
            question: 'Which benefits does the finder cover?',
            answer:
                'It covers nine measures: Assegno Unico e Universale, Carta Dedicata a Te, the social electricity/gas/water bonus, the nursery bonus, Assegno di Inclusione (ADI), Support for Training and Work (SFL), the IRPEF rent deduction for under-31s, the Youth Culture and Merit cards, and Law 104 protections.',
        },
        {
            question: 'Is the result a formal eligibility decision?',
            answer:
                'No. The questionnaire cross-checks official legal criteria to help you discover possible rights. It is not professional advice or a formal assessment by INPS or your municipality. Final amounts and approval depend exclusively on the online applications you submit, supported by a valid ISEE DSU.',
        },
        {
            question: 'Do I need a valid ISEE to use the results?',
            answer:
                'For most income-tested benefits, yes. Without a valid ISEE you may receive only the minimum amount (for example with Assegno Unico) or be excluded. The finder lets you answer “I don’t have an ISEE / I don’t know” so you can still see which measures exist.',
        },
        {
            question: 'Are amounts and thresholds updated to 2026?',
            answer:
                'The catalogue mirrors the figures published on the Italian Busssola page: 2026 ISEE thresholds, 2026–2027 Carta Dedicata a Te values and the structural measures in force. Amounts are indicative and are revalued periodically by the competent authorities.',
        },
    ] as EnFaq[],
} as const

export const EN_PROCEDURE_TOOL = {
    seoTitle: 'Official Italian Procedure Finder (.gov.it Steps) — Busssola',
    seoDescription:
        'Find the first concrete step, documents, times, costs and the correct official .gov.it portal for Italian procedures: CIE, SPID, ANPR, NASpI and passports.',
    keywords: [
        'Italian bureaucracy help English',
        'official procedure finder Italy',
        'CIE lost renewal English',
        'SPID password recovery',
        'NASpI application guide',
        'ANPR change of residence',
        'Italian passport appointment',
    ],
    breadcrumbCurrent: 'Procedure Finder',
    badge: 'Administrative Orientation',
    title: 'Find the Official Procedure',
    description:
        'Select your situation to get the first concrete step, the checklist of documents to prepare, times, costs and the correct official .gov.it portal for your Italian procedure.',
    courtesyNotice:
        'This is a courtesy translation. Procedures, fees and portal links refer to the Italian public administration; always check the official portal before submitting an application or paying a fee. Official Italian sources prevail.',
    appName: 'Busssola Official Procedure Finder',
    appDescription:
        'Deterministic search engine that guides citizens to the first concrete step in Italian administrative procedures, translated into English.',
    faqHeading: 'Italian public procedures: frequently asked questions',
    faqs: [
        {
            question: 'Are the official portals linked here the correct ones?',
            answer:
                'Yes. Every procedure links to the competent public body’s .gov.it portal — the Ministry of the Interior, INPS, the Ministry of Labour, the Ministry of Justice or the Police — plus the full Busssola guide in Italian where available.',
        },
        {
            question: 'Can I complete these procedures without speaking Italian?',
            answer:
                'Many portals are available only in Italian, but the steps, documents and warnings on this page are translated into English so you know what to expect. For complex cases you can ask a CAF, a patronato or a trusted Italian speaker for help.',
        },
        {
            question: 'Do I always need SPID or CIE?',
            answer:
                'Most national portals require SPID, CIE (level 2) or, increasingly, the IT-Wallet. The procedure cards tell you which credentials are needed; some urgent reports, such as a lost identity card, can start with a report to the police.',
        },
        {
            question: 'Are fees and processing times up to date?',
            answer:
                'Fees and times mirror the Italian source page (for example €22.21 for a standard CIE and €116.20 for a passport). They are indicative: official portal tariffs and local office waiting times can change.',
        },
    ] as EnFaq[],
} as const

export const EN_BENEFITS_CATALOG: BenefitCriterion[] = [
    {
        id: 'assegno-unico',
        title: 'Universal Child Allowance (Assegno Unico e Universale, AUU)',
        category: 'famiglia',
        badge: 'Universal Measure',
        summary:
            'Monthly financial support for each dependent child from the 7th month of pregnancy up to age 21 (no age limit for children with disabilities).',
        minChildren: 1,
        amountEstimate:
            'From €58.30 to €203.80 per month per minor child: €203.80 with ISEE up to €17,468.51, €58.30 without ISEE or above €46,582.71. Further top-ups apply.',
        whyApplies: 'You reported at least one dependent child in the household.',
        missingCheck:
            'ISEE 2027 certification to receive the maximum amount (without ISEE you receive the minimum rate).',
        officialEntity: 'INPS',
        officialUrl:
            'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-unico-e-universale-per-i-figli-a-carico-55984.assegno-unico-e-universale-per-i-figli-a-carico.html',
        guideUrl: '/bonus-2027',
        legalStatus: 'enacted',
        applicabilityYear: '2026 (amounts revalued)',
    },
    {
        id: 'carta-dedicata-a-te',
        title: '“Dedicata a Te” Card (Social Card)',
        category: 'famiglia',
        badge: 'Grocery Support',
        summary:
            'Prepaid card for basic food purchases (alcohol excluded). In 2026 it no longer covers fuel and transport.',
        maxIsee: 15000,
        amountEstimate:
            '€500 in 2026 and a further €500 in 2027, for €1,000 in total over the two years, loaded onto the card.',
        whyApplies:
            'Your household has an estimated ISEE within €15,000 and counts at least 3 members.',
        missingCheck:
            'No application needed: INPS draws up the ranking and the municipality publishes the lists of beneficiaries.',
        officialEntity: 'MASAF / INPS / Municipalities',
        officialUrl: 'https://www.masaf.gov.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/25162',
        guideUrl: '/modelli/carta-dedicata-a-te',
        legalStatus: 'temporary',
        applicabilityYear: '2026-2027',
    },
    {
        id: 'bonus-sociale-bollette',
        title: 'Social Electricity, Gas and Water Bonus',
        category: 'energia',
        badge: 'Automatic Discount',
        summary:
            'Direct discount applied monthly to electricity, natural gas and water bills for low-income households.',
        maxIsee: 9796, // 20,000 with 4+ children
        amountEstimate:
            'Discount varying from €150 to over €400 a year, deducted directly from bills.',
        whyApplies:
            'Your ISEE falls within the economic-hardship threshold set by ARERA from 1 January 2026 (up to €9,796, or up to €20,000 for families with at least 4 children).',
        missingCheck:
            'File the ISEE DSU: the discount is activated 100% automatically through the SGAte system.',
        officialEntity: 'ARERA / INPS / Acquirente Unico',
        officialUrl: 'https://www.arera.it/consumatori/bonus-sociale',
        guideUrl: '/moduli/modulo-23-bonus-isee',
        legalStatus: 'enacted',
        applicabilityYear: 'structural',
    },
    {
        id: 'bonus-asilo-nido',
        title: 'Nursery Bonus and Home Support',
        category: 'famiglia',
        badge: 'Fee Reimbursement',
        summary:
            'Financial contribution towards fees for public and authorised private nurseries, or for home-based support arrangements.',
        requiresUnder3: true,
        maxIsee: 40000,
        amountEstimate:
            'Up to €3,600 a year for children born from 1 January 2024 with ISEE up to €40,000 (€1,500 above the threshold or without ISEE); €3,000, €2,500 or €1,500 for children born before 2024 depending on ISEE.',
        whyApplies:
            'You declared children in the nursery age range (0-3 years).',
        missingCheck:
            'Invoices and receipts for monthly fees, paid by traceable means.',
        officialEntity: 'INPS',
        officialUrl:
            'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.bonus-asilo-nido-e-forme-di-supporto-presso-la-propria-abitazione-51105.bonus-asilo-nido-e-forme-di-supporto-presso-la-propria-abitazione.html',
        guideUrl: '/bonus-2027',
        legalStatus: 'enacted',
        applicabilityYear: 'structural',
    },
    {
        id: 'assegno-inclusione',
        title: 'Inclusion Allowance (ADI)',
        category: 'lavoro',
        badge: 'Poverty-Reduction Measure',
        summary:
            'Economic and social/work-inclusion support conditional on signing the Digital Activation Agreement (PAD).',
        maxIsee: 10140,
        eligibleEmployment: ['disoccupato', 'autonomo', 'dipendente'],
        amountEstimate:
            'Up to €500/month multiplied by the equivalence scale (up to over €1,100/month with the rent component).',
        whyApplies:
            'ISEE below €10,140 with minors, people with disabilities or over-60s in the household.',
        missingCheck:
            'Check real estate assets (no more than €30,000 excluding the main home) and movable assets (within €6,000, scaled).',
        officialEntity: 'Ministry of Labour / INPS',
        officialUrl:
            'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-di-inclusione-adi.html',
        guideUrl: '/modelli/assegno-inclusione',
        legalStatus: 'enacted',
        applicabilityYear: 'structural',
    },
    {
        id: 'supporto-formazione-lavoro',
        title: 'Support for Training and Work (SFL)',
        category: 'lavoro',
        badge: 'Work Activation',
        summary:
            'Allowance of €500 a month for employable people aged 18 to 59 who take part in training and job-orientation projects.',
        maxIsee: 10140,
        eligibleEmployment: ['disoccupato'],
        amountEstimate:
            '€500 a month for up to 12 months, extendable by another 12 if a training path is still ongoing at expiry.',
        whyApplies:
            'Unemployed status and household ISEE not above €10,140 a year.',
        missingCheck:
            'Registration on the SIISL platform and formal enrolment in regional courses or traineeships.',
        officialEntity: 'Ministry of Labour / INPS',
        officialUrl:
            'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.supporto-per-la-formazione-e-il-lavoro-sfl-.html',
        guideUrl: '/moduli/modulo-10-lavoro-disoccupazione',
        legalStatus: 'enacted',
        applicabilityYear: 'structural',
    },
    {
        id: 'detrazione-affitto-giovani',
        title: 'IRPEF Rent Deduction for Under-31s',
        category: 'casa',
        badge: 'Tax Relief',
        summary:
            '20% tax deduction on the rent paid for the main home by young people aged 20 and over who have not yet turned 31.',
        requiresRent: true,
        amountEstimate:
            'Minimum deduction of €991.60 up to a maximum of €2,000 a year for the first 4 years.',
        whyApplies:
            'Registered main-home rental contract for young people with total income up to €15,493.71.',
        missingCheck:
            'Contract duly registered with the Revenue Agency and registered residence in the property.',
        officialEntity: 'Revenue Agency (Agenzia delle Entrate)',
        officialUrl:
            'https://www.agenziaentrate.gov.it/portale/',
        guideUrl: '/moduli/modulo-13-casa-residenza',
        legalStatus: 'enacted',
        applicabilityYear: 'structural',
    },
    {
        id: 'carta-cultura-merito',
        title: 'Youth Culture Card and Merit Card',
        category: 'giovani',
        badge: 'Eighteenth-Birthday Bonus',
        summary:
            'Digital vouchers to buy books, music, cinema, theatre, museum and cultural-event tickets.',
        requiresAge18: true,
        amountEstimate:
            '€500 each (up to €1,000 combined if both requirements are met).',
        whyApplies:
            'Young people in the household who have turned 18 or graduated with a score of 100/100.',
        missingCheck:
            'SPID or CIE to register on the Ministry of Culture online platform.',
        officialEntity: 'Ministry of Culture',
        officialUrl: 'https://cartegiovani.cultura.gov.it',
        guideUrl: '/moduli/modulo-22-universita-giovani',
        legalStatus: 'enacted',
        applicabilityYear: 'structural',
    },
    {
        id: 'legge-104-permessi',
        title: 'Law 104 Protections and Civil Disability Benefits',
        category: 'disabilita',
        badge: 'Carer and Disability Protections',
        summary:
            '3 paid days of monthly leave, two-year extraordinary leave, deductions for medical expenses and 4% reduced VAT.',
        requiresDisability: true,
        amountEstimate:
            'Work leave paid at 100% by INPS and tax savings on aids and vehicles.',
        whyApplies:
            'Household members recognised as having a severe disability (art. 3(3) Law 104/92) or acting as carers.',
        missingCheck:
            'Report from the ASL/INPS medical commission certifying severe disability.',
        officialEntity: 'INPS / Ministry of Labour',
        officialUrl:
            'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50098.indennit-per-permessi-fruiti-dai-lavoratori-per-assistere-familiari-disabili-in-situazione-di-gravit-o-fruiti-dai-lavoratori-disabili.html',
        guideUrl: '/moduli/modulo-31-disabilita-legge-104',
        legalStatus: 'enacted',
        applicabilityYear: 'structural',
    },
]

export const EN_CIVIC_PROCEDURES: CivicProcedureItem[] = [
    {
        id: 'cie-smarrimento-rinnovo',
        title: 'Electronic Identity Card (CIE): Theft, Loss or Renewal',
        category: 'documenti',
        keywords: [
            'identity card', 'cie', 'lost identity card', 'cie loss', 'identity card renewal',
            'expired identity card', 'identity card report', 'carta identita',
        ],
        commonScenarios: [
            'I lost my identity card and need a new one urgently',
            'My wallet with the CIE was stolen',
            'My identity card has expired or is about to expire',
        ],
        firstAction:
            'In case of theft or loss, report it immediately to the Carabinieri or State Police (you can also file an online pre-report). If the card has simply expired, you can request renewal up to 180 days before the expiry date.',
        estimatedTime:
            'Appointment at the town hall: 15 minutes. Home delivery: 6 working days.',
        cost:
            'About €22.21 for a standard issue (about €27.37 for a duplicate after loss or damage).',
        documentsNeeded: [
            'Original theft/loss report filed with the police',
            'One recent passport-style photo on a light background (printed or on a USB stick)',
            'Italian tax code (codice fiscale) or health card',
            'Another valid ID document (driving licence or passport), or 2 adult witnesses',
        ],
        whatNeverToDo:
            'Do not go to the town hall without first checking whether your municipality requires booking on prenotazionicie.interno.gov.it.',
        officialPortalName: 'Ministry of the Interior — CIE Booking Portal',
        officialPortalUrl: 'https://www.prenotazionicie.interno.gov.it',
        busssolaGuideUrl: '/moduli/cie-richiesta',
        alternativeProcedures: [
            { title: 'How to recover your CIE PIN and PUK', url: '/moduli/modulo-09-documenti-identita/recuperare-pin-puk-cie/' },
            { title: 'SPID vs CIE vs IT-Wallet comparison', url: '/confronti/spid-cie-it-wallet' },
        ],
    },
    {
        id: 'spid-recupero-credenziali',
        title: 'SPID: Free Activation, Password Recovery or Credential Lock',
        category: 'documenti',
        keywords: [
            'spid', 'spid recovery', 'free spid', 'lost spid password',
            'posteid locked', 'spid credentials', 'spid login not working',
        ],
        commonScenarios: [
            'I no longer remember my SPID password or username',
            'I changed my phone number and no longer receive the OTP SMS',
            'I need to activate a free SPID without paying',
        ],
        firstAction:
            'Do not create a new account: go to your Identity Provider’s login screen (e.g. PosteID, Sielte, Aruba) and click “Forgot password or username”.',
        estimatedTime:
            'Password recovery: 3 minutes. New activation with CIE: 10 minutes.',
        cost:
            'Free with identification via CIE 3.0, CNS or digital signature (or at an enabled post office counter).',
        documentsNeeded: [
            'Email address registered during activation',
            'Mobile phone number linked to the credentials',
            'Holder’s Italian tax code (codice fiscale)',
            'Identity card or CIE if requesting a new activation',
        ],
        whatNeverToDo:
            'Do not pay private services asking €20–30 while promising fast SPID: the online procedure with CIE is immediate and free of charge.',
        officialPortalName: 'AgID — Official SPID Portal',
        officialPortalUrl: 'https://www.spid.gov.it/',
        busssolaGuideUrl: '/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid',
        alternativeProcedures: [
            { title: 'Activating CIE levels 1 and 2 as an alternative to SPID', url: '/confronti/spid-cie-it-wallet' },
        ],
    },
    {
        id: 'cambio-residenza-anpr',
        title: 'Changing Residence Online through ANPR',
        category: 'casa',
        keywords: [
            'change residence', 'change residence online', 'anpr change residence',
            'moving residence', 'residence declaration municipality',
        ],
        commonScenarios: [
            'I moved house and need to update my registered residence',
            'I am moving to another Italian municipality',
            'I am moving in with my partner and changing household',
        ],
        firstAction:
            'Log in with SPID or CIE at anagrafenazionale.interno.gov.it and select “Request a change of residence”. The whole procedure is completed online in 10 minutes without visiting the registry office.',
        estimatedTime:
            'Form: 10 minutes. Registry registration: 2 working days (effective retroactively from the submission date).',
        cost: 'Completely free (no stamp duty or registration tax due).',
        documentsNeeded: [
            'Level 2 SPID or CIE credentials for every adult household member moving',
            'Cadastral details of the property (sheet, parcel, sub-unit) or the rental contract registered with the Revenue Agency',
            'Number plates of registered vehicles and driving licence numbers (for automatic Motorisation Office updates)',
        ],
        whatNeverToDo:
            'Do not forget to upload the legal title to occupy the property (ownership, rental contract or owner’s consent): art. 5 of Decree-Law 47/2014 prohibits registering residence without a title.',
        officialPortalName: 'Ministry of the Interior — National Resident Population Registry',
        officialPortalUrl: 'https://www.anagrafenazionale.interno.gov.it/servizi-anagrafici/cambio-di-residenza/',
        busssolaGuideUrl: '/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr',
        alternativeProcedures: [
            { title: 'Transferring and taking over electricity and gas contracts', url: '/moduli/modulo-13-casa-residenza' },
        ],
    },
    {
        id: 'naspi-disoccupazione-inps',
        title: 'NASpI Unemployment Benefit Application',
        category: 'lavoro',
        keywords: [
            'naspi', 'unemployment', 'naspi application', 'naspi calculation',
            'I lost my job', 'redundancy unemployment', 'how many days for naspi',
        ],
        commonScenarios: [
            'My fixed-term contract ended and was not renewed',
            'I was dismissed by my employer',
            'I resigned for just cause or during maternity',
        ],
        firstAction:
            'Check the employment termination date and submit the online application on the INPS portal within the strict 68-day deadline. If you resigned voluntarily in the 12 months before dismissal, you need 13 weeks of contributions after the resignation (L. 207/2024).',
        estimatedTime:
            'Online form: 20 minutes. First payment: on average 30–45 days from the application.',
        cost:
            'Completely free (directly with SPID/CIE or through a patronato).',
        documentsNeeded: [
            'SPID or CIE credentials to access the MyINPS area',
            'IBAN in the applicant’s name for the benefit payment',
            'Dismissal letter or expired employment contract (even if the employer sends the Unilav communication automatically)',
            'Certification of the conciliation agreement in case of an assisted consensual termination',
            'If you resigned voluntarily in the 12 months before dismissal: 13 weeks of contributions paid after the resignation',
        ],
        whatNeverToDo:
            'Do not wait until the 68th day: if you apply within 8 days of termination, NASpI starts from the eighth day and you lose no monthly instalment.',
        officialPortalName: 'INPS — NASpI Application Service',
        officialPortalUrl:
            'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50593.naspi-indennit-mensile-di-disoccupazione.html',
        busssolaGuideUrl: '/modelli/naspi',
        alternativeProcedures: [
            { title: 'How to calculate accrued severance pay (TFR)', url: '/moduli/modulo-10-lavoro-disoccupazione' },
            { title: 'Support for Training and Work (SFL)', url: '/tool/trova-bonus' },
        ],
    },
    {
        id: 'dimissioni-volontarie-online',
        title: 'Online Voluntary Resignation (Ministry of Labour)',
        category: 'lavoro',
        keywords: [
            'resignation', 'resignation online', 'cliclavoro resignation',
            'handing in notice', 'how to resign', 'resignation notice period',
        ],
        commonScenarios: [
            'I found a new job and need to resign from my old one',
            'I want to resign voluntarily while respecting the notice period',
        ],
        firstAction:
            'Check your category CCNL for the mandatory notice days owed to the employer before setting the effective resignation date.',
        estimatedTime: 'Online form: 10 minutes on Cliclavoro.',
        cost:
            'Completely free if done directly with SPID or CIE.',
        documentsNeeded: [
            'Worker’s Italian tax code and SPID/CIE credentials',
            'Italian tax code or VAT number of the employing company',
            'Company email or PEC address (where the system sends the automatic notification)',
            'National collective agreement applied (CCNL) and job classification level',
        ],
        whatNeverToDo:
            'Do not hand in a simple signed paper letter: the law requires ordinary resignations to be submitted online to be valid.',
        officialPortalName: 'Ministry of Labour — Cliclavoro Online Resignations',
        officialPortalUrl: 'https://servizi.lavoro.gov.it/',
        busssolaGuideUrl: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-dimissioni-telematiche/',
        alternativeProcedures: [
            { title: 'Check your contractual notice days', url: '/moduli/modulo-12-lavoro-diritti' },
        ],
    },
    {
        id: 'truffa-phishing-bancario-sos',
        title: 'Bank Fraud SOS or Click on a Phishing / Smishing Link',
        category: 'emergenza',
        keywords: [
            'fraud', 'bank sms fraud', 'bank transfer fraud', 'emptied account',
            'clicked scam link', 'cloned card', 'phishing bank what to do',
        ],
        commonScenarios: [
            'I clicked on an SMS from a fake bank and entered my credentials',
            'A fake fraud-prevention operator convinced me to make a bank transfer',
            'I see unauthorised charges on my credit or debit card',
        ],
        firstAction:
            'Call your bank’s 24-hour blocking line (active 24 hours a day) immediately and block cards and online banking. If you made an instant bank transfer, ask for an urgent recall attempt.',
        estimatedTime:
            'Card block: immediate (2 minutes on the phone). Report: 30 minutes.',
        cost: 'Free.',
        documentsNeeded: [
            'Bank statement and the number of the disputed transaction',
            'Screenshot of the SMS, email or calling number',
            'Copy of the report filed with the police (State Police or Carabinieri)',
            'Fraudulent-transaction dispute form provided by your bank',
        ],
        whatNeverToDo:
            'Do not delete messages or call history: they are essential legal evidence for reimbursement before the Banking and Financial Ombudsman (ABF).',
        officialPortalName: 'State Police — Online Police Station',
        officialPortalUrl: 'https://www.commissariatodips.it',
        busssolaGuideUrl: '/sos',
        alternativeProcedures: [
            { title: 'Full scam-recognition matrix by channel', url: '/confronti/truffe-come-riconoscerle' },
            { title: 'Dispute form for fraudulent bank transfers', url: '/moduli/modulo-14-soldi-banche-truffe/come-disconoscere-operazione-bancaria-rimborso' },
        ],
    },
    {
        id: 'passaporto-elettronico-questura',
        title: 'Electronic Passport Issue and Renewal',
        category: 'documenti',
        keywords: [
            'passport', 'book passport', 'passport renewal', 'questura passport',
            'passport agenda', 'urgent passport',
        ],
        commonScenarios: [
            'I need to travel outside the European Union and do not have a passport',
            'My passport has expired or has less than 6 months of validity left',
            'I have a work, study or health emergency and cannot find available dates',
        ],
        firstAction:
            'Log in to passaportonline.poliziadistato.it with SPID or CIE to book an appointment at the Questura or police station competent for your residence or domicile.',
        estimatedTime:
            'Appointment at the Questura: 20 minutes. Collection: 15 to 45 working days.',
        cost:
            '€116.20 in total: €73.50 electronic revenue stamp (bought at a tobacconist) + €42.70 to be paid with pagoPA.',
        documentsNeeded: [
            'Printed receipt of the online appointment',
            'Two identical recent passport-style photos on a white background, head uncovered',
            '€73.50 electronic revenue stamp for the passport',
            'Proof of the €42.70 payment via pagoPA',
            'Valid ID document and old passport (for renewals)',
        ],
        whatNeverToDo:
            'If you have a documented travel emergency (flight ticket within 30 days or a medical/employer certificate), do not wait for the standard agenda: use the “Urgent procedure” button to obtain a date within a few days.',
        officialPortalName: 'State Police — Online Passport Agenda',
        officialPortalUrl: 'https://passaportonline.poliziadistato.it',
        busssolaGuideUrl: '/moduli/modulo-11-documenti-identita-avanzata/richiesta-rinnovo-passaporto',
        alternativeProcedures: [
            { title: 'Check CIE validity for travel within the EU', url: '/confronti/spid-cie-it-wallet' },
        ],
    },
]
