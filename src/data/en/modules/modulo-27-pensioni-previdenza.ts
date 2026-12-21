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
                'Age (67 in 2026, one month more in 2027) and contributions (20 years; or 42 years 10 months men / 41 and 10 women for early pension).',
            audience: ['Citizens', 'Workers', 'Older Adults'],
            mainEntity: 'INPS',
            summary:
                'Old-age pension at 67 in 2026 (67 and one month in 2027) with 20 years of contributions; early pension with 42 years 10 months (men) or 41 and 10 (women), one month more in 2027.',
            steps: [
                'Read INPS’s “Pensione di vecchiaia” and “Pensione anticipata” information sheets: eligibility depends on when your first contribution was paid and which fund you belong to.',
                'For 2026 the old-age sheet specifies age 67 and at least 20 years of contributions (with distinct rules for workers whose first credit began from 1996 onward and specific groups). Contributions from work, buy-back (riscatto), voluntary payments and notional (figurative) periods all count; the exceptions with 15 years of contributions (d.lgs. 503/1992) and the reduced requirements for people with at least 80% disability still apply.',
                'For ordinary early retirement up to 2026: 42 years and 10 months (men) and 41 years and 10 months (women); one month more in 2027 and three months more in 2028. The pension starts after a 3-month window. For members of the public-sector funds CPDEL, CPS, CPI and CPUG the window is 5 months in 2026, 7 in 2027 and 9 from 2028 (3 with cumulo).',
                'Do not add up foreign periods or private professional funds yourself: check your statement and, where needed, ask a patronato.',
                'Submit your application only after confirming the criteria on the INPS sheet that applies to your fund.',
            ],
            commonErrors: [
                'Applying 2027 life-expectancy rules to a 2026 application',
                'Overlooking the waiting window (finestra mobile) on early retirement',
                'Believing the window is 5 months for everyone: it is 3, except for some public-sector funds',
            ],
            dontDo: [
                'Do not rely on unofficial calculators for pension amounts or start dates',
            ],
            checklist: [
                'I read the official INPS sheet for the pension I want to claim',
                'I compared my age and contributions against my official statement',
                'I worked out the start date, taking the waiting window into account',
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
                    q: 'When does the early pension start?',
                    a: 'For private-sector employees and the self-employed, 3 months after meeting the requirements (never before the month after the application). For public employees the window is longer for the CPDEL, CPS, CPI and CPUG funds; school staff start on 1 September (AFAM 1 November) of the year they meet the requirement.',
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
                    usedFor: 'Age and contributions 2026-2028',
                },
                {
                    title: 'Early Retirement Pension (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Requirements and start-date windows',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Regarding the ordinary early-retirement waiting window (finestra mobile), the progressive five-month window in 2026 (rising to 7 months in 2027 and 9 months in 2028) applies specifically to public-sector ex-Casse funds (CPDEL, CPS, CPI, CPUG), whereas ordinary private-sector AGO employees remain subject to a three-month window. Always request an official ECOCERT statement from INPS before handing in your resignation.',
        },
        'ape-sociale-orientamento-2026': {
            id: 'ape-sociale-orientamento-2026',
            title: 'APE Sociale 2026: Applications Closed, What Happens Now',
            seoTitle: 'APE Sociale 2026: Applications Closed and 2027 Proposal',
            seoDescription:
                'The 2026 APE Sociale eligibility check closed on 30 November. What happens to filed applications, when to claim and what the 2027 budget bill proposes.',
            audience: ['Workers', 'Citizens'],
            mainEntity: 'INPS',
            summary:
                'The 2026 APE Sociale eligibility check closed on 30 November. What happens to filed applications, when to claim the benefit and what is proposed for 2027.',
            steps: [
                'If you filed the eligibility check, follow the outcome in your INPS reserved area or through a patronato. Applications sent after 15 July (by 30 November 2026) count only if funds remain, and the outcome arrives by 31 December 2026.',
                'If you already meet every requirement and have stopped working, also file the APE Sociale claim without waiting for the outcome: the allowance starts the month after the claim, so every month of delay is an instalment lost.',
                'Did not file the check? It can no longer be filed for 2026. The trial period ends on 31 December 2026.',
                'The 2027 budget bill proposes extending it to 31 December 2027, from age 63 and 6 months: it only applies if approved and published in the Official Gazette.',
                'If the extension becomes law, wait for the INPS message with the 2027 deadlines and recheck your contribution statement.',
            ],
            commonErrors: [
                'Filing only the eligibility check and forgetting the APE Sociale claim when the requirements are already met',
                'Treating the 2027 extension as certain before the budget law is published',
            ],
            dontDo: [
                'Do not resign counting on APE Sociale 2027: the 2027 rules are not law yet',
            ],
            checklist: [
                'I have the receipt of my 2026 eligibility check (if I filed it)',
                'I filed the APE Sociale claim if I already meet every requirement',
                'I am following the approval of the 2027 budget law',
            ],
            faqs: [
                {
                    q: 'Can I still file the eligibility check for 2026?',
                    a: 'No: the final deadline was 30 November 2026.',
                },
                {
                    q: 'What were the requirements in 2026?',
                    a: 'Age 63 and 5 months or more and one of the legal conditions: unemployment, caring for at least 6 months for a family member with a severe disability (l. 104/1992), civil invalidity of at least 74% or arduous work. As a rule at least 30 years of contributions, 36 for arduous jobs (32 for some groups); for women the requirement drops by 12 months per child, up to 2 years.',
                },
                {
                    q: 'What about people who met the requirements in earlier years?',
                    a: 'In 2026 INPS also accepted people who had met them earlier and had not applied yet, if the conditions still applied. For 2027 you need the law and a new INPS message.',
                },
                {
                    q: 'How long is APE Sociale paid?',
                    a: 'Until you reach the old-age pension age.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Press release with the 2026 deadlines',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Message no. 128/2026 with the application path',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'APE Sociale 2026 Extension & Deadlines (in Italian)',
                    organization: 'INPS',
                    usedFor: '2026 deadlines and requirements',
                },
                {
                    title: 'INPS Message No. 128 of 14 January 2026 (in Italian)',
                    organization: 'INPS',
                    usedFor: '2026 deadlines and claiming so as not to lose instalments',
                },
                {
                    title: 'APE Sociale: Eligibility Check Service Page (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Start date, reduction for mothers and contribution requirements',
                },
                {
                    title: 'DPCM 88/2017, art. 4: Late Applications (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Late applications and available funds',
                },
                {
                    title: 'DPCM 88/2017, art. 6: Outcome Notices (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Outcome of late applications by 31 December',
                },
                {
                    title: '2027 Budget Bill, A.C. 3174-bis Committee Text (in Italian)',
                    organization: 'Chamber of Deputies',
                    usedFor: 'Proposed extension to 2027',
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
            title: 'How to Request an INPS Pension Recalculation (Ricostituzione)',
            seoTitle: 'INPS Pension Recalculation (Ricostituzione della Pensione)',
            seoDescription:
                'How to ask INPS to recalculate your pension for missing contributions or incomes: online, Contact Center or patronato, processing times and deadlines.',
            audience: ['Older Adults', 'Citizens'],
            mainEntity: 'INPS',
            summary:
                'File it online with INPS, through the Contact Center or a patronato to have your pension recalculated with missing contributions or incomes. It is free.',
            synthesis:
                'A ricostituzione is the recalculation of a pension already awarded. The most common cases: contributions dated before the pension start that were not counted (contribution-based) and incomes to declare or correct for income-linked amounts such as the minimum top-up, social increases and the 14th month (income-based).',
            whenToDo: 'When contributions from before the start date are missing, when INPS asks for your incomes or when a supplement already paid needs correcting.',
            whereToDo: 'On the INPS website (SPID, CIE or CNS), through the Contact Center on 803 164 (free from landlines) or 06 164 164 from mobiles, or through a patronato.',
            timeToComplete: 'INPS processing: 85 days for contribution-based or document-based recalculations, 115 for pensions under international agreements.',
            estimatedCosts: 'Applying to INPS is free.',
            whatToPrepare: [
                'SPID, CIE or CNS, or a patronato filing for you',
                'The details of the pension to recalculate, shown in your INPS reserved area',
                'An up-to-date contribution statement',
                'Documents for the periods or incomes to count (payslips, CU, certificates, tax returns)',
            ],
            steps: [
                'Work out which application you need: contribution-based recalculation (contributions before the start date), income-based (incomes for the minimum top-up, increases or 14th month) or a supplemento if you paid contributions after retiring.',
                'Compare your contribution statement with the award decision and note the missing periods or data.',
                'Sign in to the INPS website and open “Ricostituzione pensione - Domanda” (Pensione e Previdenza > Domanda di pensione), or call the Contact Center or visit a patronato.',
                'Choose the type of recalculation, fill in the form, attach the documents and submit.',
                'Save the receipt with the protocol number and check the status in your reserved area.',
                'Read the decision: new amount, arrears and any sums owed. If you disagree, talk to a patronato or a lawyer straight away.',
            ],
            commonErrors: [
                'Asking for a recalculation for contributions paid after retiring: that needs a supplemento',
                'Waiting too long: for errors in the first calculation on data INPS already had, the limit is 3 years',
                'Assuming a recalculation always increases the pension: it can also reduce it',
                'Ignoring INPS reminders about your incomes: the linked amounts can be revoked',
            ],
            dontDo: [
                'Do not apply without checking your statement first: if periods already counted are dropped, you can lose entitlement to the pension',
                'Do not hand over SPID or documents to anyone promising guaranteed increases',
            ],
            checklist: [
                'I know whether I need a recalculation or a supplemento',
                'I compared my contribution statement with the pension award',
                'I collected the documents for the periods or incomes',
                'I saved the receipt with the protocol number',
            ],
            faqs: [
                {
                    q: 'What is the difference between ricostituzione and supplemento?',
                    a: 'A ricostituzione reviews the calculation for contributions before the start date or for incomes. A supplemento adds contributions paid after retiring: normally after 5 years (once after 2 if you have reached pension age); in the Gestione Separata the first time after 2 years. If a supplemento already paid is wrong, there is the “Ricostituzione per variazione dati supplemento”.',
                },
                {
                    q: 'Is there a deadline?',
                    a: 'If a pension awarded from 6 July 2011 was wrong from the start on data INPS already knew, you have 3 years from the award decision (or from the first payment if you do not have it). For later events there is no forfeiture, but arrears are time-barred after 5 years.',
                },
                {
                    q: 'From when does an increase apply?',
                    a: 'From the original pension start date, with inflation adjustments applied from that date. Arrears are paid within the 5-year limitation period.',
                },
                {
                    q: 'Can a recalculation reduce my pension?',
                    a: 'Yes. INPS recalculates under the rules in force at the original start date: the amount can go up or down. Overpaid sums can be recovered (10-year limitation).',
                },
                {
                    q: 'INPS asked for my incomes: what do I do?',
                    a: 'Send them with an income-based recalculation by the date in the notice. In 2026, for 2022 incomes, INPS withheld 5% of the pension from people who had not replied and provided for the linked amounts to be revoked after 15 September.',
                },
                {
                    q: 'I did not receive the 14th month: do I need a recalculation?',
                    a: 'If you are at least 64, your income is up to twice the minimum pension and you think you are entitled, you can use the “Ricostituzione reddituale quattordicesima - Domanda” service.',
                },
                {
                    q: 'Do I need a lawyer?',
                    a: 'Not for the administrative application. To challenge a refusal in court, talk to a lawyer or patronato: the forfeiture time limits are on the INPS page.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Guide and online application for pension recalculation',
                    beforeOpening: ['SPID, CIE or CNS if reserved login is needed'],
                },
                {
                    useWhen: 'Checking contributions and the outcome',
                    beforeOpening: ['SPID, CIE or CNS if reserved login is needed'],
                },
            ],
            sources: [
                {
                    title: 'Pension Recalculation (Ricostituzione) (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Who can apply, start date, forfeiture, limitation and channels',
                },
                {
                    title: 'Pension Supplement for Pensioners Still Paying Contributions (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Difference from a recalculation',
                },
                {
                    title: 'Table of INPS Processing Time Limits (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Processing times',
                },
                {
                    title: 'August 2026 Pension Payslip: Withholding for 2022 Incomes (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Income-based recalculation and reminders',
                },
                {
                    title: '14th Month Payment (Quattordicesima) (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Income-based recalculation for the 14th month',
                },
                {
                    title: 'INPS Message No. 1027 of 11 March 2024 (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Correcting a supplement already paid',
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
                'Compare your CU against the precompiled return. For 2026 the 730 had to be sent by 30 September; the Redditi PF form by 2 November, or late by 1 February 2027.',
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
                'Return cross-checked against CU figures',
                'Any differences checked with INPS or a CAF',
            ],
            faqs: [
                {
                    q: 'Does the CU arrive by post?',
                    a: 'INPS publishes statements online across its services. If you have not received a paper copy, Agenzia delle Entrate’s Cassetto Fiscale is the official fallback archive.',
                },
                {
                    q: 'Do I have to file a 730 if pension is my only income?',
                    a: 'It depends on additional income, properties and deductions. The AdE precompiled return displays what is on file—check it or ask a CAF/accountant.',
                },
                {
                    q: 'I did not file a return and I had to: is it too late?',
                    a: 'For 2025 income you can file the 2026 Redditi PF form late by 1 February 2027 (90 days after the 2 November deadline): it is valid, but there is a penalty. Ask a CAF.',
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
                    useWhen: '2026 precompiled return calendar',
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
                    usedFor: '2026 deadlines and late filing',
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
