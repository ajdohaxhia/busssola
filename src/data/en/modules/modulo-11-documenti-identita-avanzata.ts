import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_11: EnglishModuleTranslation = {
    id: 'modulo-11-documenti-identita-avanzata',
    title: 'Documents & Identity: Passports, Tax Code & PEC',
    subtitle: 'Passports, online certificates, Codice Fiscale, EHIC, PEC and digital signatures',
    description:
        'Practical procedures for core municipal, tax, health and certified communication documents in Italy: online ANPR certificates, Codice Fiscale, EHIC (TEAM), PEC and digital signature.',
    seoTitle: 'Italian Documents: Tax Code, Certificates, EHIC, PEC & Digital Signature',
    seoDescription:
        'Verified English courtesy guides for Italy: online ANPR change of residence and free certificates, Codice Fiscale requests, EHIC (TEAM), SPID recovery, PEC and qualified digital signatures.',
    mainEntity: 'Ministry of the Interior / Revenue Agency / AgID',
    topProcedures: [
        'Download free municipal certificates online via ANPR',
        'Request or duplicate a Codice Fiscale (for residents and foreigners)',
        'Use your European Health Insurance Card (EHIC / TEAM) abroad',
        'Activate PEC certified email and register on INAD',
    ],
    relatedTemplateSlugs: ['passaporto', 'pec', 'cambio-residenza'],
    lessons: {
        'passaporto-richiesta': {
            id: 'passaporto-richiesta',
            title: 'Passport: application and renewal',
            seoTitle: 'Italian passport: how to apply and renew it',
            seoDescription:
                'Book a passport appointment with the Polizia di Stato, pay the €42.70 pagoPA fee and prepare the €73.50 revenue stamp and photos.',
            audience: ['residents & citizens'],
            mainEntity: 'Polizia di Stato',
            summary:
                'How to obtain or renew your electronic passport through the Polizia di Stato’s online appointment system.',
            synthesis:
                'Booking an appointment online and preparing the paper documents for the Questura.',
            whenToDo:
                'When you need to travel outside the European Union or your passport has expired/is about to expire.',
            scenario:
                'You have a trip outside the EU planned and need a passport, or yours expires in less than 6 months.',
            steps: [
                'Access the Passport Appointment service (Agenda Passaporto) with SPID or CIE',
                'Book an appointment at the Questura or a police station (Commissariato)',
                'Pay €42.70 via pagoPA',
                'Buy the €73.50 revenue stamp (marca da bollo)',
            ],
            doNow: [
                'Access the Passport Appointment service (Agenda Passaporto) with SPID or CIE',
                'Book an appointment at the Questura or a police station (Commissariato)',
            ],
            dontDo: [
                'Do not turn up without an appointment',
                'Do not use photos that fail ICAO standards',
                'Do not forget your old passport if you are renewing',
            ],
            whatToPrepare: [
                'Printed application form',
                'Valid identity document and a photocopy',
                '2 identical recent passport photos',
                'pagoPA payment receipt for €42.70',
                'Administrative fee (marca da bollo)',
                'Booking receipt',
            ],
            commonErrors: [
                'Underestimating appointment waiting times',
                'Bringing only one passport photo',
                'Paying with the old €42.50 postal slip instead of pagoPA',
            ],
            askHelpWhen: [
                'If you have a documented emergency (health, work, study)',
                'If the booking system shows no available dates',
            ],
            whoCanHelp: [
                'Questura Passport Office',
                'Commissariato di Pubblica Sicurezza (local police station)',
            ],
            checklist: [
                'Booking made online',
                '€42.70 pagoPA payment made',
                'Revenue stamp purchased',
                'Compliant passport photos',
                'Application form completed',
                'Original identity document and copy',
            ],
            sources: [
                {
                    title: 'Electronic Passport (in Italian)',
                    organization: 'Polizia di Stato',
                    usedFor: 'Official procedure, required documents and appointment booking',
                },
            ],
            faqs: [
                {
                    q: '“Passport: application and renewal”: when do you need it?',
                    a: 'When you need to travel outside the European Union or your passport has expired or is about to expire.',
                },
                {
                    q: '“Passport: application and renewal”: what is the most common mistake to avoid?',
                    a: 'Underestimating appointment waiting times.',
                },
                {
                    q: '“Passport: application and renewal”: who can I ask for help?',
                    a: 'You can contact the Questura Passport Office or a Commissariato di Pubblica Sicurezza, especially if you have a documented emergency (health, work, study).',
                },
                {
                    q: '“Passport: application and renewal”: what should I have ready?',
                    a: 'Printed application form; valid identity document and photocopy; 2 identical recent passport photos; pagoPA payment receipt for €42.70.',
                },
            ],
        },
        'cie-pin-puk-smarriti': {
            id: 'cie-pin-puk-smarriti',
            title: 'CIE: lost PIN and PUK codes',
            seoTitle: 'CIE: how to recover lost PIN and PUK codes',
            seoDescription:
                'Recover or regenerate the PIN and PUK codes for your Italian Electronic Identity Card via the CieID app or your Comune.',
            audience: ['residents & citizens'],
            mainEntity: 'Ministry of the Interior',
            summary:
                'How to recover or regenerate the PIN and PUK codes needed to use your Electronic Identity Card online.',
            synthesis:
                'Recovering the second half of the codes through the CieID app or at your Comune.',
            whenToDo:
                'When you have lost the sheets you received when applying for or collecting your CIE.',
            scenario:
                'You want to log in to a public website with your CIE but can no longer find the 8-digit codes.',
            steps: [
                'Check the paper receipt issued by your Comune (it contains the first half)',
                'Check the covering letter you received by post (it contains the second half)',
                'If you have neither, recover the PUK from the CieID app using an NFC phone: you need the contact details given to your Comune and a 48-hour wait. With the PUK you can create a new PIN',
            ],
            doNow: [
                'Check the paper receipt issued by your Comune',
                'Check the covering letter received by post',
            ],
            dontDo: [
                'Do not try random codes (the PIN locks after 3 attempts)',
                'Do not throw away the Comune receipt',
            ],
            whatToPrepare: [
                'The physical Electronic Identity Card',
                'Smartphone with NFC',
                'Email address or mobile phone number provided when you applied',
            ],
            commonErrors: [
                'Confusing the PIN (for access) with the PUK (to unlock the PIN)',
                'Not knowing that the codes are split into two parts delivered at different times',
            ],
            askHelpWhen: [
                'If you cannot recover the codes through the app',
                'If the card is permanently blocked',
            ],
            whoCanHelp: ['Comune Anagrafe office', 'CIE portal support'],
            checklist: [
                'Comune receipt checked',
                'Postal letter checked',
                'CieID app installed',
                'Recovery function tried',
                'Comune appointment booked (if nothing works)',
            ],
            sources: [
                {
                    title: 'PIN and PUK — Electronic Identity Card (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Information on the codes',
                },
                {
                    title: 'CieID App Manual (in Italian)',
                    organization: 'Istituto Poligrafico e Zecca dello Stato',
                    usedFor: 'App recovery instructions',
                },
            ],
            faqs: [
                {
                    q: '“CIE: lost PIN and PUK codes”: when do you need it?',
                    a: 'When you have lost the sheets you received when applying for or collecting your CIE.',
                },
                {
                    q: '“CIE: lost PIN and PUK codes”: what is the most common mistake to avoid?',
                    a: 'Confusing the PIN (for access) with the PUK (to unlock the PIN).',
                },
                {
                    q: '“CIE: lost PIN and PUK codes”: who can I ask for help?',
                    a: 'You can contact your Comune’s Anagrafe office or CIE portal support, especially if you cannot recover the codes through the app.',
                },
                {
                    q: '“CIE: lost PIN and PUK codes”: what should I have ready?',
                    a: 'The physical Electronic Identity Card; a smartphone with NFC; and the email address or mobile phone number provided when you applied.',
                },
            ],
        },
        'passaporto-minori': {
            id: 'passaporto-minori',
            title: 'Passports for minors',
            seoTitle: 'Italian passports for minors: consent and documents',
            seoDescription:
                'How to apply for an Italian passport for a minor: both parents’ consent, fingerprint appointment from age 12, fees and photos.',
            audience: ['parents'],
            mainEntity: 'Polizia di Stato',
            summary:
                'All minors must have their own individual passport. Here is how to apply and why both parents’ consent matters.',
            prerequisites: [
                'Consent from both parents (signed before a public official or with a copy of the identity document)',
            ],
            steps: [
                'Book the appointment online in the minor’s name',
                'Prepare the consent form signed by the other parent (if they are not present)',
                'Take the minor to the Questura (mandatory for fingerprints from age 12 upwards)',
                'Hand in 2 compliant passport photos and the payment receipts (same amounts as for an adult)',
            ],
            dontDo: [
                'Do not assume that being listed on a parent’s passport is enough (this is no longer valid)',
                'If the other parent is not present, do not forget their signed original consent and a signed photocopy of their identity document',
            ],
            checklist: [
                'Signed consent form',
                '€42.70 pagoPA payment in the minor’s name',
                '€73.50 revenue stamp',
                'Recent passport photos of the minor',
            ],
            sources: [
                {
                    title: 'Passport for Minors (in Italian)',
                    organization: 'Polizia di Stato',
                    usedFor: 'Procedure for minors',
                },
            ],
            faqs: [
                {
                    q: '“Passports for minors”: what is the most common mistake to avoid?',
                    a: 'Assuming that being listed on a parent’s passport is enough (this is no longer valid).',
                },
                {
                    q: '“Passports for minors”: what should I have ready?',
                    a: 'Consent from both parents (signed before a public official or with a copy of the identity document).',
                },
                {
                    q: '“Passports for minors”: what is the first step?',
                    a: 'Book the appointment online in the minor’s name.',
                },
            ],
        },
        'spid-scelta-provider': {
            id: 'spid-scelta-provider',
            title: 'SPID: choosing an Identity Provider',
            seoTitle: 'How to choose a SPID Identity Provider',
            seoDescription:
                'Compare Italian SPID providers: free and paid options, annual fees from the second year and webcam or in-person verification.',
            audience: ['residents & citizens'],
            mainEntity: 'AgID',
            summary:
                'Not all SPID providers are the same. Here is how to choose the one that best suits your needs (free, paid, with webcam identification).',
            steps: [
                'Go to the official spid.gov.it website and compare the “Identity Providers”',
                'Check which ones are genuinely free: some providers, such as PosteID and Aruba, charge an annual fee from the second year',
                'Check the cost of webcam identification if you do not want to leave home',
                'Choose based on how easy the app is to use (read reviews in the app stores)',
            ],
            checklist: [
                'I checked whether I have a CIE for free online identification',
                'I checked whether there is a nearby office for in-person identification',
                'I compared the security levels offered (1, 2 and 3)',
            ],
            sources: [
                {
                    title: 'Choose your Identity Provider (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Provider comparison',
                },
            ],
            faqs: [
                {
                    q: '“SPID: choosing an Identity Provider”: what is the most common mistake to avoid?',
                    a: 'Choosing a provider with paid webcam identification without checking the free alternatives.',
                },
                {
                    q: '“SPID: choosing an Identity Provider”: what is the first step?',
                    a: 'Go to the official spid.gov.it website and compare the “Identity Providers”.',
                },
            ],
            commonErrors: [
                'Choosing a provider with paid webcam identification without checking the free alternatives.',
                'Registering with a phone number or email address you no longer control: this makes credential recovery difficult.',
                'Believing you need a new SPID for every service: one identity works for all public administrations.',
            ],
        },
        'it-wallet-documenti-digitali-app-io': {
            id: 'it-wallet-documenti-digitali-app-io',
            title: 'IT-Wallet on App IO: digital driving licence and health card',
            seoTitle: 'IT-Wallet on the IO app: driving licence and health card',
            seoDescription:
                'How to activate IT-Wallet in the IO app and show your digital driving licence, health card (TEAM) and Disability Card with legal validity.',
            audience: ['residents & citizens', 'workers'],
            mainEntity: 'Department for Digital Transformation',
            summary:
                'How to activate and use IT-Wallet in the IO app: driving licence, health card (TEAM) and Disability Card directly on your smartphone with legal validity for police checks and healthcare.',
            synthesis:
                'IT-Wallet is Italy’s public digital wallet built into the IO app (D.L. 19/2024). It lets you store the digital version of your driving licence and health card with full legal validity, verifiable offline via a dynamic QR code by law enforcement.',
            whenToDo:
                'When you want to keep your documents available on your smartphone with legal validity, or during police checks.',
            scenario:
                'You are driving and have left your wallet at home, or you need your health card at the doctor’s or pharmacy.',
            steps: [
                'Update the IO app from your smartphone’s official app store (iOS or Android)',
                'Sign in to the IO app using your SPID (level 2) or CIE credentials and set up biometric unlock',
                'Open the “Wallet” section of the app and select “Documents on IT-Wallet”',
                'Select the document to add: Driving Licence, Health Card / TEAM or Disability Card',
                'Confirm the request: the system checks the data with the Ministry of Infrastructure and Transport or Sogei',
                'During a police check, open the document in the IO app and show the dynamic cryptographic QR code for scanning',
            ],
            doNow: [
                'Check that your smartphone has a secure lock screen (PIN or biometrics)',
                'Open the IO app and check that it is enabled in the Wallet section',
            ],
            dontDo: [
                'Do not show screenshots: they have no legal value and are rejected by patrols',
                'Never share your SPID credentials or unlock code with strangers',
            ],
            whatToPrepare: [
                'SPID digital identity or Electronic Identity Card (CIE) with PIN/PUK',
                'Smartphone with an updated operating system and active camera/biometrics',
                'Driving licence number or Codice Fiscale',
            ],
            commonErrors: [
                'Believing that saving a photo of your driving licence in your phone gallery is enough',
                'Forgetting to enable biometrics (required to store the keys in the hardware security enclave)',
            ],
            askHelpWhen: [
                'If the document details do not match your physical driving licence',
                'If signing in to the IO app reports anomalies in your SPID/CIE profile',
            ],
            whoCanHelp: [
                'IO app in-app support (PagoPA S.p.A.)',
                'Motorizzazione Civile (for driving licence discrepancies)',
                'Agenzia delle Entrate / Sogei (for health card anomalies)',
            ],
            checklist: [
                'I updated the IO app to the latest version',
                'I signed in with SPID or CIE',
                'I uploaded my driving licence to the digital wallet',
                'I uploaded my health card / TEAM',
            ],
            sources: [
                {
                    title: 'Department for Digital Transformation — IT-Wallet on the IO App (in Italian)',
                    organization: 'Presidency of the Council of Ministers',
                    usedFor: 'IT-Wallet legislation and legal validity',
                },
                {
                    title: 'IO App — Wallet and Digital Documents (in Italian)',
                    organization: 'PagoPA S.p.A.',
                    usedFor: 'Activation guide and technical requirements',
                },
            ],
            faqs: [
                {
                    q: '“IT-Wallet on App IO: digital driving licence and health card”: when do you need it?',
                    a: 'When you want to keep your documents available on your smartphone with legal validity, or during police checks.',
                },
                {
                    q: '“IT-Wallet on App IO: digital driving licence and health card”: what is the most common mistake to avoid?',
                    a: 'Believing that saving a photo of your driving licence in your phone gallery is enough.',
                },
                {
                    q: '“IT-Wallet on App IO: digital driving licence and health card”: who can I ask for help?',
                    a: 'You can contact IO app in-app support (PagoPA S.p.A.), the Motorizzazione Civile for driving licence discrepancies, or Agenzia delle Entrate / Sogei for health card anomalies, especially if the document details do not match your physical driving licence.',
                },
                {
                    q: '“IT-Wallet on App IO: digital driving licence and health card”: what should I have ready?',
                    a: 'SPID digital identity or Electronic Identity Card (CIE) with PIN/PUK; a smartphone with an updated operating system and active camera/biometrics; and your driving licence number or Codice Fiscale.',
                },
            ],
        },
        'cambio-residenza-online': {
            id: 'cambio-residenza-online',
            title: 'Online change of residence (ANPR)',
            seoTitle: 'Online change of residence in Italy via ANPR',
            seoDescription:
                'How to file an online change of residence between or within Italian municipalities via ANPR using SPID, CIE or CNS, within the 20-day legal window.',
            audience: ['residents & citizens'],
            mainEntity: 'Ministry of the Interior',
            synthesis: 'Online declaration submitted through the ANPR portal without visiting the municipal counter.',
            whenToDo: 'Whenever you move permanently to a new home.',
            scenario: 'You have moved house and need to update your official residence for public and health services.',
            summary:
                'How to transfer your registered residence from one Italian Comune (municipality) to another or change address within the same municipality online.',
            whatToPrepare: [
                'SPID (Italy’s Public Digital Identity System), CIE (Electronic Identity Card) or CNS (National Services Card) credentials',
                'Cadastral details of the property or rental contract registration details',
                'Identity documents of every household member moving to the address',
            ],
            steps: [
                'Log in to the ANPR (National Resident Population Register) portal using SPID, CIE or CNS',
                'Select “Change of Residence” (“Cambio di Residenza”)',
                'Fill in the details of your new home and household members',
                'Submit the declaration',
            ],
            doNow: [
                'Log in to the ANPR portal using SPID, CIE or CNS',
                'Start your change-of-residence application',
            ],
            commonErrors: [
                'Entering the wrong occupancy title for the property',
                'Omitting household members who live together at the new address',
                'Missing the municipal inspector’s home visit for residence verification',
            ],
            dontDo: [
                'Do not make false declarations (criminal liability applies under Italian law)',
                'Do not forget to attach the tenancy agreement or property ownership deed when required',
                'Do not wait more than 20 days after moving into the new property',
            ],
            askHelpWhen: [
                'If the portal returns errors on existing civil-registry records',
                'If you do not receive confirmation that the procedure has started within a few days',
            ],
            whoCanHelp: ['Municipal Anagrafe (registry office)', 'ANPR technical support'],
            checklist: [
                'Logged in to the ANPR portal',
                'Family members’ details entered accurately',
                'Property occupancy title specified',
                'Declaration submitted successfully',
                'Submission receipt downloaded',
            ],
            faqs: [
                {
                    q: '“Online change of residence (ANPR)”: when do you need it?',
                    a: 'Whenever you move permanently into a new home in Italy.',
                },
                {
                    q: '“Online change of residence (ANPR)”: what is the most common mistake to avoid?',
                    a: 'Entering the wrong occupancy title for the property.',
                },
                {
                    q: '“Online change of residence (ANPR)”: who can I ask for help?',
                    a: 'You can contact the municipal Anagrafe office or ANPR technical support, especially if the portal flags errors in your existing records.',
                },
                {
                    q: '“Online change of residence (ANPR)”: what should I have ready?',
                    a: 'SPID, CIE or CNS credentials; cadastral property details or registered lease details; and identity documents for everyone moving.',
                },
            ],
            sources: [
                {
                    title: 'National Resident Population Register — ANPR (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Online change-of-residence procedure',
                },
                {
                    title: 'Change of residence guidelines (in Italian)',
                    organization: 'PagoPA / ANPR',
                    usedFor: 'Step-by-step online instructions',
                },
            ],
            newcomersNote:
                'On ANPR, the active portal domain is anagrafenazionale.interno.it under “Area cittadino” → “Cambio di residenza”. Initial municipal registration upon first arrival from abroad in Italy normally takes place at your Comune’s Anagrafe desk rather than online; non-EU citizens must hold a valid Permesso di soggiorno or renewal receipt.',
        },
        'certificati-anagrafici-online': {
            id: 'certificati-anagrafici-online',
            title: 'Online civil-registry certificates',
            seoTitle: 'Download free municipal certificates online in Italy (ANPR)',
            seoDescription:
                'Download official Italian residence, birth and household status certificates free of charge from ANPR with QR verification.',
            audience: ['residents & citizens'],
            mainEntity: 'Ministry of the Interior',
            synthesis: 'Instant download of digital certificates from the ANPR portal, with stamp-duty exemptions for specific uses.',
            whenToDo: 'When a bank, employer or public office asks you for an official certificate.',
            scenario: 'You urgently need a household status or residence certificate and do not want to queue at your Comune.',
            summary:
                'How to download official civil-registry certificates (birth, residence, household composition) free of charge and with full legal validity.',
            whatToPrepare: [
                'Digital access credentials (SPID or CIE)',
                'Knowledge of the purpose for which the certificate is needed (e.g. mortgage, sports club, inheritance)',
            ],
            steps: [
                'Log in to ANPR with SPID or CIE',
                'Choose “Request a certificate” (“Richiedi un certificato”)',
                'Select the certificate type and its stated use (purpose of the request)',
                'Download the PDF containing the official QR verification code',
            ],
            doNow: [
                'Log in to ANPR with SPID or CIE',
                'Select the certificate you need',
            ],
            commonErrors: [
                'Choosing the wrong stamp-duty exemption reason',
                'Trying to download certificates for individuals outside your household (restrictions apply)',
            ],
            dontDo: [
                'Do not pay commercial websites offering certificates (they are free on ANPR)',
                'Do not print the certificate if the receiving body requires the original digital PDF',
            ],
            askHelpWhen: [
                'If any personal details shown on the certificate are wrong',
                'If the certificate you need is not among those available online',
            ],
            whoCanHelp: ['Municipal Anagrafe office', 'ANPR portal support'],
            checklist: [
                'Logged in to the ANPR portal',
                'Certificate type selected',
                'Exemption or stamp-duty reason indicated',
                'Preview checked for accuracy',
                'PDF file saved',
            ],
            faqs: [
                {
                    q: '“Online civil-registry certificates”: when do you need them?',
                    a: 'When a bank, employer or public body asks you for an official municipal certificate.',
                },
                {
                    q: '“Online civil-registry certificates”: what is the most common mistake to avoid?',
                    a: 'Selecting the wrong stamp-duty exemption reason.',
                },
                {
                    q: '“Online civil-registry certificates”: who can I ask for help?',
                    a: 'You can contact your municipal Anagrafe office or ANPR support, especially if your data on the certificate appears incorrect.',
                },
                {
                    q: '“Online civil-registry certificates”: what should I have ready?',
                    a: 'Digital login credentials (SPID or CIE) and the specific purpose for the certificate (such as mortgage, sport or succession).',
                },
            ],
            sources: [
                {
                    title: 'ANPR Citizen Services (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Issuing official online civil-registry certificates',
                },
                {
                    title: 'Simplification Decree — Gazzetta Ufficiale (in Italian)',
                    organization: 'Gazzetta Ufficiale',
                    usedFor: 'Statutory framework for digital certificates',
                },
            ],
            newcomersNote:
                'Under Italian law, public bodies (such as schools, INPS or police desks) must accept your signed self-declaration (autocertificazione) rather than asking you for paid certificates; banks, landlords and private companies can ask for a formal ANPR certificate. You must already have registered municipal residence (residenza) in Italy to access ANPR certificates.',
        },
        'codice-fiscale-richiesta': {
            id: 'codice-fiscale-richiesta',
            title: 'Codice Fiscale: certificate and duplicate card',
            seoTitle: 'How to get a duplicate Italian Codice Fiscale or certificate',
            seoDescription:
                'How to download an official Codice Fiscale attribution certificate or request a replacement card online via the Italian Revenue Agency.',
            audience: ['residents & citizens'],
            mainEntity: 'Agenzia delle Entrate (Italian Revenue Agency)',
            synthesis: 'Online request via the Agenzia delle Entrate website for a certificate or replacement card.',
            whenToDo: 'If you have lost your card or need an official tax-code attribution certificate.',
            scenario: 'You have lost your Tessera Sanitaria / Codice Fiscale or need an official agency certificate for a notarial deed.',
            summary:
                'How to obtain an official Codice Fiscale (Italian tax identification code) attribution certificate or request a replacement for a lost card.',
            whatToPrepare: [
                'SPID, CIE or CNS to log in',
                'Exact personal and birth details',
            ],
            steps: [
                'Log in to the reserved area of Agenzia delle Entrate (Italian Revenue Agency)',
                'Search for “Duplicate Tessera Sanitaria or Codice Fiscale card” (“Duplicato della Tessera Sanitaria o del tesserino di codice fiscale”)',
                'Enter the required details and reason (loss or theft)',
                'Download the PDF certificate for immediate use',
            ],
            doNow: [
                'Log in to the Agenzia delle Entrate reserved area',
                'Submit your duplicate request',
            ],
            commonErrors: [
                'Confusing the Codice Fiscale with the Tessera Sanitaria (the health card contains your tax code)',
                'Failing to update your registered residence (physical duplicate cards are posted to your registered address)',
            ],
            dontDo: [
                'Do not use unofficial online generators for legal documents (they carry no legal validity)',
                'Do not apply for a second code if you already have one (a Codice Fiscale is unique for life)',
            ],
            askHelpWhen: [
                'In cases of “omocodia” (where two people share personal details generating the same base code)',
                'If the online portal does not recognise your personal details',
            ],
            whoCanHelp: ['Agenzia delle Entrate local offices', 'Agenzia delle Entrate Contact Centre'],
            checklist: [
                'Logged in to the Agenzia delle Entrate reserved area',
                'Duplicate service selected',
                'Attribution certificate downloaded',
                'Physical card re-issue requested (if needed)',
            ],
            faqs: [
                {
                    q: '“Codice Fiscale: certificate and duplicate card”: when do you need it?',
                    a: 'If you lose your physical card or need an official tax-code attribution certificate.',
                },
                {
                    q: '“Codice Fiscale: certificate and duplicate card”: what is the most common mistake to avoid?',
                    a: 'Confusing the Codice Fiscale with the Tessera Sanitaria (the health card carries your tax code on the front).',
                },
                {
                    q: '“Codice Fiscale: certificate and duplicate card”: who can I ask for help?',
                    a: 'You can contact a local Agenzia delle Entrate office or its call centre, particularly in case of omocodia (duplicate generated codes).',
                },
                {
                    q: '“Codice Fiscale: certificate and duplicate card”: what should I have ready?',
                    a: 'SPID, CIE or CNS for online login and your exact personal details.',
                },
            ],
            sources: [
                {
                    title: 'Codice Fiscale — Online Services (in Italian)',
                    organization: 'Agenzia delle Entrate (Italian Revenue Agency)',
                    usedFor: 'Official procedure for duplicates and tax-code attribution',
                },
                {
                    title: 'Verify a Codice Fiscale (in Italian)',
                    organization: 'Agenzia delle Entrate (Italian Revenue Agency)',
                    usedFor: 'Checking tax-code validity',
                },
            ],
        },
        'tessera-sanitaria-europea': {
            id: 'tessera-sanitaria-europea',
            title: 'European Health Insurance Card (EHIC / TEAM)',
            seoTitle: 'Italy’s European Health Insurance Card (TEAM / EHIC) explained',
            seoDescription:
                'How the TEAM (European Health Insurance Card) on the back of your Italian Tessera Sanitaria covers urgent medical care across the EU, Switzerland, Norway, Iceland and Liechtenstein.',
            audience: ['residents & citizens'],
            mainEntity: 'Ministry of Health',
            synthesis: 'The TEAM (EHIC) is printed on the back of the Italian Tessera Sanitaria and guarantees urgent medical care in the EU.',
            whenToDo: 'Before travelling to an EU country, Switzerland, Norway, Iceland or Liechtenstein.',
            scenario: 'You are heading to Spain on holiday and want to be certain you can receive medical care if needed.',
            summary:
                'How the TEAM (Tessera Europea di Assicurazione Malattia, EHIC) works for receiving public healthcare when travelling elsewhere in Europe.',
            whatToPrepare: [
                'Valid Tessera Sanitaria (Italian Health Insurance Card)',
                'Valid identity document',
            ],
            steps: [
                'Check the reverse side of your Italian Tessera Sanitaria',
                'Verify the expiry date (if expired, it is not valid as an EHIC)',
                'If it is about to expire, request a renewal or a temporary replacement certificate',
            ],
            doNow: [
                'Check the reverse side of your Tessera Sanitaria',
                'Check the expiry date',
            ],
            commonErrors: [
                'Leaving the physical card at home assuming a photo on your phone is sufficient',
                'Assuming the TEAM covers everything (it covers necessary and urgent public treatment on the same terms as local residents)',
            ],
            dontDo: [
                'Do not travel without the physical card',
                'Do not assume it covers private healthcare or medical repatriation (you need travel insurance for that)',
                'Do not rely on it if you move abroad permanently (form S1 is required instead)',
            ],
            askHelpWhen: [
                'If you lose your card while abroad (request a provisional replacement certificate from your Italian ASL)',
                'If public healthcare is refused despite showing a valid card',
            ],
            whoCanHelp: ['Your local ASL (health authority)', 'Ministry of Health'],
            checklist: [
                'Back of the card checked',
                'Expiry date valid for the entire trip',
                'Card packed in your wallet or hand luggage',
            ],
            faqs: [
                {
                    q: '“European Health Insurance Card (TEAM)”: when do you need it?',
                    a: 'Before travelling to an EU country, Switzerland, Norway, Iceland or Liechtenstein.',
                },
                {
                    q: '“European Health Insurance Card (TEAM)”: what is the most common mistake to avoid?',
                    a: 'Leaving the card at home assuming a photo on your phone will be accepted.',
                },
                {
                    q: '“European Health Insurance Card (TEAM)”: who can I ask for help?',
                    a: 'You can contact your local ASL or the Ministry of Health, especially if you lose your card abroad and need a replacement certificate.',
                },
                {
                    q: '“European Health Insurance Card (TEAM)”: what should I have ready?',
                    a: 'A valid Tessera Sanitaria and an identity document.',
                },
            ],
            sources: [
                {
                    title: 'Healthcare abroad — Ministry of Health (in Italian)',
                    organization: 'Ministry of Health',
                    usedFor: 'Details of TEAM / EHIC coverage',
                },
                {
                    title: 'European Health Insurance Card (in Italian)',
                    organization: 'European Commission',
                    usedFor: 'European healthcare coordination rules',
                },
            ],
            newcomersNote:
                'Foreign nationals enrolled in Italy’s National Health Service (SSN) receive a Tessera Sanitaria whose validity normally matches their Permesso di soggiorno. Always check the blue European side before short trips outside Italy; note that full TEAM reciprocal coverage for non-EU nationals can depend on specific EU coordination rules.',
        },
        'spid-recupero-credenziali': {
            id: 'spid-recupero-credenziali',
            title: 'SPID: credential recovery',
            seoTitle: 'Recovering SPID credentials and resetting your password',
            seoDescription:
                'Step-by-step procedure to reset a forgotten SPID password or recover your username directly through your Italian Identity Provider.',
            audience: ['residents & citizens'],
            mainEntity: 'AgID (Agency for Digital Italy)',
            synthesis: 'Using the “Forgotten password” recovery flow on your SPID Identity Provider’s website.',
            whenToDo: 'When you can no longer remember your login details or your provider’s app does not recognise you.',
            scenario: 'You need to log in to INPS, but you have forgotten your SPID password (e.g. PosteID, Aruba, Sielte).',
            summary:
                'Procedure to reset your password or recover the username of your SPID account.',
            whatToPrepare: [
                'Codice Fiscale',
                'Access to the email address used for SPID registration',
                'Mobile phone linked to your SPID to receive SMS or OTP codes',
            ],
            steps: [
                'Go to your SPID provider’s login page',
                'Click “Recover username” (“Recupera username”) or “Forgotten password” (“Password dimenticata”)',
                'Enter your Codice Fiscale and registered email address',
                'Follow the link sent to your email to set a new password',
            ],
            doNow: [
                'Go to your SPID provider’s login page',
                'Select credential recovery',
            ],
            commonErrors: [
                'No longer having access to the old email address registered with SPID',
                'Having changed your mobile number without updating it in your SPID profile',
            ],
            dontDo: [
                'Do not create a new SPID with another provider without first trying credential recovery',
                'Do not enter the wrong password repeatedly (risk of temporary account lock)',
                'Do not share recovery OTP codes with anyone',
            ],
            askHelpWhen: [
                'If you no longer have access to either your registered email or your phone (you must contact your provider’s customer support)',
                'If you suspect someone has changed your password without authorisation',
            ],
            whoCanHelp: ['Customer support of your SPID Provider (e.g. Poste, Aruba, Lepida)'],
            checklist: [
                'Provider identified',
                'Recovery email received',
                'New strong password set',
                'Test login completed',
            ],
            faqs: [
                {
                    q: '“SPID: credential recovery”: when do you need it?',
                    a: 'When you have forgotten your login details or your provider’s app does not recognise you.',
                },
                {
                    q: '“SPID: credential recovery”: what is the most common mistake to avoid?',
                    a: 'Losing access to the email address originally linked to your SPID account.',
                },
                {
                    q: '“SPID: credential recovery”: who can I ask for help?',
                    a: 'Contact customer support at your SPID provider (such as Poste, Aruba or Lepida), especially if you have lost access to both email and phone.',
                },
                {
                    q: '“SPID: credential recovery”: what should I have ready?',
                    a: 'Your Codice Fiscale, access to your registration email and the phone linked to SPID for OTP/SMS codes.',
                },
            ],
            sources: [
                {
                    title: 'SPID Help & FAQs (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Official FAQs on recovering SPID credentials',
                },
                {
                    title: 'Official SPID Portal (in Italian)',
                    organization: 'Italian Government',
                    usedFor: 'Identity Provider contact directory',
                },
            ],
        },
        'pec-guida-pratica': {
            id: 'pec-guida-pratica',
            title: 'PEC: when certified email is genuinely useful',
            seoTitle: 'PEC in Italy: certified email explained and when you need it',
            seoDescription:
                'How PEC (Posta Elettronica Certificata) works in Italy, when private individuals need it, typical costs (€5–10/year) and how to register your digital domicile on INAD.',
            audience: ['residents & citizens', 'workers'],
            mainEntity: 'AgID (Agency for Digital Italy)',
            synthesis: 'PEC (certified email) carries the exact same legal value as a registered letter with acknowledgement of receipt.',
            whenToDo: 'To cancel contracts, send formal notices to public bodies, apply for public competitions or handle disputes.',
            scenario: 'You need to send a lease termination or formal complaint to a supplier without queuing at the post office for registered mail.',
            summary:
                'What PEC (Posta Elettronica Certificata, certified email) is and why it is useful for residents and citizens even when not legally mandatory.',
            whatToPrepare: [
                'Identity document for activation',
                'Codice Fiscale',
                'Payment card or PayPal for subscription fees',
            ],
            steps: [
                'Assess whether you need a PEC address (typical cost around €5–10/year)',
                'Choose an accredited PEC provider',
                'Activate your address (e.g. name.surname@pec.it)',
                'Register your address on INAD (Italy’s National Index of Digital Domiciles)',
            ],
            doNow: [
                'Choose an accredited PEC provider',
                'Activate your PEC email address',
            ],
            commonErrors: [
                'Letting your PEC inbox fill up completely (if the mailbox is full, messages cannot be delivered)',
                'Assuming PEC stays free forever (nearly all providers charge an annual subscription)',
                'Not realising that a standard email sent to a PEC address lacks registered-post legal status',
            ],
            dontDo: [
                'Do not use PEC for everyday personal emails',
                'Do not forget to check your PEC inbox regularly (official legal notices arrive there)',
                'Do not reply to a PEC message from a standard email address (that loses legal proof of delivery)',
            ],
            askHelpWhen: [
                'If you do not receive the delivery receipt (ricevuta di consegna)',
                'If the recipient denies receiving the message despite your official delivery receipt',
            ],
            whoCanHelp: ['Your PEC service provider', 'AgID (for general statutory rules)'],
            checklist: [
                'PEC mailbox activated',
                'Password stored securely',
                'INAD updated with your PEC address',
                'Notifications to ordinary email enabled',
            ],
            faqs: [
                {
                    q: '“PEC: when certified email is genuinely useful”: when is it needed?',
                    a: 'To cancel contracts, send formal communications to the public administration, apply for public competitions or handle disputes.',
                },
                {
                    q: '“PEC: when certified email is genuinely useful”: what is the most common mistake to avoid?',
                    a: 'Allowing your PEC mailbox to reach capacity—once full, incoming certified messages bounce.',
                },
                {
                    q: '“PEC: when certified email is genuinely useful”: who can I ask for help?',
                    a: 'Contact your PEC service provider or consult AgID rules, particularly if a delivery receipt fails to arrive.',
                },
                {
                    q: '“PEC: when certified email is genuinely useful”: what should I have ready?',
                    a: 'An identity document for activation, your Codice Fiscale and a payment card or PayPal account.',
                },
            ],
            sources: [
                {
                    title: 'Posta Elettronica Certificata — AgID (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Official PEC definition and statutory rules',
                },
                {
                    title: 'National Index of Digital Domiciles — INAD (in Italian)',
                    organization: 'Department for Digital Transformation',
                    usedFor: 'Registering your personal digital domicile',
                },
            ],
            newcomersNote:
                'When terminating a lease, gym membership or utility contract in Italy, a PEC email sent to the provider’s PEC address replaces an expensive registered letter (raccomandata A/R). Keep both the acceptance receipt (ricevuta di accettazione) and the delivery receipt (ricevuta di avvenuta consegna). Note that registering on INAD means public offices can serve official legal notices to your PEC electronically, so only add your PEC to INAD if you check it regularly.',
        },
        'firma-digitale-guida': {
            id: 'firma-digitale-guida',
            title: 'Digital signature: what it is and when to use it',
            seoTitle: 'Italian Digital Signature (Firma Digitale): CAdES vs PAdES guide',
            seoDescription:
                'How Qualified Electronic Signatures (Firma Digitale) work in Italy: remote vs smart-card signing, CAdES (.p7m) vs PAdES (.pdf) and 3-year certificate renewals.',
            audience: ['residents & citizens', 'workers'],
            mainEntity: 'AgID (Agency for Digital Italy)',
            synthesis: 'A tool giving legal validity to electronic documents, equivalent to a handwritten signature.',
            whenToDo: 'To sign contracts, company accounts, official statements or digital notarial deeds.',
            scenario: 'You need to sign an employment contract or bank form without a printer and want to sign digitally.',
            summary:
                'Guide to using a Qualified Electronic Signature (Firma Digitale) to sign PDF documents with full legal force.',
            whatToPrepare: [
                'Identity document for initial verification',
                'Smartphone for remote signing or a computer for a Smart Card reader',
                'Internet connection',
            ],
            steps: [
                'Check whether you already hold a digital signature (often bundled with a CNS or professional accounts)',
                'Choose between Smart Card, USB Token or Remote Signature (via smartphone)',
                'Purchase the service from an accredited qualified trust service provider',
                'Use official signing software (e.g. ArubaSign, FirmoConCIE) to apply the signature',
            ],
            doNow: [
                'Choose a digital-signature provider',
                'Purchase a signing kit or remote signature service',
            ],
            commonErrors: [
                'Letting signing certificates expire (they must be renewed every 3 years)',
                'Choosing the wrong signature format (CAdES vs PAdES)',
                'Forgetting your unlock PIN/PUK',
            ],
            dontDo: [
                'Do not confuse a digital signature with a scanned handwritten signature (a scan does not have the same legal force)',
                'Do not share your digital-signature PIN with anyone',
                'Do not sign files in formats other than PDF or P7M if explicitly specified by the receiving body',
            ],
            askHelpWhen: [
                'If you see an “Invalid certificate” (“Certificato non valido”) error',
                'If the signing software does not detect your smart-card reader',
            ],
            whoCanHelp: ['Your digital-signature provider', 'AgID (accredited certifiers directory)'],
            checklist: [
                'Signing kit received or mobile app configured',
                'Signing software installed',
                'Document loaded into the software',
                'PIN entered accurately',
                'Signed file saved and verified',
            ],
            faqs: [
                {
                    q: '“Digital signature: what it is and when to use it”: when do you need it?',
                    a: 'To sign employment contracts, company accounts, official declarations or digital notarial deeds.',
                },
                {
                    q: '“Digital signature: what it is and when to use it”: what is the most common mistake to avoid?',
                    a: 'Allowing your signing certificates to expire—they must be renewed every 3 years.',
                },
                {
                    q: '“Digital signature: what it is and when to use it”: who can I ask for help?',
                    a: 'Contact your digital-signature provider or check AgID’s directory of qualified certifiers if you see an “Invalid certificate” error.',
                },
                {
                    q: '“Digital signature: what it is and when to use it”: what should I have ready?',
                    a: 'An identity document for identity verification, a smartphone (for remote signing) or PC (for Smart Card) and an internet connection.',
                },
            ],
            sources: [
                {
                    title: 'Electronic Signatures — AgID (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Signature types and legal validity',
                },
                {
                    title: 'Directory of Qualified Trust Service Providers (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Selecting an accredited Italian provider',
                },
            ],
            newcomersNote:
                'Public offices in Italy frequently specify either PAdES (keeps the `.pdf` extension) or CAdES (wraps the document in a `.p7m` envelope—note that you need a verification reader or the Poste/Aruba verifier to open `.p7m` files). For individuals holding a CIE, the Ministry of the Interior also offers the official CieSign app (`cartaidentita.interno.gov.it`), which creates an advanced electronic signature (FEA) free of charge for dealings with public bodies and many private contracts.',
        },
        'documento-smarrito-rubato': {
            id: 'documento-smarrito-rubato',
            title: 'Lost or stolen identity document',
            seoTitle: 'Lost or stolen ID, passport or driving licence in Italy',
            seoDescription:
                'What to do immediately in Italy if your identity card, passport or driving licence is lost or stolen: police report, replacement copies and card cancellation.',
            audience: ['residents & citizens'],
            mainEntity: 'Carabinieri / Polizia di Stato',
            summary:
                'Immediate steps to take in Italy if your identity card, passport or driving licence is lost or stolen.',
            steps: [
                'File an immediate police report at the nearest Polizia di Stato or Carabinieri station',
                'Ask for an official copy of the report (essential to apply for a replacement)',
                'For your Identity Card: go to your Comune with the police report and 3 photos',
                'For your Driving Licence: the report acts as a provisional driving permit if the police authority can issue the duplicate',
            ],
            doNow: [
                'Visit a Carabinieri station or Polizia di Stato commissariato to file the report',
                'Block payment cards if they were inside the same wallet',
            ],
            commonErrors: [
                'Delaying the police report: in case of identity theft, the report date protects you legally.',
                'Forgetting to block payment cards, SIM cards and digital logins kept in the same wallet or phone.',
                'Continuing to use a document you later find after reporting it lost: it has been cancelled and must be handed back.',
            ],
            checklist: [
                'Police report filed',
                'Copy of report obtained',
                'Appointment booked at Comune or Questura for replacement',
            ],
            faqs: [
                {
                    q: '“Lost or stolen identity document”: what is the most common mistake to avoid?',
                    a: 'Delaying the police report: in case of identity theft, the report timestamp protects you legally.',
                },
                {
                    q: '“Lost or stolen identity document”: what is the very first step?',
                    a: 'File a report immediately at the nearest Polizia di Stato or Carabinieri station.',
                },
            ],
            sources: [
                {
                    title: 'Reporting lost items — Carabinieri (in Italian)',
                    organization: 'Arma dei Carabinieri',
                    usedFor: 'Official guidance on filing a loss or theft report',
                },
            ],
            newcomersNote:
                'Two important practical updates from Italian authorities: (1) to issue a new Electronic Identity Card (CIE), municipalities now require only 1 recent ICAO passport photograph (3 photos applied to legacy paper ID cards); (2) when reporting a lost or stolen driving licence within 48 hours at Polizia or Carabinieri, bring a valid ID and 2 recent passport photos so officers can issue a 90-day provisional driving permit (permesso provvisorio di guida) and handle the duplicate application.',
        },
        'codice-fiscale-stranieri': {
            id: 'codice-fiscale-stranieri',
            title: 'Codice Fiscale for foreign citizens',
            seoTitle: 'How to get an Italian Codice Fiscale as a foreign citizen',
            seoDescription:
                'How foreign nationals moving to Italy or applying from abroad obtain an official Codice Fiscale using Form AA4/8 via SUI, Agenzia delle Entrate or an Italian Consulate.',
            audience: ['foreign citizens'],
            mainEntity: 'Agenzia delle Entrate (Italian Revenue Agency)',
            summary:
                'How to obtain an official Codice Fiscale (Italian tax identification code) if you are a foreign citizen who has just arrived in Italy or lives abroad.',
            whatToPrepare: [
                'Valid passport with entry visa (where required)',
                'Permesso di soggiorno (residence permit) or postal application receipt',
                'Completed Form AA4/8',
            ],
            steps: [
                'If you hold an entry visa for work or family reasons, your Codice Fiscale is often assigned directly by the Sportello Unico per l’Immigrazione (unified immigration desk)',
                'If you are already lawfully in Italy, visit an Agenzia delle Entrate (Italian Revenue Agency) office with your passport or Permesso di soggiorno',
                'Complete Form AA4/8',
                'If you are abroad, apply through the competent Italian Consulate for your place of residence',
            ],
            commonErrors: [
                'Using a tax code generated by unofficial online calculators: only the code issued by Agenzia delle Entrate is legally valid.',
                'Holding two different tax codes due to name transcription mismatches: you must request immediate consolidation.',
                'Failing to update your personal or residential address records, causing issues with your Tessera Sanitaria, contracts and tax refunds.',
            ],
            checklist: [
                'If you hold a work or family visa, your Codice Fiscale is often assigned by the Sportello Unico per l’Immigrazione',
                'If you are already lawfully in Italy, go to an Agenzia delle Entrate office with your passport or Permesso di soggiorno',
                'Fill in Form AA4/8',
                'If you are abroad, request it from your competent Italian Consulate',
            ],
            faqs: [
                {
                    q: '“Codice Fiscale for foreign citizens”: what is the most common mistake to avoid?',
                    a: 'Relying on a tax code generated by unofficial websites: only the code issued by Agenzia delle Entrate is valid.',
                },
                {
                    q: '“Codice Fiscale for foreign citizens”: what should I have ready?',
                    a: 'A valid passport with entry visa where applicable, Permesso di soggiorno or application receipt, and a completed Form AA4/8.',
                },
                {
                    q: '“Codice Fiscale for foreign citizens”: what is the first step?',
                    a: 'If you are entering Italy on a work or family visa, check whether the Sportello Unico per l’Immigrazione has already assigned your Codice Fiscale.',
                },
            ],
            sources: [
                {
                    title: 'Codice Fiscale for foreign citizens (in Italian)',
                    organization: 'Agenzia delle Entrate (Italian Revenue Agency)',
                    usedFor: 'Official procedure for foreign nationals',
                },
            ],
            newcomersNote:
                'The Codice Fiscale is completely free and is required for almost everything in Italy: signing a rental lease, opening an Italian bank account, getting a SIM card or registering for utilities. Double-check that your first name, middle names and surname on Form AA4/8 match your passport character-for-character so your tax code aligns with municipal Anagrafe and health records later.',
        },
    },
}
