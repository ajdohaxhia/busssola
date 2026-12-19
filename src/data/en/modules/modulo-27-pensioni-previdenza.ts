import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_27: EnglishModuleTranslation = {
    id: 'modulo-27-pensioni-previdenza',
    title: 'Pensions & Social Security',
    subtitle: 'INPS pension claims, old-age vs early retirement, APE Sociale, contributions & monthly payslip',
    description:
        'Step-by-step English guides based on INPS (Italian National Social Security Institute) official pages: pension applications, age and contribution rules, APE Sociale, contribution statements, recalculation, degree buyback and SEND notices.',
    seoTitle: 'Italian State Pensions (INPS): Requirements, Claims & Payslip',
    seoDescription:
        'How Italian state pensions work on INPS: old-age and early retirement rules, APE Sociale, checking your contribution record (Estratto Conto), 13th month pay and SEND digital notices.',
    mainEntity: 'INPS',
    topProcedures: [
        'How to submit an INPS pension application',
        'Old-age vs early retirement pension differences',
        'APE Sociale 2026: checking eligibility',
        'How to view your INPS contribution record',
        'Pension recalculation (Ricostituzione) and degree buyback',
        'December pension payslip: 13th, 14th month and €154.94 supplement',
    ],
    relatedTemplateSlugs: ['domanda-pensione-inps'],
    lessons: {
        'domanda-pensione-inps': {
            id: 'domanda-pensione-inps',
            title: 'How to Apply for an INPS Pension',
            seoTitle: 'Apply for an Italian State Pension (INPS): Online Guide',
            seoDescription:
                'How to file your pension claim online on INPS using SPID or CIE, by phone (803 164 / 06 164 164) or free of charge via an authorised patronato.',
            audience: ['Citizens', 'Workers', 'Older Adults'],
            mainEntity: 'INPS',
            summary:
                'You apply for a pension online through INPS (with SPID, CIE or CNS), via the Contact Center or through a patronato (free welfare advice office). Always check your contribution statement first.',
            prerequisites: [
                'SPID (Public Digital Identity System), CIE (Electronic Identity Card) or CNS (National Services Card), or help from a patronato',
                'Contribution statement (Estratto Conto Contributivo) already checked',
            ],
            whatToPrepare: [
                'Identity document',
                'IBAN bank account in your name',
                'Residential address and marital status details',
                'Any contribution periods to buy back (riscatto) or aggregate across schemes',
            ],
            steps: [
                'Check your contribution statement and Citizen’s Social Security File (Fascicolo Previdenziale) on inps.it.',
                'Open the service “Domanda Pensione, Ricostituzione, Ratei, Certificazioni, APE Sociale e Beneficio precoci”.',
                'Select the benefit (old-age, early retirement or whichever option applies on the portal) and complete the guided form.',
                'Alternatively call 803 164 from a landline or 06 164 164 from a mobile phone, or visit a patronato.',
                'Download your receipt and track claim status inside your Fascicolo Previdenziale.',
            ],
            commonErrors: [
                'Submitting a claim without checking credited contribution records first',
                'Confusing the INPS Contact Center with unofficial third-party websites',
            ],
            dontDo: [
                'Do not use links arriving by SMS or WhatsApp pretending to be INPS',
                'Do not lend your SPID PIN to third parties: use INPS digital delegation if someone assists you',
            ],
            checklist: [
                'Contribution statement verified',
                'IBAN checked',
                'Filing receipt with reference number saved',
            ],
            faqs: [
                {
                    q: 'Can I file the pension claim myself?',
                    a: 'Yes, online using SPID, CIE or CNS. If your career covers multiple funds (foreign contributions, buybacks or separate schemes), a patronato can help with your INPS claim free of charge.',
                },
                {
                    q: 'When does an old-age pension start paying out?',
                    a: 'The official INPS guide states that for eligible applicants payment starts from the first day of the month following the one in which all requirements are met. Always check the official sheet for your fund.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'For old-age pension criteria and filing channels',
                    beforeOpening: ['SPID, CIE or CNS if the service requires reserved login'],
                },
                {
                    useWhen: 'To track your claim after submission',
                    beforeOpening: ['SPID, CIE or CNS if the service requires reserved login'],
                },
                {
                    useWhen: 'To locate an INPS-approved patronato',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Old-Age Pension Official Sheet (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Citizen’s Social Security File (Fascicolo Previdenziale) (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: If you worked both in Italy and in another EU/UK/bilateral treaty country, you can normally ask for international totalisation so foreign insurance years count toward Italy’s minimum contribution period without transferring funds. Note also that the third helper link above (patronati directory) currently returns HTTP 404 on INPS—locate an accredited CAF/patronato via patronato home pages or the main INPS portal.',
        },
        'pensione-vecchiaia-vs-anticipata': {
            id: 'pensione-vecchiaia-vs-anticipata',
            title: 'Old-Age Pension and Early Retirement Pension',
            seoTitle: 'Italian Old-Age vs Early Retirement Pension Rules',
            seoDescription:
                'Age (67 in 2026) and contribution rules (20 years; or 42 years 10 months men / 41 years 10 months women for early pension) on INPS.',
            audience: ['Citizens', 'Workers', 'Older Adults'],
            mainEntity: 'INPS',
            summary:
                'In 2026 the old-age pension requires age 67 and 20 years of contributions. Ordinary early retirement remains 42 years and 10 months (men) and 41 years and 10 months (women), with a five-month waiting window.',
            steps: [
                'Read INPS’s “Pensione di vecchiaia” and “Pensione anticipata” information sheets: eligibility depends on when your first contribution was paid and which fund you belong to.',
                'For 2026 the old-age sheet specifies age 67 and at least 20 years of contributions (with distinct rules for workers whose first credit began from 1996 onward and specific groups). Contributions from work, buy-back (riscatto), voluntary payments and notional (figurative) periods all count; the exceptions with 15 years of contributions (d.lgs. 503/1992) and the reduced requirements for people with at least 80% disability still apply.',
                'For ordinary early retirement up to 2026: 42 years and 10 months (men) and 41 years and 10 months (women). In 2026 payment starts five months after meeting those requirements.',
                'Do not add up foreign periods or private professional funds yourself: check your statement and, where needed, ask a patronato.',
                'Submit your application only after confirming the criteria on the INPS sheet that applies to your fund.',
            ],
            commonErrors: [
                'Applying 2027 life-expectancy rules to a 2026 application',
                'Overlooking the waiting window (finestra mobile) on early retirement',
            ],
            dontDo: [
                'Do not rely on unofficial calculators for pension amounts or start dates',
            ],
            checklist: [
                'I read the official INPS sheet for the pension I want to claim',
                'I compared my age and contributions against my official statement',
                'Read INPS’s “Pensione di vecchiaia” and “Pensione anticipata” sheets to check fund rules.',
                'Confirm the 2026 old-age thresholds (age 67 and at least 20 years’ contributions; separate rules for post-1996 first credits).',
                'Check ordinary early-retirement totals up to 2026 (42 years and 10 months men / 41 years and 10 months women) and the 2026 five-month window.',
            ],
            faqs: [
                {
                    q: 'Does age 67 still apply in 2027?',
                    a: 'The INPS sheet specifies 67 years for 2026, 67 years and one month for 2027 and 67 years and 3 months for 2028. Always check the updated page.',
                },
                {
                    q: 'Does early retirement require a minimum age?',
                    a: 'Ordinary early retirement on the INPS sheet is based solely on years of contributions regardless of age, subject to the payment waiting window. Other routes (e.g. purely contributory schemes) carry specific age rules: check the official sheet.',
                },
                {
                    q: 'What changes if your first contribution dates from 1996?',
                    a: 'If your first contribution was credited on or after 1 January 1996, in 2026 you need age 67 and 20 years of contributions, with a pension at least equal to the assegno sociale. Alternatively, age 71 with 5 years of actual contributions (excluding notional periods) is enough, whatever the amount.',
                },
                {
                    q: 'When does the old-age pension start?',
                    a: 'For private-sector employees (FPLD), the self-employed and Gestione separata members it starts on the first day of the month after you meet the requirements or, on request, the month after your application. If you are an employee, you must end your employment. You apply online, through the Contact Center or through a patronato.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: '2026-2028 age and contribution rules',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Early retirement rules and waiting windows',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Old-Age Pension (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Early Retirement Pension (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Regarding the ordinary early-retirement waiting window (finestra mobile), the progressive five-month window in 2026 (rising to 7 months in 2027 and 9 months in 2028) applies specifically to public-sector ex-Casse funds (CPDEL, CPS, CPI, CPUG), whereas ordinary private-sector AGO employees remain subject to a three-month window. Always request an official ECOCERT statement from INPS before handing in your resignation.',
        },
        'ape-sociale-orientamento-2026': {
            id: 'ape-sociale-orientamento-2026',
            title: 'APE Sociale 2026: Checking Eligibility',
            seoTitle: 'APE Sociale 2026 Bridge Allowance: Deadlines & INPS Claim',
            seoDescription:
                'INPS guide to APE Sociale extension to 31 December 2026: verification application windows (31 March, 15 July and 30 November 2026).',
            audience: ['Workers', 'Citizens'],
            mainEntity: 'INPS',
            summary:
                'The scheme is extended to 31 December 2026. Applications to verify eligibility close on 31 March, 15 July and no later than 30 November 2026.',
            steps: [
                'Read the INPS press release and Message no. 128 of 14 January 2026: APE Sociale is extended for workers qualifying in 2026.',
                'Submit the “Verifica delle condizioni di accesso all’APE sociale” application under Pensione e Previdenza > Domanda di pensione.',
                'Keep to the three deadlines: 31 March 2026, 15 July 2026 and in any event no later than 30 November 2026.',
                'If you already meet all conditions when filing verification, INPS reminds you to also file the APE Sociale benefit application itself so you do not lose monthly instalments.',
                'Eligible groups (unemployed, carers, disability, arduous jobs) and contribution years are set out in the law referenced by the message: never guess them—check the INPS PDF. Before applying, compare the required years with your contribution statement.',
            ],
            commonErrors: [
                'Filing only the verification request and forgetting the payment application when already eligible',
                'Missing the final 30 November 2026 deadline',
            ],
            dontDo: [
                'Do not assume APE Sociale ended before 2026: INPS confirms the Budget Law 2026 extended the scheme',
            ],
            checklist: [
                'I read INPS Message 128/2026',
                'I selected the nearest deadline window',
                'I saved the protocol filing receipt',
            ],
            faqs: [
                {
                    q: 'Can I apply for APE if I met the criteria in earlier years?',
                    a: 'Yes—INPS confirms that anyone who satisfied the criteria in previous years without having submitted a request may still apply, provided the qualifying status still applies.',
                },
                {
                    q: 'Do I need a patronato?',
                    a: 'No, it is not mandatory. You can log in with SPID Level 2, CNS, CIE 3.0 or eIDAS; the INPS Contact Center and patronati remain official options.',
                },
                {
                    q: 'What are the requirements?',
                    a: 'You must be at least 63 years and 5 months old and meet one of the conditions of l. 232/2016: unemployment, caring for at least 6 months for a family member with a severe disability (l. 104/1992), civil invalidity of at least 74%, or arduous work. As a rule you need at least 30 years of contributions, 36 for arduous jobs; for women the requirement drops by 12 months for each child, up to 2 years. APE Sociale is paid until you reach the old-age pension age.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Official press release with 2026 deadlines',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Message no. 128/2026 with portal path',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'APE Sociale 2026 Extension & Deadlines (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'INPS Message No. 128 of 14 January 2026 (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'estratto-contributivo-inps': {
            id: 'estratto-contributivo-inps',
            title: 'How to Check Your INPS Contribution Record',
            seoTitle: 'Check Your Italian INPS Contribution Statement (Estratto Conto)',
            seoDescription:
                'How to download your INPS contribution history online, compare it with payslips and CUs, and report missing weeks in Fascicolo Previdenziale.',
            audience: ['Workers', 'Citizens'],
            mainEntity: 'INPS',
            summary:
                'The Estratto Conto Contributivo lists all contributions credited to your record. Check it online; if a work period is missing, you can request a correction inside Fascicolo Previdenziale.',
            steps: [
                'Log in to INPS using SPID, CIE or CNS.',
                'Open “Consultazione estratto conto contributivo/previdenziale”.',
                'Compare employers, dates and contribution weeks/months against your payslips and CU certificates.',
                'If you spot gaps, use the contribution report / correction tool inside Fascicolo Previdenziale.',
                'If you paid into multiple funds (AGO employee fund, Gestione Separata, public funds), check that every fund shows up—otherwise contact the INPS Contact Center or a patronato.',
            ],
            commonErrors: [
                'Assuming checking your statement counts as applying for a pension',
                'Overlooking contributions credited under Gestione Separata (freelance/contractor fund)',
            ],
            dontDo: [
                'Do not wait until just before retirement to verify your contribution history',
            ],
            checklist: [
                'Contribution statement PDF downloaded',
                'Any missing work periods noted',
                'Logged in to INPS with SPID, CIE or CNS.',
                'Opened “Consultazione estratto conto contributivo/previdenziale”.',
                'Checked employers, dates and weeks/months against payslips and CUs.',
            ],
            faqs: [
                {
                    q: 'Does having an extract guarantee pension entitlement?',
                    a: 'No. It is only your contribution history. Entitlement depends on statutory requirements for the specific pension and, where helpful, an official simulation or certification on the INPS pensions portal.',
                },
                {
                    q: 'Can I fix errors on my own?',
                    a: 'You can flag missing or mismatched records to INPS. Updates are not instant: INPS requires supporting documents (payslips, CUs, contracts) and processing time.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'To open your contribution account statement',
                    beforeOpening: ['SPID, CIE or CNS if reserved login is needed'],
                },
                {
                    useWhen: 'For correction reports and linked requests',
                    beforeOpening: ['SPID, CIE or CNS if reserved login is needed'],
                },
            ],
            sources: [
                {
                    title: 'Contribution Account Statement Consultation (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Citizen’s Social Security File (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'ricostituzione-pensione-inps': {
            id: 'ricostituzione-pensione-inps',
            title: 'How to Request a Pension Recalculation (Ricostituzione)',
            seoTitle: 'INPS Pension Recalculation (Ricostituzione della Pensione)',
            seoDescription:
                'When previously omitted contributions prior to your pension start date qualify for INPS recalculation (ricostituzione) via MyINPS.',
            audience: ['Older Adults', 'Citizens'],
            mainEntity: 'INPS',
            summary:
                'A pension recalculation (ricostituzione) adjusts your pension if pre-retirement contributions (credited, mandatory or bought-back) were missing when your pension was first calculated. You file it from the same INPS pension portal.',
            steps: [
                'Read INPS’s “Ricostituzione della pensione” sheet: it applies when contributions that already existed before retirement were left out of the initial award.',
                'Gather an updated contribution statement and proof of the periods to be included.',
                'Submit the claim under “Domanda Pensione, Ricostituzione, Ratei, Certificazioni…”.',
                'Bear in mind the statutory limitation rules explained on the sheet (in certain cases three years from the initial award where the error involved facts already known to INPS).',
                'Follow the outcome in Fascicolo Previdenziale; note that an updated calculation can occasionally reduce the pension if it changes entitlement tiers.',
            ],
            commonErrors: [
                'Requesting a ricostituzione for events occurring after your pension began, which require a different type of application',
            ],
            dontDo: [
                'Do not assume a recalculation automatically increases your pension: INPS re-computes the award under full statutory rules',
            ],
            checklist: [
                'Official INPS sheet read',
                'Application submitted and receipt reference saved',
                'Checked the “Ricostituzione della pensione” guide for pre-retirement omissions.',
                'Prepared updated contribution statement and period evidence.',
                'Submitted via “Domanda Pensione, Ricostituzione, Ratei, Certificazioni…”.',
            ],
            faqs: [
                {
                    q: 'From when does an adjustment take effect?',
                    a: 'According to the INPS sheet, contribution-based recalculations run from the original pension start date, including annual inflation adjustments from that date.',
                },
                {
                    q: 'Do I need a lawyer?',
                    a: 'Not to submit the administrative request. If a claim is rejected and you consider court action, consult a lawyer or patronato; time limits are listed on the INPS sheet.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Guide and online application for pension recalculation',
                    beforeOpening: ['SPID, CIE or CNS if reserved login is needed'],
                },
            ],
            sources: [
                {
                    title: 'Pension Recalculation (Ricostituzione) (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'riscatto-laurea-orientamento': {
            id: 'riscatto-laurea-orientamento',
            title: 'University Degree Buyback (Riscatto di Laurea): INPS Guide',
            seoTitle: 'Italian Pension University Degree Buyback (Riscatto di Laurea)',
            seoDescription:
                'How INPS university degree buyback works: official online cost simulator, eligible study years and pagoPA instalment payments.',
            audience: ['Workers', 'Students'],
            mainEntity: 'INPS',
            summary:
                'Buying back university study years (riscatto di laurea) can add pension contribution time. Run the official INPS cost simulator first and apply only via the INPS portal; it is entirely optional.',
            steps: [
                'Open the INPS page “Ricongiunzioni e riscatti” and the service “Riscatto della laurea ai fini pensionistici”.',
                'Run the official “Simulazione del riscatto di laurea” cost estimator before committing: fees depend on your pension fund, years studied and current law.',
                'Check on the official site which degrees and years qualify (standard statutory course length, excluding overrun years / fuori corso, etc.).',
                'Submit the online request; contribution buyback payments can use pagoPA as detailed in the INPS service.',
                'If you belong to multiple schemes or a private professional fund, verify which fund holds jurisdiction before paying.',
            ],
            commonErrors: [
                'Paying an unofficial commercial quote instead of INPS’s own simulation',
                'Buying back years without simulating whether it actually improves pension timing or amount',
            ],
            dontDo: [
                'Do not mistake degree buyback for a free bonus: it is an optional paid contribution scheme',
            ],
            checklist: [
                'Official INPS simulation completed',
                'Competent pension fund identified',
                'Opened “Ricongiunzioni e riscatti” and “Riscatto della laurea ai fini pensionistici”.',
                'Ran the official “Simulazione del riscatto di laurea” cost estimator before committing.',
                'Checked eligible course types and years on inps.it.',
            ],
            faqs: [
                {
                    q: 'Is buying back a university degree always worth it?',
                    a: 'It depends on your age, contributions already accumulated and cost. Use INPS’s official simulator and, if unsure, consult a patronato—Busssola does not compute buyback charges.',
                },
                {
                    q: 'Can you pay in instalments?',
                    a: 'Payment options (including pagoPA) are set out in INPS’s “Accesso al servizio per pagamento riscatti, ricongiunzioni e rendite”. Check instalment counts and deadlines there.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'INPS degree buyback guide and simulator',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Public-administration payments where supported by the service',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Aggregations and Buybacks (Ricongiunzioni e Riscatti) (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Degree qualifications obtained at universities abroad can also be considered for pension buyback if formally recognised in Italy as equivalent (riconoscimento/equipollenza) or covered under international agreements—verify recognition requirements with INPS or a patronato before submitting.',
        },
        'cu-inps-pensionati-730': {
            id: 'cu-inps-pensionati-730',
            title: 'INPS CU and Modello 730 for Pensioners',
            seoTitle: 'INPS Certificazione Unica (CU) & Modello 730 for Pensioners',
            seoDescription:
                'Where Italian pensioners download their yearly CU from INPS or Cassetto Fiscale to check the precompiled Modello 730.',
            audience: ['Older Adults', 'Citizens'],
            mainEntity: 'INPS / Agenzia delle Entrate',
            summary:
                'INPS pensioners receive their Certificazione Unica (CU) from INPS. If missing, retrieve it in Agenzia delle Entrate’s Cassetto Fiscale to check your precompiled 730 return.',
            steps: [
                'Check your INPS messages (website, mobile app, monthly payslip) for the pension-income CU.',
                'If you cannot locate it, log in to Agenzia delle Entrate’s Cassetto Fiscale and download the Certificazione Unica.',
                'Compare your CU against the precompiled 730: viewing from 30 April 2026, submission from 14 May to 30 September 2026.',
                'To update the bank IBAN where your pension is paid, use INPS’s “Cambiare le coordinate di accredito della pensione” service—never click an SMS link.',
            ],
            commonErrors: [
                'Using a CU from the wrong tax year',
                'Confusing a monthly pension payslip with the annual CU summary',
            ],
            dontDo: [
                'Never read out bank IBAN details to callers pretending to be INPS',
            ],
            checklist: [
                'CU PDF downloaded',
                'Modello 730 cross-checked against CU figures',
                'Checked INPS website, mobile app or payslip notice for your pension CU.',
                'If unavailable there, downloaded CU inside Agenzia delle Entrate Cassetto Fiscale.',
                'Checked precompiled 730 dates (view 30 April 2026; submit 14 May to 30 September 2026).',
            ],
            faqs: [
                {
                    q: 'Does the CU arrive by post?',
                    a: 'INPS publishes statements online across its services. If you have not received a paper copy, Agenzia delle Entrate’s Cassetto Fiscale is the official fallback archive.',
                },
                {
                    q: 'Do I have to file a 730 if pension is my only income?',
                    a: 'It depends on additional income, properties and deductions. The AdE precompiled return displays what is on file—check it or ask a CAF/accountant. The 2026 calendar is on agenziaentrate.gov.it.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'INPS pensioner documents and online services',
                    beforeOpening: ['SPID, CIE or CNS if reserved login is needed'],
                },
                {
                    useWhen: 'Downloading your CU if missing from your payer',
                    beforeOpening: ['SPID, CIE or CNS if reserved login is needed'],
                },
                {
                    useWhen: 'Modello 730/2026 official calendar',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Citizen’s Social Security File (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Cassetto Fiscale — Online Tax Drawer (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: '2026 Precompiled Return Calendar (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'fascicolo-previdenziale-inps': {
            id: 'fascicolo-previdenziale-inps',
            title: 'Citizen’s Social Security File (Fascicolo Previdenziale INPS)',
            seoTitle: 'Fascicolo Previdenziale INPS: Check Claims, IBAN & Payments',
            seoDescription:
                'How to open your INPS Fascicolo Previdenziale del Cittadino to review contributions, registered IBAN, submitted claims and official notices.',
            audience: ['Citizens', 'Workers', 'Older Adults'],
            mainEntity: 'INPS',
            summary:
                'The Fascicolo Previdenziale brings together your contributions, applications and benefit payments. It is the starting hub for pension, NASpI and insurance-record checks.',
            steps: [
                'Open the INPS service “Fascicolo previdenziale del cittadino”.',
                'Check your personal details, contact details and linked bank IBAN.',
                'Inspect the contributions tab and the status of active applications.',
                'Download any official decisions and store them with your filing receipts.',
            ],
            commonErrors: [
                'Confusing the general MyINPS dashboard with the full Fascicolo Previdenziale archive',
            ],
            dontDo: [
                'Do not share screenshots of your Fascicolo on social media or with strangers',
            ],
            checklist: [
                'Successfully logged in',
                'Contact details verified',
                'Opened the “Fascicolo previdenziale del cittadino” service on INPS.',
                'Checked personal details, contact details and linked IBAN.',
                'Reviewed contribution entries and active claim statuses.',
            ],
            faqs: [
                {
                    q: 'Is it the same as the INPS Mobile app?',
                    a: 'The mobile app provides shortcuts to many services including your statement, while the web Fascicolo remains the full archive of your INPS position.',
                },
                {
                    q: 'Can a family member log in on my behalf?',
                    a: 'Only through an official INPS digital-identity delegation (delega)—never using your personal login credentials.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'To open your Fascicolo Previdenziale',
                    beforeOpening: ['SPID, CIE or CNS if reserved login is needed'],
                },
                {
                    useWhen: 'Setting up a delegation so a carer can assist',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Citizen’s Social Security File (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'cedolino-pensione-tredicesima-dicembre': {
            id: 'cedolino-pensione-tredicesima-dicembre',
            title: 'December Pension Payslip: 13th Month, 14th & €154.94 Bonus',
            seoTitle: 'Italian December Pension Payslip: 13th Month & €154.94 Bonus',
            seoDescription:
                'What INPS pays in December (Message 3923/2026): 13th pension instalment, stop to regional/municipal tax deductions, 14th month tranche and €154.94 supplement.',
            audience: ['Older Adults', 'Citizens'],
            mainEntity: 'INPS',
            summary:
                'The December pension payslip brings together the thirteenth-month instalment, the pause on regional/municipal IRPEF surtaxes, any second tranche of the fourteenth-month payment and the 154.94 euro additional amount.',
            steps: [
                'Log in to inps.it with SPID, CIE or CNS and open “Cedolino della pensione” inside your Fascicolo Previdenziale.',
                'Check the payout date (from banking day 1 of the month for bank credits; staggered alphabetically by surname for cash collection at Poste Italiane).',
                'Check the thirteenth-month instalment (pro-rated to the pension months accrued during the year) and the pause on regional and municipal IRPEF surtax withholdings.',
                'If you turned 64 in the second half of the year or are a newly awarded pensioner within income limits, verify the automatic credit of the fourteenth-month payment.',
                'If you receive a contributory pension within the annual minimum limits (€7,954.05 full; €8,108.99 reduced) and IRPEF income caps (€11,931.08 personal; €23,862.15 joint married in 2026), check the €154.94 additional amount (art. 70 of l. 388/2000): if missing, apply online or through a patronato for a pension recalculation (ricostituzione).',
            ],
            commonErrors: [
                'Expecting the €154.94 supplement on welfare-assistance payments (Assegno Sociale, civil disability pension, APE Sociale)',
                'Forgetting that monthly regional and municipal IRPEF surtax deductions resume on January payslips',
            ],
            dontDo: [
                'Do not open links arriving by SMS promising pension payslip “recalculations” or “bonuses”',
            ],
            checklist: [
                'December payslip downloaded from inps.it',
                'Thirteenth-month payment and any bonuses verified',
                'Logged in to inps.it and opened “Cedolino della pensione” in Fascicolo Previdenziale.',
                'Checked payment date (from banking day 1 of the month on accounts; surname schedule at Post Offices).',
                'Checked thirteenth-month pro-rata line and pause of regional/municipal IRPEF surtaxes.',
            ],
            faqs: [
                {
                    q: 'Do I have to apply for the 154.94 euro supplement or the fourteenth-month payment?',
                    a: 'No, INPS credits them automatically when pension and income thresholds are satisfied. Only if a qualifying sum was omitted due to missing income records do you file a pension recalculation (ricostituzione) request.',
                },
                {
                    q: 'Why is the December net higher even before counting the thirteenth month?',
                    a: 'Because instalment deductions for regional and municipal IRPEF surtaxes conclude with the November payment and are not withheld in December.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Checking your monthly pension payslip online',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Checking payments and submitting a recalculation request',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'INPS Message No. 3923 of 27/11/2026 — December 2026 14th Month & Supplement (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Pension Payslip Service Procedure (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Citizen’s Social Security File (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'notifiche-send-indebiti-ricongiunzione': {
            id: 'notifiche-send-indebiti-ricongiunzione',
            title: 'INPS Notices on SEND & Professional Fund Aggregations',
            seoTitle: 'INPS SEND Digital Notices & ADEPP Fund Aggregations',
            seoDescription:
                'How INPS sends overpayment notices via SEND (Message 3801/2026) and updated rules for aggregating Gestione Separata and ADEPP private funds (Message 3900/2026).',
            audience: ['Older Adults', 'Workers', 'Citizens'],
            mainEntity: 'INPS',
            summary:
                'INPS is extending legal digital notifications via SEND (Message 3801/2026) to pension, Assegno Sociale and disability overpayments (indebiti), and clarifying aggregations with private professional funds (Message 3900/2026).',
            steps: [
                'Enable App IO with SPID or CIE, or monitor your PEC (certified email) and the official `notifichedigitali.it` (SEND) portal to receive legally binding INPS notices.',
                'If you do not have a digital address, keep the paper advice notice sent by post and collect the document at an authorised RADD collection counter.',
                'Before paying any sum for alleged pension or disability overpayments (indebiti), inspect the official decision in “Visualizzazione indebiti” inside MyINPS.',
                'If you have contributions in both INPS Gestione Separata and a private professional pension fund (ADEPP), review the updated rules under Message no. 3900/2026 with your fund or a patronato.',
            ],
            commonErrors: [
                'Clicking SMS links imitating SEND notifications or INPS recovery notices instead of opening App IO / notifichedigitali.it directly',
                'Choosing a paid aggregation (ricongiunzione) without comparing free cumulo (cumulative totalisation) first',
            ],
            dontDo: [
                'Never pay payment slips or IBAN transfers arriving in unverified emails without checking MyINPS first',
            ],
            checklist: [
                'App IO / notifichedigitali.it checked',
                'Any overpayment notice verified inside MyINPS',
                'Enabled App IO with SPID/CIE or checked PEC and `notifichedigitali.it` (SEND).',
                'Kept any paper notice to collect acts at a physical RADD desk if lacking digital contacts.',
                'Verified decisions inside “Visualizzazione indebiti” on MyINPS before paying.',
            ],
            faqs: [
                {
                    q: 'Do INPS notifications on SEND have full legal force?',
                    a: 'Yes: SEND (Servizio Notifiche Digitali) legally replaces or complements traditional registered post under Art. 26 D.L. 76/2020. Delivery deadlines run under statutory digital-domicile rules.',
                },
                {
                    q: '“INPS notices on SEND”: what is the commonest mistake to avoid?',
                    a: 'Clicking SMS links mimicking SEND or INPS recovery notices rather than opening App IO or notifichedigitali.it directly.',
                },
                {
                    q: '“INPS notices on SEND”: what is the first step?',
                    a: 'Enable App IO with SPID or CIE or monitor your PEC and `notifichedigitali.it` (SEND) to receive official INPS acts.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'INPS Message no. 3801/2026 on SEND notices',
                    beforeOpening: [],
                },
                {
                    useWhen: 'INPS Message no. 3900/2026 on ADEPP fund aggregation',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Access to the Public Digital Notification Service (SEND)',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'INPS Message No. 3801 of 19/11/2026 — SEND Expansion (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'INPS Message No. 3900 of 26/11/2026 — Gestione Separata & ADEPP (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'INPS Notifications via SEND and RADD Desks (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Setting up a PEC or activating App IO alerts for SEND ensures official Italian fines, tax notices and INPS communications arrive digitally rather than sitting uncollected at a post-office RADD point while statutory objection clocks start ticking.',
        },
    },
}
