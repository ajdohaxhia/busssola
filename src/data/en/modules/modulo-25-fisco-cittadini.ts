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
            title: 'Precompiled 730 (2026): Calendar and Submission',
            seoTitle: 'Modello 730 Precompilato 2026: Key Dates & Filing Guide',
            seoDescription:
                'Italian precompiled tax return (Modello 730/2026) calendar: view from 30 April, file from 14 May to 30 September 2026 via AdE web or CAF.',
            audience: ['Citizens', 'Workers'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Modello 730/2026 (annual employee/pensioner tax return) can be viewed from 30 April. Acceptance and filing run from 14 May to 30 September 2026, via the AdE (Agenzia delle Entrate) web portal or through a CAF (tax assistance centre) / withholding agent.',
            prerequisites: [
                'SPID (Public Digital Identity System), CIE (Electronic Identity Card) or CNS (National Services Card)',
                'Being an employee or pensioner if using Modello 730',
            ],
            whatToPrepare: [
                'Certificazione Unica (CU — annual income and tax withheld certificate)',
                'IBAN in your name, for any refund',
                'Receipts of deductible expenses to cross-check with the precompiled return (medical costs, mortgage interest, education)',
                'Details of dependent family members',
            ],
            steps: [
                'From 30 April 2026 log in to the Agenzia delle Entrate reserved area and open your precompiled 730 (simplified or standard mode).',
                'From 14 May 2026 you can accept, amend and submit: first check your CU, property, dependants and expenses. The deadline is 30 September 2026.',
                'If your total income exceeds 75,000 euro, the system calculates the statutory cap on tax deductions based on income and dependent children.',
                'You can also submit through a withholding agent (sostituto d’imposta), CAF or qualified accountant; the deadline is the same. Remember Form 730-1 to allocate the 8, 5 and 2 per thousand (per mille).',
                'Download your filing receipt and Form 730-3.',
            ],
            commonErrors: [
                'Confusing the consultation opening date (30 April) with the filing date (from 14 May)',
                'Clicking phishing links sent by SMS instead of opening the official institutional portal',
            ],
            officialLinksV2: [
                {
                    useWhen: 'For updates and data pre-loaded inside the 2026 precompiled return',
                    beforeOpening: ['SPID or CIE'],
                },
                {
                    useWhen: 'For the official filing calendar',
                    beforeOpening: [],
                },
                {
                    useWhen: 'For where and how to file Modello 730',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'The 2026 Precompiled Return (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Updates and availability of 730/2026',
                },
                {
                    title: '2026 Precompiled Calendar (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Viewing and submission dates',
                },
                {
                    title: 'When and How to File 730 2026 (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Submission channels and Form 730-1',
                },
            ],
            faqs: [
                {
                    q: '“Precompiled 730 (2026)”: what is the commonest mistake to avoid?',
                    a: 'Confusing the viewing date (30 April) with the submission start date (from 14 May).',
                },
                {
                    q: '“Precompiled 730 (2026)”: what should I have to hand?',
                    a: 'Certificazione Unica (CU); IBAN; expenses to check against precompiled figures; SPID, CIE or CNS.',
                },
                {
                    q: '“Precompiled 730 (2026)”: what is the first step?',
                    a: 'From 30 April 2026 log in to the Agenzia delle Entrate reserved area and open the precompiled 730 (simplified or standard view).',
                },
            ],
            checklist: [
                'From 30 April 2026 log in to the Agenzia delle Entrate reserved area and open the precompiled 730 (simplified or standard view).',
                'From 14 May 2026 accept, edit and submit by 30 September 2026.',
                'Check whether the 75,000 euro income deduction limit applies automatically.',
                'Optionally file via withholding agent, CAF or professional by the same deadline.',
                'Download your receipt and Form 730-3.',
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
            faqs: [
                {
                    q: '“CU: where to find it”: what is the commonest mistake to avoid?',
                    a: 'Filing Modello 730 without checking your CU figures against the precompiled return.',
                },
                {
                    q: '“CU: where to find it”: what is the first step?',
                    a: 'Ask your employer or pension body (mandatory release by 16 March).',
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
            faqs: [
                {
                    q: '“Cassetto Fiscale”: what is the commonest mistake to avoid?',
                    a: 'Giving your SPID login to someone else instead of using the official intermediary delegation tool.',
                },
                {
                    q: '“Cassetto Fiscale”: what is the first step?',
                    a: 'Log in to the Agenzia delle Entrate reserved area.',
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
                'Register your IBAN on the Agenzia website to speed up payment and avoid postal cheques',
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
            ],
            faqs: [
                {
                    q: '“Agenzia delle Entrate tax refunds”: what is the commonest mistake to avoid?',
                    a: 'Waiting for a paper cheque when you can upload your IBAN (which is much faster).',
                },
                {
                    q: '“Agenzia delle Entrate tax refunds”: what is the first step?',
                    a: 'If you have an employer, the credit refund normally arrives in your payslip (typically in July).',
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
                    q: '“Canone TV exemption”: what is the commonest mistake to avoid?',
                    a: 'Not renewing the no-TV declaration every year: if you do not repeat it, the fee goes back on your bill.',
                },
                {
                    q: 'I turn 75 this year: when does my exemption start?',
                    a: 'For the full year if your birthday is by 31 January. For the second half-year if it falls between 1 February and 31 July.',
                },
                {
                    q: '“Canone TV exemption”: what is the first step?',
                    a: 'Check whether you qualify: no TV in the home; aged 75 or over with an income of up to €8,000 a year, including your spouse’s, and nobody else in the home with their own income (domestic workers and carers do not count); diplomats and foreign military personnel.',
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
            faqs: [
                {
                    q: '“Codice Fiscale and health card”: what is the commonest mistake to avoid?',
                    a: 'Not handing over your Tessera Sanitaria at the pharmacy: a receipt without your tax code will not appear in your precompiled tax return.',
                },
                {
                    q: '“Codice Fiscale and health card”: what is the first step?',
                    a: 'Always present your Tessera Sanitaria at pharmacies and medical clinics.',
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
            ],
            faqs: [
                {
                    q: '“Using SPID/CIE for tax services”: what is the commonest mistake to avoid?',
                    a: 'Logging in on public computers without logging out of the reserved session.',
                },
                {
                    q: '“Using SPID/CIE for tax services”: what is the first step?',
                    a: 'Set up SPID or prepare your CIE with the CieID app.',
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
                {
                    q: '“Bank account audits”: what is the commonest mistake to avoid?',
                    a: 'Leaving the authorisation objection out of your opening first-instance petition hoping the court raises it on its own initiative.',
                },
                {
                    q: '“Bank account audits”: what is the first step?',
                    a: 'If you receive an assessment or questionnaire citing bank transactions (Art. 32 D.P.R. 600/1973), check whether the Regional AdE Director or GdF Commander’s authorisation is attached or referenced.',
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
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Avoid the queues: how to book an in-office appointment or a video call with an official.',
            steps: [
                'Go to the official Agenzia delle Entrate website',
                'Select “Contatti e assistenza” > “Prenota appuntamento” (Contact and assistance > Book an appointment)',
                'Choose the nearest local office',
                'Choose the required service and time',
                'Alternatively, select “Web Ticket” for the same day or a video-call appointment',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To book directly online',
                    beforeOpening: [
                        'Choose the appointment reason carefully so you do not end up at the wrong office',
                    ],
                },
            ],
            sources: [
                {
                    title: 'In-office assistance (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Booking',
                },
            ],
            faqs: [
                {
                    q: '“How to book an Agenzia delle Entrate appointment”: what is the commonest mistake to avoid?',
                    a: 'Turning up without the documents or delegations required for your case.',
                },
                {
                    q: '“How to book an Agenzia delle Entrate appointment”: what is the first step?',
                    a: 'Go to the official Agenzia delle Entrate website.',
                },
            ],
            checklist: [
                'Go to the official Agenzia delle Entrate website',
                'Select “Contatti e assistenza” > “Prenota appuntamento” (Contact and assistance > Book an appointment)',
                'Choose the nearest local office',
                'Choose the required service and time',
                'Alternatively, select “Web Ticket” for the same day or a video-call appointment',
            ],
            commonErrors: [
                'Turning up without the documents or delegations required for your case.',
                'Booking an office appointment for services that are available online or by video call.',
                'Not cancelling an appointment you cannot attend, taking the slot away from someone else.',
            ],
        },
        'secondo-acconto-imposte-f24': {
            id: 'secondo-acconto-imposte-f24',
            title: 'Second Tax Instalment: 30 November Deadline and F24 Correction',
            audience: ['Citizens', 'Workers'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Rules and payment methods for the second IRPEF advance payment, cedolare secca and substitute tax, in a single instalment by 30 November. Ravvedimento operoso (voluntary correction) if the deadline has passed.',
            synthesis:
                '30 November is the ordinary deadline for the second or only advance payment of income taxes and cedolare secca. Payment must be made in a single instalment: the January deferral and the 5 instalments applied only to 2023 and 2024.',
            whenToDo:
                'In November, before the 30 November deadline. If the deadline has passed, immediately with ravvedimento operoso.',
            scenario:
                'You have to settle the second tax advance payment resulting from the 2026 income tax return, or you have passed 30 November and want to understand how to regularise the payment.',
            steps: [
                'Check the second advance payment amount on your Modello 730 or Modello Redditi 2026',
                'Choose between the historical method (full amount from the return) and the forecast method (if you expect an income drop in 2026)',
                'Prepare payment in a single instalment by 30 November: the January deferral and payment in 5 instalments are not available for 2026. Monthly instalments only apply to the balance and the first advance payment',
                'Complete the Modello F24, Erario section, with the correct tax codes (4034 for IRPEF, 1791 for the flat-rate substitute tax, 1841 for cedolare secca) and reference year 2026',
                'Send the F24 electronically from the Agenzia delle Entrate reserved area or through your home banking',
                'If you missed 30 November or paid less than due (for example with a forecast that was too low), regularise with ravvedimento operoso: pay the missing part with the same tax code and the same reference year, plus the reduced penalty and statutory interest, using the codes given in the Agenzia instructions',
            ],
            doNow: [
                'Check the tax due statement calculated by your accountant or tax software',
                'Check that there are sufficient funds in your bank account for the F24 direct debit',
            ],
            dontDo: [
                'Do not use payment slips or third-party websites: use only the official Agenzia delle Entrate channels or your bank',
                'Do not forget that non-payment carries an ordinary penalty of 25%, which can be reduced with ravvedimento operoso',
            ],
            whatToPrepare: [
                'Completed Modello F24',
                'SPID or CIE credentials',
                'IBAN of your current account',
            ],
            commonErrors: [
                'Using the wrong tax code (e.g. confusing advance payment with balance)',
                'Trying to pay with a paper form if you hold a Partita IVA',
                'Underestimating income with the forecast method: the unpaid part of the advance attracts a penalty and interest, which can be reduced with ravvedimento',
            ],
            askHelpWhen: [
                'If you expect a sharp drop in revenue and want to apply the forecast method without risking penalties',
                'If you have tax credits to offset in the F24 form',
            ],
            whoCanHelp: [
                'Agenzia delle Entrate (online assistance or by appointment)',
                'Commercialista or authorised intermediary',
                'Your reference CAF for employees',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To consult the rules on the second advance payment',
                    beforeOpening: [],
                },
                {
                    useWhen: 'For F24 payment instructions',
                    beforeOpening: [],
                },
            ],
            checklist: [
                'I checked the second advance payment amount',
                'I sent the electronic F24 in a single instalment by 30 November',
                'I saved the electronic receipt',
            ],
            sources: [
                {
                    title: 'Agenzia delle Entrate — Income taxes (IRPEF, IRES): what they are (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: '30 November deadline and single-instalment payment',
                },
                {
                    title: 'Agenzia delle Entrate — Ravvedimento operoso: how to regularise (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Reduced ravvedimento penalties',
                },
                {
                    title: 'Agenzia delle Entrate — Instructions and deadline calendar for income tax advance payments (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Single-instalment advance payment and F24 tax codes',
                },
            ],
            faqs: [
                {
                    q: '“Second tax instalment: 30 November deadline and F24 instalments”: when is it needed?',
                    a: 'In November, before the final 30 November deadline.',
                },
                {
                    q: '“Second tax instalment: 30 November deadline and F24 instalments”: what is the commonest mistake to avoid?',
                    a: 'Using the wrong tax code (e.g. confusing advance payment with balance).',
                },
                {
                    q: '“Second tax instalment: 30 November deadline and F24 instalments”: who can I ask for help?',
                    a: 'You can turn to: Agenzia delle Entrate (online assistance or by appointment); a commercialista or authorised intermediary; your reference CAF for employees. Ask especially if you expect a sharp drop in revenue and want to apply the forecast method without risking penalties.',
                },
                {
                    q: '“Second tax instalment: 30 November deadline and F24 instalments”: what should I have to hand?',
                    a: 'Completed F24 form; SPID or CIE credentials; IBAN of your current account.',
                },
                {
                    q: 'When is the whole advance paid in November?',
                    a: 'If the total advance payment is below 257.52 euro: there is no first instalment and you pay everything in a single instalment by 30 November.',
                },
                {
                    q: 'How much does ravvedimento cost?',
                    a: 'For violations from 1 September 2024 (D.Lgs. 87/2024) the ordinary penalty is 25%, falling to 12.5% if you pay within 90 days. With ravvedimento it is reduced to: 0.0833% for each day of delay up to 14 days; 1.25% within 30 days; 1.39% within 90 days; 3.125% after that, up to the tax return deadline. Statutory interest is added.',
                },
            ],
        },
    },
}
