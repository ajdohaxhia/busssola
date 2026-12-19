import type { EnglishTemplateTranslation } from '../types'

const EN_TEMPLATE_DISCLAIMER =
    'This kit is not an official form. It does not replace forms issued by INPS, Agenzia delle Entrate or other public authorities: it helps you prepare the required documents and steps using institutional sources. This is a courtesy translation. The official Italian sources prevail.'

export const EN_TEMPLATES_MAP: Record<string, EnglishTemplateTranslation> = {
    'contratto-affitto': {
        slug: 'contratto-affitto',
        title: 'Rental Contract Registration Kit',
        shortTitle: 'Rent Contract',
        summary: 'What is needed to register a residential lease with Agenzia delle Entrate.',
        whenToUse: 'You have signed a residential tenancy agreement.',
        officialEntity: 'Agenzia delle Entrate (Italian Revenue Agency)',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Signed tenancy contract',
            'Landlord and tenant personal details',
            'Cadastral property details (dati catastali)',
            'Tax payment proof where due',
        ],
        steps: [
            'Register online via Agenzia delle Entrate (RLI Web) or through an accredited intermediary',
            'Keep the registration model receipt and payment receipts safely',
        ],
        dontForget: ['Unregistered leases do not provide full statutory protection'],
        sources: [
            {
                title: 'Agenzia delle Entrate (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
        ],
        courtesyOfficeNote:
            'Residential tenancy contracts must normally be registered within 30 days using Agenzia delle Entrate’s RLI Web portal. Registration tax (2% split equally) and revenue stamps apply unless the landlord elects the flat-rate cedolare secca regime.',
    },
    'cedolare-secca': {
        slug: 'cedolare-secca',
        title: 'Cedolare Secca (Flat-Rate Rental Tax) Kit',
        shortTitle: 'Cedolare Secca',
        summary: 'The flat-rate option for residential leases in place of ordinary IRPEF, under Agenzia delle Entrate rules.',
        whenToUse: 'You rent out a home and are considering the flat-rate tax.',
        officialEntity: 'Agenzia delle Entrate (Italian Revenue Agency)',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['Contract', 'Property details', 'Registration'],
        steps: [
            'Check whether the property and the contract qualify',
            'Choose the option at registration or in later years, following Agenzia delle Entrate instructions',
        ],
        dontForget: ['Limits on rent increases: you give them up while the option lasts'],
        sources: [{ title: 'Cedolare secca (in Italian)', organization: 'Agenzia delle Entrate' }],
        courtesyOfficeNote: 'The option is available to individuals who own residential property or hold rights such as usufruct, not to companies.',
    },
    'assegno-unico': {
        slug: 'assegno-unico',
        title: 'Assegno Unico (AUU) 2026 Child Allowance Kit',
        shortTitle: 'AUU',
        summary: 'Automatic continuation if an earlier claim was already approved; file ISEE by 30 June 2026 to receive backdated arrears.',
        whenToUse: 'You have dependent children and want monthly AUU payments calculated on your ISEE rather than the minimum rate.',
        officialEntity: 'INPS',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID or CIE credentials',
            'Children’s tax codes (Codice Fiscale)',
            'IBAN bank account in Italy/SEPA',
            'Valid 2026 DSU / ISEE declaration',
        ],
        steps: [
            'If your 2025 claim was already approved, do not submit a fresh claim: it continues automatically, unless it has lapsed or been revoked or rejected. Just check your IBAN and household details on INPS.',
            'Submit your 2026 DSU. January and February 2026 were calculated on the ISEE valid on 31 December 2025; from March the new ISEE for family benefits applies. Without an active ISEE from March, INPS pays the minimum rate only.',
            'File your DSU by 30 June 2026 to receive backdated arrears from March.',
        ],
        dontForget: ['Rates increased by 1.4% as announced by INPS (Circular No. 7/2026)'],
        sources: [
            {
                title: 'INPS News — AUU 2026 Applications & Updated Amounts (in Italian)',
                organization: 'INPS',
            },
            {
                title: 'Assegno Unico e Universale Official Sheet (in Italian)',
                organization: 'INPS',
            },
        ],
        courtesyOfficeNote:
            'Non-EU residents generally qualify for AUU when holding a single work permit lasting more than 6 months or an EU long-term residence permit, plus tax residence in Italy for the child and applicant.',
    },
    '730-1-otto-cinque-due': {
        slug: '730-1-otto-cinque-due',
        title: 'Form 730-1 (8, 5 & 2 Per Mille Allocations) Kit',
        shortTitle: '730-1',
        summary: 'What you need to allocate your 8, 5 and 2 per mille share of IRPEF, including on joint returns.',
        whenToUse: 'You file Modello 730 via a CAF, accountant or employer withholding agent and must hand in your allocation choice form.',
        officialEntity: 'Agenzia delle Entrate',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Codice Fiscale',
            'Personal identity details',
            'Recipient body’s Codice Fiscale if allocating 5 per mille to a chosen non-profit',
            'Sealed envelope when handing the paper sheet to a CAF or withholding agent',
        ],
        steps: [
            'Complete the allocation sheet with your Codice Fiscale and personal details even if you leave all allocation boxes blank.',
            'For joint tax returns: use two separate sealed envelopes.',
            'If submitting directly online on the AdE portal, complete the choice screens during submission.',
        ],
        dontForget: ['The allocation form must be handed in even if you make no choice'],
        sources: [
            {
                title: 'When and How to File Modello 730 2026 (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
        ],
    },
    'redditi-pf': {
        slug: 'redditi-pf',
        title: 'Modello Redditi Persone Fisiche (2026) Preparation Kit',
        shortTitle: 'Redditi PF',
        summary: 'Key calendar dates and documents for the precompiled Modello Redditi PF 2026 individual tax return.',
        whenToUse: 'You cannot use Modello 730 or earn income types that must be declared via Modello Redditi PF.',
        officialEntity: 'Agenzia delle Entrate',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID, CIE or CNS credentials',
            'CU certificates and other income statements',
            'Partita IVA accounting records (if self-employed)',
            'IBAN bank details',
        ],
        steps: [
            'From 20 May 2026 open and edit your precompiled Modello Redditi PF.',
            'Submit online between 27 May and 2 November 2026 (31 October 2026 falls on a Saturday).',
            'Check all tax schedules carefully and download your filing receipt.',
        ],
        dontForget: ['Different deadlines apply compared to Modello 730'],
        sources: [
            {
                title: '2026 Precompiled Return Calendar (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
        ],
        courtesyOfficeNote:
            'Tax-resident individuals with Partita IVA, foreign capital gains/crypto or complex foreign property ownership (IVIE/IVAFE) generally use Modello Redditi PF alongside Modello F24 tax payments.',
    },
    'domanda-pensione-inps': {
        slug: 'domanda-pensione-inps',
        title: 'INPS Pension Application Kit',
        shortTitle: 'Pension',
        summary: 'Required documents and steps for filing an online pension claim after reviewing your INPS contribution record.',
        whenToUse: 'You are approaching or have met old-age or early-retirement pension requirements.',
        officialEntity: 'INPS',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID, CIE or CNS credentials',
            'Contribution statement (Estratto Conto Contributivo)',
            'IBAN bank account in your name',
            'Valid identity document',
            'Marital status details',
        ],
        steps: [
            'Check your contribution statement and Citizen’s Social Security File (Fascicolo Previdenziale).',
            'Open the INPS pension application service.',
            'Choose the benefit shown on the official scheme page.',
            'Submit the application and save your protocol receipt.',
        ],
        dontForget: [
            'Never open links sent by SMS',
            'Consult an authorised patronato free of charge if your career spans multiple countries or funds',
        ],
        sources: [
            {
                title: 'Old-Age Pension Official Sheet (in Italian)',
                organization: 'INPS',
            },
            {
                title: 'Early Retirement Pension Official Sheet (in Italian)',
                organization: 'INPS',
            },
        ],
    },
    'reclamo-garante-privacy-deepfake': {
        slug: 'reclamo-garante-privacy-deepfake',
        title: 'Privacy Complaint Kit for Deepfakes and Digital Violations',
        shortTitle: 'Privacy & AI Complaint',
        summary: 'Instructions and documents to use the Garante’s urgent channels against non-consensual images made with AI (art. 612-quater c.p.) or identity theft.',
        whenToUse: 'Your image or voice was cloned or manipulated without consent, or your data was spread online.',
        officialEntity: 'Garante per la protezione dei dati personali',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Valid identity document',
            'Exact links or URLs of the pages or profiles where the deepfake is published',
            'Screenshots and recordings showing the harm to your identity',
            'Any copy of the formal notice sent to the platform operator',
        ],
        steps: [
            'Open the Forms and online services section of the garanteprivacy.it portal.',
            'Select the form for a Complaint or for an Urgent Report about intimate or manipulated content.',
            'State the exact links where the content spreads and the data controller or social platform.',
            'Attach the evidence and the reasons supporting the personal data breach.',
            'Send the form, digitally signed or with a copy of your document, by PEC to the Garante address.',
            'Keep the PEC delivery receipt to follow the procedure deadlines.',
        ],
        dontForget: ['Illegal diffusion of AI-generated content is punished by art. 612-quater c.p. with up to 5 years in prison.'],
        sources: [
            { title: 'Forms and online services (in Italian)', organization: 'Garante Privacy' },
            { title: 'Decisions on deepfakes and AI (in Italian)', organization: 'Garante Privacy' },
        ],
        courtesyOfficeNote:
            'The Garante forms are in Italian. Use the urgent channel when intimate or manipulated content is still online: ordinary complaints move more slowly.',
    },
    'blocco-telemarketing-registro-opposizioni': {
        slug: 'blocco-telemarketing-registro-opposizioni',
        title: 'Telemarketing Opt-Out Register and Aggressive Calls Kit',
        shortTitle: 'Telemarketing Block',
        summary: 'How to register landline and mobile numbers with the Public Register of Objections and send a formal notice with a complaint to the Garante Privacy after unwanted calls.',
        whenToUse: 'You keep receiving unwanted sales calls or calls from automated call centres (robocalls).',
        officialEntity: 'Ministero delle Imprese e del Made in Italy / Garante Privacy',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['Phone number (landline or mobile) to protect', 'SPID or CIE to access the register’s reserved area', 'Date, time and caller number if a breach follows'],
        steps: [
            'Open the official portal registrodelleopposizioni.it with SPID or CIE (or call 800.265.265).',
            'Enter the phone numbers to protect and confirm the registration.',
            'It takes effect within 1 working day for paper lists and 15 days for telemarketing to mobiles.',
            'All commercial consents given before are cancelled by law.',
            'If you still receive sales calls, note the date, time, company promoted and caller number.',
            'Send the formal complaint form to the Garante per la Protezione dei Dati Personali or report it through the register portal.',
        ],
        dontForget: [
            'Registration revokes all earlier commercial consents except those for contracts still active (for example your current electricity or internet supplier)',
            'If you give a new consent after registering, calls from that specific company become lawful again',
        ],
        sources: [
            { title: 'Public Register of Objections (in Italian)', organization: 'Ministero delle Imprese e del Made in Italy' },
            { title: 'Garante Privacy — telemarketing and citizens’ rights (in Italian)', organization: 'Garante per la Protezione dei Dati Personali' },
        ],
        courtesyOfficeNote:
            'The register portal is in Italian. Keep a call log with dates and numbers: the Garante asks for it when you complain about calls after registration.',
    },
    'denuncia-furto': {
        slug: 'denuncia-furto',
        title: 'Theft or Loss Report Kit',
        shortTitle: 'Report',
        summary: 'If there is immediate danger, call 112. Then file a report to block documents and the IMEI.',
        whenToUse: 'Phone, documents or card stolen or lost, and you are already safe.',
        officialEntity: 'Polizia di Stato / Carabinieri',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['Identity document if you still have it', 'IMEI', 'List of stolen items', 'Last known location'],
        steps: ['In danger: 112', 'Report at a police station or through the online channels where available', 'Block the SIM, banks and SPID'],
        dontForget: ['Busssola does not replace the police report'],
        sources: [
            { title: '112 (in Italian)', organization: 'Stato Italiano' },
            { title: 'Online police station (in Italian)', organization: 'Polizia di Stato' },
        ],
        courtesyOfficeNote:
            'Ask for a copy of the report with its protocol number: the phone operator, your bank and the insurance company will ask for it.',
    },
    naspi: {
        slug: 'naspi',
        title: 'NASpI Application Kit',
        shortTitle: 'NASpI',
        summary: 'Requirements and documents for the unemployment benefit: 13 weeks, 68 days, plus the rule after voluntary resignation.',
        whenToUse: 'You lost an employed job involuntarily.',
        officialEntity: 'INPS / Ministero del Lavoro',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['SPID or CIE', 'IBAN', 'Details of your last employment', 'Termination letter if you have it'],
        steps: [
            'Check 13 weeks of contributions in the last 4 years.',
            'If you resigned from a permanent contract in the 12 months before the dismissal, you also need 13 weeks of contributions paid after that resignation, unless an exception applies such as just cause (L. 207/2024).',
            'Send the INPS application within 68 days of termination.',
            'The application counts as DID; go to the job centre for the service agreement.',
            'From 2026 the self-employment advance is paid in two instalments (70% and 30%), under the 2026 budget law.',
        ],
        dontForget: ['Do not apply before your last working day'],
        sources: [
            { title: 'NASpI sheet (in Italian)', organization: 'INPS' },
            { title: 'NASpI — Ministry of Labour (in Italian)', organization: 'Ministero del Lavoro' },
        ],
        courtesyOfficeNote:
            'INPS screens are in Italian. The benefit is paid monthly and is reduced as your new income grows; report any new job through the NASpI communications service.',
    },
    'segnalazione-truffa-polizia-postale': {
        slug: 'segnalazione-truffa-polizia-postale',
        title: 'Online Scam Report Kit (Postal Police)',
        shortTitle: 'Scam Report',
        summary: 'How to collect digital evidence and file a report or complaint with the Online Police Station for phishing, account theft or financial fraud.',
        whenToUse: 'You were targeted or harmed by an online scam (WhatsApp, email, fake bank SMS or sales).',
        officialEntity: 'Polizia di Stato — Commissariato di P.S. Online',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Identity document and tax code',
            'Screenshots of messages, chats and phone numbers with date and time',
            'Copy of the transfer receipt or payment proof with CRO or TRN',
            'Full web addresses (URLs) of the clone sites you visited',
        ],
        steps: [
            'Take full screenshots of conversations and web pages at once, before they are deleted.',
            'If you entered payment data, contact your bank or card issuer immediately to block it.',
            'Open the official portal commissariatodips.it and select Segnala Online or Denunce Web.',
            'Fill in the fields describing what happened in chronological order and attach the technical details.',
            'Print or save the receipt with the protocol number issued by the system.',
            'If required, go to the police office or Carabinieri station to formalise the report.',
        ],
        dontForget: ['Do not delete chats or messages in anger: they are the only valid digital evidence for the investigation.'],
        sources: [
            { title: 'Online police station (in Italian)', organization: 'Polizia di Stato' },
            { title: 'Report online crimes (in Italian)', organization: 'Polizia di Stato' },
        ],
        courtesyOfficeNote:
            'The portal is in Italian. A report to the Postal Police is not the same as a complaint (querela): ask the officer which one your case needs and the deadline.',
    },
    'assegno-inclusione': {
        slug: 'assegno-inclusione',
        title: 'Assegno di Inclusione (ADI) and Renewal Kit',
        shortTitle: 'ADI',
        summary: 'Online application, Digital Activation Pact on SIISL, social-services appointment and renewal rules after 18 months.',
        whenToUse:
            'Households with minor children, people over 60, people with disabilities or certified disadvantage (and household ISEE within the threshold).',
        officialEntity: 'INPS / Ministry of Labour',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID, CIE or CNS',
            'DSU and ISEE 2026 for family benefits (main-home allowance 91,500 euro, 120,000 in Metropolitan City capitals)',
            'Medical certificates for disability or disadvantage',
            'Identity document and residence permit for foreign nationals (special-case permits for victims of domestic violence, trafficking or labour exploitation also count: INPS Circular No. 58/2026)',
        ],
        steps: [
            'Submit the application online on the INPS website or through a patronato.',
            'Register on the SIISL platform and sign the household Digital Activation Pact (PAD).',
            'Attend the first meeting at your municipality’s social services within 120 days.',
            'Collect the Inclusion Card at a post office after the acceptance confirmation.',
            'For renewal (after 18 months paid), submit the new application in the month after the last payment, not before: it lasts another 12 months and INPS checks all the income and wealth requirements again. MyINPS shows how many monthly payments you have already received.',
        ],
        dontForget: ['Missing the social-services appointment within the deadline suspends the benefit'],
        sources: [
            { title: 'Assegno di Inclusione — INPS (in Italian)', organization: 'INPS' },
            { title: 'INPS Message No. 2437/2026 (in Italian)', organization: 'INPS' },
            { title: 'INPS Circular No. 58/2026 (in Italian)', organization: 'INPS' },
        ],
        courtesyOfficeNote:
            'INPS and SIISL screens are in Italian. The Digital Activation Pact is mandatory: keep the receipt and the appointment notice.',
    },
    'carta-dedicata-a-te': {
        slug: 'carta-dedicata-a-te',
        title: 'Carta Dedicata a Te 2026 Kit',
        shortTitle: 'Dedicata a Te',
        summary: 'Requirements (ISEE up to 15,000 euro), automatic assignment, collection of the 500 euro card and the strict first-purchase deadline in mid-December.',
        whenToUse: 'Your household has an ISEE up to 15,000 euro and does not receive other subsidies (ADI, NASpI, DIS-COLL, CIG or other income support).',
        officialEntity: 'MASAF / INPS / Municipalities',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Valid ordinary ISEE 2026 certificate',
            'Identity document and tax code of the beneficiary',
            'Municipality letter/notice with the card identification code',
        ],
        steps: [
            'Check that you have a valid 2026 DSU with ISEE below 15,000 euro.',
            'Do not submit any application: INPS draws up the rankings and sends them to the municipalities of residence.',
            'Check whether you are in the ranking published on your municipality’s website (with the DSU protocol number) and wait for the municipal letter. The rankings give priority to households with minor children and a lower ISEE.',
            'Go to any post office with your identity document, tax code and the municipality letter to collect the Postepay preloaded with 500 euro (or have it reloaded if you already had one last year). If you have lost the letter, ask the municipal social services for a duplicate.',
            'Key deadline: make the first payment by 16 December 2026, otherwise the card is deactivated and the contribution revoked.',
            'Use the card to buy basic foodstuffs, excluding alcoholic drinks, at participating shops. In 2026 it does not cover fuel or transport.',
        ],
        dontForget: [
            'Missing the first purchase by the December deadline means losing the 500 euro benefit permanently',
            'Do not click on SMS or links asking for bank details or payments to unlock the card: it is phishing',
        ],
        sources: [
            { title: 'Carta Dedicata a Te — MASAF focus (in Italian)', organization: 'MASAF' },
            { title: 'Card use deadlines — MASAF (in Italian)', organization: 'MASAF' },
            { title: 'ISEE sheet — INPS (in Italian)', organization: 'INPS' },
        ],
        courtesyOfficeNote:
            'The benefit is assigned automatically: never pay an intermediary to “apply”. The 2026 card covers food only, not fuel or transport.',
    },
    'patente-crediti-cantieri': {
        slug: 'patente-crediti-cantieri',
        title: 'INL Construction-Site Credit Licence Kit',
        shortTitle: 'Site Licence',
        summary: 'How to obtain the licence, check the 30 initial credits and manage delegations on the National Labour Inspectorate services portal.',
        whenToUse:
            'You own a company or work as a self-employed person physically on temporary or mobile construction sites.',
        officialEntity: 'Ispettorato Nazionale del Lavoro',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID level 2 or CIE of the legal representative',
            'Chamber of Commerce registration (CCIAA)',
            'Valid online DURC',
            'DURF (where required)',
            'DVR and RSPP appointment (for employers)',
        ],
        steps: [
            'Log in to the INL Services Portal (servizi.ispettorato.gov.it) with SPID or CIE.',
            'Certify yourself as legal representative or self-employed worker; if you rely on a consultant or a trade association, you can delegate them on the portal.',
            'Declare that you meet the safety and contribution/tax regularity requirements.',
            'Obtain the licence identification code with the 30 initial credits.',
            'Give the licence code to the client or safety coordinator before entering the site: whoever commissions the work (the client or the works supervisor) must check it.',
            'Monitor the credit balance and the history of deductions and awards regularly (you must stay above the minimum threshold of 15 credits to work). The licence can reach up to 100 credits: for training or safety investments, request the extra credits on the portal.',
        ],
        dontForget: [
            'Working with fewer than 15 credits means removal from the site and administrative penalties: for a company without a licence or below 15 credits, 10% of the value of the works (at least 6,000 euro) and exclusion from public works for 6 months',
            'It is not needed for mere supplies or intellectual services; companies with an SOA qualification of class III or higher are exempt',
        ],
        sources: [
            { title: 'Credit licence — INL services portal (in Italian)', organization: 'Ispettorato Nazionale del Lavoro' },
            { title: 'INL Services Portal (in Italian)', organization: 'Ispettorato Nazionale del Lavoro' },
            { title: 'National Labour Inspectorate — Credit licence page (in Italian)', organization: 'INL' },
        ],
    },
    'bonus-natale-100-euro': {
        slug: 'bonus-natale-100-euro',
        title: 'Christmas Bonus €100: the 2024 kit, now closed',
        shortTitle: 'Christmas Bonus 2024',
        summary:
            'Measure closed: the 100 euro Christmas Bonus applied only in 2024 (D.L. 113/2024 and D.L. 167/2024) and was not renewed for 2025 or 2026. The kit remains as an archive: requirements, the private-employer request and the NoiPA procedure of the time.',
        whenToUse:
            'It is no longer used to claim the bonus: the measure is over. Use the kit only to understand how it worked or to check the tax return filed in 2025.',
        officialEntity: 'Ministry of Economy and Finance / Revenue Agency / NoiPA',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Tax code of the applicant employee',
            'Tax code of at least one dependent child (including adopted, fostered or born outside marriage)',
            'Tax code of the spouse or cohabitant/other parent (to certify that both are not claiming the allowance)',
            'Written self-certification to the employer declaring estimated income not above 28,000 euro',
        ],
        steps: [
            'There is nothing to claim today: the bonus applied only to 2024 and was not offered again for 2025 or 2026.',
            'How it worked: it went to employees with total income of up to 28,000 euro (excluding the main home), at least one dependent child and gross tax on employment income higher than the deductions. After D.L. 167/2024 a dependent spouse was no longer required: it also covered single, separated, divorced or cohabiting parents.',
            'In the private sector you asked your employer with a self-certification, and the employer paid the bonus with the December 2024 thirteenth-month salary. Public employees applied in the NoiPA private area.',
            'If you had not asked your employer, you could claim it in the tax return filed in 2025: line C14 of the 730/2025 or line RC14 of the Redditi PF 2025 return. The ordinary deadlines ended on 30 September 2025 (730) and 31 October 2025 (Redditi PF).',
            'If you received it without meeting the requirements, you paid it back in the same return (line C14, column 7, of the 730/2025).',
            'If you think you were entitled to it and never received it, ask a CAF or an accountant whether you can still recover it with an amended return.',
        ],
        dontForget: [
            'The measure is closed: for 2025 and 2026 the employer cannot pay it and there is nothing to claim in the tax return',
            'It went to only one parent per household: if both worked, only one of them could receive it',
            'The maximum amount of 100 euro was reduced in proportion to the days worked as an employee in 2024',
            'If a website or a message presents it as still available, the information is out of date: do not send personal data to claim it',
        ],
        sources: [
            { title: 'Art. 2-bis of D.L. 113/2024: allowance of up to 100 euro for 2024 (in Italian)', organization: 'Normattiva' },
            { title: 'Circular 22/E: Christmas Bonus 2024 with more beneficiaries (in Italian)', organization: 'Agenzia delle Entrate' },
            { title: '730/2025 FAQ: the thirteenth-month bonus in the tax return (in Italian)', organization: 'Agenzia delle Entrate' },
        ],
        courtesyOfficeNote:
            'The measure is over: many websites still present it as available. The employer can no longer pay it and it cannot be recovered in a current tax return.',
    },
}

export function getEnglishTemplateTranslation(slug: string): EnglishTemplateTranslation | undefined {
    return EN_TEMPLATES_MAP[slug]
}
