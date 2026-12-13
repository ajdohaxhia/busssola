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
    relatedTemplateSlugs: ['isee-dsu-mini', 'assegno-unico', 'bonus-sociali'],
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
            ],
            steps: [
                'Log in to the INPS ISEE Portal or the INPS Mobile app.',
                'Choose the precompiled DSU where possible: INPS (social security institute) and Agenzia delle Entrate (AdE, Revenue Agency) pre-load income and assets (tax year 2024).',
                'Check household composition, home and assets. Italian government bonds (Titoli di Stato), BFP (postal savings bonds) and postal savings books up to 50,000 euro are excluded automatically in precompiled mode.',
                'Submit and download the certificate. INPS recalculated 2026 DSUs automatically following the updated forms (Message 799/2026).',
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
                    a: 'An ISEE 2026 certificate remains valid until 31 December 2026 and must be renewed every year by submitting a new DSU.',
                },
                {
                    q: 'Can I file an ISEE on behalf of a family member?',
                    a: 'You may file a DSU for your household under INPS rules; if acting on someone’s behalf, use official INPS delegation channels and never share SPID login credentials.',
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
        'bonus-sociali-luce-gas': {
            id: 'bonus-sociali-luce-gas',
            title: 'Social Electricity, Gas and Water Bonuses',
            seoTitle: 'Italy Social Utility Bonuses (Electricity, Gas & Water)',
            seoDescription:
                'Automatic discounts on Italian electricity, gas and water bills for households below €9,796 ISEE (€20,000 with 4+ children) via DSU.',
            audience: ['Citizens', 'Families'],
            mainEntity: 'ARERA',
            summary:
                'Automatic discount directly on utility bills if your ISEE is below the threshold. From 1 January 2026 the limit is 9,796 euro (20,000 euro with at least 4 dependent children). No application to your energy supplier is needed: submitting the DSU suffices.',
            estimatedCosts: 'Free',
            timeToComplete: 'Awarded automatically after DSU approval',
            prerequisites: [
                'Valid DSU/ISEE',
                'Eligible household supply contracts held in the name of a household member',
            ],
            whatToPrepare: [
                'ISEE 2026',
                'Meter/supply codes (POD/PDR) if you want to check your bill',
            ],
            steps: [
                'Submit your DSU to INPS and obtain an ISEE below the threshold.',
                'Do not fill in a separate application form with your supplier: ARERA (the energy regulator) explains that SII (the Integrated Information System) cross-checks eligible supplies automatically.',
                'The discount lasts 12 months; a new DSU is required each year.',
            ],
            commonErrors: [
                'Looking for an application form from your energy provider',
                'Forgetting to renew the DSU the following year',
            ],
            dontDo: ['DO NOT pay intermediaries to “activate” a bonus that is awarded automatically'],
            ifYouHaveProblems: [
                'Verify your ISEE certificate on the INPS website',
                'Check ARERA’s guidance pages on social utility bonuses',
            ],
            checklist: [
                'I submitted my DSU 2026',
                'My ISEE is below 9,796 euro (or 20,000 with 4+ children)',
                'Utility contracts are registered in a household member’s name',
            ],
            faqs: [
                {
                    q: 'Who qualifies for the social utility bonus in 2026?',
                    a: 'Households with ISEE up to 9,796 euro, or up to 20,000 euro with at least 4 dependent children, holding eligible domestic supplies. Source: ARERA press release 23 January 2026 and Resolution 2/2026/R/com.',
                },
                {
                    q: 'How long does it last?',
                    a: '12 months. You must file a new DSU every year to continue receiving the discount.',
                },
            ],
            sources: [
                {
                    title: 'Social Bonuses: 9,796 euro ISEE Threshold (in Italian)',
                    organization: 'ARERA',
                    usedFor: '2026 threshold',
                },
                {
                    title: 'How Social Bonuses Are Obtained (in Italian)',
                    organization: 'ARERA',
                    usedFor: 'Automatic recognition via DSU',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Make sure at least one person in your ISEE household holds the electricity, gas or water supply contract in their name as a residential customer (tariffa domestica residente). If your bills remain in a landlord’s name or under a non-resident contract, the automatic SII cross-check cannot apply the discount.',
        },
        'assegno-unico': {
            id: 'assegno-unico',
            title: 'Assegno Unico Universale (Child Allowance)',
            seoTitle: 'Assegno Unico 2026: Continuity, ISEE & Arrears Deadline',
            seoDescription:
                'How Italy’s monthly Assegno Unico child allowance works: automatic renewal if already approved, ISEE deadline for March payments and 30 June 2026 arrears.',
            audience: ['Families', 'Parents'],
            mainEntity: 'INPS',
            summary:
                'Monthly INPS child allowance for families. In 2026 an already approved claim continues automatically. Without ISEE from March: minimum base rate applies. Submit DSU by 30 June 2026 for arrears from March.',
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
                'File your DSU 2026. From March, the allowance uses the ISEE for family benefits.',
                'If the DSU arrives by 30 June 2026, instalments from March are recalculated with backdated arrears.',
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
                    q: '“Assegno Unico Universale”: how long does it take?',
                    a: 'Approximate time: 15 minutes.',
                },
                {
                    q: '“Assegno Unico Universale”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“Assegno Unico Universale”: what is the commonest mistake to avoid?',
                    a: 'Entering an incorrect IBAN.',
                },
                {
                    q: '“Assegno Unico Universale”: what should I have to hand?',
                    a: 'Codice Fiscale of family members; IBAN for payment; ISEE (if available); residence in Italy.',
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
                    usedFor: 'Start dates and backdated arrears rules',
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
            ],
            faqs: [
                {
                    q: '“Precompiled DSU”: what is the commonest mistake to avoid?',
                    a: 'Entering the wrong verification figure (such as a bank balance at 31/12).',
                },
                {
                    q: '“Precompiled DSU”: what should I have to hand?',
                    a: 'Household members’ details; verification elements (e.g. current-account balance if prompted for security); SPID, CIE or CNS; balances and average annual balances not yet precompiled (where needed).',
                },
                {
                    q: '“Precompiled DSU”: what is the first step?',
                    a: 'Log in to the Portale Unico ISEE on inps.it.',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Every adult member of your registered household (even a spouse or adult child) must confirm their own data—either using their own SPID/CIE login in INPS, or by letting you enter verification items from their tax return/bank statement.',
        },
        'documenti-necessari-isee': {
            id: 'documenti-necessari-isee',
            title: 'Documents Needed for ISEE',
            seoTitle: 'ISEE Document Checklist: Bank Balances, Property & Income',
            seoDescription:
                'Complete list of documents to gather before submitting an ISEE / DSU in Italy, whether filing online or through a CAF.',
            audience: ['Citizens', 'Families'],
            mainEntity: 'INPS',
            summary:
                'Full list of documents to collect before starting your DSU (Single Substitute Declaration), whether online or through a CAF (tax assistance centre).',
            whatToPrepare: [
                'Declarant’s Codice Fiscale and valid ID document',
                'Codice Fiscale of every member of the household',
                'Registered tenancy agreement (if renting)',
                'Closing balance and annual average balance (giacenza media) of bank accounts (as at 31/12 two years prior)',
                'Number plates of cars, motorbikes and boats owned',
                'Cadastral income (rendita catastale) of properties owned',
                'Disability certificates (if applicable)',
            ],
            steps: [
                'Gather bank details (closing balance and annual average balance) from the second preceding calendar year',
                'Check the cadastral data (rendita catastale) of owned properties',
                'Check whether there have been any changes in household composition',
                'Keep vehicle registration numbers to hand',
            ],
            checklist: [
                'I have bank closing balances from two years ago',
                'I have annual average balances (giacenza media) from two years ago',
                'I have Codice Fiscale codes for all cohabiting household members',
                'I have the property visura catastale or purchase deed',
            ],
            sources: [
                {
                    title: 'Documents for the DSU (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Required documents checklist',
                },
            ],
            faqs: [
                {
                    q: '“Documents needed for ISEE”: what is the commonest mistake to avoid?',
                    a: 'Submitting balances and average balances for the wrong year: ISEE looks at two calendar years earlier.',
                },
                {
                    q: '“Documents needed for ISEE”: what should I have to hand?',
                    a: 'Declarant’s Codice Fiscale and ID document; Codice Fiscale of every household member; registered rental contract (if renting); bank closing balances and annual average balances (as at 31/12 two years prior).',
                },
                {
                    q: '“Documents needed for ISEE”: what is the first step?',
                    a: 'Gather bank details (closing balance and annual average balance) for the second preceding year.',
                },
            ],
            commonErrors: [
                'Using closing balances and average balances from the wrong year: ISEE uses two calendar years prior.',
                'Leaving out savings books, prepaid cards with an IBAN or secondary accounts held by household members (even with small balances).',
                'Not verifying municipal household composition (stato di famiglia) before signing the DSU.',
            ],
            newcomersNote:
                'For newcomers to Italy: Italian banks automatically generate a yearly “Certificazione ISEE” PDF inside your home-banking documents section every January showing both your 31/12 closing balance (saldo) and daily average balance (giacenza media) from two years earlier. Foreign bank accounts and properties held abroad must also be declared.',
        },
        'isee-universitario-guida': {
            id: 'isee-universitario-guida',
            title: 'University ISEE (ISEE Universitario)',
            seoTitle: 'University ISEE in Italy: Reduced Tuition Fees & Grants',
            seoDescription:
                'How to request the specific ISEE per prestazioni universitarie in Italy for tuition fee bands (EDISU/DSU) and university scholarships.',
            audience: ['Students', 'Families'],
            mainEntity: 'INPS',
            summary:
                'How to apply for the university-specific ISEE, essential for reduced Italian university tuition fees and regional scholarships.',
            whenToDo:
                'Needs to be filed every year, usually by October or November (check your university’s exact deadlines).',
            steps: [
                'Start a standard DSU for an ordinary ISEE',
                'Tick the option “Prestazioni agevolate per il diritto allo studio universitario” (Subsidised benefits for university study rights)',
                'Enter the Codice Fiscale of the student(s) concerned',
                'State whether the student is financially independent or part of their parents’ household',
                'Wait for the certificate bearing the wording “si applica alle prestazioni universitarie” (applies to university benefits)',
            ],
            commonErrors: [
                'Failing to tick the dedicated university-use checkbox',
                'Claiming “independent student” status without meeting both statutory tests (sufficient own income and residing outside the parental home for at least 2 years)',
            ],
            checklist: [
                'I ticked the university-use option inside the DSU',
                'I entered the student’s Codice Fiscale',
                'I checked that the university wording appears on the final certificate',
                'I checked my university’s own submission deadline',
            ],
            sources: [
                {
                    title: 'ISEE for University Benefits (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Statutory criteria',
                },
            ],
            faqs: [
                {
                    q: '“University ISEE”: when do I need it?',
                    a: 'Every year, usually before October or November (check your university’s specific deadline).',
                },
                {
                    q: '“University ISEE”: what is the commonest mistake to avoid?',
                    a: 'Forgetting to select the specific university option.',
                },
                {
                    q: '“University ISEE”: what is the first step?',
                    a: 'Start a standard DSU for an ordinary ISEE.',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: International students whose families earn income abroad often cannot use standard INPS DSU data alone—Italian universities and regional DSU agencies instead ask for an “ISEE Parificato” (equalised ISEE) issued by an affiliated CAF using translated and legalised family income/property certificates from your home country.',
        },
        'stato-domanda-inps-controllo': {
            id: 'stato-domanda-inps-controllo',
            title: 'How to Check the Status of an INPS Claim',
            seoTitle: 'How to Check Your INPS Claim Status (MyINPS)',
            seoDescription:
                'Quick steps to see whether your INPS application (Assegno Unico, NASpI, benefits or pension) is approved, rejected or still under review.',
            audience: ['Citizens'],
            mainEntity: 'INPS',
            summary:
                'Quick guide to checking whether your claim (bonuses, NASpI unemployment benefit, ADI) has been approved, rejected or is still being processed.',
            steps: [
                'Log in to inps.it using SPID or CIE',
                'Search for “Fascicolo Previdenziale del Cittadino” (Citizen’s Social Security File)',
                'Select “Domande Presentate” (Submitted Applications) in the side menu',
                'Find the benefit you are checking (e.g. Assegno Unico, Bonus Nido)',
                'Check the “Stato” (Status) column (e.g. Accolta [Approved], In elaborazione [Processing], Respinta [Rejected])',
            ],
            checklist: [
                'I have logged in successfully',
                'I located the right application',
                'I read any “Note” notes if an application was rejected',
            ],
            sources: [
                {
                    title: 'Accessing INPS Online Services (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Portal navigation',
                },
            ],
            faqs: [
                {
                    q: '“Check INPS claim status”: what is the commonest mistake to avoid?',
                    a: 'Submitting a second identical application instead of checking the status of the first one.',
                },
                {
                    q: '“Check INPS claim status”: what is the first step?',
                    a: 'Log in to inps.it with SPID or CIE.',
                },
            ],
            commonErrors: [
                'Filing a second duplicate claim instead of checking the progress of your existing one.',
                'Ignoring requests for extra documents shown inside your Fascicolo Previdenziale.',
                'Trusting text messages or emails with links asking for login details: INPS never sends those.',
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
                'If the certificate has already been issued, submit a “DSU Integrativa” (Supplementary DSU) to amend self-declared entries',
                'If the error sits in pre-loaded data (for example, an account you no longer hold), contact Agenzia delle Entrate or the bank for correction',
                'You can also file a brand-new full DSU (the most recent submission overrides the previous one)',
            ],
            commonErrors: [
                'Ignoring flagged “omissions” (benefit payments may be frozen or refused)',
                'Assuming the error will automatically disappear the next year',
            ],
            checklist: [
                'I read the error notice attached to the ISEE certificate',
                'I verified the flagged missing accounts/balances with my bank',
                'I filed a new or supplementary DSU',
            ],
            sources: [
                {
                    title: 'ISEE Discrepancies FAQ (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Handling certificate discrepancies',
                },
            ],
            faqs: [
                {
                    q: '“Correct ISEE errors”: when is it needed?',
                    a: 'Whenever your ISEE certificate displays “Omissioni o Difformità” (omissions or discrepancies) or you made an input mistake.',
                },
                {
                    q: '“Correct ISEE errors”: what is the commonest mistake to avoid?',
                    a: 'Ignoring flagged “omissions” (your benefits may be frozen).',
                },
                {
                    q: '“Correct ISEE errors”: what is the first step?',
                    a: 'If the DSU was just sent and not yet attested, try requesting cancellation online if possible.',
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
                'The Bonus Asilo Nido is a contribution for working parents towards the cost of attending nurseries and similar services.',
            prerequisites: [
                'Residence in Italy',
                'Child aged between 0 and 3',
                'An employment contract for at least one parent',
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
                'Upload the required documents',
                'Submit the application and wait for the payment',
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
            ],
            faqs: [
                {
                    q: '“Nursery Fee Bonus”: how long does it take?',
                    a: 'Approximate time: 15 minutes.',
                },
                {
                    q: '“Nursery Fee Bonus”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“Nursery Fee Bonus”: what is the commonest mistake to avoid?',
                    a: 'Applying after the deadline.',
                },
                {
                    q: '“Nursery Fee Bonus”: what should I have to hand?',
                    a: 'Codice Fiscale of parent and child; ISEE; nursery enrolment documents; residence in Italy.',
                },
            ],
        },
        'carta-acquisti-guida': {
            id: 'carta-acquisti-guida',
            title: 'Carta Acquisti Shopping Card',
            audience: ['Families', 'Older Adults'],
            mainEntity: 'Ministry of Economy and Finance',
            summary:
                'A prepaid card with 80€ every two months for food shopping, healthcare and paying bills.',
            prerequisites: [
                'Italian or EU citizenship (or a long-term residence permit)',
                'Having children under 3 OR being over 65',
                'ISEE below the annual threshold (about 8.000€)',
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
            faqs: [
                {
                    q: '“Carta Acquisti”: what is the commonest mistake to avoid?',
                    a: 'Applying with an expired ISEE or one above the threshold.',
                },
                {
                    q: '“Carta Acquisti”: what should I have to hand?',
                    a: 'Italian or EU citizenship (or a long-term residence permit); having children under 3 OR being over 65; ISEE below the annual threshold (about 8.000€).',
                },
                {
                    q: '“Carta Acquisti”: what is the first step?',
                    a: 'Download the application form from the Ministry or Poste Italiane website.',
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
                'ADI is for households with fragilities (minors, disabled people, people over 60); SFL is for single employable people aged between 18 and 59.',
            steps: [
                'Check your ISEE (ADI threshold 10.140€)',
                'Check whether the household includes minors, disabled people or people over 60 (ADI entitlement)',
                'If you are employable with no fragilities in the family, consider SFL (500€ per month, ISEE up to 10.140€, for max 12 months)',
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
                    title: 'Assegno di Inclusione (in Italian)',
                    organization: 'INPS',
                    usedFor: 'ADI details',
                },
            ],
            faqs: [
                {
                    q: '“ADI and SFL: basic orientation”: what is the commonest mistake to avoid?',
                    a: 'Not completing the PAD immediately after the application (payments do not start without the PAD).',
                },
                {
                    q: '“ADI and SFL: basic orientation”: what is the first step?',
                    a: 'Check your ISEE (ADI threshold 10.140€).',
                },
            ],
            checklist: [
                'Check your ISEE (ADI threshold 10.140€)',
                'Check whether the household includes minors, disabled people or people over 60 (ADI entitlement)',
                'If you are employable with no fragilities in the family, consider SFL (500€ per month, ISEE up to 10.140€, for max 12 months)',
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
            faqs: [
                {
                    q: '“Types of ISEE: which one do you need?”: what is the commonest mistake to avoid?',
                    a: 'Using the ordinary ISEE for university or socio-health benefits that require a specific ISEE.',
                },
                {
                    q: '“Types of ISEE: which one do you need?”: what should I have to hand?',
                    a: '**ISEE Ordinario** (ordinary): for most social bonuses.; **ISEE Universitario** (university): for tuition fees and study grants.; **ISEE Minorenni** (minors): for benefits aimed at children of unmarried parents who do not live together.; **ISEE Socio-Sanitario** (socio-health): for home care or nursing-home stays.',
                },
                {
                    q: '“Types of ISEE: which one do you need?”: what is the first step?',
                    a: 'Check the call or the benefit page to see which ISEE is required (ordinary, minors, university, socio-health, current).',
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
