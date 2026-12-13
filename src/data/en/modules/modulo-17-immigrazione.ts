import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_17: EnglishModuleTranslation = {
    id: 'modulo-17-immigrazione',
    title: 'Immigration, Residence Permits & Integration',
    subtitle: 'First permit applications, postal kits, SSN health registration, EU long-term permits and citizenship',
    description:
        'Verified English courtesy guides on living legally in Italy: Permesso di soggiorno basics, postal kit instructions, Codice Fiscale, municipal residence, SSN health card, permit conversion and Italian citizenship.',
    seoTitle: 'Immigration in Italy: Residence Permits, SSN Health Card & Citizenship',
    seoDescription:
        'Clear English guides on navigating Italian immigration procedures: Permesso di soggiorno within 8 working days, Poste Italiane yellow kit, Codice Fiscale, Anagrafe residence, SSN healthcare and citizenship.',
    mainEntity: 'Ministry of the Interior / Questura / Sportello Unico',
    topProcedures: [
        'Permesso di soggiorno basics (within 8 working days)',
        'How to complete the Poste Italiane yellow postal kit',
        'Registering for Italy’s health service (Tessera Sanitaria / SSN)',
        'EU long-term residence permit & Italian citizenship overview',
    ],
    relatedTemplateSlugs: ['permesso-soggiorno', 'cittadinanza', 'fse-scelta-medico'],
    lessons: {
        'rinnovo-permesso-documenti': {
            id: 'rinnovo-permesso-documenti',
            title: 'Renewing your residence permit: required documents',
            seoTitle: 'Renewing an Italian residence permit: documents',
            seoDescription:
                'Documents needed to renew your Permesso di soggiorno in Italy: payslips or CUD, residence certificate, passport copies and the 90-day deadline.',
            audience: ['foreign citizens'],
            mainEntity: 'Ministry of the Interior',
            summary:
                'List of the documents required to renew your residence permit before it expires.',
            synthesis:
                'Renewing a permit requires proof that the requirements (work, income, housing) are still met. From 2026 the application must be submitted at least 90 days before expiry: the deadline used to be 60 days (D.Lgs. 83/2026).',
            prerequisites: [
                'Residence permit nearing expiry',
                'Income documentation (CUD, payslips)',
            ],
            whenToDo: 'At least 90 days before your current permit expires.',
            doNow: [
                'Check the expiry date on your current permit.',
                'Collect your last 3 payslips or your latest CUD/Unico.',
                'Obtain your residence certificate or a hospitality declaration.',
                'Photocopy your expiring residence permit and your passport.',
                'Put everything in the postal kit and send it.',
            ],
            steps: [
                'Check the expiry date on your current permit.',
                'Collect your last 3 payslips or your latest CUD/Unico.',
                'Obtain your residence certificate or a hospitality declaration.',
                'Photocopy your expiring residence permit and your passport.',
                'Put everything in the postal kit and send it.',
            ],
            dontDo: [
                'Do not let your permit expire without submitting the renewal application.',
                'Do not submit false or incomplete documentation.',
                'Do not travel outside Italy if you only have the receipt (check the rules for transit countries).',
            ],
            commonErrors: [
                'Submitting the application too late.',
                'Failing to prove sufficient income for your maintenance.',
                'Residence address not up to date.',
            ],
            askHelpWhen: [
                'If you lost your job shortly before renewal.',
                'If your marital status has changed (marriage, divorce).',
            ],
            whoCanHelp: [
                'Patronati (state-recognised welfare advice centres)',
                'Trade associations',
                'Trade unions (Foreigners’ Office)',
            ],
            whereToDo: 'Post Office and then an appointment at the Questura.',
            timeToComplete: '2 hours to prepare the documents.',
            practicalDisclaimer:
                'The renewal receipt allows you to continue working legally in Italy.',
            sources: [
                {
                    title: 'Renewal of the residence permit (in Italian)',
                    organization: 'Polizia di Stato',
                    usedFor: 'Renewal timing and requirements.',
                },
                {
                    title: 'Renewal guidelines (in Italian)',
                    organization: 'Patronato ACLI',
                    usedFor: 'Details of the required documents.',
                },
            ],
            checklist: [
                'Original permit and copy',
                'Passport and copy',
                'Income documents',
                'Residence certificate',
                'Revenue stamp (marca da bollo)',
            ],
            faqs: [
                {
                    q: '“Renewing your residence permit: required documents”: when is this needed?',
                    a: 'At least 90 days before your current permit expires.',
                },
                {
                    q: '“Renewing your residence permit: required documents”: where is it done?',
                    a: 'Post Office and then an appointment at the Questura.',
                },
                {
                    q: '“Renewing your residence permit: required documents”: how long does it take?',
                    a: 'Indicative time: 2 hours to prepare the documents.',
                },
                {
                    q: '“Renewing your residence permit: required documents”: what is the most common mistake to avoid?',
                    a: 'Submitting the application too late.',
                },
            ],
        },
        'ricongiungimento-familiare': {
            id: 'ricongiungimento-familiare',
            title: 'Family reunification overview',
            seoTitle: 'Family reunification in Italy: requirements overview',
            seoDescription:
                'How to bring your spouse, children or parents to Italy: income requirements, 2 years of legal residence, suitable housing and Nulla Osta.',
            audience: ['foreign citizens'],
            mainEntity: 'Sportello Unico per l’Immigrazione (Prefettura)',
            summary:
                'The procedure for bringing your family members (spouse, children, parents) to Italy.',
            synthesis:
                'Requires the Prefettura’s Nulla Osta (clearance), proving sufficient income and suitable housing.',
            steps: [
                'Check that you meet the annual income requirements (based on the social allowance threshold)',
                'Check how long you have been legally resident in Italy: to apply for reunification with a spouse, dependent adult children and parents, you need at least 2 years of uninterrupted legal residence. The requirement does not apply to minor children or if you hold international protection (art. 28, comma 1-bis, D.Lgs. 286/1998)',
                'Obtain the housing suitability certificate (certificato di idoneità alloggiativa) from your Comune',
                'Submit the application online to the Sportello Unico (Nulla Osta)',
                'Once the Nulla Osta is granted, your family member can apply for a visa at the Italian consulate abroad',
            ],
            checklist: [
                'Minimum income verified',
                '2 years of legal residence verified, where required',
                'Housing suitability certificate obtained',
                'Family documents translated and legalised',
            ],
            sources: [
                {
                    title: 'Family reunification (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Nulla Osta procedure',
                },
            ],
            faqs: [
                {
                    q: '“Family reunification overview”: what is the most common mistake to avoid?',
                    a: 'Submitting the application without the housing suitability certificate or with an income below the required threshold.',
                },
                {
                    q: '“Family reunification overview”: what is the first step?',
                    a: 'Check that you meet the annual income requirements (based on the social allowance threshold).',
                },
            ],
            commonErrors: [
                'Submitting the application without the housing suitability certificate or with an income below the required threshold.',
                'Sending foreign documents that have not been translated and legalised as required by the consulate.',
                'Letting the Nulla Osta expire without your family member applying for the visa within the deadline.',
            ],
        },
        'permesso-soggiorno-base': {
            id: 'permesso-soggiorno-base',
            title: 'Residence permit (Permesso di soggiorno): basics',
            seoTitle: 'Italian Permesso di soggiorno basics (first application)',
            seoDescription:
                'What Italy’s Permesso di soggiorno is, why you must apply within 8 working days of arrival via Poste Italiane Sportello Amico, and why you must keep your postal receipt.',
            audience: ['foreign citizens'],
            mainEntity: 'Ministry of the Interior',
            summary:
                'What a Permesso di soggiorno (Italian residence permit) is, who needs one and the main categories for living lawfully in Italy.',
            synthesis:
                'The Permesso di soggiorno is the official document allowing non-EU citizens to reside in Italy. Different categories exist (work, family, study) with different durations. It is essential to apply within 8 days of entering Italy.',
            prerequisites: [
                'Entry visa (where required)',
                'Valid passport',
            ],
            whenToDo: 'When entering Italy with a long-stay visa or regularising your residence status. To renew, apply at least 90 days before expiry (art. 5, comma 4, D.Lgs. 286/1998, as amended by D.Lgs. 83/2026).',
            whereToDo: 'Enabled Post Offices (Sportello Amico) and Questura (provincial police headquarters, Immigration Office).',
            timeToComplete: '1–2 hours to prepare forms, several months for final card issuance.',
            practicalDisclaimer:
                'Immigration regulations change frequently; always check the latest Ministry of the Interior circulars.',
            steps: [
                'Check the exact visa type under which you entered Italy.',
                'Go to an enabled Post Office (Sportello Amico) to pick up the application kit.',
                'Complete the required forms according to your reason for stay.',
                'Pay the postal payment slips required for permit issuance.',
                'Send the kit and keep the registered postal receipt (ricevuta assicurata).',
            ],
            doNow: [
                'Check the exact visa type under which you entered Italy.',
                'Go to an enabled Post Office (Sportello Amico) to pick up the application kit.',
                'Complete the required forms according to your reason for stay.',
                'Pay the postal payment slips required for permit issuance.',
                'Send the kit and keep the registered postal receipt (ricevuta assicurata).',
            ],
            commonErrors: [
                'Filling in the form using non-black ink.',
                'Forgetting to sign the forms inside the kit.',
                'Failing to enclose photocopies of every page of your passport.',
            ],
            dontDo: [
                'Do not wait longer than 8 working days after arriving in Italy.',
                'Do not rely on unofficial intermediaries demanding extra fees.',
                'Do not lose the postal kit submission receipt: it serves as your provisional permit document.',
                'Do not wait until expiry to renew: apply at least 90 days in advance.',
            ],
            askHelpWhen: [
                'If you are unsure which permit category you should request.',
                'If you receive a preliminary refusal notice (preavviso di rigetto) from the Questura.',
            ],
            whoCanHelp: [
                'Patronati (state-recognised welfare advice centres — free assistance)',
                'Municipal immigration desks',
                'Immigration law specialists',
            ],
            checklist: [
                'Valid passport',
                'Postal kit collected',
                '€16 Marca da bollo (revenue stamp)',
                'Photocopies of supporting documents enclosed',
                'Submission receipt kept safely',
            ],
            faqs: [
                {
                    q: '“Permesso di soggiorno basics”: when do you need it?',
                    a: 'When you enter Italy with a long-stay visa or need to regularise your stay.',
                },
                {
                    q: '“Permesso di soggiorno basics”: where do you apply?',
                    a: 'Enabled Post Offices (Sportello Amico) and Questura (Immigration Office).',
                },
                {
                    q: '“Permesso di soggiorno basics”: how long does it take?',
                    a: 'Indicative timing: 1–2 hours to prepare forms, several months for issuance.',
                },
                {
                    q: '“Permesso di soggiorno basics”: what is the most common mistake to avoid?',
                    a: 'Filling in the form with anything other than black ink.',
                },
            ],
            sources: [
                {
                    title: 'Issuing a residence permit — Polizia di Stato (in Italian)',
                    organization: 'Polizia di Stato',
                    usedFor: 'Official procedures and statutory deadlines.',
                },
                {
                    title: 'Portale Immigrazione (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Information on postal kits and tracking application status.',
                },
            ],
            newcomersNote:
                'Always carry your original postal receipt (assicurata) together with your passport until your plastic card is ready: together they prove your legal stay while waiting for your Questura fingerprinting appointment. You can track your application on Portale Immigrazione and Polizia di Stato using the User ID and Password printed on your postal receipt.',
        },
        'kit-postale-guida': {
            id: 'kit-postale-guida',
            title: 'Postal kit for residence permits (Kit Postale)',
            seoTitle: 'How to fill in the Poste Italiane residence permit yellow kit',
            seoDescription:
                'Instructions for completing Form 1 and Form 2 in Italy’s yellow Poste Italiane Permesso di soggiorno kit: black pen, block capitals, photocopies only and open envelope.',
            audience: ['foreign citizens'],
            mainEntity: 'Ministry of the Interior',
            summary:
                'Guide to completing the forms (Form 1 and Form 2) contained inside Poste Italiane’s yellow residence-permit kit.',
            synthesis:
                'The “yellow kit” is the application pack used for most residence permit requests. It contains Form 1 (personal details) and Form 2 (employment details). It must be posted at an enabled Poste Italiane Sportello Amico counter.',
            prerequisites: [
                'Kit collected from the post office',
                'Black pen',
                'Codice Fiscale (Italian tax identification code)',
            ],
            whenToDo: 'Whenever you need to apply for or renew a permit via Poste Italiane.',
            whereToDo: 'Fill in at home, then submit at a Post Office.',
            timeToComplete: '30–45 minutes.',
            practicalDisclaimer:
                'Insured postal dispatch costs around 30 euros, in addition to the permit fees and contributions.',
            steps: [
                'Write in block capitals using black ink only.',
                'Fill in Form 1 with your personal and passport details.',
                'Fill in Form 2 if you are applying for a work-based residence permit.',
                'Do not glue the Marca da bollo onto the form indiscriminately (place it only in the marked box without obscuring text).',
                'Hand the unsealed envelope to the post-office clerk for checking.',
            ],
            doNow: [
                'Write in block capitals using black ink only.',
                'Fill in Form 1 with your personal and passport details.',
                'Fill in Form 2 if you are applying for a work-based residence permit.',
                'Do not glue the Marca da bollo onto the form indiscriminately (place it only in the marked box without obscuring text).',
                'Hand the unsealed envelope to the post-office clerk for checking.',
            ],
            commonErrors: [
                'Entering the wrong provincial or foreign country code.',
                'Forgetting to tick the box showing your type of request.',
                'Writing outside the printed character boxes.',
            ],
            dontDo: [
                'Do not put original documents inside the kit (photocopies only).',
                'Do not seal the envelope before reaching the post office.',
                'Do not cross out mistakes or use correction fluid on the forms.',
            ],
            askHelpWhen: [
                'If you are unsure which table codes to enter.',
                'If you need to list dependent children on your permit.',
            ],
            whoCanHelp: [
                'Patronato advisers (free assistance)',
                'Cultural mediators',
                'Poste Italiane clerks (for dispatch only)',
            ],
            checklist: [
                'Form 1 completed',
                'Form 2 completed (if working)',
                'Photocopy of passport (every page)',
                'Payment slip paid',
                'Envelope left unsealed',
            ],
            faqs: [
                {
                    q: '“Postal kit for residence permits”: when do you need it?',
                    a: 'Every time you need to apply for or renew a permit via Poste Italiane.',
                },
                {
                    q: '“Postal kit for residence permits”: where do you complete it?',
                    a: 'Complete the forms at home, then submit the pack at the post office.',
                },
                {
                    q: '“Postal kit for residence permits”: how long does it take?',
                    a: 'Indicative timing: 30–45 minutes.',
                },
                {
                    q: '“Postal kit for residence permits”: what is the most common mistake to avoid?',
                    a: 'Entering the wrong province or foreign country code.',
                },
            ],
            sources: [
                {
                    title: 'Kit completion instructions — Poste Italiane (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Official dispatch specifications.',
                },
                {
                    title: 'Guide to the Postal Kit — Cinformi (in Italian)',
                    organization: 'Cinformi',
                    usedFor: 'Sample form-filling guidance.',
                },
            ],
            newcomersNote:
                'Aside from the €16 Marca da bollo (bought at a tobacconist) and ~€30 Poste Italiane registered-kit fee paid at the counter, electronic permits require a postal payment slip covering €30.46 for smart-card production plus a statutory contribution (€40 for up to 1 year, €50 for 1–2 years, or €100 for EU long-term permits, where due). Many Patronati or municipal desks will check your draft kit for free before you post it.',
        },
        'codice-fiscale-stranieri-immigrazione': {
            id: 'codice-fiscale-stranieri-immigrazione',
            title: 'Codice Fiscale for foreign nationals',
            seoTitle: 'Getting a Codice Fiscale after arriving in Italy',
            seoDescription:
                'How foreign nationals obtain a Codice Fiscale (Italian tax code) free of charge via Form AA4/8 at Agenzia delle Entrate or the Sportello Unico.',
            audience: ['foreign citizens'],
            mainEntity: 'Ministry of the Interior',
            summary:
                'How to get a Codice Fiscale (Italian tax identification code), essential for working, renting accommodation and opening a bank account.',
            synthesis:
                'The Codice Fiscale is an alphanumeric code identifying individuals in all dealings with Italy’s public administration. For foreign citizens it is issued by Agenzia delle Entrate or the Sportello Unico per l’Immigrazione (unified immigration desk).',
            prerequisites: [
                'Passport or Permesso di soggiorno',
                'Entry visa',
            ],
            whenToDo: 'Immediately after arriving in Italy; it takes priority before almost any contract.',
            whereToDo: 'Agenzia delle Entrate (any local territorial office).',
            timeToComplete: '30 minutes (plus queueing time).',
            practicalDisclaimer:
                'Your Codice Fiscale never expires, unlike a Permesso di soggiorno.',
            steps: [
                'Locate your nearest Agenzia delle Entrate (Italian Revenue Agency) office.',
                'Fill in Form AA4/8 (Application for attribution of a Codice Fiscale).',
                'Present your passport with valid visa or your residence permit submission receipt.',
                'Collect your immediate paper tax-code certificate.',
                'Wait for the plastic card by post (once you hold registered municipal residence).',
            ],
            doNow: [
                'Locate your nearest Agenzia delle Entrate (Italian Revenue Agency) office.',
                'Fill in Form AA4/8 (Application for attribution of a Codice Fiscale).',
                'Present your passport with valid visa or your residence permit submission receipt.',
                'Collect your immediate paper tax-code certificate.',
                'Wait for the plastic card by post (once you hold registered municipal residence).',
            ],
            commonErrors: [
                'Misspelling your first name or surname (details must match your passport identically).',
                'Not updating your address after moving house.',
                'Confusing a temporary numeric tax code with your permanent alphanumeric Codice Fiscale.',
            ],
            dontDo: [
                'Do not rely on unofficial online calculators to generate your tax code: only the code issued by Agenzia delle Entrate is valid.',
                'Do not pay anyone to obtain a Codice Fiscale: official issuance is completely free.',
            ],
            askHelpWhen: [
                'If your tax code contains an error or “omocodia” conflict.',
                'If you lose your physical tax-code card.',
            ],
            whoCanHelp: [
                'Agenzia delle Entrate',
                'Sportello Unico per l’Immigrazione',
                'Patronati',
            ],
            checklist: [
                'Original passport',
                'Passport photocopy',
                'Form AA4/8 completed',
                'Delivery address',
                'Entry visa',
            ],
            faqs: [
                {
                    q: '“Codice Fiscale for foreign nationals”: when do you need it?',
                    a: 'Right after arriving in Italy—it is needed first for almost any contract.',
                },
                {
                    q: '“Codice Fiscale for foreign nationals”: where do you get it?',
                    a: 'Agenzia delle Entrate (any local territorial office).',
                },
                {
                    q: '“Codice Fiscale for foreign nationals”: how long does it take?',
                    a: 'Indicative time: 30 minutes (plus queueing time).',
                },
                {
                    q: '“Codice Fiscale for foreign nationals”: what is the most common mistake to avoid?',
                    a: 'Entering your first name or surname inaccurately—it must match your passport exactly.',
                },
            ],
            sources: [
                {
                    title: 'Codice Fiscale for foreign citizens — Agenzia delle Entrate (in Italian)',
                    organization: 'Agenzia delle Entrate (Italian Revenue Agency)',
                    usedFor: 'Official procedure and required forms.',
                },
                {
                    title: 'Issuing tax codes via Italian Consulates abroad — Esteri (in Italian)',
                    organization: 'Ministry of Foreign Affairs',
                    usedFor: 'Applications filed through consulates outside Italy.',
                },
            ],
        },
        'residenza-stranieri': {
            id: 'residenza-stranieri',
            title: 'Registered residence (Residenza) for foreign citizens',
            seoTitle: 'Registering your residence (Residenza) in Italy as a foreign citizen',
            seoDescription:
                'How foreign citizens register their habitual address (iscrizione anagrafica) at an Italian Comune with a passport, Permesso di soggiorno, lease and 45-day check.',
            audience: ['foreign citizens'],
            mainEntity: 'Comune (Municipality)',
            summary:
                'How foreign nationals holding a residence permit register their address (iscrizione anagrafica) with the Comune.',
            synthesis:
                'Municipal residenza is essential for accessing social services, healthcare and eventually applying for citizenship.',
            steps: [
                'Go to the Anagrafe (municipal registry office) of the Comune where you live',
                'Present your passport and valid Permesso di soggiorno (or renewal receipt)',
                'Prove your legal right to occupy the home (registered tenancy agreement or hospitality declaration)',
                'Wait for the address check by municipal police officers (vigili urbani) within 45 days',
            ],
            commonErrors: [
                'Failing to be at home during the Polizia Locale verification check: your application may be rejected.',
                'Applying without proof of occupancy (a registered lease or signed hospitality declaration).',
                'Failing to renew your declaration of habitual residence (dimora abituale) after renewing your Permesso di soggiorno when requested by the Comune.',
            ],
            checklist: [
                'Original Permesso di soggiorno',
                'Registered tenancy contract',
                'Application form completed',
            ],
            faqs: [
                {
                    q: '“Registered residence for foreign citizens”: what is the most common mistake to avoid?',
                    a: 'Not being reachable at the address during the Polizia Locale check, which can cause rejection.',
                },
                {
                    q: '“Registered residence for foreign citizens”: what is the first step?',
                    a: 'Go to the municipal Anagrafe office in the Comune where you reside.',
                },
            ],
            sources: [
                {
                    title: 'Civil registration of foreign citizens — Ministry of the Interior (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Statutory municipal registry rules',
                },
            ],
            newcomersNote:
                'Do not confuse a signed lease or tax address (domicilio) with official anagrafe registration (residenza). Make sure your surname is clearly displayed on the doorbell and letterbox for the 45-day Polizia Locale check, and remember to notify your Comune when you renew your Permesso di soggiorno so your residency is not cancelled for inactivity.',
        },
        'tessera-sanitaria-ssn': {
            id: 'tessera-sanitaria-ssn',
            title: 'Tessera Sanitaria and SSN health service registration',
            seoTitle: 'Enrolling in Italy’s National Health Service (SSN) & choosing a GP',
            seoDescription:
                'How foreign residents enrol in Italy’s SSN (Servizio Sanitario Nazionale) at their local ASL, choose a family doctor and obtain their Italian Tessera Sanitaria.',
            audience: ['foreign citizens'],
            mainEntity: 'ASL / Ministry of Health',
            summary:
                'How foreign nationals enrol in Italy’s Servizio Sanitario Nazionale (SSN, National Health Service) and choose a family GP.',
            synthesis: 'Enrolment may be mandatory (for workers) or voluntary.',
            steps: [
                'Visit the doctor-registration desk (Scelta e Revoca) of your local ASL (health authority)',
                'Present your Permesso di soggiorno and Codice Fiscale',
                'Choose your general practitioner (medico di medicina generale) from the available list',
                'Collect your temporary enrolment certificate and wait for your plastic Tessera Sanitaria',
            ],
            commonErrors: [
                'Failing to renew your SSN enrolment when you renew your Permesso di soggiorno: health registration follows the validity of your permit.',
                'Going to A&E (Pronto Soccorso) for routine issues instead of registering with and contacting a family doctor.',
                'Losing the provisional enrolment certificate before the plastic card arrives by post.',
            ],
            checklist: [
                'Codice Fiscale obtained',
                'Permesso di soggiorno ready',
                'Certificate of residence or hospitality declaration',
            ],
            faqs: [
                {
                    q: '“Tessera Sanitaria and SSN health service registration”: what is the most common mistake to avoid?',
                    a: 'Forgetting to renew your SSN registration after renewing your residence permit, as health coverage tracks permit validity.',
                },
                {
                    q: '“Tessera Sanitaria and SSN health service registration”: what is the first step?',
                    a: 'Go to the Scelta e Revoca desk at your local ASL.',
                },
            ],
            sources: [
                {
                    title: 'Healthcare for foreign citizens — Ministry of Health (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Entitlements and SSN registration rules',
                },
            ],
            newcomersNote:
                'Under current Italian Ministry of Health rules, mandatory SSN enrolment (for employees, self-employed workers, unemployed registrants on employment lists, family-reunification holders and international protection holders) is free of charge. By contrast, voluntary SSN enrolment (for categories such as elective-residence holders, students or non-working family members ineligible for mandatory cover) requires an annual payment—set since the 2024 Budget Law at a €2,000 minimum per calendar year (€700/year for foreign students).',
        },
        'permesso-ue-lungo-periodo': {
            id: 'permesso-ue-lungo-periodo',
            title: 'EU long-term residence permit',
            seoTitle: 'Italy’s EU Long-Term Residence Permit (after 5 years)',
            seoDescription:
                'Requirements for Italy’s EU long-term residence permit (Permesso UE per soggiornanti di lungo periodo): 5 years of legal residence, income threshold and A2 Italian language test.',
            audience: ['foreign citizens'],
            mainEntity: 'Questura (Provincial Police Headquarters)',
            summary:
                'How to obtain Italy’s EU long-term residence permit (formerly known as the Carta di soggiorno) after 5 years of legal residence.',
            synthesis:
                'An open-ended residence permit status granting rights close to those of EU citizens.',
            prerequisites: [
                'At least 5 years of continuous legal stay',
                'Annual income at least equal to the statutory social allowance (assegno sociale)',
                'Passing the Italian language test (level A2)',
            ],
            steps: [
                'Book and pass the A2 Italian language test at an accredited exam centre',
                'Gather your CU / tax-return income statements for recent years',
                'Submit the application via the dedicated Poste Italiane postal kit',
                'Attend your Questura appointment for fingerprinting and verification',
            ],
            commonErrors: [
                'Applying without first passing the required A2 Italian language test.',
                'Failing to document sufficient and stable income across the years assessed.',
                'Spending extended absences outside Italy without checking whether they break continuity of stay.',
            ],
            checklist: [
                '5 years of legal residence completed',
                'A2 Italian test passed',
                'Criminal record certificates (casellario giudiziale)',
            ],
            faqs: [
                {
                    q: '“EU long-term residence permit”: what is the most common mistake to avoid?',
                    a: 'Filing the application without having passed the Italian language test when required.',
                },
                {
                    q: '“EU long-term residence permit”: what should I have ready?',
                    a: 'At least 5 years of regular stay, income not below the social allowance threshold, and an A2 Italian language test certificate.',
                },
                {
                    q: '“EU long-term residence permit”: what is the very first step?',
                    a: 'Book and pass the A2 Italian language test at an authorised examination centre.',
                },
            ],
            sources: [
                {
                    title: 'EU Long-Term Residence Permit — Polizia di Stato (in Italian)',
                    organization: 'Polizia di Stato',
                    usedFor: 'Statutory requirements and language test details',
                },
            ],
            newcomersNote:
                'While the EU long-term residence status itself is open-ended (a tempo indeterminato), the physical smart card carries a 10-year validity for adults (5 years for minors) and must be administratively updated after expiry or address/passport changes. Holders of a long-term EU permit are generally exempt from taking a separate B1 language exam if they already hold qualifying certification or statutory exemptions.',
        },
        'conversione-permesso': {
            id: 'conversione-permesso',
            title: 'Converting a residence permit',
            seoTitle: 'Converting an Italian residence permit (e.g. study to work)',
            seoDescription:
                'How to convert your Italian Permesso di soggiorno category before expiry, including quota checks (Decreto Flussi) vs outside-quota conversions and work contract requirements.',
            audience: ['foreign citizens'],
            mainEntity: 'Questura / Sportello Unico',
            summary:
                'How to change the legal reason for your stay in Italy (for instance, converting a study permit into a work permit).',
            synthesis: 'Converting an existing residence permit when you meet new statutory grounds.',
            steps: [
                'Check whether the conversion is subject to annual quotas (Decreto Flussi) or is outside quotas (fuori quota)',
                'Submit the conversion application while your current permit is still valid',
                'If converting from study to work, provide an employment contract or active self-employment (Partita IVA) evidence',
                'Complete the procedure at the Questura once Nulla Osta clearance is granted',
            ],
            commonErrors: [
                'Waiting until your current permit expires: conversion must be requested while the existing permit is valid.',
                'Failing to verify whether your conversion falls within Decreto Flussi quotas.',
                'Working beyond the permitted weekly hours allowed under a student permit before conversion.',
            ],
            checklist: [
                'Signed employment contract',
                'Current permit valid',
                'Online application submitted',
            ],
            faqs: [
                {
                    q: '“Converting a residence permit”: what is the most common mistake to avoid?',
                    a: 'Waiting until your current permit has expired—you must apply while your existing permit is valid.',
                },
                {
                    q: '“Converting a residence permit”: what is the first step?',
                    a: 'Verify whether your conversion falls under Decreto Flussi quotas or outside quotas (fuori quota).',
                },
            ],
            sources: [
                {
                    title: 'Residence permit conversion — Ministry of the Interior (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Eligible conversion categories',
                },
            ],
            newcomersNote:
                'Under current Italian immigration rules (introduced via Decree-Law No. 20/2023 and applied continuously), conversions from a study/training permit to subordinate or self-employed work—and from seasonal to standard employment—are permanently excluded from Decreto Flussi numerical quotas and can be filed online at any time of year through the Ministry of the Interior’s Sportello Unico portal while your permit remains valid.',
        },
        'cittadinanza-base': {
            id: 'cittadinanza-base',
            title: 'Italian citizenship: overview',
            seoTitle: 'Italian citizenship by residence or marriage: main requirements',
            seoDescription:
                'Overview of applying for Italian citizenship by continuous residence (10 years non-EU, 4 years EU) or marriage (2 years in Italy), B1 Italian language test and online Ministry filing.',
            audience: ['foreign citizens'],
            mainEntity: 'Ministry of the Interior (Prefettura)',
            summary:
                'The main routes to acquiring Italian citizenship: by continuous legal residence or by marriage.',
            synthesis:
                'A lengthy and formal procedure requiring a clean criminal record, adequate income and certified Italian language proficiency.',
            steps: [
                'Check your uninterrupted years of registered legal residence (10 years for non-EU nationals, 4 years for EU nationals)',
                'Or check eligibility through marriage to an Italian citizen (2 years if living in Italy)',
                'Obtain an accredited Italian language certificate at level B1 or higher',
                'Collect original criminal record certificates from your country of origin (legalised and officially translated)',
                'Submit your application online through the Ministry of the Interior portal',
            ],
            commonErrors: [
                'Applying despite gaps in municipal anagrafe registration (residenza), which reset the continuous-year count.',
                'Uploading foreign criminal-record certificates that are expired, untranslated or lack apostille/legalisation.',
                'Paying unauthorised intermediaries promising faster processing: applications are submitted solely online via the Ministry of the Interior portal.',
            ],
            checklist: [
                'Uninterrupted municipal residence verified',
                'B1 Italian language test passed',
                'Original foreign certificates legalised and ready',
                'Income for the last 3 years documented',
            ],
            faqs: [
                {
                    q: '“Italian citizenship: overview”: what is the most common mistake to avoid?',
                    a: 'Submitting an application with gaps in registered municipal residence, which can reset your continuous-years clock.',
                },
                {
                    q: '“Italian citizenship: overview”: what is the first step?',
                    a: 'Check your uninterrupted years of registered residence (10 years for non-EU nationals, 4 years for EU nationals).',
                },
            ],
            sources: [
                {
                    title: 'Italian citizenship — Ministry of the Interior (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Statutory requirements and online portal access',
                },
            ],
            newcomersNote:
                'On the Ministry of the Interior website, the active citizenship hub is `interno.gov.it/it/temi/cittadinanza-e-altri-diritti-civili/cittadinanza`. Applications filed by residence or marriage require a €250 statutory fee plus a €16 revenue stamp paid via pagoPA inside the portal, take 24 months (extendable up to 36 months) by law, and—for marriage outside Italy—require 3 years after marriage (halved to 1 year in Italy or 18 months abroad if the couple has children).',
        },
        'titoli-soggiorno-sito-interno': {
            id: 'titoli-soggiorno-sito-interno',
            title: 'Residence permits: where to verify official rules',
            seoTitle: 'Where to verify official Italian residence permit rules',
            seoDescription:
                'Always confirm Italian permit categories, renewal schedules and postal kit requirements on Ministry of the Interior and Questura pages before starting an application.',
            audience: ['foreign citizens', 'residents & citizens'],
            mainEntity: 'Ministry of the Interior',
            summary:
                'Always check permit categories, renewals and kit instructions on official Ministry of the Interior and Questura pages rather than social media groups. Start at the institutional portal before visiting Poste Italiane or booking an appointment.',
            steps: [
                'Open the Ministry of the Interior “Titoli di soggiorno” (Residence Permits) page.',
                'Identify the exact permit category you hold or are applying for (work, family, study, EU long-term, etc.).',
                'Follow only the official channels listed there (Poste Italiane kit, Questura, or official portals): deadlines and documents differ by permit.',
                'For citizenship, use the dedicated Ministry of the Interior citizenship page, which follows a completely separate legal procedure.',
            ],
            commonErrors: ['Relying on a document checklist found on a forum for a different permit category'],
            dontDo: ['Do not pay informal “agencies” claiming they can keep your original passport without an official Questura or Poste Italiane receipt'],
            checklist: ['Official Ministry page checked', 'Permit category identified', 'Expiry deadline noted'],
            faqs: [
                {
                    q: 'Does the Poste Italiane kit apply to every permit type?',
                    a: 'No. Certain permit types follow dedicated Questura or portal procedures. Both the Ministry page and your Questura clarify which channel applies.',
                },
                {
                    q: 'Can I travel with just my postal application receipt?',
                    a: 'That depends on the permit type, destination and transit rules. Always verify with the Questura and Ministry of the Interior rather than social posts.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Official overview of residence-permit categories',
                    beforeOpening: [],
                },
                {
                    useWhen: 'If you are assessing Italian citizenship eligibility',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Residence permits — Ministry of the Interior (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Official framework of Italian residence permits',
                },
            ],
        },
    },
}
