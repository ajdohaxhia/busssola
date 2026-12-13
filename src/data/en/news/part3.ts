import type { EnglishNewsTranslation } from './types'

export const EN_NEWS_PART3: Record<string, EnglishNewsTranslation> = {
    'allerta-quishing-qr-code-truffa-multe-parcometri-2026': {
        title: 'Quishing alert: fake QR codes on parking meters, car fines and registered letter notices',
        summary: 'Polizia Postale and CERT-AgID warn about the spread of “quishing”: stickers with malicious QR codes placed over genuine ones on municipal parking meters and charging points, and on fake traffic fine notices. They lead to PagoPA clones that steal credit card details.',
        body: [
            'Polizia di Stato (Polizia Postale e delle Comunicazioni) and CERT-AgID issued an urgent alert about the return of “quishing” (phishing through QR codes), seen more and more often in urban areas and the main Italian cities.',
            'Criminals stick glossy labels with counterfeit QR codes directly over the original ones on municipal parking meters (for example EasyPark, MooneyGo, blue-line parking), on electric vehicle charging points and even on fake traffic fines left on windscreens or in letterboxes with fake logos of municipalities or the Polizia Locale.',
            'When the victim scans the code with a phone camera, they are sent to a clone site that perfectly copies PagoPA or the parking app. The site asks for credit card or banking details straight away to settle supposed urgent payments, but in reality it starts recurring subscriptions or fraudulent charges outside the EU.',
            'Police recommend never scanning QR codes that look stuck over an existing surface, always checking that the address bar starts with https:// and belongs to verified public domains (.gov.it, or official apps downloaded from the store), and preferably paying by opening the parking or municipal app directly.',
        ],
        whatChanged: [
            'Joint Polizia Postale and CERT-AgID alert on fraudulent QR code stickers in public places',
            'Quishing applied to blue-line parking meters, electric charging points and fake fine notices on windscreens',
            'pagoPA pages cloned to capture credit card numbers and CVC/CVV codes',
        ],
        whoIsAffected: 'Drivers, users of urban mobility services and people who receive paper notices with QR codes.',
        whatToDo: [
            'Feel with your finger whether the QR code on the parking meter or charging point is a sticker placed over the original sign',
            'Do not use generic QR readers: use the phone’s built-in camera and always read the preview of the address before tapping',
            'If the link does not match the official domain of the company or Comune (for example pagopa.gov.it), do not continue',
            'Preferably pay by entering the parking space code directly in the official app downloaded from the store',
            'If you entered card details, contact your bank at once to block the card and report it to the Polizia Postale',
        ],
    },
    'aggiornamento-dispositivi-sicurezza-2026': {
        title: 'Device security: Polizia Postale recommends updating smartphones and PCs immediately',
        summary: 'Polizia Postale draws attention to the risks of devices that are not updated: system vulnerabilities allow unauthorised access and remote control. Safe backups, updates and checking active sessions.',
        body: [
            'In a notice of 12 October 2026, the Commissariato di P.S. Online of the Polizia Postale pointed out that putting off system updates on smartphones, tablets and computers exposes users to serious security flaws that are known and already fixed by manufacturers.',
            'Criminals exploit unpatched vulnerabilities to steal passwords, bypass two-factor authentication and, in several cases, take invisible control of the device through spyware and malware.',
            'Polizia Postale asks people not to skip updates because of a lack of memory: back up photos and documents to secure external storage or a protected cloud, free up the space needed, and regularly check in app settings (WhatsApp, Telegram, social networks) which devices are currently connected.',
        ],
        whatChanged: [
            'Official alert of 12 October 2026 from Commissariato di P.S. Online on software vulnerabilities',
            'Recommendation to back up first so updates can be installed',
            'Regular check of active sessions in messaging and social apps to find unauthorised access',
        ],
        whoIsAffected: 'Everyone with a smartphone, tablet or personal computer connected to the internet.',
        whatToDo: [
            'Turn on automatic updates for the operating system (iOS, Android, Windows, macOS)',
            'If memory is short, make a secure backup and free up space without delaying the update',
            'Open the security settings of WhatsApp and your email accounts and disconnect unknown devices',
        ],
    },
    'whatsapp-furto-account-falsi-concorsi-2026': {
        title: 'WhatsApp account theft: Polizia Postale alert on the “dancer scam” and fake contests',
        summary: 'A new, massive wave of WhatsApp messages from stolen contacts asks people to vote in a fake contest. The link captures the 6-digit SMS code, allowing scammers to steal the profile and ask friends for money.',
        body: [
            'Polizia Postale and CERT-AgID detected a new wave of the so-called “truffa della ballerina” (dancer scam) on WhatsApp. Users receive messages from numbers already in their address book (themselves compromised) with the photo of a child and an invitation to vote in a supposed art or school competition.',
            'The link leads to a decoy site that asks for your phone number and, straight afterwards, for the 6-digit code received by SMS from WhatsApp.',
            'By entering that code, the victim authorises registration of their WhatsApp account on the scammers’ phone. The profile is stolen at once and used to contact the address book with urgent requests for transfers or Postepay top-ups.',
        ],
        whatChanged: [
            'More social engineering campaigns on WhatsApp about fake school contests',
            'Session stolen immediately when the OTP verification code is handed over',
            'Hacked account used for extortion and identity scams against contacts',
        ],
        whoIsAffected: 'Users of WhatsApp and the main instant messaging platforms.',
        whatToDo: [
            'Never share the 6-digit code received by SMS with anyone, even if a trusted contact asks',
            'Turn on two-step verification (6-digit PIN and recovery email) in WhatsApp settings now',
            'If your account has been stolen, reinstall WhatsApp at once, enter your number and request a new OTP code to disconnect the intruder',
        ],
    },
    'garante-privacy-deepfake-ia-2026': {
        title: 'Deepfakes and artificial intelligence: the Garante Privacy strengthens protection against digital manipulation',
        summary: 'In its summary of 8 October 2026, the Garante Privacy (data protection authority) reviews its measures against deepfakes: a halt to apps that generate non-consensual intimate images, the new criminal offence (art. 612-quater c.p.) and transparency requirements.',
        body: [
            'On 8 October 2026 the Italian data protection authority published a detailed review of its measures on deepfakes and artificial intelligence, in the light of Law No. 132, which introduced into the Criminal Code, at art. 612-quater c.p., the offence of “illecita diffusione di contenuti generati o manipolati con intelligenza artificiale” (unlawful distribution of content generated or manipulated with artificial intelligence).',
            'The Authority took urgent restrictive measures against platforms (such as Clothoff) that allowed virtual nudes to be generated without consent from ordinary photos, and reminded satirical programmes that use voice and video clones of public figures to respect people’s dignity.',
            'The Garante repeated that distributing deepfake video or audio without consent breaches both criminal law and European privacy rules (GDPR), and that people can file urgent complaints and ask for content to be removed quickly.',
        ],
        whatChanged: [
            'Art. 612-quater c.p. in operation to punish the distribution of AI-manipulated content',
            'Halt and provisional limits on data processing for apps and bots that generate non-consensual nudes',
            'Rapid Garante channels to report stolen images and digital manipulation',
        ],
        whoIsAffected: 'Citizens, children, women and professionals who are victims of image manipulation or voice cloning.',
        whatToDo: [
            'If intimate deepfakes are being shared, use the Garante Privacy’s urgent channel to block them from spreading online',
            'Keep digital evidence (URLs, screenshots with date and time, headers) before the content is changed',
            'File a complaint (querela) with the Polizia Postale or other police forces for the offence under art. 612-quater c.p.',
        ],
    },
    'fringe-benefit-soglie-2026': {
        title: 'Fringe benefits 2026: tax-free thresholds of 1,000 euros, and 2,000 euros with dependent children',
        summary: 'The 2026 tax-free limits for fringe benefits are confirmed: 1,000 euros for employees in general and 2,000 euros for those with dependent children who submit a self-declaration. Household utilities and rent are also included.',
        body: [
            'Art. 51 of the TUIR (income tax code) confirms for 2026 the non-taxable threshold of 1,000 euros for all employees, rising to 2,000 euros for those with children who are dependants for tax purposes (including children born outside marriage, adopted or fostered).',
            'As well as the usual shopping and fuel vouchers, the exemption includes reimbursement of household water, electricity and gas bills, rent for the main home or interest on a first-home mortgage.',
            'To use the 2,000 euro threshold, the employee must give the employer a self-declaration with the children’s tax codes. If the threshold is exceeded by even one euro, the whole value is subject to ordinary tax and contributions.',
        ],
        whatChanged: [
            'Thresholds confirmed for 2026: €1,000 ordinary and €2,000 with dependent children',
            'Household utilities, rent and first-home mortgage interest included',
            'Self-declaration of dependent children required for the higher threshold',
        ],
        whoIsAffected: 'Private sector employees who receive company benefits or welfare plans.',
        whatToDo: [
            'Give your employer the self-declaration with your dependent children’s details',
            'Check with HR that you do not exceed the annual threshold, to avoid full taxation',
            'Keep utility invoices and receipts for the rent or mortgage payments reimbursed',
        ],
    },
    'decreto-salva-casa-2026': {
        title: 'Salva Casa and building compliance: construction tolerances and the legal status of properties',
        summary: 'The rules of the Salva Casa decree (Law No. 105/2024) are fully in operation: construction tolerances up to 5% for small areas, an end to double compliance and simpler property deeds and successions.',
        body: [
            'Law No. 105/2024 redefined the tolerances allowed for differences from the building permit: the percentages rise from 2% to 3% (for areas between 300 and 500 m²), 4% (between 100 and 300 m²) and up to 5% for properties under 100 m².',
            'For partial non-compliance and essential variations, the principle of “symmetrical double compliance” is replaced: the work only has to comply with the planning rules in force when the application is made and the building rules in force when it was carried out.',
            'The new rules make it easier to certify the stato legittimo (legal building status) of a property for a sale, gift, online succession or mortgage application, reducing delays at municipal technical offices.',
        ],
        whatChanged: [
            'Construction and execution tolerances graded up to 5% for small units',
            'Double compliance no longer required for partial non-compliance',
            'Simpler certification of a property’s legal building status',
        ],
        whoIsAffected: 'Homeowners, heirs, sellers, buyers and qualified professionals (surveyors, architects, engineers).',
        whatToDo: [
            'Before you sell or transfer a property, check its cadastral and planning compliance with a qualified professional',
            'Find out whether any small internal changes fall within the new construction tolerances',
            'Submit the simplified retrospective SCIA to the Comune’s Sportello Unico Edilizia (SUE, building office)',
        ],
    },
    'patente-crediti-cantieri-2026': {
        title: 'Points licence for construction: INL services portal and managing your score',
        summary: 'The Ispettorato Nazionale del Lavoro (INL, national labour inspectorate) consolidates the services portal for the patente a crediti (points licence): real-time view of the 30 basic credits, requests for additional credits and management of delegations for businesses and self-employed workers on building sites.',
        body: [
            'All businesses and self-employed workers who physically work on temporary or mobile building sites must hold the points licence issued by INL, with a starting score of 30 credits (minimum to operate: 15 credits).',
            'The portal (servizi.ispettorato.gov.it) can be accessed only with the SPID or CIE of the legal representative, with automatic checks of Chamber of Commerce data (CCIAA) and valid DURC and DURF certificates.',
            'The system lets you check deductions for workplace safety breaches, delegate consultants or trade associations and request further credits for investments or certified training.',
        ],
        whatChanged: [
            'Automatic certification of the legal representative through the Business Register',
            'Platform to monitor the credit balance in real time',
            'Online management of delegations and requests for additional credits',
        ],
        whoIsAffected: 'Construction companies, installers, craft businesses and self-employed workers on building sites in Italy.',
        whatToDo: [
            'Sign in with SPID or CIE to servizi.ispettorato.gov.it',
            'Check that your licence is active with at least 15 credits',
            'Keep the licence identification code to show to the client or safety coordinator',
        ],
    },
    'aire-legge-11-2026': {
        title: 'AIRE 2026: Law No. 11, Fast-It and optional registration',
        summary: 'Law No. 11 of 19 January 2026 (G.U. 4 February 2026), in force since 19 February, updates AIRE (the register of Italians living abroad) and how to register. The Ministry of Foreign Affairs (MAECI) confirms Fast-It, the 90-day deadline and the new exclusions and optional registrations.',
        body: [
            'AIRE and APR together form ANPR, the national population register. Anyone who moves their habitual home abroad must register: the request, also for the whole household, goes through Fast-It; the Consulate sends it to the Comune of last residence within 180 days. Registration runs from the complete application; if documents are missing, they must be added within 30 days.',
            'Those who do not have to register include people staying abroad for less than 12 months, seasonal workers, State staff serving abroad and family members living with them in the cases listed by MAECI. Registration is optional for people who keep their tax domicile in Italy and work abroad for the European Union or international organisations of which Italy is a member.',
            'Registration is free. Failing to register can lead to fines from the Comune. Changes of address and civil status must be reported promptly, always through Fast-It.',
        ],
        whatChanged: [
            'Law No. 11/2026 in force since 19 February 2026',
            'Exclusions and optional registration updated (art. 3)',
            'Fast-It procedure: 90 days, 180 days to the Comune, missing documents within 30 days',
        ],
        whoIsAffected: 'Italian citizens who are moving or already live abroad, and those in the excluded or optional categories.',
        whatToDo: [
            'If you move for more than 12 months, apply through Fast-It within 90 days',
            'Follow the application’s status on the portal: registration is not automatic',
            'Update your address and civil status; if you return to Italy, declare it to the Comune',
        ],
    },
    'cie-aire-cartacea-2026': {
        title: 'CIE for people registered with AIRE in any Comune since 1 June 2026; paper cards ended on 3 August',
        summary: 'DAIT Circular No. 54 of 29 May 2026 allows people registered with AIRE to obtain the CIE (electronic identity card) in any Italian Comune from 1 June. The same circular recalls that paper identity cards ended on 3 August 2026.',
        body: [
            'Art. 5(2) of Law No. 11/2026 lets people registered with AIRE apply for the CIE in any Comune, not only the one where they are registered, with clearance from the AIRE Comune. It can still be issued at the Consulate. Delivery is in Italy (home address or Comune) or abroad (residence or, if necessary, Consulate).',
            'Agenda CIE has been adapted: email is compulsory when booking, you have 30 minutes to complete the request, and there are priority slots for people without a valid CIE, with an expiring document or about to travel.',
            'DAIT links the changes to the end of paper cards, set for 3 August 2026. Municipalities must help people replace them with the CIE.',
        ],
        whatChanged: [
            'CIE for AIRE registrants in any Italian Comune since 1 June 2026',
            'New Agenda CIE functions (email, times, priorities)',
            'Paper identity cards ended on 3 August 2026',
        ],
        whoIsAffected: 'People registered with AIRE who need the CIE; anyone who still has only a paper identity card.',
        whatToDo: [
            'Book on Agenda CIE or at the Consulate if you are registered with AIRE',
            'If you have only the paper card, which ended on 3 August 2026, apply for the CIE now',
            'Keep the forms with the NUN and the first half of the PIN/PUK',
        ],
    },
    'spid-convenzioni-2027': {
        title: 'SPID: agreements with Identity Providers renewed until 2027',
        summary: 'On 8 October 2025 AgID announced the two-year extension of the agreements with SPID Identity Providers, which can be extended for up to 36 months. The service remains a way to access public services alongside CIE and IT Wallet.',
        body: [
            'The agreements ensure SPID continues while the digital identity framework changes (CIE and IT Wallet in the IO app). At the date of the announcement AgID reported 96 million digital identities issued (55 million CIE and 41 million SPID).',
            'For users the login procedure does not change: you keep using your own Identity Provider. If something does not work, use the AgID helpdesk or your provider’s support.',
            'On 6 February 2026 AgID also updated SPID Notices No. 7, 17 and 18 (Italians abroad, people without a health card, types of identity).',
        ],
        whatChanged: [
            'Identity Provider agreements extended until 2027, with a possible further extension',
            'SPID continues alongside CIE and IT Wallet',
            'SPID Notices updated on 6 February 2026',
        ],
        whoIsAffected: 'SPID holders and anyone who needs to activate or renew a digital identity for public services.',
        whatToDo: [
            'Check that your SPID credentials are active before tax or INPS deadlines',
            'Keep the CIE as a second way to sign in',
            'For login problems use the helpdesk of your Identity Provider or AgID',
        ],
    },
    'disability-card-2026': {
        title: 'Disability Card: deliveries resumed and how to apply to INPS',
        summary: 'In a notice of 23 January 2026 INPS reported technical delays in producing Disability Cards already approved, and that deliveries had resumed. The service page, updated on 18 June 2026, confirms the online application and the 60-day time limit.',
        body: [
            'The European Disability Card certifies a medium or severe disability or lack of self-sufficiency (categories in annex 3 of DPCM 159/2013) and gives access to services and benefits in Italy and participating countries. It is produced by the Poligrafico (State printing works) and sent by Poste to the address given. Validity: as long as the condition lasts, but no more than ten years.',
            'Apply on the INPS website or through ANMIC, ENS, UICI or ANFFAS. INPS checks the requirements in its archives. If the card is stolen or lost: report it, have it cancelled at the INPS office and apply again. Showing the card, with an identity document and QR code, replaces other certificates at bodies with an agreement.',
            'In the January notice INPS also mentioned its work with the Presidency of the Council to adopt the European directive on the digital version.',
        ],
        whatChanged: [
            'INPS notice of 23 January 2026: production problems solved',
            'Service page updated on 18 June 2026',
            'Work under way on the digital Disability Card',
        ],
        whoIsAffected: 'People with disabilities in the categories of DPCM 159/2013 and those with an approved application awaiting delivery.',
        whatToDo: [
            'If you have already applied, wait for delivery or check the status on the INPS website',
            'For a new card use the online service or an authorised association',
            'If it is lost, report it and apply again after cancellation',
        ],
    },
    'valutazione-base-disabilita-2026': {
        title: 'Disability reform: INPS basic assessment in 60 provinces',
        summary: 'Since 1 March 2026 the third phase of the basic assessment trial (D.Lgs. No. 62/2024) has covered another 40 provinces. INPS is responsible for assessments in the trial areas; the system becomes national from 1 January 2027.',
        body: [
            'In the trial provinces the procedure starts from the introductory medical certificate sent to INPS by the certifying doctor: there is no separate administrative application as under the previous system. The first phase (9 provinces) began on 1 January 2025, the second on 30 September 2025 and the third on 1 March 2026.',
            'Outside the trial areas the previous rules apply until 31 December 2026. Bolzano, Trento and Valle d’Aosta follow their own rules. INPS lists the provinces in the brochure “INPS per la Disabilità” and in Message No. 1377 of 23 April 2026.',
            'The reform concerns recognition of the disability (including Law 104/1992) and, afterwards, the multidimensional assessment for the life project (progetto di vita).',
        ],
        whatChanged: [
            'Third trial phase since 1 March 2026 (another 40 provinces)',
            'Introductory medical certificate starts the procedure',
            'National extension planned from 1 January 2027',
        ],
        whoIsAffected: 'People who live or are domiciled in a trial province and need to start a civil disability or Law 104 assessment.',
        whatToDo: [
            'Check in the INPS brochure whether your province is in the trial',
            'If it is, ask the certifying doctor for the online introductory certificate',
            'In other provinces keep following the previous INPS procedure until 31 December 2026',
        ],
    },
    'flussi-ingresso-2026-2028': {
        title: 'Decreto flussi 2026-2028: work entry quotas and the circular of 16 October 2025',
        summary: 'The D.P.C.M. of 2 October 2025 plans work entries for 2026-2028. The joint circular of 16 October 2025 (Interior, Labour, Agriculture, Tourism) sets 164,850 places for 2026 and the rules on the nulla osta (work clearance), residence contract and Portale ALI.',
        body: [
            'For 2026 the total quota for seasonal and non-seasonal employment and self-employment is 164,850 (165,850 in 2027 and 166,850 in 2028). Conversions outside the quota remain, as set by the decree. A worker who enters after the nulla osta and visa may work while waiting for the residence contract and permit application, with the employer’s compulsory notification.',
            'Within eight days of entry the employer and worker sign the residence contract (contratto di soggiorno, with a digital signature or an electronic copy) and return it through Portale ALI to the Sportello Unico (immigration one-stop office). Applications not admitted to the quota by 30 June 2027, or nulla osta without a visa by the same date, lapse.',
            'Renewal or conversion of a permit still follows the Testo unico (consolidated immigration act): in the cases provided for, the receipt allows you to stay and work while you wait for the permit.',
        ],
        whatChanged: [
            'D.P.C.M. 2 October 2025: quotas for 2026-2028',
            '164,850 entries within the quota for 2026',
            'Digital residence contract and work while waiting for the permit',
        ],
        whoIsAffected: 'Employers, non-EU workers entering Italy or converting a permit, and families hiring a carer within the quota.',
        whatToDo: [
            'Read the circular and annexes on the Ministry of the Interior website',
            'Use only official channels (Portale ALI / Sportello Unico)',
            'To renew or convert a permit, keep the application receipt',
        ],
    },
    'pensione-vecchiaia-2026': {
        title: 'Old-age pension 2026: age 67 and 20 years of contributions',
        summary: 'The INPS page, updated on 12 June 2026, confirms for 2026 age 67 and at least 20 years of contributions. From 2027 the life expectancy adjustment applies (67 years and one month).',
        body: [
            'For people with contributions by 31 December 1995 (mixed system) the page gives 67 years in 2026, 67 years and one month in 2027 and 67 years and 3 months in 2028, with at least 20 years of contributions (work, buy-back, voluntary and credited). The 15-year exceptions in D.Lgs. 503/1992 remain, as do the lower requirements for AGO members with a disability of at least 80% (until 2026: 56 for women, 61 for men, with a 12-month window).',
            'People whose first contribution was credited from 1 January 1996 reach old-age pension at 67 in 2026 with 20 years of contributions, if the amount is at least equal to the Assegno Sociale. Alternatively, in 2026, at 71 with five years of actual contributions (excluding credited periods), whatever the amount.',
            'For FPLD, self-employed schemes and Gestione Separata the pension starts on the first day of the month after the requirements are met or, on request, the month after the application. You must have stopped working as an employee. Apply online, through the Contact Center or through a patronato.',
        ],
        whatChanged: [
            'INPS page updated on 12 June 2026',
            'Age requirement 67 in 2026; 67 years and one month from 2027',
            'Contribution-only system: alternative at 71 with five actual years in 2026',
        ],
        whoIsAffected: 'Workers close to old-age or early retirement, members of AGO, Gestione Separata or exclusive/substitute funds.',
        whatToDo: [
            'Check your contribution statement and the INPS page for your scheme',
            'Do not apply the 2027 requirements to a 2026 application',
            'Apply online, through the Contact Center or at a patronato',
        ],
    },
    'congedo-parentale-scheda-2026': {
        title: 'INPS parental leave: page updated on 16 June 2026',
        summary: 'The INPS page for employees, updated on 16 June 2026, confirms leave until the child is 14, ten months per couple and an 80% allowance for at most three months per couple.',
        body: [
            'Parental leave is for parents who are employees with a current employment relationship, within the child’s first 14 years, for a total between both parents of no more than ten months (11 if the father takes at least three months). The periods can overlap. For adoptive and foster parents the limit is 14 years from joining the family, and never beyond adulthood.',
            'The higher allowance of 80% of average daily pay covers at most three months per couple, within the three months that cannot be transferred to the other parent and the limit of the six non-transferable months. The 2023, 2024 and 2025 budget laws, INPS writes, do not add months at 80%: they raise the allowance from 30% to 80% for that per-couple limit. The same 80% also applies to a single parent.',
            'The application must be submitted before the leave starts, in the “Domande di maternità e paternità” service; if it arrives later, only the following days are paid. For most employees the employer pays the allowance in advance. The time limit for the decision is 55 days under INPS rules.',
        ],
        whatChanged: [
            'INPS page updated on 16 June 2026',
            'Confirmed: 14 years, ten months per couple, 80% for three months per couple',
            'Apply in advance; payment normally made by the employer',
        ],
        whoIsAffected: 'Employees (including seafarers formerly under IPSEMA) applying for parental leave.',
        whatToDo: [
            'Read the current INPS page, not unofficial summaries',
            'Send the application before the leave starts',
            'Tell your employer as required by your collective agreement; keep the protocol number',
        ],
    },
    'successione-12-mesi-telematica': {
        title: 'Succession: 12 months and the online declaration to Agenzia delle Entrate',
        summary: 'The Agenzia delle Entrate page (last updated on 14 February 2025) is still the rule in 2026: the inheritance declaration is due within 12 months of the opening of the succession, normally the date of death, through the reserved area or an intermediary.',
        body: [
            'Heirs, people called to the inheritance and legatees submit the declaration within 12 months. The ordinary channel is the application in the reserved area (SPID, CIE or CNS). Alternatives: the Agenzia’s software installed on a PC, an authorised intermediary, or an office appointment to send it once completed.',
            'Proof of submission is the second electronic receipt. In the declaration you can request a certified copy (fourth receipt), useful for releasing bank accounts. People living abroad may, exceptionally, use the paper form if online filing is impossible.',
            'If you do not use the automatic cadastral transfer in the declaration, the voltura (change of owner in the land registry) must be submitted to the Uffici Provinciali – Territorio within 30 days of registration; since 12 January 2026 this is done with Voltura catastale Web and no longer with Voltura 2.0.',
        ],
        whatChanged: [
            'Agenzia page “Come presentare la dichiarazione” updated on 14 February 2025, in force in 2026',
            'Deadline: 12 months from the opening of the succession',
            'Link with Voltura catastale Web since 12 January 2026',
        ],
        whoIsAffected: 'Heirs, people called to the inheritance and legatees with a succession to declare.',
        whatToDo: [
            'Note the deadline, 12 months from the date of death',
            'Get updated cadastral records before you complete the form',
            'Choose the reserved area, an intermediary or an office appointment',
        ],
    },
}
