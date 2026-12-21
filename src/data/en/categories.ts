import type { CategoryID } from '@/types'
import type { CategorySeoProfile } from '@/lib/categorySeo'

/** English counterpart of CATEGORY_SEO_PROFILES: same entities, checklists and questions, in the same order. */
export const EN_CATEGORY_PROFILES: Record<CategoryID, CategorySeoProfile> = {
    documenti: {
        seoTitle: 'Italian documents, SPID, CIE and registry guides',
        seoDescription: 'How to get SPID, the CIE electronic identity card, IT-Wallet on the IO app, a passport, ANPR certificates and AIRE registration, step by step.',
        intro: 'Verified procedures for obtaining, renewing and using personal documents and digital identity in Italy. Each guide names the official portals (.gov.it / .italia.it), realistic timings and what to bring to the counter.',
        entities: ['Ministry of the Interior / CIE', 'AgID / SPID', 'ANPR (national population register)', 'Polizia di Stato (passports)'],
        documentsChecklist: ['Tax code or health card (Tessera Sanitaria)', 'Valid identity document', 'Your own active mobile number and email for SPID/CIE'],
        faqs: [
            { q: 'Is it better to use SPID or CIE 3.0 for public services?', a: 'The electronic identity card (CIE) is public, issued by your municipality, with no dependence on commercial providers, and it includes level 2 with a password as well as level 3 with NFC. Keeping it active alongside a SPID profile means you always have a way in.' },
            { q: 'Can I download registry certificates online without paying stamp duty?', a: 'Yes: through the ANPR portal, with SPID or CIE, many certificates for digital use are exempt and issued instantly as digitally sealed PDFs.' },
        ],
    },
    lavoro: {
        seoTitle: 'Work, NASpI and INPS pensions in Italy: guides',
        seoDescription: 'Practical guides to work and social security in Italy: NASpI and DIS-COLL, online resignation, payslips, TFR, Law 104, thirteenth month and INPS pensions.',
        intro: 'From reading your payslip and resigning online on Cliclavoro to NASpI, unemployment, INAIL accidents and INPS pension applications: up-to-date instructions to avoid missing legal deadlines.',
        entities: ['INPS', 'Ministry of Labour / Cliclavoro', 'INAIL', 'National Labour Inspectorate'],
        documentsChecklist: ['SPID or CIE for MyINPS and Cliclavoro', 'Employment contract and last 3 payslips', 'Certificazione Unica (CU) and contribution statement'],
        faqs: [
            { q: 'How many days do I have to apply for NASpI after dismissal?', a: 'You must apply online to INPS within 68 days of the end of your job. If you apply within the first 8 days, the benefit starts from the eighth day after the job ended.' },
            { q: 'How do I resign in a legally valid way?', a: 'Only online, through the Cliclavoro portal (servizi.lavoro.gov.it) with SPID or CIE, or through an authorised patronato or trade union. Protected periods require confirmation at the local labour inspectorate (ITL).' },
        ],
    },
    casa: {
        seoTitle: 'Housing in Italy: residence, rent and IMU guides',
        seoDescription: 'Housing and property procedures in Italy: ANPR change of residence, rental contracts and cedolare secca, IMU balance, cadastral searches and utility transfers.',
        intro: 'Practical help for anyone moving, renting, buying or managing property costs and taxes: from changing residence online on ANPR to cadastral searches, the IMU balance with the F24 form and the rules on electricity, gas and heating.',
        entities: ['ANPR / Italian municipalities', 'Agenzia delle Entrate (cadastre and rentals)', 'MEF Department of Finance (IMU)', 'ARERA'],
        documentsChecklist: ['Proof of your right to the home (deed, registered contract or owner’s declaration)', 'Cadastral details of the property (sheet, parcel, sub-unit)', 'POD/PDR codes from your electricity and gas bills for transfers and reactivations'],
        faqs: [
            { q: 'How do I change residence without going to the municipal office?', a: 'Adults already in the population register can submit the change of residence online on the ANPR portal, logging in with SPID, CIE or CNS and attaching proof of their right to occupy the home.' },
            { q: 'When are the IMU payment on account and balance due each year?', a: 'The payment on account is due on 16 June (worked out on the previous year’s rates), while the annual balance is due on 16 December.' },
        ],
    },
    soldi: {
        seoTitle: 'Italian taxes, 730, tax bills and VAT: guides',
        seoDescription: 'How to pay F24 and pagoPA, check tax bills and pay them in up to 84/96 instalments, send the pre-filled 730, open a flat-rate VAT number and stop fraud.',
        intro: 'Taxes, collection, tax returns and payments to public bodies. You will find tables of F24 tax codes, a guide to AdER instalments, debt-settlement deadlines, electronic invoicing and protection against financial scams.',
        entities: ['Agenzia delle Entrate', 'Agenzia delle Entrate-Riscossione (AdER)', 'PagoPA S.p.A.', 'Banca d’Italia / ABF'],
        documentsChecklist: ['Certificazione Unica and receipts for deductible expenses paid traceably', 'Tax bill number or AdER information statement', 'Your own IBAN for refunds or direct debit of instalments'],
        faqs: [
            { q: 'How many instalments can I get on AdER tax bills without an ISEE?', a: 'For debts of up to 120,000 euros, a simple online request through “Rateizza adesso” gives up to 84 monthly instalments (2025–2026), with no ISEE or proof of income.' },
            { q: 'How do I check whether an F24 notice or tax bill is genuine?', a: 'Do not open attachments or links in suspicious texts and emails: always type agenziaentrate.gov.it, agenziaentrateriscossione.gov.it or notifichedigitali.it (SEND) yourself and log in with SPID or CIE.' },
        ],
    },
    bonus: {
        seoTitle: 'Italian benefits and ISEE 2026–2027: DSU and INPS',
        seoDescription: 'How to get an ISEE with the pre-filled INPS DSU, plus Assegno Unico, Assegno di Inclusione, Carta Dedicata a Te, nursery bonus and social energy bonuses.',
        intro: 'Official instructions for submitting the DSU (ordinary, minors, university and current ISEE) and claiming national financial support without missing deadlines or arrears.',
        entities: ['INPS (single ISEE portal)', 'Ministry of Labour', 'ARERA', 'MASAF / municipalities'],
        documentsChecklist: ['Balances and average balances of accounts and cards at 31/12 of two years earlier', 'CU or tax returns of everyone in the household', 'Vehicle number plates and relevant property searches or mortgages'],
        faqs: [
            { q: 'By when must I renew the ISEE so that my Assegno Unico is not reduced?', a: 'Submit the new DSU by 28 February to receive the full amount from March. If you submit it by 30 June you still recover the arrears through an adjustment.' },
            { q: 'Do BTPs and government bonds count towards the ISEE?', a: 'Current rules exclude Italian government bonds and guaranteed postal bonds and savings books from movable assets, up to a total of 50,000 euros per household, following the DSU instructions.' },
        ],
    },
    sanita: {
        seoTitle: 'Healthcare in Italy: health card, FSE, prescriptions',
        seoDescription: 'How to choose a family doctor online, use the electronic health record (FSE), renew the Italian health card and claim income-based co-payment exemptions.',
        intro: 'Guidance on the services of the Servizio Sanitario Nazionale and the regional portals: choosing or changing your family doctor, using the electronic health record (FSE 2.0), the European health insurance card (TEAM) and co-payment exemptions.',
        entities: ['Ministry of Health', 'Sistema Tessera Sanitaria (MEF)', 'Regional ASL / ATS health authorities', 'Fascicolo Sanitario Elettronico'],
        documentsChecklist: ['Active health card or tax code', 'SPID or CIE for your region’s electronic health record', 'ISEE or exemption certificate for a medical condition or income, if any'],
        faqs: [
            { q: 'How do I activate the electronic health record?', a: 'The FSE is already set up for everyone with a health card: you can see test results, prescriptions and vaccinations by logging in to your region’s health portal with SPID or CIE.' },
            { q: 'What if my health card has expired and the new one has not arrived?', a: 'On the Sistema Tessera Sanitaria portal you can check the delivery status or download a printable temporary copy valid in Italy.' },
        ],
    },
    famiglia: {
        seoTitle: 'Family, parents, Assegno Unico and child protection',
        seoDescription: 'Guides for parents and families in Italy: Assegno Unico, parental leave, protecting children online, cyberbullying and the 1522 anti-violence helpline.',
        intro: 'Clear steps for parents, carers and young families: from INPS procedures for births and leave to practical ways of protecting children and victims of violence, stalking or digital abuse.',
        entities: ['INPS (family services)', 'Department for Equal Opportunities (1522)', 'Garante Privacy / Polizia Postale', 'Family advice centres and municipal social services'],
        documentsChecklist: ['Tax codes of parents and children for Assegno Unico applications', 'Birth or custody certificate for parental leave', 'Evidence and saved copies (URLs/screenshots) when reporting harm to minors or cyberbullying'],
        faqs: [
            { q: 'What is the free public number against violence and stalking?', a: 'The national number 1522 (phone and anonymous chat, 24 hours a day, on 1522.eu) is free all year round. In immediate physical danger always call 112.' },
            { q: 'What can parents and young people do about intimate content or cyberbullying?', a: 'You can use the Garante Privacy’s urgent procedure for rapid removal, ask the platforms to take content down, or request a formal warning through the Questura or Polizia Postale.' },
        ],
    },
    scuola: {
        seoTitle: 'Italian schools: Unica enrolment and digital civics',
        seoDescription: 'Online school enrolment on the MIM’s Piattaforma Unica, electronic register, textbook grants and free digital civic education materials for teachers.',
        intro: 'Practical resources for families, students and teachers: the calendar and instructions for school enrolment on the ministry’s Piattaforma Unica, safe use of the electronic register and school email, and ready-made lesson plans for civic workshops.',
        entities: ['Ministry of Education and Merit (MIM)', 'Piattaforma Unica', 'Regional school offices (USR)', 'AgID / Generazioni Connesse'],
        documentsChecklist: ['SPID, CIE, CNS or eIDAS of the parent with parental responsibility', 'Code of the chosen school (from Scuola in Chiaro)', 'ISEE form or PagoPA receipts for meals, transport or school contributions'],
        faqs: [
            { q: 'Where do I enrol a child in the first year of school?', a: 'Only online, in the enrolment section of the Ministry of Education’s Piattaforma Unica (unica.istruzione.gov.it), logging in with SPID, CIE, CNS or eIDAS.' },
            { q: 'Are school meals and school bus costs tax-deductible?', a: 'Yes, they count as education expenses deductible at 19% within the legal limits if paid by traceable means such as pagoPA or bank transfer, and data from local authorities feed into the pre-filled return.' },
        ],
    },
    sicurezza: {
        seoTitle: 'Account security, 2FA, passwords and privacy',
        seoDescription: 'How to secure your email, WhatsApp, Instagram, SPID and bank accounts: turning on 2FA, passkeys, recovering a hacked profile and first steps after a theft.',
        intro: 'Practical steps to prevent digital identity theft and act clearly in the first minutes after suspicious access to Google, Apple, WhatsApp, social networks or banking services.',
        entities: ['National Cybersecurity Agency (ACN)', 'CERT-AgID', 'Polizia Postale', 'Italian data protection authority (Garante)'],
        documentsChecklist: ['Up-to-date, separate recovery email addresses', 'An authenticator app (TOTP) or physical key/passkey rather than SMS alone', 'Offline backup codes stored somewhere safe, not on your phone'],
        faqs: [
            { q: 'What should I do first if I suspect someone has accessed my account?', a: 'Change the password immediately from a trusted device, end all active sessions in the security settings, turn on two-step verification (TOTP app) and check for automatic email forwarding.' },
            { q: 'Is two-factor verification by text message enough against phishing?', a: 'It is better than nothing, but authenticator apps (TOTP) and passkeys stand up much better to interactive phishing and SIM swapping.' },
        ],
    },
    truffe: {
        seoTitle: 'Online scams, phishing and smishing in Italy',
        seoDescription: 'How to recognise and report text message scams, fake CIE and tax portals, bank links, .apk malware and ClickFix attacks, and how to request a block or refund.',
        intro: 'An up-to-date look at the most common scams in Italy (tax and CIE phishing, fake SEND and PagoPA notices, fake bank calls, ClickFix and Android malware), with immediate steps to secure your accounts and report the crime.',
        entities: ['Polizia Postale (commissariatodips.it)', 'CERT-AgID', 'Agenzia delle Entrate (phishing alerts)', 'Arbitro Bancario Finanziario (ABF)'],
        documentsChecklist: ['Your bank’s card-blocking number', 'Screenshots of texts, the full email with headers and the fraudulent URL', 'Police report receipt for disputing transactions'],
        faqs: [
            { q: 'Does the Revenue Agency or INPS ever send links or card forms for refunds?', a: 'Never: tax refunds go only to the IBAN you gave in your private area, and no public body asks for card numbers or CVV codes through links in texts or emails.' },
            { q: 'What if I have already entered credentials or card details on a fake site?', a: 'Call your bank immediately to block cards and home banking, change the passwords involved (and anywhere you reused them), keep screenshots and file a police report so you can dispute the transactions.' },
        ],
    },
    privacy: {
        seoTitle: 'Privacy, right to be forgotten and telemarketing',
        seoDescription: 'How to join Italy’s telemarketing opt-out register (Registro Pubblico delle Opposizioni), ask for GDPR data erasure and complain to the Garante Privacy.',
        intro: 'Practical tools for taking back control of your personal data: blocking sales calls through the Registro delle Opposizioni, using your GDPR rights (access, rectification, erasure), smartphone protection and formal complaints to the Garante.',
        entities: ['Italian data protection authority (Garante)', 'Registro Pubblico delle Opposizioni (MIMIT)', 'AGCOM'],
        documentsChecklist: ['Identity document for formal GDPR requests', 'Log of unwanted calls or URLs of the content you object to', 'Official forms for exercising rights or reporting to the Garante'],
        faqs: [
            { q: 'Does the Registro delle Opposizioni also cover mobile phones?', a: 'Yes: since 2022 registration has been free for all landline and mobile numbers, and it withdraws marketing consents given before you registered, except those linked to contracts that are active or ended no more than 30 days ago.' },
            { q: 'How quickly must a company reply to a request to delete my data?', a: 'Under art. 12 of the GDPR the data controller must reply without undue delay and in any case within one month of the request.' },
        ],
    },
    emergenze: {
        seoTitle: 'Digital emergencies and useful numbers 112 and 1522',
        seoDescription: 'Urgent steps for hacked accounts, stolen phones, online extortion (sextortion), stalking and blackmail. If you are in danger, call 112 immediately.',
        intro: 'Immediate action guides for acute situations: stolen or lost smartphone (blocking the SIM, IMEI, Find My and SPID), online extortion, intimate blackmail and personal protection with the official public numbers.',
        entities: ['Single emergency number 112', 'Anti-violence number 1522', 'Telefono Azzurro 19696 / 114', 'Polizia Postale'],
        documentsChecklist: ['Your phone’s IMEI code, noted down in advance', 'Emergency numbers of your bank and phone operator', 'Evidence saved with dates and URLs, without ever paying the extortionist'],
        faqs: [
            { q: 'Should I pay in a case of online blackmail or sextortion?', a: 'No: paying never guarantees that the material is deleted and almost always leads to further demands. Keep the evidence, block the contacts and report it at once to the Polizia Postale, or call 112 if there is danger.' },
            { q: 'What is the difference between 112 and 1522?', a: '112 is the single number for immediate emergencies (physical danger, assault, medical help or police). 1522 is the free public service, 24 hours a day, that listens, supports and directs people to anti-violence centres.' },
        ],
    },
    immigrazione: {
        seoTitle: 'Immigration, residence permits and citizenship',
        seoDescription: 'Official procedures for renewing an Italian residence permit, the Sportello Amico postal kit, family reunification, work clearance and citizenship.',
        intro: 'Clear, verified guidance on administrative procedures for foreign nationals in Italy: applying for and renewing the residence permit, Questura appointments, the Ministry of the Interior’s ALI portal and Italian citizenship.',
        entities: ['Ministry of the Interior (ALI services portal)', 'Polizia di Stato / Questura', 'Poste Italiane (Sportello Amico)', 'Prefecture (single immigration desk)'],
        documentsChecklist: ['Valid passport and copies of the stamped pages', 'Current residence permit and tax code', '€16 revenue stamp and receipts for the electronic permit payment slip where required'],
        faqs: [
            { q: 'Do I still have the right to work with the postal receipt for my renewal?', a: 'Yes: if you applied for renewal within the legal time limits, the postal receipt shows that your stay is lawful and lets you keep working, subject to the legal requirements.' },
            { q: 'Where can I check the status of my residence permit?', a: 'In the public case-tracking area of the Portale Immigrazione or the Polizia di Stato website, by entering your case number or postal registered-letter code.' },
        ],
    },
    consumatori: {
        seoTitle: 'Consumer rights: ARERA bills, returns and travel',
        seoDescription: 'Consumer protection in Italy: 14-day right of withdrawal, 2-year legal guarantee, electricity and gas complaints with ARERA, transfers and passenger rights.',
        intro: 'How to use your rights in online shopping and essential services: the seller’s legal guarantee, returns within 14 days, disputing electricity and gas bills with free ARERA conciliation, and compensation for flight or train delays.',
        entities: ['ARERA (energy and conciliation)', 'AGCM (competition authority)', 'ENAC / ART (transport)', 'European Consumer Centres'],
        documentsChecklist: ['Receipt, invoice or digital order confirmation (2-year guarantee)', 'Traceable written complaint (PEC or registered letter)', 'Boarding pass or train booking code (PNR) for transport compensation'],
        faqs: [
            { q: 'Who is responsible for defects during the 24-month legal guarantee?', a: 'Always the final seller towards the consumer, who must repair or replace the item free of charge (or refund it) in the cases set out in the Codice del Consumo.' },
            { q: 'Does the ARERA conciliation service cost anything?', a: 'No, the ARERA procedure for disputes about electricity, gas, water and district heating is completely free and takes place online.' },
        ],
    },
    mobilita: {
        seoTitle: 'Driving in Italy: licence, car tax and points',
        seoDescription: 'Guides to licence renewal, points on the Portale dell’Automobilista, the digital licence on IT-Wallet, car tax, CUDE disabled access and change of ownership.',
        intro: 'All the official procedures for driving, travelling and managing vehicles without surprises: from the digital licence on the IO app to points checks, regional car tax, vehicle inspections, CUDE and what to do about fines notified through SEND.',
        entities: ['Ministry of Infrastructure and Transport (Portale dell’Automobilista)', 'ACI / PRA', 'IO app (IT-Wallet)', 'PagoPA / SEND'],
        documentsChecklist: ['Driving licence, valid or close to expiry', 'Registration certificate / Documento Unico (DU) and number plate', 'SPID or CIE for the Portale dell’Automobilista'],
        faqs: [
            { q: 'Does the licence on the IO app’s IT-Wallet already replace the physical one?', a: 'In Italy, yes: the digital licence in IT-Wallet can be used instead of the physical one, also as identification, and whoever checks it uses the “Valida Documenti” app. Abroad, carry the physical document.' },
            { q: 'Where can I check my remaining licence points for free?', a: 'On the Portale dell’Automobilista (ilportaledellautomobilista.it) with SPID or CIE, or through the official iPatente app.' },
        ],
    },
    universita: {
        seoTitle: 'Italian university: ISEE, DSU grants and fees',
        seoDescription: 'How to get an ISEE for university, apply for regional DSU scholarships and housing, buy back degree years and claim support for students living away from home.',
        intro: 'A complete guide to university and student support: how the ISEE for university benefits works, deadlines for regional DSU calls, rent deductions for students living away from home and buying back years of study for INPS.',
        entities: ['MUR (Ministry of Universities and Research)', 'Regional student support bodies (EDISU/ARDIS/DSU)', 'INPS (university ISEE and degree buy-back)', 'CIMEA / state universities'],
        documentsChecklist: ['ISEE certificate that expressly covers university benefits', 'Registered rental contract for students living away from home', 'Study plan and credits (CFU) earned to keep a scholarship'],
        faqs: [
            { q: 'Do I need a different ISEE for university?', a: 'Yes: when completing the DSU you must expressly tick the option for university benefits (and check the independent-student requirements if relevant).' },
            { q: 'Is rent for students living away from home tax-deductible?', a: 'Yes: for students enrolled at a university at least 100 km from their municipality of residence and in another province, an IRPEF deduction is available within the limits stated in the Modello 730.' },
        ],
    },
    anziani: {
        seoTitle: 'Older adults and carers: INPS delegation, pensions',
        seoDescription: 'Practical support for over-65s and family carers in Italy: INPS digital identity delegation, attendance allowance, Prestazione Universale and scam protection.',
        intro: 'Clear tools for helping an older relative with pensions, healthcare, banking and INPS procedures legally and safely, using official delegations instead of the risky sharing of PINs and passwords.',
        entities: ['INPS', 'Ministry of Health / local ASL', 'Department for Social Policies / municipalities', 'Polizia di Stato (anti-scam campaigns)'],
        documentsChecklist: ['Form MV62 or INPS digital identity delegation for carers', 'Medical report or introductory medical certificate for disability or attendance allowance', 'Vulnerable customer form for electricity supply for people over 75'],
        faqs: [
            { q: 'How can I handle an older parent’s INPS procedures without using their SPID?', a: 'By activating the official “Delega all’identità digitale” on inps.it or at an INPS office: the carer logs in with their own SPID or CIE and acts lawfully on the other person’s behalf.' },
            { q: 'What protection do over-75s have on electricity bills?', a: 'Household customers aged 75 or over are recognised by ARERA as vulnerable customers and are entitled to the Servizio di Maggior Tutela (protected tariff).' },
        ],
    },
    disabilita: {
        seoTitle: 'Disability in Italy: Law 104, invalidità and CUDE',
        seoDescription: 'How to apply to INPS for Law 104 and civil disability, carers’ leave from work, the European Disability Card and the CUDE parking permit.',
        intro: 'A complete route for people with disabilities and their families: from starting the medical-legal process (introductory certificate and INPS application) to recognition of serious disability (art. 3(3) Law 104/1992), monthly leave, extended leave and the European Disability Card.',
        entities: ['INPS (medical boards / disability portal)', 'Family doctor / specialist', 'Municipalities (CUDE permit)'],
        documentsChecklist: ['Online introductory medical certificate issued by your doctor', 'Unique code of the application sent on inps.it', 'Recent specialist medical documents to show at the examination'],
        faqs: [
            { q: 'What is the difference between civil disability and Law 104?', a: 'Civil disability (invalidità civile) assesses reduced ability to work or live independently, for financial benefits and targeted employment. Law 104 recognises a disability status that gives access to leave from work, tax relief and school support.' },
            { q: 'What is the European Disability Card for?', a: 'It is free and proves a disability recognised in Italy and the EU, giving access to goods, culture, transport and agreed discounts.' },
        ],
    },
    'casa-digitale': {
        seoTitle: 'Smart home: secure Wi-Fi, routers and devices',
        seoDescription: 'How to secure your home Wi-Fi router, turn off WPS and protect IP cameras, voice assistants and smart home systems from outside access.',
        intro: 'Practical instructions for turning your home network and connected objects (router, cameras, smart plugs, voice assistants) into a safe, up-to-date environment that respects your family’s privacy.',
        entities: ['National Cybersecurity Agency (ACN)', 'Italian data protection authority (Garante)', 'AGCOM'],
        documentsChecklist: ['IP address and login for the router’s admin panel (change it straight away)', 'Unique passwords with 2FA for every smart home app and camera', 'Regular list of devices that are obsolete or no longer updated'],
        faqs: [
            { q: 'Why should I change the Wi-Fi router’s factory password straight away?', a: 'Default passwords (e.g. admin/admin) are public in online manuals and let anyone on the local network change the DNS and intercept your home traffic.' },
            { q: 'Is it worth using a separate guest Wi-Fi network for smart devices?', a: 'Yes: connecting bulbs, plugs or smart cameras to an isolated or guest network stops a cheap, vulnerable device from reaching your personal computers and phones.' },
        ],
    },
    giustizia: {
        seoTitle: 'Justice in Italy: free legal aid and mediation',
        seoDescription: 'How to get state-funded legal aid in Italy, find your way through civil mediation and criminal record certificates, and protections for victims of violence.',
        intro: 'A plain explanation of your rights and tools before the courts: income requirements and exceptions for legal aid (no limits for victims of stalking and abuse), compulsory civil mediation and court certificates.',
        entities: ['Ministry of Justice (giustizia.it)', 'Bar associations (Consigli dell’Ordine degli Avvocati)', 'Public prosecutors’ offices and ordinary courts', 'Mediation bodies'],
        documentsChecklist: ['Latest tax return / ISEE or self-declaration of household income', 'List of lawyers registered for state-funded legal aid', 'Copies of court documents or notices received'],
        faqs: [
            { q: 'Who is entitled to a lawyer paid by the State?', a: 'People within the taxable income limits updated every two years by the Ministry of Justice. Victims of abuse, stalking or sexual violence have access regardless of those limits.' },
            { q: 'Where do I find a legal aid lawyer?', a: 'In the official lists on the website of the bar association for the court with territorial jurisdiction.' },
        ],
    },
}
