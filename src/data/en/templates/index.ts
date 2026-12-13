import type { EnglishTemplateTranslation } from '../types'

const EN_TEMPLATE_DISCLAIMER =
    'This kit is not an official form. It does not replace forms issued by INPS, Agenzia delle Entrate or other public authorities: it helps you prepare the required documents and steps using institutional sources. This is a courtesy translation. The official Italian sources prevail.'

export const EN_TEMPLATES_MAP: Record<string, EnglishTemplateTranslation> = {
    spid: {
        slug: 'spid',
        title: 'SPID Application Kit',
        shortTitle: 'SPID',
        summary: 'What you need to obtain SPID (Italy’s Public Digital Identity System).',
        whenToUse:
            'You need to log in to INPS (social security), Agenzia delle Entrate (Revenue Agency), your Comune (municipality) or public health portals.',
        officialEntity: 'AgID (Agency for Digital Italy)',
        disclaimer:
            'This kit is not an official application form. It does not replace forms or procedures issued by AgID, INPS, Agenzia delle Entrate or accredited Identity Providers: it helps you prepare your documents and steps using official institutional sources. This is a courtesy translation. The official Italian sources prevail.',
        documents: [
            'Valid identity document',
            'Tessera Sanitaria (Italian Health Card) / Codice Fiscale',
            'Personal mobile phone number and personal email address',
        ],
        steps: [
            'Compare accredited Identity Providers on spid.gov.it',
            'Register on your chosen provider’s website',
            'Complete identity verification',
            'Install the provider’s mobile app',
        ],
        dontForget: ['Never use a work email address'],
        sources: [
            {
                title: 'SPID — Official Portal (in Italian)',
                organization: 'AgID (Agency for Digital Italy)',
            },
        ],
        courtesyOfficeNote:
            'All accredited SPID registration portals and identity-verification screens are operated in Italian by private or public Identity Providers listed on spid.gov.it. As stated on spid.gov.it, foreign citizens residing in Italy cannot register for SPID directly with a Permesso di soggiorno alone—you must first obtain an Italian municipal identity card (CIE) or another accepted Italian identity document, and check provider renewal or webcam-verification fees before selecting a provider.',
    },
    cie: {
        slug: 'cie',
        title: 'CIE Application & Renewal Kit',
        shortTitle: 'CIE',
        summary: 'Appointment, photograph, fees and delivery times for Italy’s Electronic Identity Card.',
        whenToUse: 'Your CIE has expired, is about to expire or has been lost.',
        officialEntity: 'Ministry of the Interior',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Old ID card or police report',
            'Passport photograph',
            'Tessera Sanitaria (Italian Health Card)',
            'Money for municipal administrative fees',
        ],
        steps: [
            'Book on cartaidentita.interno.gov.it if your Comune uses the portal',
            'Attend your municipal counter appointment',
            'Collect by postal delivery',
        ],
        dontForget: ['Renewal is possible from 180 days before expiry'],
        sources: [
            {
                title: 'CIE Official Portal (in Italian)',
                organization: 'Ministry of the Interior',
            },
        ],
        courtesyOfficeNote:
            'Municipalities issue CIE cards in Italy to residents registered in Anagrafe. Non-EU citizens must present a valid passport and valid Permesso di soggiorno (or renewal receipt). Bring one recent ICAO-compliant passport photo (approx. €22 total municipal fee).',
    },
    passaporto: {
        slug: 'passaporto',
        title: 'Italian Passport Kit',
        shortTitle: 'Passport',
        summary: 'Documents and Questura appointment booking for an Italian passport.',
        whenToUse: 'Non-EU international travel or an expired document.',
        officialEntity: 'Polizia di Stato',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'CIE or valid identity document',
            'Passport photographs',
            'Payment receipts',
            'Previous passport (if any)',
        ],
        steps: [
            'Book an appointment on Agenda Passaporto',
            'Pay the statutory fees',
            'Attend your appointment at the Questura (provincial police headquarters)',
        ],
        dontForget: ['Minors: attendance and parental consent required by statutory rules'],
        sources: [
            {
                title: 'Passport — Polizia di Stato (in Italian)',
                organization: 'Polizia di Stato',
            },
        ],
        courtesyOfficeNote:
            'Check poliziadistato.it/articolo/passaporto for up-to-date fee amounts and payment methods (€42.70 booklet fee via pagoPA plus €73.50 statutory revenue stamp). Since this guide covers Italian passports issued to Italian citizens, foreign citizens should contact their own embassy or consulate in Italy to renew a foreign passport.',
    },
    'cambio-residenza': {
        slug: 'cambio-residenza',
        title: 'ANPR Change of Residence Kit',
        shortTitle: 'Residence',
        summary: 'Change-of-residence declaration filed online or at your local municipal counter.',
        whenToUse: 'You have moved permanently into a new home.',
        officialEntity: 'Ministry of the Interior / ANPR',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID or CIE',
            'Property cadastral details',
            'Occupancy title (tenancy contract or ownership deed)',
            'Household members’ details',
        ],
        steps: [
            'Log in to ANPR Citizen Area',
            'Submit your declaration',
            'Save the protocol number',
            'Verification check within 45 days',
        ],
        dontForget: ['Declaring a fictitious residence is unlawful in Italy'],
        sources: [
            {
                title: 'ANPR Change of Residence (in Italian)',
                organization: 'Ministry of the Interior',
            },
        ],
        courtesyOfficeNote:
            'While Italian forms on ANPR are in Italian, non-EU citizens must also attach their valid Permesso di soggiorno (or renewal receipt). If you are registering municipal residence in Italy for the very first time from abroad, your Comune will normally process the registration at the Anagrafe counter.',
    },
    pagopa: {
        slug: 'pagopa',
        title: 'pagoPA Payment Kit',
        shortTitle: 'pagoPA',
        summary: 'How to pay Italian public-administration notices safely without falling for phishing.',
        whenToUse: 'You have an official notice (fines, municipal taxes, healthcare fees, school fees).',
        officialEntity: 'pagoPA',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Payment notice showing code',
            'Payment card or bank account',
            'App IO (optional)',
        ],
        steps: [
            'Open App IO or an official payment channel',
            'Never click links inside suspicious SMS messages',
            'Keep the official payment receipt',
        ],
        dontForget: ['pagoPA never asks for SPID passwords via SMS'],
        sources: [
            {
                title: 'Paying with pagoPA (in Italian)',
                organization: 'pagoPA',
            },
        ],
        courtesyOfficeNote:
            'You can pay any official pagoPA paper or PDF notice in person at an Italian tobacconist (Sisal/Mooney/Lottomatica), post office, supermarket checkout or through your Italian bank’s home-banking “pagoPA / CBILL” section by scanning the QR code or entering the 18-digit Codice Avviso.',
    },
    pec: {
        slug: 'pec',
        title: 'PEC Certified Email Kit',
        shortTitle: 'PEC',
        summary: 'Opening and using PEC (Posta Elettronica Certificata, certified email).',
        whenToUse: 'You need to serve formal legal notice to a public authority or private company.',
        officialEntity: 'AgID (Agency for Digital Italy)',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Identity document',
            'Email address and mobile number',
            'Payment method for annual provider fee if paid plan',
        ],
        steps: [
            'Choose an accredited PEC provider',
            'Activate your mailbox',
            'Send strictly from PEC to PEC for full legal force',
        ],
        dontForget: ['Keep both acceptance and delivery receipts'],
        sources: [
            {
                title: 'PEC — AgID (in Italian)',
                organization: 'AgID',
            },
        ],
        courtesyOfficeNote:
            'A PEC-to-PEC email carries the legal equivalent of registered mail with return receipt in Italy and is commonly needed for lease cancellations, telecom disputes or public-sector applications. Note that a message sent from an ordinary Gmail/Outlook address to a PEC address is usually rejected or lacks certified legal value.',
    },
    'fse-scelta-medico': {
        slug: 'fse-scelta-medico',
        title: 'FSE Electronic Health Record & Family Doctor Kit',
        shortTitle: 'FSE',
        summary: 'Accessing Italy’s Electronic Health Record (FSE) and choosing or changing a family GP (MMG).',
        whenToUse: 'You want medical reports online or need to select or change your general practitioner.',
        officialEntity: 'Ministry of Health / Region',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID or CIE',
            'Tessera Sanitaria (Italian Health Card)',
            'Municipality of healthcare registration',
        ],
        steps: [
            'Log in to your regional or national FSE portal',
            'To choose or change your doctor, use your ASL or Regional health service',
        ],
        dontForget: ['Medical records are sensitive personal data: avoid public Wi-Fi'],
        sources: [
            {
                title: 'Electronic Health Record — FSE (in Italian)',
                organization: 'Ministry of Health',
            },
        ],
        courtesyOfficeNote:
            'Italy runs healthcare regionally: after obtaining a Codice Fiscale and registering with the SSN at your local ASL, log in to your Region’s FSE portal (such as Fascicolo Sanitario Elettronico Lombardia, Lazio, Emilia-Romagna, etc.) with SPID or CIE to download prescriptions, lab results and choose your GP online.',
    },
    'permesso-soggiorno': {
        slug: 'permesso-soggiorno',
        title: 'Residence Permit (Permesso di soggiorno) Kit',
        shortTitle: 'Residence Permit',
        summary: 'Guide to residence permits: a preparation checklist, not a substitute for the Questura.',
        whenToUse: 'You need to apply for or renew an Italian residence permit.',
        officialEntity: 'Ministry of the Interior',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Passport',
            'Poste Italiane kit where required',
            'Marca da bollo (revenue stamp)',
            'Passport photographs',
            'Documents proving your reason for stay (work, family or study)',
        ],
        steps: [
            'Check your permit category on the Ministry of the Interior website',
            'Prepare the Poste Italiane kit or the designated portal channel',
            'Attend your Questura fingerprinting appointment',
            'Collect your physical permit card',
        ],
        dontForget: ['Renewal deadlines: never wait until the final day'],
        sources: [
            {
                title: 'Residence permits — Ministry of the Interior (in Italian)',
                organization: 'Ministry of the Interior',
            },
        ],
        courtesyOfficeNote:
            'Postal kit forms (Moduli 1 & 2) submitted via Poste Italiane Sportello Amico must be filled in in Italian using black ink and capital letters. Statutory note: under D.Lgs. No. 83/2026 (implementing EU Directive 2024/1233), permit renewals should now be filed at least 90 days before expiry. Free form-checking help is available from Patronati.',
    },
    cittadinanza: {
        slug: 'cittadinanza',
        title: 'Italian Citizenship Application Kit',
        shortTitle: 'Citizenship',
        summary: 'Core documents for Italian citizenship applications under the statutory routes (marriage, residence, iure sanguinis).',
        whenToUse: 'You are assessing whether to apply for Italian citizenship.',
        officialEntity: 'Ministry of the Interior',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Passport',
            'Permesso di soggiorno',
            'Civil-registry certificates',
            'Income statements',
            'Proof of statutory contribution payment where required',
        ],
        steps: [
            'Identify the correct authority (Ministry of the Interior, Comune or Italian Consulate)',
            'Use SPID for online submission where applicable',
            'Keep your application protocol reference safely',
        ],
        dontForget: ['Eligibility rules and timelines depend on your route: read the official guidance sheet'],
        sources: [
            {
                title: 'Citizenship — Ministry of the Interior (in Italian)',
                organization: 'Ministry of the Interior',
            },
        ],
        courtesyOfficeNote:
            'Foreign birth and criminal-record certificates must be officially translated into Italian and legalised or apostilled. Check the Ministry of the Interior portal for up-to-date statutory fees and rules: ordinary naturalisation/marriage applications carry a €250 fee via pagoPA (plus €16 stamp duty), while Law No. 74/2025 tightened iure sanguinis eligibility and adult municipal/consular fees stand at €600.',
    },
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
    'volture-utenze': {
        slug: 'volture-utenze',
        title: 'Electricity, Gas & Water Transfers Kit',
        shortTitle: 'Utilities',
        summary: 'Documents required to transfer domestic energy and water accounts into your name when moving home.',
        whenToUse: 'You are moving into or out of a property.',
        officialEntity: 'ARERA / Energy & Water Suppliers',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Identity document',
            'POD (electricity) / PDR (gas) meter code',
            'Self-read meter reading',
            'Codice Fiscale',
            'Registered lease agreement or ownership deed',
        ],
        steps: [
            'Contact the outgoing or incoming utility supplier',
            'Ask for a voltura (account transfer) rather than a brand-new connection if meters are already installed',
            'Keep your new customer code safely',
        ],
        dontForget: ['Social utility bonuses apply automatically through your ISEE; you do not apply separately to the energy supplier'],
        sources: [
            {
                title: 'ARERA Social Bonuses Guide (in Italian)',
                organization: 'ARERA',
            },
        ],
        courtesyOfficeNote:
            'Photograph all meter numbers and readings on move-in day. When taking over a live meter left by an unrelated tenant, request a “voltura senza accollo” so you are not asked to cover the previous tenant’s unpaid bills.',
    },
    'naspi-com': {
        slug: 'naspi-com',
        title: 'NASpI-COM Notification Kit',
        shortTitle: 'NASpI-COM',
        summary: 'Reporting new employment, self-employment income or status changes while receiving NASpI.',
        whenToUse: 'You receive NASpI unemployment benefit and your work or earnings situation changes.',
        officialEntity: 'INPS (National Social Security Institute)',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID credentials',
            'New contract or projected income details',
            'Original NASpI application protocol number',
        ],
        steps: [
            'Open the INPS NASpI communications online service',
            'Submit your status update within statutory deadlines',
            'Keep your confirmation receipt',
        ],
        dontForget: ['Failure to report changes leads to suspension or forfeiture of benefit'],
        sources: [
            {
                title: 'NASpI Communications (in Italian)',
                organization: 'INPS',
            },
        ],
        courtesyOfficeNote:
            'NASpI-COM notices must generally be filed online within 30 days of starting a new job, casual/on-call work or self-employment (even if zero revenue is expected initially). Free submission assistance is available at any Patronato.',
    },
    'dimissioni-telematiche': {
        slug: 'dimissioni-telematiche',
        title: 'Online Resignation Kit (Dimissioni telematiche)',
        shortTitle: 'Resignation',
        summary: 'Resigning from private-sector subordinate employment in Italy must be submitted online, barring narrow statutory exemptions.',
        whenToUse: 'You wish to resign from a private-sector employment contract.',
        officialEntity: 'Ministry of Labour and Social Policies',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID or CIE',
            'Employer and employment contract details',
            'IBAN bank details for final TFR payout if due',
        ],
        steps: [
            'Log in to the Ministry of Labour’s online employment services portal',
            'Complete and submit the form',
            'Keep your submission receipt',
            'Serve the notice period set in your CCNL',
        ],
        dontForget: ['Sending an informal email to your manager is not legally sufficient'],
        sources: [
            {
                title: 'Ministry of Labour (in Italian)',
                organization: 'Ministry of Labour and Social Policies',
            },
        ],
        courtesyOfficeNote:
            'Enter the day AFTER your final working day as the effective date (data di decorrenza). Pregnant employees or parents of children under age 3 cannot resign solely online: their resignation must be validated in person at the Territorial Labour Inspectorate (ITL). Note also that under Law 203/2024, unjustified absence beyond your CCNL threshold or 15 calendar days can constitute constructive resignation without NASpI rights.',
    },
    'isee-dsu-mini': {
        slug: 'isee-dsu-mini',
        title: 'ISEE / DSU Mini 2026 Preparation Kit',
        shortTitle: 'ISEE',
        summary: 'What to prepare for the DSU household financial declaration—preferably precompiled. Includes 2026 family-benefit ISEE updates.',
        whenToUse: 'You need an ISEE certificate for AUU child allowance, nursery bonus, utility discounts, university fees, ADI or other benefits.',
        officialEntity: 'INPS / Ministry of Labour',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID or CIE digital identity',
            'Tax codes (Codice Fiscale) for every household member',
            'Home ownership or housing cadastral details',
            'Bank balances and average balances if declaring manually',
            'Registered tenancy agreement (if renting)',
        ],
        steps: [
            'Choose the precompiled DSU inside INPS’s Single ISEE Portal or the INPS Mobile app.',
            'Check household composition, 2024 incomes and financial/property assets.',
            'For AUU, ADI, SFL, nursery bonus and newborn bonus, the specific family-benefit ISEE applies (main-home allowance 91,500 euro, or 120,000 in Metropolitan City capitals).',
            'Government bonds, postal savings bonds (BFP) and postal savings books: exclusion up to 50,000 euro applies automatically inside precompiled declarations.',
            'Download your ISEE certificate once attested.',
        ],
        dontForget: ['For AUU submit your DSU by 30 June 2026 to receive arrears from March'],
        sources: [
            {
                title: 'New Family-Benefit ISEE (in Italian)',
                organization: 'Ministry of Labour',
            },
            {
                title: 'Official ISEE Services & Framework (in Italian)',
                organization: 'Ministry of Labour',
            },
            {
                title: 'INPS Press Release on the New ISEE Calculation (in Italian)',
                organization: 'INPS',
            },
        ],
        courtesyOfficeNote:
            'While most data pre-fills automatically from Agenzia delle Entrate and banks, you still need a registered Italian tenancy contract (if renting) and foreign bank/property balances (which are NOT pre-populated automatically). Free DSU submission help is also offered by any accredited CAF.',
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
            'If your 2025 claim was already approved, do not submit a fresh claim: it continues automatically.',
            'Submit your 2026 DSU. Without an active ISEE from March, INPS pays the minimum rate only.',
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
    'bonus-sociali': {
        slug: 'bonus-sociali',
        title: 'Social Utility Discounts (Electricity, Gas, Water & Waste) Kit',
        shortTitle: 'Utility Bonuses',
        summary: 'From 2026 the ISEE limit rises to 9,796 euro (20,000 with 4+ children). Applied automatically via DSU—never apply separately to energy suppliers.',
        whenToUse: 'Your household meets the low-income ISEE threshold and holds qualifying residential utility contracts.',
        officialEntity: 'ARERA / INPS',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Valid 2026 DSU / ISEE certificate',
            'Electricity, gas, water or waste bills registered to a household member',
        ],
        steps: [
            'Submit your DSU / ISEE declaration.',
            'The system automatically matches eligible household supplies.',
            'Discounts appear directly on bills over 12 months.',
        ],
        dontForget: ['Submit a fresh DSU every calendar year'],
        sources: [
            {
                title: 'ARERA — 2026 ISEE Threshold €9,796 (in Italian)',
                organization: 'ARERA',
            },
            {
                title: 'How Social Utility Bonuses Are Awarded (in Italian)',
                organization: 'ARERA',
            },
        ],
        courtesyOfficeNote:
            'Only one DSU needs to be filed—never pay a third party to "apply" for standard low-income energy or water bonuses, because discounts are credited automatically when the utility supply is registered to a household member in your ISEE.',
    },
    '730-precompilato': {
        slug: '730-precompilato',
        title: 'Precompiled Modello 730 (2026) Preparation Kit',
        shortTitle: '730',
        summary: 'Documents and timeline to review, accept or amend the precompiled Modello 730/2026 tax return.',
        whenToUse: 'You are an employee or pensioner filing your 2026 Italian income tax return.',
        officialEntity: 'Agenzia delle Entrate',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID, CIE or CNS credentials',
            '2026 CU (Certificazione Unica for 2025 income)',
            'IBAN bank account in your name',
            'Medical expenses, mortgage interest and education receipts to cross-check',
            'Tax details of dependent family members',
        ],
        steps: [
            'From 30 April 2026 view your precompiled 730 inside the AdE reserved area.',
            'From 14 May to 30 September 2026 accept, amend and submit your return.',
            'Verify your CU, properties, dependants and deductible expenses carefully.',
            'If total income exceeds 75,000 euro, the portal applies statutory caps on tax deductions.',
            'Download your submission receipt and Form 730-3.',
        ],
        dontForget: [
            'Provide an IBAN if filing without a withholding agent',
            'Never click links received by SMS',
            'Complete Form 730-1 for 8/5/2 per mille tax allocations',
        ],
        sources: [
            {
                title: 'Precompiled Tax Return 2026 (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
            {
                title: '2026 Tax Return Calendar (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
            {
                title: 'When and How to File Modello 730 2026 (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
        ],
        courtesyOfficeNote:
            'Foreign bank accounts, overseas properties and foreign-source income cannot always be reported via Modello 730 alone unless within narrow RW/W rules—if you hold assets abroad, check whether supplemental Quadro W or Modello Redditi PF is needed.',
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
    'certificazione-unica': {
        slug: 'certificazione-unica',
        title: 'Certificazione Unica (CU) Retrieval Kit',
        shortTitle: 'CU',
        summary: 'Where to download your annual CU income and withholding certificate if your employer or pension payer did not deliver it.',
        whenToUse: 'You need to verify annual earnings and taxes withheld before reviewing Modello 730.',
        officialEntity: 'Agenzia delle Entrate',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['SPID or CIE credentials', 'Codice Fiscale'],
        steps: [
            'Request the CU from your employer or pension institution first',
            'Otherwise open Cassetto Fiscale -> Certificazione Unica on agenziaentrate.gov.it',
            'Download the official PDF copy',
        ],
        dontForget: ['Always cross-check your CU against your precompiled Modello 730'],
        sources: [
            {
                title: 'Cassetto Fiscale — Online Tax Drawer (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
        ],
    },
    'delega-inps': {
        slug: 'delega-inps',
        title: 'INPS Digital Identity Delegation Kit',
        shortTitle: 'INPS Delegation',
        summary: 'How to authorise a trusted family member or caregiver to use INPS online services on someone else’s behalf within statutory limits.',
        whenToUse: 'An elderly or non-digital relative cannot use SPID/CIE personally and needs trusted family assistance.',
        officialEntity: 'INPS',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Delegator’s SPID (or walk-in INPS office verification)',
            'Delegate’s personal details and Codice Fiscale',
            'Valid identity document',
        ],
        steps: [
            'Open the INPS digital delegation service',
            'Set scope and duration of the delegation',
            'Revoke the delegation once no longer required',
        ],
        dontForget: ['Never share your personal SPID PIN: authorise a formal delegation instead of lending credentials'],
        sources: [
            {
                title: 'INPS Official Portal (in Italian)',
                organization: 'INPS',
            },
        ],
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
    'ape-sociale-2026': {
        slug: 'ape-sociale-2026',
        title: 'APE Sociale 2026 Bridge Allowance Kit',
        shortTitle: 'APE Sociale',
        summary: 'Eligibility verification windows: 31 March, 15 July and 30 November 2026. Pilot extended until 31 December 2026.',
        whenToUse: 'You are assessing APE Sociale for 2026 or met qualifying conditions in earlier years without having applied yet.',
        officialEntity: 'INPS',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID Level 2, CIE 3.0, CNS or eIDAS identity',
            'Contribution account statement',
            'Supporting documents matching your qualifying group shown in the INPS message',
        ],
        steps: [
            'Read the INPS press release and Message No. 128/2026.',
            'File “Verifica delle condizioni di accesso all’APE sociale”.',
            'If you already satisfy all conditions, file the actual APE Sociale payment claim too so you do not forfeit monthly instalments.',
        ],
        dontForget: ['Final statutory deadline: 30 November 2026'],
        sources: [
            {
                title: 'INPS Press Release — APE Sociale 2026 Extension (in Italian)',
                organization: 'INPS',
            },
            {
                title: 'INPS Message No. 128/2026 (in Italian)',
                organization: 'INPS',
            },
        ],
    },
    'estratto-contributivo': {
        slug: 'estratto-contributivo',
        title: 'INPS Contribution Statement Kit',
        shortTitle: 'Contribution Record',
        summary: 'How to verify credited pension weeks and report missing periods well before retirement.',
        whenToUse: 'Annually as good practice, and always before applying for a pension or degree buyback.',
        officialEntity: 'INPS',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID or CIE credentials',
            'Payslips or CU certificates to cross-check employer postings',
        ],
        steps: [
            'Open your Estratto Conto Contributivo on INPS',
            'Compare contribution weeks against your employment records',
            'Report any discrepancies inside your Fascicolo Previdenziale',
        ],
        dontForget: ['Viewing your contribution statement is not a pension application'],
        sources: [
            {
                title: 'Contribution Account Statement (in Italian)',
                organization: 'INPS',
            },
        ],
    },
    'cartelle-ader': {
        slug: 'cartelle-ader',
        title: 'AdeR Tax Bills Check & Payment Kit',
        shortTitle: 'Tax Bills',
        summary: 'How to review your AdeR debt statement, pay within 60 days and use official AdeR / pagoPA payment channels.',
        whenToUse: 'You received an AdeR collection notice or want to verify whether any tax debts are registered.',
        officialEntity: 'Agenzia delle entrate-Riscossione',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID or CIE credentials',
            'Tax bill notice or RAV payment reference (if held)',
            'Receipts for any payments already made',
        ],
        steps: [
            'Visit agenziaentrateriscossione.gov.it directly',
            'Open “Situazione debitoria” (debt statement)',
            'If paying, use Paga online / RAV / pagoPA',
            'If you do not owe the debt, follow sgravio cancellation and appeal deadlines carefully',
        ],
        dontForget: ['After 60 days default interest accrues under the official AdeR guide'],
        sources: [
            {
                title: 'AdeR Services Overview (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
            {
                title: 'Tax Bill Guide — Amounts and Channels (in Italian)',
                organization: 'Agenzia delle entrate-Riscossione',
            },
        ],
    },
    'aprire-partita-iva': {
        slug: 'aprire-partita-iva',
        title: 'Opening a Partita IVA (VAT Number) Kit',
        shortTitle: 'Partita IVA',
        summary: 'Form AA9/12 for freelance professionals; Comunicazione Unica for Companies Register / REA businesses. File within 30 days of starting.',
        whenToUse: 'You are starting self-employment work or opening a sole-trader business in Italy.',
        officialEntity: 'Agenzia delle Entrate / Companies Register',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Valid identity document',
            'Chosen ATECO business-activity code',
            'Registered business address details',
            'Qualified digital signature (if filing via ComUnica)',
        ],
        steps: [
            'Choose Form AA9/12 (freelancer) or ComUnica (registered business)',
            'Submit within 30 days of commencing activity',
            'Keep the confirmation receipt bearing your Partita IVA number',
            'Verify INPS enrolment (Gestione Separata or Artisans/Traders)',
        ],
        dontForget: ['Regime Forfetario rules must be checked annually against official AdE criteria'],
        sources: [
            {
                title: 'Individual Partita IVA Form AA9/12 (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
            {
                title: 'How to Open a Partita IVA (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
        ],
    },
    'visura-catastale': {
        slug: 'visura-catastale',
        title: 'Online Visura Catastale Retrieval Kit',
        shortTitle: 'Visura',
        summary: 'Free official cadastral records, floor plans and land-registry inspections for property owners inside the AdE reserved area.',
        whenToUse: 'You need sheet, plot and rendita cadastral details for IMU tax, ISEE, tenancy registration or inheritance.',
        officialEntity: 'Agenzia delle Entrate',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['SPID, CIE or CNS credentials'],
        steps: [
            'Sign in to the AdE reserved area',
            'Open Personal Property Consultation (Consultazione personale immobili)',
            'Download your current visura PDF',
        ],
        dontForget: ['Never pay commercial middlemen for records of your own properties'],
        sources: [
            {
                title: 'Visura Catastale Online (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
        ],
    },
    'successione-telematica': {
        slug: 'successione-telematica',
        title: 'Electronic Inheritance Declaration Kit',
        shortTitle: 'Inheritance',
        summary: 'Filed within 12 months of death via the AdE reserved area, providing an IBAN for self-assessed tax debit.',
        whenToUse: 'You are an heir, beneficiary or legatee managing an Italian estate.',
        officialEntity: 'Agenzia delle Entrate',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID or CIE credentials',
            'Current property cadastral visure',
            'Personal details of all heirs',
            'IBAN bank account for tax payment debit',
            'Statements of bank accounts and holdings',
        ],
        steps: [
            'Obtain up-to-date property visure',
            'Complete the online inheritance declaration on AdE',
            'Submit and download the second filing receipt',
            'File Voltura Web if cadastral transfer is not automatic',
        ],
        dontForget: ['From 12 January 2026 legacy Voltura 2.0 is no longer used'],
        sources: [
            {
                title: 'How and When to File an Inheritance Declaration (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
        ],
    },
    'saldo-imu-calcolo-f24': {
        slug: 'saldo-imu-calcolo-f24',
        title: 'IMU December Balance Calculation & F24 Payment Kit (Due 16 December)',
        shortTitle: 'IMU Balance & F24',
        summary: 'Annual adjustment formula, checking municipal rate resolutions on the MEF Federalismo Fiscale portal, F24 tax codes and main-home exemptions.',
        whenToUse: 'You own second homes, let or vacant properties, building land or a luxury main home (A/1, A/8, A/9) and must pay the December balance.',
        officialEntity: 'Ministry of Economy and Finance / Italian Municipalities',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Up-to-date visura catastale showing rendita catastale and category for every property owned',
            'Ownership percentage (e.g. 50% joint ownership by spouses or heirs) and months of ownership in the year',
            'Receipt of the June advance F24 payment so you can deduct the first instalment',
            'Municipal tax-rate resolution published by your Comune on the Federalismo Fiscale portal by 28 October',
        ],
        steps: [
            'Verify exemption: your main home (where you hold registered residence and live habitually) and up to 3 appurtenances (maximum one each in C/2, C/6 and C/7) are fully exempt from IMU, unless classified in luxury cadastral categories A/1, A/8 or A/9.',
            'Compute taxable base: take the non-revalued rendita catastale, increase it by 5% (multiply by 1.05) and multiply by the statutory category multiplier (160 for residential Group A excluding A/10, 140 for B and C/3-C/4-C/5, 80 for A/10 and D/5, 65 for D excluding D/5, 55 for C/1).',
            'Compute full-year gross IMU: apply your Comune’s published tax rate (e.g. 10.6 per mille = multiply by 0.0106) and scale by your ownership share and months owned (any holding period of at least 15 days counts as one full month).',
            'Calculate the balance due: subtract what you already paid with June’s advance from the total annual tax; the remainder is payable by 16 December.',
            'Complete Modello F24 Section IMU & Local Taxes (EL): enter the municipal cadastral code (e.g. H501 for Rome, F205 for Milan), tick “Saldo”, state property count, tax code (3918 other buildings, 3912 luxury main home, 3916 building plots), tax year and amount due.',
            'Pay via online banking with F24 debit, at Post Offices, participating tobacconists or bank counters strictly by 16 December.',
        ],
        dontForget: [
            'If your Comune raised the rate via a valid resolution published by 28 October, the December balance settles the difference for the first half-year as well',
            'If late or forgotten, do not wait for an assessment notice with full penalty: use sprint voluntary regularisation (ravvedimento sprint: 0.1% daily penalty in the first 14 days) plus statutory interest',
        ],
        sources: [
            {
                title: 'IMU Guidance and Legislation (in Italian)',
                organization: 'MEF',
            },
            {
                title: 'Municipal IMU Tax Rate Resolutions Search (in Italian)',
                organization: 'Department of Finance (MEF)',
            },
            {
                title: 'F24 Payment Methods Overview (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
        ],
        courtesyOfficeNote:
            'Be careful with the term "prima casa": for IMU, exemption requires actual anagrafe residence (residenza) AND habitual physical living at the property, not merely owning only one property nationwide.',
    },
    'carta-europea-disabilita': {
        slug: 'carta-europea-disabilita',
        title: 'European Disability Card Kit',
        shortTitle: 'Disability Card',
        summary: 'INPS application, digital ID photo, 60 days. The card cannot be lent and is valid for up to ten years.',
        whenToUse: 'You have a disability condition already on file with INPS and want the Disability Card.',
        officialEntity: 'INPS',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['SPID level 2, CIE or CNS', 'Digital ID photo', 'Any report requested by the procedure'],
        steps: ['INPS CED sheet', 'Online application or authorised associations', 'Wait for delivery by the State Printing Office'],
        dontForget: ['Do not lend the card'],
        sources: [{ title: 'European Disability Card (in Italian)', organization: 'INPS' }],
        courtesyOfficeNote:
            'The INPS sheet and application screens are in Italian. The card is issued free of charge and is valid across the EU for access to local disability services and concessions.',
    },
    'congedo-parentale': {
        slug: 'congedo-parentale',
        title: 'INPS Parental Leave Kit',
        shortTitle: 'Parental Leave',
        summary: 'Application on the maternity/paternity service. Limits and allowances: only the INPS sheet (updated 16 June 2026).',
        whenToUse: 'You are an employee and want your parental leave days.',
        officialEntity: 'INPS',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['SPID or CIE', 'Child’s details', 'Periods requested', 'Notice to your employer'],
        steps: ['Read the INPS sheet of the day', 'Online application', 'Tell your employer', 'Keep the protocol number'],
        dontForget: ['Do not copy percentages from non-INPS sites'],
        sources: [{ title: 'Parental leave for employees (in Italian)', organization: 'INPS' }],
        courtesyOfficeNote:
            'Rules on duration and pay percentages change often. Always read the INPS sheet dated 16 June 2026 before planning leave, and check whether the leave is paid or unpaid for your case.',
    },
    'inpa-concorso': {
        slug: 'inpa-concorso',
        title: 'inPA Competition Application Kit',
        shortTitle: 'inPA',
        summary: 'SPID or CIE registration, CV format, fee if required, and “Confirm and send” before the call deadline.',
        whenToUse: 'You want to apply for a public competition published on inPA.',
        officialEntity: 'inPA / Funzione Pubblica',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['SPID, CIE, CNS or eIDAS', 'PEC address in your name', 'Qualifications to declare in the format', 'Fee payment if the call requires it'],
        steps: ['Register on inpa.gov.it', 'Fill in the format (not a PDF in place of the format)', 'Pay the fee for each code', 'Confirm and send', 'Save the receipt'],
        dontForget: ['A draft is not an application'],
        sources: [{ title: 'inPA portal (in Italian)', organization: 'Funzione Pubblica' }],
    },
    'iscrizione-aire': {
        slug: 'iscrizione-aire',
        title: 'AIRE Registration Kit',
        shortTitle: 'AIRE',
        summary: 'Fast-It: creating an account does not register you. Data must match your passport or birth record. Then voting and consular services.',
        whenToUse: 'You move your residence abroad for more than 12 months.',
        officialEntity: 'MAECI / Interior Ministry',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['Italian passport or birth record', 'Proof of foreign residence if the consulate asks', 'Household details'],
        steps: ['Fast-It portal', 'AIRE registration application', 'Wait for your last municipality', 'Update the address with every move'],
        dontForget: ['Use day/month/year dates'],
        sources: [{ title: 'AIRE MAECI (in Italian)', organization: 'MAECI' }],
        courtesyOfficeNote:
            'Fast-It screens are in Italian. After registration, check the AIRE status on the portal and keep your consular email updated: official notices go there.',
    },
    'patrocinio-a-spese-dello-stato': {
        slug: 'patrocinio-a-spese-dello-stato',
        title: 'Legal Aid at the State’s Expense Kit',
        shortTitle: 'Legal Aid',
        summary: 'Application to the bar council or the judge. The income limit in DPR 115/2002 is updated periodically: check the official source, not a copied amount.',
        whenToUse: 'You must bring or defend a case and cannot pay a lawyer.',
        officialEntity: 'Ministero della Giustizia',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['Identity document', 'Income documents', 'The act or fact to protect'],
        steps: ['Read giustizia.it', 'Choose a lawyer from the legal aid list', 'File the application with the bar council of the competent court'],
        dontForget: [
            'The claim must not be manifestly unfounded',
            'Victims of abuse, stalking and sexual violence reach criminal legal aid even above the income limits (art. 76 co. 4-ter D.P.R. 115/2002)',
        ],
        sources: [
            { title: 'Legal aid (civil and administrative) (in Italian)', organization: 'Ministero della Giustizia' },
            { title: 'Legal aid in criminal proceedings (victim exception) (in Italian)', organization: 'Ministero della Giustizia' },
        ],
        courtesyOfficeNote:
            'Busssola does not publish the income ceiling because it is revalued periodically. Read the current figure on the giustizia.it page before you file.',
    },
    'visura-camerale': {
        slug: 'visura-camerale',
        title: 'Company Report Kit',
        shortTitle: 'Company Report',
        summary: 'Owners: free on impresa Italia with SPID or CNS. Third parties: Companies Register or InfoCamere channels.',
        whenToUse: 'You must prove your company data or check a business.',
        officialEntity: 'Registro Imprese',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['SPID or CNS if you are the owner', 'Company name or tax code if you are a third party'],
        steps: ['impresa.italia.it if you are the owner', 'Otherwise the Companies Register', 'Check PEC, registered office and status'],
        dontForget: ['A report and a certificate are not the same document'],
        sources: [{ title: 'Company report (in Italian)', organization: 'Registro Imprese' }],
    },
    'cambio-fornitore-energia': {
        slug: 'cambio-fornitore-energia',
        title: 'Switching Electricity and Gas Supplier Kit',
        shortTitle: 'Switching',
        summary: 'New contract: the incoming seller handles the switch. Complaint first, then ARERA conciliation if something goes wrong.',
        whenToUse: 'You want to change supplier while keeping the same supply point.',
        officialEntity: 'ARERA',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['POD or PDR code', 'Recent bill', 'Identity document and tax code'],
        steps: ['Read ARERA on changing supplier', 'Sign the new contract', 'Do not cancel the old one yourself', 'If needed, complaint and conciliation'],
        dontForget: ['Account transfer (voltura) is not the same as switching'],
        sources: [{ title: 'Switching electricity supplier (in Italian)', organization: 'ARERA' }],
        courtesyOfficeNote:
            'Keep your old contract active until the switch is complete. A double payment for the same supply point can be recovered, but it takes a complaint and often a conciliation.',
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
    'tutela-violenza-1522-reddito-liberta': {
        slug: 'tutela-violenza-1522-reddito-liberta',
        title: '1522, Anti-Violence Centres, Reddito di Libertà and Legal Protection Kit',
        shortTitle: '1522 & Violence Protection',
        summary: 'Practical path and checked contacts for people facing physical, psychological or economic violence or stalking: 1522 phone and chat, map of anti-violence centres and shelters, Reddito and Microcredito di Libertà, 90 days of work leave and free legal aid without income limits.',
        whenToUse: 'You are living through, or witnessing, abuse, economic control, threats or stalking. In immediate physical danger call 112 first.',
        officialEntity: 'Dipartimento per le Pari Opportunità / INPS / Polizia di Stato / Ministero della Giustizia',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'No document is needed to call 1522, use the anonymous chat on 1522.eu or ask an anti-violence centre for a first hearing',
            'For Reddito di Libertà and access to shelters: certification from a recognised anti-violence centre (CAV) or municipal social services',
            'For paid leave from work (art. 24 D.Lgs. 80/2015): certificate of entry into the protection path issued by social services, a CAV or a shelter',
            'For the police commissioner’s warning or free legal aid: screenshots, messages, medical reports or police records (not required to ask for help)',
        ],
        steps: [
            'Immediate safety: if violence is happening or you are in physical danger, call 112 at once (or use the Polizia di Stato YouPol app if you cannot speak).',
            'Free 24/7 contact with 1522: call 1522 (even from an anonymous number) or use the confidential real-time chat on 1522.eu, available in Italian, English, French, Spanish, Arabic, German and by appointment in many other languages.',
            'Access to anti-violence centres and shelters: find the nearest centre on the official map (1522.eu/centri-antiviolenza/mappa.html or the D.i.Re network) for a protected interview, psychological support, emergency shelter and dedicated lawyers.',
            'Free administrative and judicial protection: you can ask the police commissioner for a warning for stalking or domestic violence without filing a complaint or having a lawyer; if you start criminal proceedings for abuse, stalking or sexual violence you get legal aid at the State’s expense above the income limits (art. 76 co. 4-ter D.P.R. 115/2002).',
            'Economic independence (Reddito and Microcredito di Libertà): ask the CAV and the municipality to file the INPS application for Reddito di Libertà (compatible with Assegno di Inclusione and NASpI) and assess Microcredito di Libertà or separate accounts with the Ente Nazionale per il Microcredito (microcredito.gov.it/mdl/) under the DPO-ABI protocol.',
            'Work protection (leave under art. 24 D.Lgs. 80/2015 and INPS pink desks): if you work (public or private employee, co.co.co. or self-employed) you are entitled to up to 90 paid working days of leave over 3 years, plus resignation for just cause with the right to NASpI.',
        ],
        dontForget: [
            'The 1522.eu portal has a quick-exit button and you can use private browsing if the device is monitored',
            'Do not delete evidence, threats or bank statements before making a safe copy with the help of an anti-violence centre or the police',
            'For ISEE and INPS benefits there are protected paths and ways to remove the violent partner from the household (contact a CAV, the municipality or an INPS pink desk)',
        ],
        sources: [
            { title: '1522 — official portal and anonymous chat, round the clock (in Italian)', organization: 'Dipartimento per le Pari Opportunità' },
            { title: '1522 — official map of anti-violence centres and shelters (in Italian)', organization: 'Dipartimento per le Pari Opportunità' },
            { title: 'DPO — economic support for victims of violence (in Italian)', organization: 'Presidenza del Consiglio — DPO' },
            { title: 'Polizia di Stato — “...this is NOT love” campaign 2026 (in Italian)', organization: 'Ministero dell’Interno / Polizia di Stato' },
            { title: 'Ministero della Giustizia — legal aid in criminal proceedings (in Italian)', organization: 'Ministero della Giustizia' },
        ],
        courtesyOfficeNote:
            'The 1522 service and the Garante and INPS portals are in Italian; the chat gives real-time support in several languages. This kit is information, not a substitute for emergency services or a lawyer.',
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
    'invalidita-caregiver': {
        slug: 'invalidita-caregiver',
        title: 'Civil Disability and Caregiver Kit',
        shortTitle: 'Disability',
        summary: 'First civil disability application and orientation to the benefits.',
        whenToUse: 'You need an INPS medical assessment for civil disability or Law 104.',
        officialEntity: 'INPS',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: ['Introductory medical certificate', 'SPID', 'Clinical documents', 'Delegation if someone else files it'],
        steps: ['The doctor sends the certificate', 'INPS application', 'Medical visit or records', 'Outcome and appeals within the deadlines'],
        dontForget: ['This is not an emergency procedure: if there is danger call 112'],
        sources: [{ title: 'Civil disability (in Italian)', organization: 'INPS' }],
        courtesyOfficeNote:
            'INPS forms and the medical certificate are in Italian. The application starts only after your doctor sends the introductory certificate online.',
    },
}

export function getEnglishTemplateTranslation(slug: string): EnglishTemplateTranslation | undefined {
    return EN_TEMPLATES_MAP[slug]
}
