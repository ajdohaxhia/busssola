import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_23: EnglishModuleTranslation = {
    id: 'modulo-23-bonus-isee',
    title: 'Benefits, ISEE & Financial Support',
    subtitle: 'DSU declaration, family and university ISEE, utility bonuses and Assegno Unico',
    description:
        'Practical English guides for preparing your ISEE (household income and assets indicator) and claiming family benefits, automatic utility bill discounts and INPS allowances in Italy.',
    seoTitle: 'Italian ISEE, Family Benefits & Social Utility Bonuses',
    seoDescription:
        'How to file your DSU for ISEE 2026 in Italy, claim Assegno Unico child allowance, qualify for automatic electricity and gas bonuses, and check INPS claims.',
    mainEntity: 'INPS / ARERA',
    topProcedures: [
        'What ISEE is and when you need it',
        'Social electricity, gas and water bonuses',
        'Assegno Unico Universale (monthly child allowance)',
        'How to prepare a precompiled DSU',
        'Documents required for ISEE',
        'Current ISEE (ISEE corrente): when to file it',
    ],
    relatedTemplateSlugs: ['assegno-unico'],
    lessons: {
        'isee-cose-serve': {
            id: 'isee-cose-serve',
            title: 'ISEE: What It Is and When You Need It',
            seoTitle: 'What Is ISEE in Italy & How to File a DSU',
            seoDescription:
                'How ISEE 2026 works via a DSU on INPS: family-benefit thresholds, €91,500–120,000 primary residence allowance and €50,000 BTP/bond exclusion.',
            audience: ['Citizens', 'Families', 'Students'],
            mainEntity: 'INPS',
            summary:
                'ISEE 2026 (Italy’s household income and assets indicator) is obtained by filing a DSU (Single Substitute Declaration). For AUU (Assegno Unico), nursery bonus, ADI (Assegno di Inclusione), SFL (Support for Training and Employment) and newborn bonuses, the ISEE for family benefits applies (home allowance 91,500 euro, 120,000 in capitals of metropolitan cities).',
            estimatedCosts: 'Free',
            timeToComplete: 'From a few minutes with precompiled DSU to several days if self-declared',
            prerequisites: ['SPID (Public Digital Identity System), CIE (Electronic Identity Card) or CNS (National Services Card)', 'Household members’ details'],
            whatToPrepare: [
                'Codice Fiscale (tax codes) of household members',
                'Details of your primary residence',
                'Account balances if you do not use the precompiled option',
                'Tenancy contract, if you rent your home',
            ],
            steps: [
                'Log in to the INPS ISEE Portal or the INPS Mobile app.',
                'Choose the precompiled DSU where possible: INPS (social security institute) and Agenzia delle Entrate (AdE, Revenue Agency) pre-load income and assets (tax year 2024).',
                'Check household composition, home and assets. Italian government bonds (Titoli di Stato), BFP (postal savings bonds) and postal savings books up to 50,000 euro are excluded automatically in precompiled mode. If you self-declare the DSU, you must enter them yourself.',
                'Submit and download the certificate. INPS recalculated 2026 DSUs automatically following the updated forms (Message 799/2026).',
                'ISEE 2026 expires on 31 December 2026: from 1 January 2027 file a new DSU, which uses 2025 income and assets.',
            ],
            commonErrors: [
                'Forgetting to declare all family members living in the household',
                'Failing to update your details after a change in the household',
            ],
            dontDo: [
                'DO NOT pay unofficial commercial intermediaries to submit an ISEE',
                'DO NOT enter inaccurate income figures',
            ],
            ifYouHaveProblems: [
                'Call the INPS helpline on 803 164 (from a landline)',
                'Visit an INPS-approved patronato (free welfare advice office)',
            ],
            checklist: [
                'I have gathered the required documents',
                'I logged in to the INPS website',
                'I submitted the DSU',
                'I downloaded the ISEE certificate in PDF format',
            ],
            faqs: [
                {
                    q: 'How long does an ISEE 2026 remain valid?',
                    a: 'An ISEE 2026 certificate remains valid until 31 December 2026 and must be renewed every year: from 1 January 2027 file a new DSU.',
                },
                {
                    q: 'Can I file an ISEE on behalf of a family member?',
                    a: 'You may file a DSU for your household under INPS rules; if acting on someone’s behalf, use official INPS delegation channels and never share SPID login credentials.',
                },
                {
                    q: 'Does the ISEE for family benefits apply to every bonus?',
                    a: 'No. Since 1 January 2026 it applies to Assegno unico, ADI, SFL, the nursery bonus and the newborn bonus; for other benefits the indicators already in use still apply. It is more favourable for households with children or an owned home: the primary residence allowance rises by 2,500 euro for each cohabiting child after the first.',
                },
            ],
            sources: [
                {
                    title: 'New ISEE for Family Benefits (in Italian)',
                    organization: 'Ministry of Labour and Social Policies',
                    usedFor: 'Scope of application and primary residence allowance',
                },
                {
                    title: 'INPS Press Release on New 2026 DSU Forms (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Message 799/2026 and Decree 3/2026',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Every legal resident household member shares the same municipal residency (stato di famiglia) and counts inside the ISEE household—even unmarried partners or flatmates if officially registered on the same family sheet at Anagrafe. Authorised CAF (tax advice) centres also prepare DSU forms free of charge if you prefer face-to-face assistance instead of using SPID/CIE online.',
        },
        'assegno-unico': {
            id: 'assegno-unico',
            title: 'Assegno Unico Universale (Child Allowance)',
            seoTitle: 'Assegno Unico: Continuity, ISEE Renewal and Arrears',
            seoDescription:
                'How Italy’s monthly Assegno Unico works: claims approved in 2026 continued automatically, why to renew the ISEE every year and how arrears work.',
            audience: ['Families', 'Parents'],
            mainEntity: 'INPS',
            summary:
                'Monthly INPS child allowance: claims approved in 2026 continued automatically. Renew your ISEE every year or you only get the minimum.',
            estimatedCosts: 'Free',
            timeToComplete: '15 minutes',
            prerequisites: [
                'Residence in Italy',
                'Dependent child aged between 0 and 21',
                'Child’s Codice Fiscale (Italian tax code)',
            ],
            whatToPrepare: [
                'Codice Fiscale of family members',
                'IBAN for bank payment',
                'ISEE certificate (if applying for higher than the minimum rate)',
            ],
            steps: [
                'If you already have an approved claim (“Accolta”), do not submit a new application: INPS pays continuously (Circular no. 7/2026).',
                'Renew your ISEE with a new DSU every year: without a valid ISEE, from March you get the minimum amounts.',
                'In 2026 a DSU filed by 30 June gave arrears from March; those who filed later do not recover them.',
                'New claim (never filed before): sent between 1 March and 30 June, arrears start from March; later, payments start the month after the claim.',
                'Check your IBAN and household composition on the INPS service.',
            ],
            commonErrors: [
                'Entering an incorrect IBAN',
                'Failing to update claim details after a household change (such as the birth of another child)',
            ],
            dontDo: [
                'DO NOT submit duplicate claims for the same child',
                'DO NOT use a bank account not held in the applicant parent’s name',
            ],
            ifYouHaveProblems: [
                'Contact INPS helpline 803 164 (from a landline)',
                'Seek help from an INPS-approved patronato',
            ],
            checklist: [
                'I have my child’s Codice Fiscale ready',
                'I entered the correct IBAN',
                'I submitted the application and saved the reference number',
                'I checked the payment credit date',
            ],
            faqs: [
                {
                    q: 'Do I have to reapply every year?',
                    a: 'In 2026 approved claims continued automatically (except lapsed, revoked or rejected ones). For 2027, check the INPS message early in the year.',
                },
                {
                    q: 'What if I do not file the ISEE?',
                    a: 'You get the minimum amounts: in 2026, €58.30 a month for each minor child.',
                },
                {
                    q: 'I filed my 2026 DSU after 30 June: do I lose anything?',
                    a: 'You are not entitled to arrears from March 2026.',
                },
                {
                    q: 'What is the maximum amount?',
                    a: 'In 2026 up to €203.80 a month per minor child with an ISEE up to €17,468.51, plus any increases you are entitled to.',
                },
            ],
            sources: [
                {
                    title: 'Assegno Unico 2026: Applications and Updated Rates (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Continuity of claim, 1.4% indexation, 30 June deadline',
                },
                {
                    title: 'Assegno Unico e Universale Official Sheet (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Start dates, arrears rules and 2026 amounts',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Non-EU citizens must hold an eligible residence permit (such as an EU long-term permit, or a work/research permit valid for at least 6 months) and meet INPS residence/tax rules in Italy. If your child is born in Italy, apply for their Codice Fiscale and register the birth before opening or updating the claim.',
        },
        'dsu-precompilata': {
            id: 'dsu-precompilata',
            title: 'Precompiled DSU: How to Prepare It',
            seoTitle: 'How to File a Precompiled DSU for ISEE Online on INPS',
            seoDescription:
                'Step-by-step guide to submitting your precompiled DSU on the INPS Portal Unico ISEE: family authorisations, verification checks and confirmation.',
            audience: ['Citizens', 'Families'],
            mainEntity: 'INPS',
            summary:
                'The precompiled DSU (Single Substitute Declaration) already includes income and asset figures supplied by INPS and Agenzia delle Entrate, making your ISEE quicker and less prone to mistakes.',
            prerequisites: [
                'SPID, CIE or CNS',
                'Details of bank balances and average balances if not yet precompiled (where required)',
            ],
            whatToPrepare: [
                'Details of household members',
                'Verification details (such as a bank account balance required for identity cross-checking)',
            ],
            steps: [
                'Log in to the Portale Unico ISEE on inps.it',
                'Select “Acquisizione DSU precompilata” (Precompiled DSU submission)',
                'Enter the tax codes and verification elements for each adult member (or ask them to authorise via their own SPID/CIE)',
                'Wait for INPS to process the data (usually a few hours)',
                'Confirm or amend the pre-loaded data (income and assets)',
                'Submit the DSU to receive your ISEE certificate',
            ],
            commonErrors: [
                'Getting verification elements wrong (e.g. bank balance on 31/12)',
                'Forgetting to return and confirm the pre-loaded figures once INPS makes them ready',
            ],
            dontDo: [
                'Do not share your login credentials with other people',
                'Do not ignore a “DSU sospesa” (suspended DSU) notification',
            ],
            checklist: [
                'I entered the correct Codice Fiscale numbers',
                'I obtained online authorisations from adult household members',
                'I checked that precompiled data are accurate',
                'I sent the final confirmation',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To start your precompiled DSU',
                    beforeOpening: ['Have bank reference figures ready for security cross-checks'],
                },
            ],
            sources: [
                {
                    title: 'INPS — Single Precompiled ISEE Portal (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Official procedure',
                },
                {
                    title: 'ISEE: how to get it and how long it takes (in Italian)',
                    organization: 'INPS',
                    usedFor: 'How long the certificate takes',
                },
                {
                    title: 'Precompiled DSU: verification details (Message 96/2020, in Italian)',
                    organization: 'INPS',
                    usedFor: 'Relatives without SPID and the deadline to accept the data',
                },
                {
                    title: 'Late ISEE or close deadlines (Decree 159/2013, Article 11, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Applying with the DSU receipt and provisional ISEE',
                },
            ],
            faqs: [
                {
                    q: 'A family member has no SPID: can I still use the precompiled DSU?',
                    a: 'Yes. Instead of their authorisation, enter two verification details from two years earlier. For income, the “differenza” line of their 730 or Redditi tax return, or “assenza di dichiarazione” (no tax return). For savings, if they were below 10,000 euros on 31 December you only say whether they had accounts; from 10,000 euros up you need the balance of one account.',
                },
                {
                    q: 'My application deadline is close and the ISEE is not ready: what do I do?',
                    a: 'Submit it with the DSU receipt: the office gets the ISEE from INPS. It usually arrives within 10 working days. If it is still missing after 15, you can declare the data yourself with the modulo integrativo (supplementary form) and get a provisional ISEE.',
                },
                {
                    q: 'By when do I have to confirm the data in the precompiled DSU?',
                    a: 'Within three months of receiving them. After that they are deleted and you have to start again.',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Every adult member of your registered household (even a spouse or adult child) must confirm their own data—either using their own SPID/CIE login in INPS, or by letting you enter verification items from their tax return/bank statement.',
        },
        'stato-domanda-inps-controllo': {
            id: 'stato-domanda-inps-controllo',
            title: 'How to Check the Status of an INPS Claim',
            seoTitle: 'How to Check Your INPS Claim Status (MyINPS)',
            seoDescription: 'How to see on the INPS website whether your claim (Assegno Unico, NASpI, benefits or pension) has been accepted, rejected or is still being processed.',
            audience: ['Citizens'],
            mainEntity: 'INPS',
            summary: 'How to see on the INPS website whether your claim has been accepted, rejected or is still being processed, using the protocol number or the service you applied through.',
            steps: [
                'Find the receipt for your application: it contains the protocol number and the “Domus” number',
                'Go to MyINPS, on inps.it, and sign in with SPID, CIE or CNS',
                'Open the service “Stato di una pratica o di una domanda” (status of a case or claim)',
                'Enter your codice fiscale (tax code) and one of the two numbers to see what stage the claim is at',
                'If you do not have the receipt, reopen the service you used to apply (for example Assegno Unico or pension): it lists your applications and any documents INPS has asked for',
            ],
            checklist: [
                'I have logged in successfully',
                'I located the right application',
                'I read any “Note” notes if an application was rejected',
            ],
            sources: [
                {
                    title: 'Status of a case or claim (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Service for following a claim and details needed',
                },
            ],
            faqs: [
                {
                    q: 'Where do I find the protocol number?',
                    a: 'On the receipt INPS issues when the application is sent. If a patronato (free advice and claims office) sent it, ask them for a copy of the receipt.',
                },
                {
                    q: 'I got a message with a link saying my claim has been accepted: is it real?',
                    a: 'Do not open the link. Go to MyINPS by typing inps.it yourself: if the news is true, you will find it there. INPS does not ask for card details by email or text message.',
                },
                {
                    q: 'How long does INPS have to reply?',
                    a: 'The law sets 30 days, but some benefits have a longer limit: look for “Tempi di lavorazione del provvedimento” (processing times) on the page for your benefit.',
                },
            ],
            commonErrors: [
                'Submitting a second identical application instead of checking the first one.',
                'Ignoring requests for documents shown in the service.',
                'Trusting emails or texts with a link asking for login or card details.',
                'Never checking and finding out months later that the claim was rejected over a trivial mistake.',
            ],
            ifYouHaveProblems: [
                'If the INPS website does not respond, try again later or call the Contact Centre: 803 164 from a landline, 06 164 164 from a mobile.',
            ],
        },
        'correzione-errori-isee': {
            id: 'correzione-errori-isee',
            title: 'How to Correct ISEE Errors',
            seoTitle: 'Fix ISEE Omissions, Discrepancies or DSU Errors on INPS',
            seoDescription:
                'What to do if your Italian ISEE certificate shows “Omissioni o Difformità” or you entered an incorrect figure in your DSU.',
            audience: ['Citizens', 'Families'],
            mainEntity: 'INPS',
            summary:
                'What to do if you spot a mistake after submitting your DSU or if your certificate flags omissions or discrepancies (“Omissioni o Difformità”).',
            whenToDo:
                'Whenever your ISEE certificate carries the “Omissioni o Difformità” notice or you entered a figure by mistake.',
            steps: [
                'If the DSU has just been sent and not yet certified, try requesting cancellation (where available online)',
                'If the certificate has already been issued and you got something wrong or left something out, file a complete new DSU with the right data',
                'If the wrong figure comes from INPS or Agenzia delle Entrate records (for example an account that is not yours), correct it with the modulo integrativo (supplementary form) or send written comments with documents within ten days of the certificate',
                'If a CAF sent the DSU and the mistake is theirs, ask the CAF to rectify it',
            ],
            commonErrors: [
                'Ignoring flagged “omissions”: the office can ask you for documents and stop the benefit if you do not provide them',
                'Assuming the error will automatically disappear the next year',
            ],
            checklist: [
                'I read the error notice attached to the ISEE certificate',
                'I verified the flagged missing accounts/balances with my bank',
                'I filed a new DSU or the supplementary form, or asked the CAF to rectify it',
            ],
            sources: [
                {
                    title: 'ISEE: omissions and discrepancies (in Italian)',
                    organization: 'Ministry of Labour',
                    usedFor: 'The three options if your ISEE shows omissions',
                },
                {
                    title: 'FAQ on ISEE certificates with omissions or discrepancies (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Bank documents and CAF corrections',
                },
                {
                    title: 'ISEE certificate and corrections (Decree 159/2013, Article 11, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Validity of the ISEE, comments and supplementary form',
                },
            ],
            faqs: [
                {
                    q: 'Can I use an ISEE that shows omissions or discrepancies?',
                    a: 'Yes, it is valid. But the office you give it to can ask you for documents proving the correct figures.',
                },
                {
                    q: 'The CAF made a mistake in my ISEE: who corrects it?',
                    a: 'The CAF that sent the DSU. The correction counts from the date of the first DSU, so you do not lose the months already gone by.',
                },
                {
                    q: 'My ISEE shows an account with the wrong balance: which document do I need?',
                    a: 'One from the bank or Poste Italiane, that is, whoever reported the account to Agenzia delle Entrate. You ask for it yourself and give it to the office if it requests it.',
                },
            ],
        },
        'isee-corrente-quando-servire': {
            id: 'isee-corrente-quando-servire',
            title: 'Current ISEE (ISEE Corrente): When to Apply',
            seoTitle: 'Current ISEE (ISEE Corrente) in Italy: When & How to File',
            seoDescription:
                'When an ISEE Corrente updates your ISEE after job loss or income drop, official Ministry of Labour instructions and validity limits.',
            audience: ['Citizens', 'Families', 'Workers'],
            mainEntity: 'INPS / Ministry of Labour',
            summary:
                'An ISEE corrente (current ISEE) updates your household indicator if your income or assets have changed significantly compared with a standard DSU. Requirements and validity are checked on the ISEE Portal and Ministry of Labour pages.',
            steps: [
                'Complete an ordinary DSU first (ideally precompiled) on the ISEE Portal.',
                'Open the ISEE instructions on the Ministry of Labour site and the INPS guidance sheet: an ISEE corrente only applies in specific statutory cases (employment or income changes set out on the forms).',
                'Do not guess the percentage income-drop threshold: it is written in the 2026 DSU forms. If unsure, stop and read the official instructions.',
                'Submit the ISEE corrente through the same channel as your DSU. Keep the certificate: it has a limited validity stated on the form.',
                'For AUU, ADI, nursery bonus and 2026 family benefits, the updated family ISEE framework still applies: check which indicator the paying body requires.',
            ],
            commonErrors: [
                'Trying to submit only an ISEE corrente without an active ordinary DSU first',
                'Requesting it for a benefit that calls for a different ISEE type',
            ],
            dontDo: ['Do not copy an outdated threshold from previous years without checking the 2026 official forms'],
            checklist: [
                'Ordinary DSU already active',
                'Ministry of Labour / INPS instructions read',
                'Current ISEE certificate downloaded',
            ],
            faqs: [
                {
                    q: 'Does it replace the ordinary ISEE permanently?',
                    a: 'No. It has a limited validity period. Afterwards you return to the ordinary indicator or renew as instructed.',
                },
                {
                    q: 'Should I file one after redundancy or dismissal?',
                    a: 'It may help if your situation meets the conditions in the official forms. Read INPS/MLPS guidance: NASpI alone does not make it automatic.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'ISEE / DSU Portal',
                    beforeOpening: ['SPID or CIE'],
                },
                {
                    useWhen: 'Institutional ISEE information sheet',
                    beforeOpening: [],
                },
                {
                    useWhen: '2026 DSU official forms',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'INPS — Single Precompiled ISEE Portal (in Italian)',
                    organization: 'INPS',
                    usedFor: 'DSU and ISEE corrente channel',
                },
                {
                    title: 'ISEE — Official Institutional Sheet (in Italian)',
                    organization: 'Ministry of Labour and Social Policies',
                    usedFor: 'ISEE legal framework',
                },
            ],
        },
        'bonus-nido': {
            id: 'bonus-nido',
            title: 'Nursery Fee Bonus (Bonus Asilo Nido)',
            audience: ['Families', 'Parents'],
            mainEntity: 'INPS',
            summary:
                'The Bonus Asilo Nido is a contribution for parents towards the cost of attending nurseries and similar services.',
            prerequisites: [
                'Residence in Italy',
                'Child aged between 0 and 3',
                'Being the parent who pays the nursery fees',
            ],
            whatToPrepare: [
                'Codice Fiscale of parent and child',
                'ISEE',
                'Nursery enrolment documents',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '15 minutes',
            steps: [
                'Log in to the INPS portal with SPID or CIE',
                'Search for the “Bonus Asilo Nido” service',
                'Fill in the child’s and nursery’s details',
                'Upload the required documents: for each month you need an invoice or receipt and proof of a traceable payment',
                'Submit the application (one for each child) and wait for the payment: the standard deadline for a decision is 30 days from complete documentation',
                'In the following years do not apply again: update your application with the new months (or, for home support, the medical certificate). It stays valid until August of the year in which the child turns 3',
            ],
            commonErrors: [
                'Applying after the deadline',
                'Forgetting to attach the nursery enrolment contract',
            ],
            dontDo: [
                'DO NOT enter false information about the nursery',
                'DO NOT request the bonus if the child is not enrolled at a nursery',
            ],
            ifYouHaveProblems: [
                'Contact the INPS helpline',
                'Consult an approved patronato or a CAF',
            ],
            checklist: [
                'I have prepared the child’s documents',
                'I entered the nursery’s details',
                'I submitted the application on time',
                'I received confirmation',
            ],
            sources: [
                {
                    title: 'Bonus Asilo Nido (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Information on the Bonus Asilo Nido',
                },
                {
                    title: 'New family ISEE (in Italian)',
                    organization: 'Ministry of Labour and Social Policies',
                    usedFor: 'ISEE for family benefits, without the Assegno unico',
                },
            ],
            faqs: [
                {
                    q: 'How much is the Nursery Fee Bonus?',
                    a: 'Up to €3,600 a year. The nursery contribution is paid monthly, for up to 11 months, and never exceeds the fee you paid. The amount depends on the child’s date of birth and on the ISEE for family benefits, calculated without the Assegno unico: without an ISEE you get the minimum amount. It cannot be combined with the tax deductions for nursery fees.',
                },
            ],
        },
        'carta-acquisti-guida': {
            id: 'carta-acquisti-guida',
            title: 'Carta Acquisti Shopping Card',
            audience: ['Families', 'Older Adults'],
            mainEntity: 'Ministry of Economy and Finance',
            summary:
                'A prepaid card with €80 every two months for food shopping, healthcare and paying bills.',
            prerequisites: [
                'Italian or EU citizenship (or a long-term residence permit)',
                'Having children under 3 OR being over 65',
                'ISEE below the annual threshold (about €8,000)',
            ],
            steps: [
                'Download the application form from the Ministry or Poste Italiane website',
                'Fill in the form for your category (children under 3 or over 65)',
                'Go to a Post Office with the form and a valid ISEE',
                'If the application is accepted, you will receive the card already loaded',
            ],
            sources: [
                {
                    title: 'Carta Acquisti (in Italian)',
                    organization: 'MEF',
                    usedFor: 'Requirements and forms',
                },
            ],
            checklist: [
                'Download the application form from the Ministry or Poste Italiane website',
                'Fill in the form for your category (children under 3 or over 65)',
                'Go to a Post Office with the form and a valid ISEE',
                'If the application is accepted, you will receive the card already loaded',
            ],
            commonErrors: [
                'Applying with an expired ISEE or one above the threshold.',
                'Using the card for purchases that are not allowed: it is valid only for groceries, medicines and bills covered by the rules.',
                'Not reporting that you no longer meet the requirements: amounts not due must be repaid.',
            ],
        },
        'adi-sfl-orientamento': {
            id: 'adi-sfl-orientamento',
            title: 'ADI and SFL: Basic Orientation',
            audience: ['Citizens', 'Families'],
            mainEntity: 'INPS',
            summary:
                'The new measures that replaced the Reddito di Cittadinanza: who is entitled to the Assegno di Inclusione and who to the Support for Training and Employment.',
            synthesis:
                'ADI is for households with minors, people with disabilities, people aged at least 60, or people in disadvantaged conditions followed by social and health services; SFL is for individuals aged between 18 and 59 who are able to work.',
            steps: [
                'Check your ISEE (ADI threshold €10,140)',
                'Check whether the household includes minors, people with disabilities, people aged at least 60, or people in disadvantaged conditions followed by public services (ADI entitlement)',
                'If you can work and none of these conditions apply in your household, consider SFL: €500 per month, ISEE up to €10,140, for 12 months, extendable by another 12 if you are still attending a course',
                'Submit the application online on the INPS website',
                'Register on the SIISL portal and sign the PAD (Patto di Attivazione Digitale — digital activation agreement)',
            ],
            commonErrors: [
                'Not completing the PAD immediately after the application (payments do not start without the PAD)',
                'Forgetting to update the ISEE every year',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To apply for the Assegno di Inclusione',
                    beforeOpening: ['Check that you have an up-to-date ISEE'],
                },
                {
                    useWhen: 'To apply for Support for Training and Employment',
                    beforeOpening: [
                        'Required if you are aged 18 to 59 and have no fragilities in your household',
                    ],
                },
            ],
            sources: [
                {
                    title: 'Inclusion Allowance (ADI, in Italian)',
                    organization: 'INPS',
                    usedFor: 'Requirements, duration, renewal and reporting work',
                },
                {
                    title: 'Support for Training and Work (SFL, in Italian)',
                    organization: 'INPS',
                    usedFor: 'Amount, duration and members of ADI households',
                },
                {
                    title: 'Inclusion Allowance: no more gap month (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Renewal in 2026',
                },
            ],
            faqs: [
                {
                    q: 'How do I renew the Inclusion Allowance after 18 months?',
                    a: 'With a new application to INPS, from the month after the last payment. The renewal lasts 12 months. Since 2026 there is no longer a one-month gap, but the first month of the renewal is paid at 50%.',
                },
                {
                    q: 'ADI-Com ridotto or esteso: which one do I send?',
                    a: 'The ridotto (short form) with the application, if someone in the household already works or has finished a job that does not appear in the ISEE for the whole year. The esteso (full form) when a job starts or changes while you receive ADI: within 30 days for employment, by the day before it starts for self-employment.',
                },
                {
                    q: 'If I find a job, do I lose ADI?',
                    a: 'Not straight away. As long as the household’s new earnings from work do not exceed 3,000 euros gross a year, the allowance does not change. But if you do not report an employed job the payment stops and, three months after it started, you lose ADI; if it is self-employment, you lose it straight away.',
                },
                {
                    q: 'My household receives ADI: can I also apply for SFL?',
                    a: 'Yes, if you are not counted in the ADI calculation and you choose to join the work programmes without being required to. The same person cannot be paid for both.',
                },
            ],
            checklist: [
                'Check your ISEE (ADI threshold €10,140)',
                'Check whether the household includes minors, people with disabilities, people aged at least 60, or people in disadvantaged conditions followed by public services (ADI entitlement)',
                'If you can work and none of these conditions apply in your household, consider SFL: €500 per month, ISEE up to €10,140, for 12 months, extendable by another 12 if you are still attending a course',
                'Submit the application online on the INPS website',
                'Register on the SIISL portal and sign the PAD (Patto di Attivazione Digitale — digital activation agreement)',
            ],
        },
        'differenze-tipi-isee': {
            id: 'differenze-tipi-isee',
            title: 'Types of ISEE: Which One Do You Need?',
            audience: ['Citizens', 'Families'],
            mainEntity: 'INPS',
            summary:
                'A short guide to the different versions of the ISEE and when you need to request the specific ones.',
            synthesis:
                'There are several ISEEs depending on the benefit requested: the ordinary one is not always enough.',
            scenario:
                'You want to apply for a discounted bus pass, university tuition or a bonus for your children.',
            whatToPrepare: [
                '**ISEE Ordinario** (ordinary): for most social bonuses.',
                '**ISEE Universitario** (university): for tuition fees and study grants.',
                '**ISEE Minorenni** (minors): for benefits aimed at children of unmarried parents who do not live together.',
                '**ISEE Socio-Sanitario** (socio-health): for home care or nursing-home stays.',
                '**ISEE Corrente** (current): requested if your income has dropped sharply in recent months (e.g. job loss), to reflect the current situation rather than the one 2 years ago.',
            ],
            checklist: [
                'I checked which ISEE the call requires',
                'I checked whether I qualify for the ISEE Corrente (job loss > 25% of income)',
                'I correctly entered non-cohabiting parents for the ISEE Minorenni',
            ],
            sources: [
                {
                    title: 'Types of ISEE (in Italian)',
                    organization: 'INPS',
                    usedFor: 'ISEE classification',
                },
            ],
            commonErrors: [
                'Using the ordinary ISEE for university or socio-health benefits that require a specific ISEE.',
                'Not requesting the ISEE Corrente after a job loss or a sharp income drop.',
                'Letting the ISEE expire: from 1 January it must be renewed to avoid losing or reducing benefits.',
            ],
            doNow: [
                'Check the call or the benefit page to see which ISEE is required (ordinary, minors, university, socio-health, current).',
                'If the benefit is for a university student, request the ISEE for university study-right benefits.',
                'If it concerns children with unmarried and non-cohabiting parents, check whether the ISEE for benefits for minors is required.',
                'If you have lost your job or your income has dropped sharply, consider the ISEE Corrente starting from a valid ordinary ISEE.',
                'Submit a single DSU online on the INPS portal or at a CAF: the same DSU produces the different certificates.',
            ],
            steps: [
                'Check the call or the benefit page to see which ISEE is required (ordinary, minors, university, socio-health, current).',
                'If the benefit is for a university student, request the ISEE for university study-right benefits.',
                'If it concerns children with unmarried and non-cohabiting parents, check whether the ISEE for benefits for minors is required.',
                'If you have lost your job or your income has dropped sharply, consider the ISEE Corrente starting from a valid ordinary ISEE.',
                'Submit a single DSU online on the INPS portal or at a CAF: the same DSU produces the different certificates.',
            ],
        },
    },
}
