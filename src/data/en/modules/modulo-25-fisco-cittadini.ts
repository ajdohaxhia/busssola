import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_25: EnglishModuleTranslation = {
    id: 'modulo-25-fisco-cittadini',
    title: 'Taxes & Citizens',
    subtitle: 'Agenzia delle Entrate services, Modello 730 tax return, CU, refunds and tax safeguards',
    description:
        'Practical English guides to Agenzia delle Entrate (Italian Revenue Agency) online services: precompiled Modello 730, Cassetto Fiscale, CU income certificates, tax refunds, TV licence exemptions and bank-audit rights.',
    seoTitle: 'Italian Taxes for Citizens: Modello 730, CU, Refunds & AdE',
    seoDescription:
        'How to navigate Italian personal income tax: 2026 precompiled Modello 730 dates, finding your CU on Cassetto Fiscale, bank refunds, TV licence exemption and taxpayer rights.',
    mainEntity: 'Agenzia delle Entrate',
    topProcedures: [
        'Precompiled Modello 730: 2026 calendar and filing',
        'CU (Certificazione Unica): where to download it',
        'Cassetto Fiscale: what it stores',
        'Agenzia delle Entrate tax refunds (registering an IBAN)',
        'TV licence (Canone RAI): exemption rules and deadlines',
        'Tax inspections on bank accounts: prior authorisation rules',
    ],
    relatedTemplateSlugs: ['730-1-otto-cinque-due', 'redditi-pf'],
    lessons: {
        '730-precompilato-base': {
            id: '730-precompilato-base',
            title: 'Precompiled 730 (2026): Deadlines Passed, What to Do Now',
            seoTitle: 'Modello 730/2026: Missed the Deadline? What to Do Now',
            seoDescription:
                'The 2026 Modello 730 closed on 30 September. File a late Redditi PF return by 1 February 2027, correct a return and keep your receipts.',
            audience: ['Citizens', 'Workers'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Modello 730/2026 had to be filed by 30 September. What you can still do: a late Redditi PF return by 1 February 2027, corrections and receipts.',
            synthesis:
                'The 2026 deadlines for Modello 730 have passed: online filing closed on 30 September and the supplementary 730 through a CAF on 26 October. If you had to file and did not, you can still send the Redditi PF form late by 1 February 2027.',
            whenToDo: 'Now, if no 2026 return is on file or the one sent needs correcting.',
            whereToDo: 'Agenzia delle Entrate reserved area (SPID, CIE or CNS), or through a CAF or accountant.',
            whatToPrepare: [
                'Certificazione Unica 2026 (2025 income)',
                'The receipt of the return already filed, if any',
                'Expenses and documents to check (medical costs, mortgage interest, education, dependants)',
            ],
            steps: [
                'Log in to the Agenzia delle Entrate reserved area and check whether a 2026 return is on file: download the receipt and Form 730-3.',
                'If you have a withholding agent (employer or INPS), 730 refunds and charges go through your payslip or pension: compare the amounts with Form 730-3.',
                'Filed nothing although you had to? Modello 730 can no longer be sent: use the 2026 Redditi PF form, through the web application or the Redditi PF On line 2026 software, by 1 February 2027.',
                'Sent a wrong return? The supplementary 730 through a CAF had to be filed by 26 October: now you correct it with a supplementary Redditi return, ideally with a CAF.',
                'For returns filed in 2027 (2026 income), check the calendar on the Agenzia website: the dates are not published yet.',
            ],
            commonErrors: [
                'Thinking you can still send Modello 730: after 30 September only the Redditi form remains',
                'Waiting beyond 1 February 2027: after 90 days the return counts as omitted',
                'Clicking links sent by SMS instead of using the official website',
            ],
            checklist: [
                'I checked whether my 2026 return is on file',
                'I saved the receipt and Form 730-3 (or the Redditi receipt)',
                'If I had to file and did not, I will send the Redditi form by 1 February 2027',
            ],
            faqs: [
                {
                    q: 'Can I still file Modello 730/2026?',
                    a: 'No. Filing closed on 30 September 2026 and the supplementary 730 through a CAF on 26 October. If you had to file, use the Redditi PF form.',
                },
                {
                    q: 'What is a late return (dichiarazione tardiva)?',
                    a: 'A return filed within 90 days of the deadline: for the 2026 Redditi PF form, by 1 February 2027. It is valid, but there is a penalty, which ravvedimento can reduce.',
                },
                {
                    q: 'I did not pay the second advance due on 30 November: what do I do?',
                    a: 'Pay it with an F24 and ravvedimento operoso: the reduced penalty is 1.25% until 30 December 2026 and 1.39% until the end of February 2027, plus statutory interest (1.6% a year in 2026, 3.4% in 2027).',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'For the data in the 2026 precompiled return',
                    beforeOpening: ['SPID, CIE or CNS'],
                },
                {
                    useWhen: 'For the calendar and late filing',
                    beforeOpening: [],
                },
                {
                    useWhen: 'For how and where Modello 730 was filed',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: '2026 Precompiled Return Calendar (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: '2026 deadlines and late filing',
                },
                {
                    title: 'When and How to File 730 2026 (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Filing channels and withholding agent adjustment',
                },
                {
                    title: 'The 2026 Precompiled Return (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Filing window for the Redditi form',
                },
                {
                    title: 'Ravvedimento Operoso: How to Regularise (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Late return and reduced penalties',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Modello 730 can only be used if you were tax resident in Italy for the tax year in question and received employment, pension or assimilated income—otherwise (including foreign assets/IVAFE/RW declarations where required or non-resident income) you usually file Modello Redditi PF instead.',
        },
        'cu-dove-trovarla': {
            id: 'cu-dove-trovarla',
            title: 'CU (Certificazione Unica): Where to Find It',
            seoTitle: 'Where to Download Your Italian CU (Certificazione Unica)',
            seoDescription:
                'How to get your Certificazione Unica from your employer, INPS or your Agenzia delle Entrate Cassetto Fiscale if not delivered by 16 March.',
            audience: ['Citizens', 'Workers'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'The Certificazione Unica (CU) is the official yearly statement of your Italian earnings and tax withheld. Here is how to retrieve it if an employer has not handed it to you.',
            steps: [
                'Ask your employer or pension body (statutory delivery deadline is 16 March)',
                'If you have not received it, log in to your “Cassetto Fiscale” (Tax Drawer) on agenziaentrate.gov.it',
                'Open “Dichiarazioni fiscali” > “Certificazione Unica”',
                'Download the PDF of your CU',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To download your CU independently',
                    beforeOpening: ['Login via SPID or CIE'],
                },
            ],
            sources: [
                {
                    title: 'Cassetto Fiscale — Online Tax Drawer (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Document retrieval',
                },
            ],
            checklist: [
                'Ask your employer or pension provider (due by 16 March)',
                'If missing, log in to your “Cassetto Fiscale” on agenziaentrate.gov.it',
                'Navigate to “Dichiarazioni fiscali” > “Certificazione Unica”',
                'Download your CU PDF',
            ],
            commonErrors: [
                'Completing a 730 without comparing your CU figures against pre-loaded data.',
                'Ignoring a missing CU: demand it immediately from the withholding agent, who is legally required to issue it.',
                'Downloading your CU from email links: always log directly into Agenzia delle Entrate or your employer/INPS portal.',
            ],
            newcomersNote:
                'For newcomers to Italy: If you changed jobs or received INPS benefits (such as NASpI) during the same calendar year, you will have multiple CU certificates and must check every single one—holding multiple CUs with no combined year-end reconciliation normally creates a tax balance due (conguaglio) when filing.',
        },
        'cassetto-fiscale-cos-e': {
            id: 'cassetto-fiscale-cos-e',
            title: 'Cassetto Fiscale (Online Tax Drawer): What It Is',
            seoTitle: 'What Is Agenzia delle Entrate Cassetto Fiscale?',
            seoDescription:
                'What Italy’s online Cassetto Fiscale holds: past tax returns, CU statements, refunds, F24 payments and registered lease contracts.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Your personal archive at Agenzia delle Entrate: holds past tax returns, tax refunds, registered deeds and F24 tax payments.',
            steps: [
                'Log in to the Agenzia delle Entrate reserved area',
                'Search for “Cassetto Fiscale” in the Servizi menu',
                'Review your personal details, past years’ tax returns and F24 payments made',
            ],
            checklist: [
                'I verified that my registered address is accurate',
                'I checked my F24 payment history',
                'I viewed my Certificazione Unica statements',
            ],
            sources: [
                {
                    title: 'Cassetto Fiscale Overview (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Service description',
                },
            ],
            commonErrors: [
                'Sharing your SPID credentials with third parties instead of appointing an authorised accountant officially.',
                'Failing to check recorded F24 payments before paying a tax notice.',
                'Confusing Cassetto Fiscale (Revenue Agency) with unpaid tax-bill arrears held at Agenzia delle Entrate-Riscossione (AdER).',
            ],
        },
        'rimborsi-agenzia-entrate': {
            id: 'rimborsi-agenzia-entrate',
            title: 'Agenzia delle Entrate Tax Refunds',
            seoTitle: 'Italian Tax Refunds: Bank IBAN & Cassetto Fiscale',
            seoDescription:
                'How IRPEF tax refunds arrive in Italy via payroll (730) or direct Agenzia delle Entrate bank transfer once your IBAN is registered.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'How to receive your refund if your Modello 730 shows a tax credit or you are owed a repayment by the Revenue Agency.',
            steps: [
                'If you have an employer, the refund arrives directly in your payslip (usually in July)',
                'If you have no withholding agent, Agenzia delle Entrate pays you directly',
                'Register your IBAN on the Agenzia website to speed up payment and avoid cheques: the account must be in your name',
                'Monitor the refund status inside your Cassetto Fiscale',
            ],
            dontDo: [
                'Do not wait for a paper cheque when you can register an IBAN (paper payout takes far longer)',
                'Do not fall for SMS scams asking for bank card or login details for “tax refunds”',
            ],
            checklist: [
                'I registered my IBAN in the Agenzia reserved area',
                'I checked the settlement outcome of my return (730 or Redditi PF)',
                'I checked the “Rimborsi” section inside Cassetto Fiscale',
            ],
            sources: [
                {
                    title: 'Tax Refunds Guidance (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Refund payment rules',
                },
                {
                    title: 'Refunds: frequently asked questions (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Cheque, IBAN and heirs',
                },
                {
                    title: 'Refunds: what to do if the payment fails (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Second payment and tax bills',
                },
                {
                    title: 'Paying debts by offsetting (in Italian)',
                    organization: 'Agenzia delle Entrate-Riscossione',
                    usedFor: 'Offset proposal, 60 days and seizure',
                },
            ],
            faqs: [
                {
                    q: 'I did not give an IBAN: how will I get my refund?',
                    a: 'By a Poste Italiane cheque sent by registered post. You have 60 days from the issue date to cash it at a post office or pay it into an account in your name.',
                },
                {
                    q: 'The refund cheque has expired: have I lost the money?',
                    a: 'No, the Agenzia tries to pay you a second time by itself. If you do not cash that one either, you must apply to your office.',
                },
                {
                    q: 'My father has died: does his refund go to the heirs?',
                    a: 'Yes. If you have filed the inheritance declaration (dichiarazione di successione) and there is no will, each heir automatically receives their share. Otherwise the office asks for documents proving that you are heirs.',
                },
                {
                    q: 'I have unpaid tax bills (cartelle): will the refund still arrive?',
                    a: 'Not straight away, if they exceed 1,500 euros in total: Agenzia delle Entrate-Riscossione first proposes using the refund to pay them. If you refuse or do not reply within 60 days, it can seize the refund (pignoramento), with extra costs charged to you.',
                },
            ],
        },
        'canone-tv-esonero': {
            id: 'canone-tv-esonero',
            title: 'Italian TV Licence (Canone TV): Exemption Cases',
            seoTitle: 'Canone RAI TV Tax Exemption in Italy: Who Qualifies',
            seoDescription:
                'How to claim exemption from Italy’s Canone TV fee: every year if you own no television, once only if you are 75 or over with a low income.',
            audience: ['Citizens', 'Older Adults'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Who does not have to pay the Canone RAI television fee on their electricity bill: people with no TV, people aged 75 or over on a low income and other cases. When the declaration must be repeated and when it need not be.',
            whenToDo:
                'If you have no TV: every year, from 1 July of the previous year to 31 January for the full year, or from 1 February to 30 June for the second half-year only. If you are 75 or over with a low income: once only and with no deadline, as long as you still meet the requirements.',
            steps: [
                'Check whether you qualify: no TV in the home; aged 75 or over with an income of up to €8,000 a year, including your spouse’s, and nobody else in the home with their own income (domestic workers and carers do not count); diplomats and foreign military personnel',
                'Download the right form from agenziaentrate.gov.it: the one for people with no TV is different from the one for people aged 75 or over',
                'Submit the declaration by registered post without an envelope (raccomandata senza busta) or by PEC (certified email) with a digital signature. People with no TV can also do it online in the reserved area, with SPID, CIE or CNS; people aged 75 or over can hand it in at an Agenzia office',
                'Addresses: send the registered letter, with a copy of an identity document, to Agenzia delle Entrate – Ufficio Torino 1 S.A.T. – Sportello abbonamenti TV – Casella Postale 22 – 10121 Torino; send the PEC to cp22.canonetv@postacertificata.rai.it. Keep the receipt with its reference number: you need it to dispute any charge on your bill',
            ],
            commonErrors: [
                'Not renewing the no-TV declaration every year: if you do not repeat it, the fee goes back on your bill',
                'Repeating the over-75 declaration every year: there is no need. You only have to notify the Agenzia if you stop meeting the requirements, for example if your income goes over the limit',
                'Thinking not watching RAI channels avoids the charge (the tax is triggered by owning any TV-tuner apparatus)',
                'Paying private websites or intermediaries to send the declaration: the Agenzia channels and PEC are free',
                'Making a false declaration: an untrue no-TV declaration has criminal consequences (Arts. 75 and 76 of D.P.R. 445/2000)',
            ],
            sources: [
                {
                    title: 'Canone TV Official Guidance (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Exemption rules and forms',
                },
                {
                    title: 'Canone TV: exemption for older people (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Requirements and duration of the over-75 exemption',
                },
                {
                    title: 'Canone TV: frequently asked questions (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Deadlines for people with no TV',
                },
                {
                    title: 'Canone TV substitute declaration and Quadro A (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Submission channels, addresses and which devices count',
                },
            ],
            faqs: [
                {
                    q: 'Do I have to repeat the declaration every year?',
                    a: 'Yes, if you have no TV. No, if you are 75 or over with a low income: it stays valid for the following years as long as you meet the requirements.',
                },
                {
                    q: 'I turn 75 this year: when does my exemption start?',
                    a: 'For the full year if your birthday is by 31 January. For the second half-year if it falls between 1 February and 31 July.',
                },
                {
                    q: 'Do PCs, tablets and smartphones count as a TV?',
                    a: 'No, unless they have a TV tuner (digital terrestrial or satellite). To be exempt, nobody in your registered household (famiglia anagrafica) may have a device with a tuner, in any of their homes.',
                },
            ],
            checklist: [
                'Check whether you qualify: no TV in the home; aged 75 or over with an income of up to €8,000 a year, including your spouse’s, and nobody else in the home with their own income (domestic workers and carers do not count); diplomats and foreign military personnel',
                'Download the right form from agenziaentrate.gov.it: the one for people with no TV is different from the one for people aged 75 or over',
                'Submit the declaration by registered post without an envelope (raccomandata senza busta) or by PEC (certified email) with a digital signature. People with no TV can also do it online in the reserved area; people aged 75 or over can hand it in at an Agenzia office',
            ],
            newcomersNote:
                'For newcomers to Italy: The TV licence fee (€90/year for ordinary domestic resident contracts) is added automatically to domestic electricity bills unless a non-possession form (Quadro A) is filed. A computer monitor, laptop or tablet with no DTT/satellite tuner does not trigger the charge.',
        },
        'codice-fiscale-fiscale-focus': {
            id: 'codice-fiscale-fiscale-focus',
            title: 'Codice Fiscale and Tessera Sanitaria for Tax Deductions',
            seoTitle: 'Using Your Codice Fiscale for Italian Medical Tax Relief',
            seoDescription:
                'Why you must scan your Tessera Sanitaria (Codice Fiscale) at Italian pharmacies and clinics so medical expenses auto-load into Modello 730.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Why showing your Codice Fiscale (Italian tax code) matters for tax deductions and how to verify medical expense tracking.',
            steps: [
                'Always present your Tessera Sanitaria (Italian Health Card) at the pharmacy or medical appointments',
                'Check that the fiscal receipt displays your Codice Fiscale accurately',
                'Periodically check on “Sistema Tessera Sanitaria” whether your healthcare expenses are recorded',
            ],
            officialLinksV2: [
                {
                    useWhen: 'For information on issuing and validity',
                    beforeOpening: ['Helpful if your card is lost'],
                },
            ],
            sources: [
                {
                    title: 'Tessera Sanitaria Online Services (in Italian)',
                    organization: 'Ministry of Economy and Finance (MEF)',
                    usedFor: 'Tracking healthcare expenditure',
                },
            ],
            checklist: [
                'Always hand over your Tessera Sanitaria at the pharmacy or medical appointments',
                'Check your receipt prints the correct Codice Fiscale',
                'Check “Sistema Tessera Sanitaria” periodically to verify recorded expenses',
            ],
            commonErrors: [
                'Forgetting to present your Tessera Sanitaria at pharmacies: untagged receipts do not auto-populate your return.',
                'Failing to review medical expenses inside the precompiled 730 before hitting submit.',
                'Opting out of automatic data transmission without realising you will then have to keep and manually enter every receipt.',
            ],
            newcomersNote:
                'For newcomers to Italy: Eligible medical expenses above the annual €129.11 threshold qualify for a 19% IRPEF tax relief only if paid via traceable electronic methods (card, bank transfer or PagoPA), except for medicines, medical devices and public SSN/accredited services.',
        },
        'servizi-fiscali-spid-cie': {
            id: 'servizi-fiscali-spid-cie',
            title: 'How to Use SPID or CIE for Italian Tax Services',
            seoTitle: 'Log in to Agenzia delle Entrate Online with SPID or CIE',
            seoDescription:
                'How to access Agenzia delle Entrate’s online Reserved Area with SPID or CieID to sign filings, view CUs and pay F24 forms.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Digital login is now the standard gateway for managing your Italian tax position independently.',
            steps: [
                'Obtain SPID or activate your CIE (Electronic Identity Card) with the CieID app',
                'Go to agenziaentrate.gov.it and click “Area Riservata” (Reserved Area)',
                'Pick your sign-in method',
                'Once signed in, you can file declarations, sign tax documents and pay F24 forms directly from your bank account',
            ],
            officialLinksV2: [
                {
                    label: 'AdE Reserved Area (Area Riservata)',
                    useWhen: 'To enter the Agenzia delle Entrate online portal',
                    beforeOpening: ['Keep your phone handy to approve the OTP notification'],
                },
            ],
            sources: [
                {
                    title: 'Online Services Login Guide (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Sign-in instructions',
                },
                {
                    title: 'If using a computer is complicated (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Trusted person and delegation to CAFs and accountants',
                },
                {
                    title: 'Accessing the reserved area (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Who can still use Fisconline',
                },
            ],
            faqs: [
                {
                    q: 'Can I log in to the reserved area on behalf of my father?',
                    a: 'Yes, if he appoints you as his trusted person (persona di fiducia). He can do it from his reserved area, or with a form sent by PEC, taken to an office or submitted by video call. You then log in with your own SPID or CIE and choose “Cambia utenza” (change user).',
                },
                {
                    q: 'How long does the appointment of a trusted person last?',
                    a: 'Until the date he sets, at the latest 31 December of the second year after activation. If he sets no date, it expires on 31 December of the same year. Each person can have only one trusted person.',
                },
                {
                    q: 'Can I still use Fisconline credentials?',
                    a: 'No, if you are a private citizen without a VAT number: since 2021 you need SPID, CIE or CNS. They remain for people with a VAT number, for those authorised to act for others and for foreign taxpayers.',
                },
                {
                    q: 'Can a CAF or accountant see my tax data?',
                    a: 'Only if you give them a delegation. You can give it to two intermediaries at most: it expires on 31 December of the fourth following year and you can withdraw it whenever you like, from “Il tuo profilo” (your profile) in the reserved area.',
                },
            ],
            checklist: [
                'Have SPID or CIE ready with the CieID app',
                'Open agenziaentrate.gov.it and select “Area Riservata”',
                'Choose your identity method',
                'Sign filings, view statements or submit F24 payments securely',
            ],
            commonErrors: [
                'Using SPID or CIE on shared/public PCs without signing out cleanly.',
                'Entering login details on links sent via email or SMS.',
                'Keeping your written CIE PIN card right alongside the physical card.',
            ],
        },
        'ravvedimento-operoso-orientamento': {
            id: 'ravvedimento-operoso-orientamento',
            title: 'Voluntary Tax Correction (Ravvedimento Operoso): Overview',
            seoTitle: 'Ravvedimento Operoso in Italy: Late Tax Payment Rules',
            seoDescription:
                'How voluntary late-payment regularisation (ravvedimento operoso) reduces penalties via Modello F24 on Agenzia delle Entrate (note: IMU follows municipal rules).',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'If you missed or paid an AdE (Agenzia delle Entrate) tax late, ravvedimento operoso (voluntary correction) lets you regularise with reduced penalties. Always read the official AdE instructions for exact rates and tax codes rather than relying on unofficial blogs.',
            steps: [
                'Look up the “ravvedimento operoso” sheet and current-year Modello F24 instructions on agenziaentrate.gov.it.',
                'Check that the tax is still eligible for ravvedimento (meaning no disqualifying assessment notice has already been served, as detailed by AdE).',
                'Pay via Modello F24 (telematic if you hold a Partita IVA) including tax principal, statutory interest and the reduced penalty under current AdE tiers.',
                'Keep the payment receipt. For IMU (municipal property tax) and local taxes, check your Comune’s rules rather than AdE.',
            ],
            commonErrors: [
                'Using the wrong F24 tax code (codice tributo)',
                'Applying national IRPEF correction rules to a local municipal tax like IMU',
            ],
            dontDo: [
                'Do not pay “penalties” to private callers offering to regularise taxes on your behalf without a formal mandate',
            ],
            checklist: [
                'AdE official page consulted',
                'F24 payment submitted',
                'Payment receipt saved',
            ],
            faqs: [
                {
                    q: 'How much penalty does it save?',
                    a: 'Exact percentages depend on how many days late you pay and current law. Only AdE lists official rates—Busssola does not publish an unverified 2026 table.',
                },
                {
                    q: 'Do I have to use a CAF?',
                    a: 'No, it is not mandatory. However, for multi-line F24 forms an authorised accountant helps prevent coding errors.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Search “ravvedimento operoso” on the AdE portal',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Paying via Modello F24',
                    beforeOpening: ['SPID or CIE if using F24 Web'],
                },
            ],
            sources: [
                {
                    title: 'Agenzia delle Entrate — Payment Guides (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Voluntary regularisation and payments',
                },
                {
                    title: 'F24 — How to Make Payments (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Payment channels',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Under Legislative Decree 87/2024 (effective from 1 September 2024), statutory late-payment penalties were lowered (to a 25% standard rate, 12.5% within 90 days) before applying ravvedimento reductions—always verify the up-to-date percentage directly on agenziaentrate.gov.it or via your commercialista before generating the F24 codes (8901/1989).',
        },
        'controlli-bancari-fisco-diritti': {
            id: 'controlli-bancari-fisco-diritti',
            title: 'Tax Audits on Bank Accounts: Authorisation Rules & Rights',
            seoTitle: 'Italian Bank Account Tax Audits: Cassazione 2026 Safeguards',
            seoDescription:
                'How Supreme Court orders 19956 & 19960/2026 strengthen taxpayer safeguards under Art. 32 D.P.R. 600/1973 requiring prior reasoned bank-audit authorisation.',
            audience: ['Citizens', 'Workers'],
            mainEntity: 'Supreme Court of Cassation / Agenzia delle Entrate',
            summary:
                'Under Italian Supreme Court (Corte di Cassazione) orders 19956 and 19960/2026, bank-account transactions obtained by the tax authorities without a prior reasoned authorisation are unusable in evidence if specifically challenged in the first-instance appeal.',
            steps: [
                'If you receive an assessment notice or questionnaire based on bank movements (Art. 32 D.P.R. 600/1973), check whether prior authorisation from the Regional AdE Director or Regional GdF (Guardia di Finanza) Commander is attached or cited.',
                'Check date and reasoning: the authorisation must pre-date the request sent to your bank and specify the legal grounds, taxpayers and tax years checked. A late authorisation, or one justified only with boilerplate wording, counts as missing.',
                'If missing, file a formal access-to-records request (istanza di accesso agli atti) with the issuing office before the appeal window expires.',
                'Prepare documentary evidence with your tax counsel accounting for each queried deposit or withdrawal.',
                'Remember that a missing or flawed authorisation is not raised automatically by the court: it must be explicitly pleaded in your first-instance appeal before the Tax Court (Corte di Giustizia Tributaria).',
            ],
            commonErrors: [
                'Omitting the authorisation challenge from the initial first-instance appeal on the assumption the judge will notice it automatically',
                'Confusing a questionnaire or invitation to respond with an already enforceable tax assessment',
            ],
            dontDo: [
                'Do not ignore formal information requests from Agenzia delle Entrate or let the 60-day appeal/settlement window lapse',
            ],
            checklist: [
                'Date and stated grounds of bank-audit authorisation checked',
                'Access-to-records request filed if the document is missing',
                'Deadlines for filing before the Tax Court noted down',
            ],
            faqs: [
                {
                    q: 'Are bank records gathered without authorisation automatically thrown out by the court?',
                    a: 'No: under Supreme Court orders 19956 and 19960/2026, the defect renders the evidence inadmissible, but the taxpayer must raise it explicitly from the very first-instance appeal.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'To consult Supreme Court of Cassation case law',
                    beforeOpening: [],
                },
                {
                    useWhen: 'For information on proceedings before Italy’s Tax Courts (Corti di Giustizia Tributaria)',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Supreme Court of Cassation — Case-Law Portal (in Italian)',
                    organization: 'Supreme Court of Cassation',
                    usedFor: 'Orders 19956 and 19960/2026 on bank audits',
                },
                {
                    title: 'Agenzia delle Entrate — Assessments & Settlements (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Taxpayer safeguards and settlement options',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Under Art. 32 D.P.R. 600/1973, unexplained bank credits (or cash withdrawals for businesses) can trigger a tax presumption unless documented—keeping clear written explanations and transfers for savings sent from abroad helps respond promptly.',
        },
        'appuntamento-agenzia-entrate': {
            id: 'appuntamento-agenzia-entrate',
            title: 'How to Book an Agenzia delle Entrate Appointment',
            seoTitle: 'Book an Agenzia delle Entrate Appointment (Online or Phone)',
            seoDescription:
                'How to book, choose office, video or phone, cancel and bring a delegation: Agenzia delle Entrate appointments, webticket and phone numbers.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Book free online, on 800.90.96.96 or in the AgenziaEntrate app: pick office, day and in-person, video or phone. You need your codice fiscale.',
            synthesis:
                'To speak to an official you need an appointment: book it online, by phone or in the AgenziaEntrate app. You can choose the counter, a video call or a phone call, up to three appointments a day. Without one you are only seen in urgent cases.',
            whenToDo: 'When the online service is not enough: tax returns, refunds, notices, inheritance, registering deeds, duplicates, handing in documents.',
            whereToDo: 'Agenzia website, AgenziaEntrate app or phone: 800.90.96.96 from landlines, 06.97617689 from mobiles, 0039 06.45470468 from abroad.',
            timeToComplete: 'Booking is available 24 hours a day online and through the automated phone service.',
            estimatedCosts: 'Booking is free. From mobiles or abroad you pay the call at your operator’s rate.',
            whatToPrepare: [
                'Your codice fiscale (the phone system asks for it too)',
                'An email address for the confirmation',
                'If you book for someone else: their codice fiscale, a signed delegation and a copy of their ID',
                'The documents for your case and your ID for the day of the appointment',
            ],
            steps: [
                'Open the “Prenota un appuntamento” page on the Agenzia delle Entrate website and choose the topic: tax code, VAT numbers and documents; returns, notices and refunds; deeds, leases and inheritance; disability tax relief; land registry and mortgages.',
                'Choose “Appuntamento per i prossimi giorni” (for the same day there is the webticket) and say whether you book for yourself or for someone else.',
                'Select the service, office, date and time, and the mode: in person, video call or phone call.',
                'Enter your contact details, check the summary and confirm: keep the booking number from the email.',
                'Or call 800.90.96.96 and press 3 to book or cancel: keep your codice fiscale to hand.',
                'On the day, take your documents (and the delegation). In the app you can check in once you are at the office.',
            ],
            commonErrors: [
                'Choosing the wrong topic and booking a service that does not handle your case',
                'Turning up without an appointment: only possible in urgent cases',
                'Going to the counter for a relative without the delegation and a copy of their ID',
                'Looking here for help with payment notices (cartelle): instalments and payments are handled at Agenzia delle entrate-Riscossione counters',
            ],
            dontDo: [
                'Do not pay websites or intermediaries asking money to “book”: booking is free',
                'Do not keep spare appointments: cancel the one you do not need',
            ],
            checklist: [
                'I chose topic, office and mode',
                'I saved the confirmation with the booking number',
                'I prepared the documents and, if needed, the delegation',
                'If I cannot go, I cancelled',
            ],
            faqs: [
                {
                    q: 'Can I go to Agenzia delle Entrate without an appointment?',
                    a: 'Only in urgent cases. For the same day you can take a webticket, a queue ticket bookable from 6 a.m. until places run out, valid for some services.',
                },
                {
                    q: 'How do I cancel an appointment?',
                    a: 'Online from the cancellation page, with the ticket number and the codice fiscale of the person who booked, or on 800.90.96.96 giving your codice fiscale and booking number.',
                },
                {
                    q: 'How many appointments can I book?',
                    a: 'Up to three on the same day. Intermediaries with an agreement with the Agenzia up to four.',
                },
                {
                    q: 'Can I book for a parent or relative?',
                    a: 'Yes, entering both codici fiscali. At the counter bring the signed delegation with a copy of the ID of the person delegating you.',
                },
                {
                    q: 'Can I have a video call instead of going to the counter?',
                    a: 'Yes: when booking you can choose a video call or a phone call from the office.',
                },
                {
                    q: 'What about payment notices (cartelle)?',
                    a: 'Book at an Agenzia delle entrate-Riscossione counter, for the same day or the next 9 working days, or a video call with SPID or CIE.',
                },
                {
                    q: 'When can I speak to an operator?',
                    a: 'Monday to Friday from 9 to 17 (Italian time), except national holidays. Outside those hours the automated service answers.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'To book directly online',
                    beforeOpening: ['Choose the topic carefully so you get the right service'],
                },
            ],
            sources: [
                {
                    title: 'Book an Appointment (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Topics, modes, webticket and limits',
                },
                {
                    title: 'Tax Assistance: Phone Numbers, Hours and App (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Phone, key 3, cancellation and app',
                },
                {
                    title: 'How to Use Office Counter Services (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Confirmation email and urgent walk-ins only',
                },
                {
                    title: 'Cancel an Appointment (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Details needed to cancel',
                },
                {
                    title: 'Local Counter of Agenzia delle entrate-Riscossione (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: 'Appointments for payment notices',
                },
            ],
        },
        'secondo-acconto-imposte-f24': {
            id: 'secondo-acconto-imposte-f24',
            title: '2026 Second Tax Advance Missed (30 November): How to Fix It',
            seoTitle: 'Missed the 30 November Tax Advance? Ravvedimento Guide',
            seoDescription:
                'The second IRPEF advance was due on 30 November 2026. Pay the difference with F24 and ravvedimento: reduced penalties and statutory interest.',
            audience: ['Citizens', 'Workers'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'The second advance was due on 30 November. If you did not pay it, fix it with an F24 and ravvedimento: 1.25% penalty until 30 December 2026.',
            synthesis:
                'The 30 November deadline has passed and the second advance had to be paid in one instalment. If you did not pay, or paid too little, pay the difference with the reduced ravvedimento penalty and statutory interest (1.6% in 2026, 3.4% from 2027).',
            whenToDo: 'Now: the longer you wait, the higher the reduced penalty.',
            scenario:
                'You had to pay the second tax advance from your 2026 return by 30 November and did not, or you paid less than due.',
            steps: [
                'Check whether it has already been withheld: with a withholding agent, the November deduction is in your payslip or pension.',
                'Check the amount due on your 2026 Modello 730 or Redditi return and what you actually paid: ravvedimento applies to the missing part.',
                'Fill in the F24, Erario section, with the same tax code (4034 for IRPEF, 1791 for the flat-rate substitute tax, 1841 for cedolare secca) and reference year 2026.',
                'Add the reduced penalty and statutory interest, with the codes given in the Agenzia instructions: 1.25% if you pay by 30 December 2026, 1.39% within 90 days (end of February 2027), then 3.125% until the 2027 return deadline.',
                'Send the F24 electronically (Agenzia delle Entrate reserved area or home banking) and keep the receipt.',
            ],
            doNow: [
                'Look at your November payslip or your accountant’s statement to see whether the advance has been paid',
                'If it is missing, pay by 30 December to stay in the 1.25% band',
            ],
            dontDo: [
                'Do not use payment slips or third-party websites: use only official Agenzia delle Entrate channels or your bank',
                'Do not wait: without ravvedimento the ordinary penalty is 25%, reduced to 12.5% for payments within 90 days',
            ],
            whatToPrepare: [
                'Your 2026 Modello 730 or Redditi return with the advance amount',
                'SPID or CIE credentials for the reserved area or home banking',
                'IBAN of the account to debit',
            ],
            commonErrors: [
                'Paying again an advance already withheld by your employer or INPS',
                'Using the wrong tax code (e.g. confusing advance and balance)',
                'Paying the tax without the penalty and interest: the ravvedimento stays incomplete',
                'Trying to pay with a paper form if you hold a Partita IVA',
            ],
            askHelpWhen: [
                'If you do not know how much is missing, for example after a forecast-method calculation',
                'If you have tax credits to offset in the F24',
            ],
            whoCanHelp: [
                'Agenzia delle Entrate (online assistance or by appointment)',
                'Commercialista or authorised intermediary',
                'Your reference CAF for employees',
            ],
            officialLinksV2: [
                {
                    useWhen: 'For the rules on the second advance payment',
                    beforeOpening: [],
                },
                {
                    useWhen: 'For F24 payment instructions',
                    beforeOpening: [],
                },
            ],
            checklist: [
                'I checked whether the advance had already been withheld',
                'I paid the missing part with the reduced penalty and interest by F24',
                'I saved the electronic receipt',
            ],
            faqs: [
                {
                    q: 'I did not pay the second advance by 30 November: what happens?',
                    a: 'You can fix it with ravvedimento operoso. If you do not, the ordinary penalty is 25% (12.5% for payments within 90 days), plus interest.',
                },
                {
                    q: 'How much does ravvedimento cost?',
                    a: 'A reduced penalty of 1.25% within 30 days (30 December 2026), 1.39% within 90 days (end of February 2027), 3.125% after that, until the 2027 return deadline. Statutory interest is added: 1.6% a year until 31 December 2026, 3.4% from 1 January 2027.',
                },
                {
                    q: 'Could the second advance be paid in instalments?',
                    a: 'No: the November advance had to be paid in one go. Monthly instalments only applied to the balance and the first advance.',
                },
                {
                    q: 'When was the whole advance paid in November?',
                    a: 'When the total advance was below 257.52 euros: no first instalment, one payment by 30 November.',
                },
            ],
            sources: [
                {
                    title: 'Income Taxes (IRPEF, IRES): What They Are (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: '30 November deadline, 257.52 euro threshold and single payment',
                },
                {
                    title: 'Ravvedimento Operoso: How to Regularise (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Reduced penalties and statutory interest',
                },
                {
                    title: 'How IRPEF Is Paid (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Advance payments and payment codes',
                },
            ],
        },
    },
}
