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
    relatedTemplateSlugs: [],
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
                'Do not go to the appointment for your child’s passport without the child and without the parental consents required by law',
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
                {
                    title: 'Passport — Polizia di Stato (in Italian)',
                    organization: 'Polizia di Stato',
                    usedFor: 'Procedure and requirements',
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
                'Who can use IT-Wallet in the IO app, how to activate it with your CIE and which digital documents you can add, from the driving licence to the health card.',
            audience: ['residents & citizens', 'workers'],
            mainEntity: 'Department for Digital Transformation',
            summary:
                'Since 4 December 2026 IT-Wallet in the IO app has been available to everyone: you activate it with an NFC smartphone and your CIE, and it holds your driving licence, health card, Disability Card, residence certificate and education records.',
            synthesis:
                'IT-Wallet is the public digital wallet in the IO app (art. 64-quater of the Digital Administration Code). Digital documents can be used in Italy in the same situations as physical ones; whoever checks them uses the public app “Valida Documenti”. Activation is voluntary.',
            whenToDo:
                'When you want the documents you show in person to be on your smartphone.',
            scenario:
                'You are driving and have left your wallet at home, or you need your health card at the pharmacy.',
            steps: [
                'Update the IO app from your phone’s official app store (iOS or Android).',
                'Sign in to the IO app with your CIE or SPID.',
                'Open the “Portafoglio” (Wallet) section and activate IT-Wallet: the first time you must prove you have a CIE, using an NFC smartphone.',
                'Add the documents you need: driving licence, health card (TEAM), European Disability Card, residence certificate, school and university records.',
                'Check that details and expiry dates are correct: they come from the authority that issues each document.',
                'When asked for a document, show it from the app: whoever checks it verifies it with “Valida Documenti”.',
            ],
            doNow: [
                'Check that your phone has NFC and a lock screen with PIN or fingerprint.',
                'Find your CIE and its PIN (if you do not have a CIE, apply at your Comune).',
            ],
            dontDo: [
                'Do not show screenshots: they are not valid digital documents.',
                'Never share sign-in codes and do not install apps from links received by SMS or email.',
            ],
            whatToPrepare: [
                'CIE with PIN and PUK',
                'NFC smartphone with an up-to-date operating system',
                'Up-to-date IO app',
            ],
            commonErrors: [
                'Believing that a photo of your driving licence in the phone gallery is enough.',
                'Using the digital licence abroad: it is valid in Italy, so take the physical one outside Italy.',
                'Waiting if you still use “Documents on IO”: the current version stays available until July 2027.',
            ],
            askHelpWhen: [
                'If the details of a digital document differ from the physical one',
                'If the IO app will not let you activate the wallet',
            ],
            whoCanHelp: [
                'IO app in-app support (PagoPA S.p.A.)',
                'Motorizzazione Civile (wrong driving licence details)',
                'ASL or Agenzia delle Entrate (wrong health card details)',
            ],
            checklist: [
                'I updated the IO app',
                'I have my CIE and PIN to hand',
                'I activated IT-Wallet',
                'I added my documents and checked the details',
            ],
            sources: [
                {
                    title: 'IT-Wallet — Getting started (in Italian)',
                    organization: 'Department for Digital Transformation',
                    usedFor: 'Requirements and available documents',
                },
                {
                    title: 'IT-Wallet on IO: the public digital wallet is available to everyone, 4 December 2026 (in Italian)',
                    organization: 'Department for Digital Transformation',
                    usedFor: 'Availability, validity of documents and timeline',
                },
            ],
            faqs: [
                {
                    q: 'Since when has IT-Wallet been available to everyone?',
                    a: 'Since 4 December 2026, after a gradual opening that started on 23 November. It covers citizens and residents in Italy who have a CIE.',
                },
                {
                    q: 'Can I activate it with SPID?',
                    a: 'You can sign in to the IO app with SPID, but to activate IT-Wallet you still have to prove you have a CIE and use an NFC smartphone.',
                },
                {
                    q: 'Does the digital licence replace the plastic card?',
                    a: 'In Italy, yes: you can use it in the same situations, also as identification. Abroad, carry the physical licence.',
                },
                {
                    q: 'Is IT-Wallet compulsory?',
                    a: 'No, activation is voluntary and physical documents remain valid.',
                },
                {
                    q: 'Can I already use it to log in to websites?',
                    a: 'The “Entra con IT-Wallet” button will appear progressively on the platforms of public and private organisations that join.',
                },
            ],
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
                'Log in to ANPR with SPID, CIE or CNS',
                'Choose “Request a certificate” (“Richiedi un certificato”) and state whether it is for you or for a member of your family',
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
                'If the certificate you need is not among those available online (some historical certificates must still be requested at the counter)',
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
            title: 'Replacement Codice Fiscale and health card',
            seoTitle: 'Lost Italian Codice Fiscale or health card: how to replace it',
            seoDescription: 'Lost your Tessera Sanitaria or Codice Fiscale card? How to get a free replacement online, by PEC, at the Revenue Agency or the ASL, and how to print a copy.',
            audience: ['residents & citizens'],
            mainEntity: 'Agenzia delle Entrate (Italian Revenue Agency)',
            synthesis: 'Your Codice Fiscale is printed on the Tessera Sanitaria (health card): if you lose it, ask for a health card reissue (with SPID, CIE or CNS, or by certified email, at an office or at the ASL). People not registered with the National Health Service receive the plain tax code card instead. The attribution certificate is a separate document.',
            whenToDo: 'Your card is lost, stolen, damaged or never arrived, or an office asks for the attribution certificate.',
            whereToDo: 'Revenue Agency reserved area or the Sistema TS portal; otherwise certified email (PEC), a Revenue Agency office by appointment or your ASL.',
            timeToComplete: 'A few minutes online; the new card arrives by post.',
            estimatedCosts: 'Free: the health card costs nothing and the attribution certificate has no fees',
            scenario: 'You have lost your health card, which carries your tax code, and need the code right away.',
            summary: 'Lost your health card? Ask for a free reissue from the Revenue Agency reserved area. Meanwhile you can print a copy.',
            whatToPrepare: [
                'SPID, CIE or CNS, if you have them',
                'The reason: theft or loss, technical replacement or non-delivery',
                'An up-to-date address in the tax registry: the card is sent there',
                'Without credentials: form AA4/8 filled in and signed, with a copy of your ID',
                'For theft or loss: a police report',
            ],
            steps: [
                'Need the code now? In the Revenue Agency reserved area you can view and print a copy of your valid health card (search “tessera” among the services), or use the Sistema TS portal. The printout is accepted for National Health Service care.',
                'If the card was lost or stolen, file a report with the authorities.',
                'Request a new card with the “Riemissione della Tessera Sanitaria” service: choose the reason and check the address. Only one online request per person is allowed each calendar year.',
                'Without SPID, CIE or CNS: send form AA4/8 with a copy of your ID by certified email (PEC) to a Revenue Agency office (no copy needed if you sign the form digitally), hand it in by appointment or go to your ASL.',
                'If an office requires the attribution certificate, request it from the reserved area under “Richiesta certificati” (digital copy and certified copy), or use form AA4/8 by PEC or at the counter.',
            ],
            doNow: [
                'Print the copy of your card from the reserved area',
                'Request a reissue of the health card',
            ],
            commonErrors: [
                'Mixing up the health card, the tax code card and the attribution certificate',
                'Asking for a replacement with an old address: the card goes to the one held by the tax registry',
                'With the chip card (TS-CNS): forgetting that a replacement deactivates the previous card',
            ],
            dontDo: [
                'Do not apply for a new Codice Fiscale if you already have one: it stays yours',
                'Do not treat a code calculated by private websites as official: only the one assigned by the Revenue Agency counts',
                'Do not pay websites or middlemen for a card that is free',
            ],
            ifYouHaveProblems: [
                'The card does not arrive: go to your ASL or a Revenue Agency office (by appointment) to check and ask for a replacement',
                'Wrong details on the card: residents contact their town hall (or use “Rettifica dati” on ANPR); others go to a Revenue Agency office',
                'You are about to travel and the new card has not arrived: ask your ASL for the replacement EHIC certificate',
            ],
            askHelpWhen: [
                'The online service does not recognise your details',
                'Your code is identical to another person’s (“omocodia”)',
            ],
            whoCanHelp: [
                'Local Revenue Agency offices, by appointment',
                'Your ASL (local health authority)',
            ],
            officialLinksV2: [
                {
                    label: 'Revenue Agency: tax code and health card (in Italian)',
                    useWhen: 'Card reissue, printable copy and form AA4/8',
                    beforeOpening: ['SPID, CIE or CNS for the reserved area'],
                },
                {
                    label: 'Replacement tax code card online (in Italian)',
                    useWhen: 'Only the plain tax code card, if you do not have a health card',
                    beforeOpening: ['Codice Fiscale', 'Details of your last tax return'],
                },
            ],
            checklist: [
                'Copy of the card printed, if you need it now',
                'Police report filed in case of theft or loss',
                'Tax registry address checked',
                'Reissue requested (online, PEC, office or ASL)',
                'Attribution certificate requested only if needed',
            ],
            faqs: [
                {
                    q: 'Do I have to pay for a replacement health card?',
                    a: 'No: the Tessera Sanitaria is free. The Codice Fiscale attribution certificate has no fees either.',
                },
                {
                    q: 'How can I print my Codice Fiscale if I lost the card?',
                    a: 'From the Revenue Agency reserved area or the Sistema TS portal you can view and print a copy of your valid health card.',
                },
                {
                    q: 'Can I request a replacement without SPID?',
                    a: 'Yes: with form AA4/8 by PEC or at a Revenue Agency office, or through your ASL. If you do not have a health card, the plain tax code card can also be requested online without registering, using details from your last tax return.',
                },
                {
                    q: 'My card has expired: is my tax code still valid?',
                    a: 'Yes: even an expired card certifies your tax code. Health services remain available with the prescription.',
                },
                {
                    q: 'How do I replace my child’s card?',
                    a: 'From the Revenue Agency reserved area, after being enabled to act for the child, or with form AA4/8 by PEC.',
                },
            ],
            sources: [
                {
                    title: 'Tax code, health card and VAT number (in Italian)',
                    organization: 'Agenzia delle Entrate (Italian Revenue Agency)',
                    usedFor: 'Reissue, printable copy and form AA4/8',
                },
                {
                    title: 'How to get the tax code attribution certificate (in Italian)',
                    organization: 'Agenzia delle Entrate (Italian Revenue Agency)',
                    usedFor: 'Certificate online, by PEC or at the counter',
                },
                {
                    title: 'Requesting a new card (in Italian)',
                    organization: 'Sistema Tessera Sanitaria',
                    usedFor: 'One online request per calendar year',
                },
                {
                    title: 'Health card guide (in Italian)',
                    organization: 'Agenzia delle Entrate (Italian Revenue Agency)',
                    usedFor: 'Police report, wrong details, expired card',
                },
            ],
        },
        'tessera-sanitaria-europea': {
            id: 'tessera-sanitaria-europea',
            title: 'European Health Insurance Card (EHIC / TEAM)',
            seoTitle: 'Italy’s EHIC (TEAM): how to use your health card abroad',
            seoDescription: 'Where the EHIC on the back of your Italian health card works, what it does not cover, what to do if it has expired and how to claim refunds.',
            audience: ['residents & citizens'],
            mainEntity: 'ASL (local health authority) and Sistema Tessera Sanitaria',
            synthesis: 'With the TEAM (EHIC) you receive public care that cannot wait until you go home, on the same terms as local residents. It is not travel insurance: it does not cover private clinics, repatriation or planned treatment, and in some countries you pay a co-payment or pay up front.',
            whenToDo: 'Before a temporary stay (holiday, study, work) in Europe.',
            whereToDo: 'The card arrives at home; the replacement certificate is requested from your ASL.',
            timeToComplete: 'A few minutes to check the expiry date.',
            estimatedCosts: 'The card is free; abroad you may have to pay non-refundable co-payments',
            scenario: 'You are going on holiday to Spain and want to be sure you can get treatment if needed.',
            summary: 'The EHIC is the back of your Italian health card, free: it covers necessary care in the EU, Switzerland, Norway, Iceland, Liechtenstein and the UK.',
            whatToPrepare: [
                'A valid physical health card (the EHIC is on the back)',
                'An identity document',
                'Travel insurance, if you have it, with its emergency number',
            ],
            steps: [
                'Turn your health card over: the back is the EHIC. Check that its expiry date covers the whole trip.',
                'If it has expired, been lost or not arrived yet, ask your ASL for the provisional replacement certificate: it gives the same rights. Request the new card too.',
                'Check the country: the card works in the 27 EU states, Iceland, Liechtenstein, Norway, Switzerland and the United Kingdom.',
                'If you need a doctor, go to a public or contracted provider, show the card and make sure it is recorded, so you are not charged the full cost.',
                'In Switzerland and France you usually pay and claim a refund, on the spot or from your ASL back home: keep receipts and medical reports. Co-payments are not refunded.',
            ],
            doNow: [
                'Check the expiry date on the back of your card',
                'If needed, ask your ASL for the replacement certificate',
            ],
            commonErrors: [
                'Travelling with a card that expires during the trip',
                'Assuming everything is free: you still pay co-payments and in some countries you pay up front',
                'Non-EU citizens: the EHIC is not accepted in Denmark, Iceland, Liechtenstein, Norway and Switzerland, with exceptions (refugees, family members of EU citizens)',
            ],
            dontDo: [
                'Do not travel with just a photo or the digital version: take the physical card or the replacement certificate',
                'Do not rely on the EHIC for private clinics, rescue, repatriation or planned treatment',
                'If you move abroad permanently the EHIC is not enough: ask your ASL about form S1 where applicable',
                'Do not pay websites that sell the EHIC: it is free',
            ],
            ifYouHaveProblems: [
                'Lost card abroad: ask your ASL for the provisional replacement certificate',
                'Chronic illness, dialysis, oxygen or chemotherapy: contact the facility abroad before you leave',
            ],
            askHelpWhen: [
                'You want to travel abroad to get treatment: you need prior authorisation from your ASL',
                'Your card is refused or you are charged amounts you do not understand: contact your ASL and keep all papers',
            ],
            whoCanHelp: [
                'Your ASL (healthcare abroad office)',
                'Public healthcare providers in the country you are visiting',
            ],
            officialLinksV2: [
                {
                    label: 'Your Europe: healthcare during temporary stays (Italian version)',
                    ente: 'European Union',
                    useWhen: 'What the EHIC covers during a temporary stay',
                    beforeOpening: [],
                },
            ],
            checklist: [
                'Expiry date on the back of the card later than your return',
                'Replacement certificate requested from the ASL, if needed',
                'Physical card in your wallet or hand luggage',
                'Destination country covered by the card',
                'Travel insurance considered for what the card does not cover',
            ],
            faqs: [
                {
                    q: 'Does the card work in Switzerland and the UK?',
                    a: 'Yes, the EHIC also works in Switzerland and the United Kingdom for necessary care. In Switzerland you usually pay first and claim a refund.',
                },
                {
                    q: 'Does an expired health card work abroad?',
                    a: 'No. If the new one has not arrived, ask your ASL for the provisional replacement certificate before you leave.',
                },
                {
                    q: 'Is treatment free with the EHIC?',
                    a: 'It depends on the country: you get the same terms as residents, so you may pay a non-refundable co-payment.',
                },
                {
                    q: 'How do I claim back care I paid for abroad?',
                    a: 'On the spot from the local institution (for example LAMal in Switzerland or CPAM in France) or from your ASL back in Italy, with receipts and medical records. The refund is usually not full.',
                },
                {
                    q: 'I am a foreigner with an Italian health card: can I use it?',
                    a: 'Yes in almost all EU countries. If you are not an EU citizen it is not accepted in Denmark, Iceland, Liechtenstein, Norway and Switzerland, with exceptions such as refugees and family members of EU citizens.',
                },
            ],
            sources: [
                {
                    title: 'Unplanned healthcare during temporary stays (in Italian)',
                    organization: 'European Union',
                    usedFor: 'Countries, coverage, replacement certificate and limits',
                },
                {
                    title: 'EHIC FAQ (in Italian)',
                    organization: 'Sistema Tessera Sanitaria',
                    usedFor: 'Validity and replacement certificate',
                },
                {
                    title: 'Replacement EHIC certificate and refunds (in Italian)',
                    organization: 'Emilia-Romagna Region',
                    usedFor: 'Co-payments, France and Switzerland, refunds',
                },
                {
                    title: 'Healthcare for EU and EFTA citizens visiting the UK',
                    organization: 'UK Government',
                    usedFor: 'Using the card in the United Kingdom',
                },
            ],
            newcomersNote: 'Foreign nationals registered with Italy’s National Health Service receive a health card that usually lasts as long as their residence permit: after renewing the permit, go back to the ASL to renew the registration and get a new card. Non-EU nationals cannot use the EHIC in some countries, listed above.',
        },
        'spid-recupero-credenziali': {
            id: 'spid-recupero-credenziali',
            title: 'SPID: credential recovery',
            newcomersNote:
                'You need your Codice Fiscale (the tax identification code assigned by Agenzia delle Entrate) and access to the email or mobile phone linked to your account. If you changed your mobile phone number since moving or registering, contact your Identity Provider’s support desk listed on the SPID HelpDesk.',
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
                'Trying to recover your password on the website of a different provider from the one you used to activate SPID',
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
                {
                    q: 'I can’t remember my username or which provider I chose: what should I do?',
                    a: 'Your username is in the welcome email you received when you activated SPID: search your inbox for it. If you can’t even remember which provider you chose, start from AgID’s support page, which lists the contacts of all providers.',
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
                {
                    title: 'SPID credential recovery (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Support procedures',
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
                'When sending, look up the recipient’s PEC address on INI-PEC or on their official website, and keep the acceptance and delivery receipts',
            ],
            doNow: [
                'Choose an accredited PEC provider',
                'Activate your PEC email address',
            ],
            commonErrors: [
                'Letting your PEC inbox fill up completely (if the mailbox is full, messages cannot be delivered)',
                'Assuming PEC stays free forever (nearly all providers charge an annual subscription)',
                'Not realising that a standard email sent to a PEC address lacks registered-post legal status',
                'Assuming you can write to anyone: many private individuals have no PEC, which is mainly used with public offices and companies',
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
                {
                    title: 'National Index of PEC Addresses — INI-PEC (in Italian)',
                    organization: 'Ministry of Enterprises and Made in Italy',
                    usedFor: 'Looking up PEC addresses',
                },
            ],
            newcomersNote:
                'When terminating a lease, gym membership or utility contract in Italy, a PEC email sent to the provider’s PEC address replaces an expensive registered letter (raccomandata A/R). Keep both the acceptance receipt (ricevuta di accettazione) and the delivery receipt (ricevuta di avvenuta consegna). Note that registering on INAD means public offices can serve official legal notices to your PEC electronically, so only add your PEC to INAD if you check it regularly.',
        },
        'firma-digitale-guida': {
            id: 'firma-digitale-guida',
            title: 'Digital signature: how to get one and free options',
            seoTitle: 'Italian digital signature (firma digitale): how to get it',
            seoDescription: 'What the Italian qualified electronic signature is, where to get it, when the free CIE signature or “Firma con IO” is enough, and PAdES vs CAdES.',
            audience: ['residents & citizens', 'workers'],
            mainEntity: 'AgID (Agency for Digital Italy)',
            synthesis: 'The firma digitale is a qualified electronic signature: it has the value of a handwritten signature across the EU. Authorised trust service providers issue it on a smart card, a token or remotely. With the CIE you can make a free advanced electronic signature, but it is not enough for acts such as property sales.',
            whenToDo: 'When a public body, a company or a contract asks for a “digital” or “qualified” signature.',
            whereToDo: 'From a provider on the AgID list, also online.',
            estimatedCosts: 'Paid service from providers; CIE and “Firma con IO” are free, with limits',
            scenario: 'You need to sign a contract or form without printing it, with full legal value.',
            summary: 'A digital signature equals a handwritten one. You get it from an authorised provider; in some cases you can sign free with the CIE or the IO app.',
            whatToPrepare: [
                'An identity document or SPID level 2 for identification',
                'Your Codice Fiscale',
                'A smartphone for remote signing, or a reader for a smart card or token',
                'The document to sign, usually a PDF',
            ],
            steps: [
                'Ask the recipient which signature they want. Property sales and the other acts in art. 1350 of the Civil Code (items 1–12) need a qualified (digital) signature.',
                'If a public body sends you a document to sign with “Firma con IO”, you can do it for free in the IO app: you need your physical CIE, an NFC phone and the 8-digit PIN.',
                'For ordinary documents the CIE signature (CieSign app) may be enough: it is free, but it is an advanced signature, not a qualified one.',
                'If you need a digital signature, choose a provider from the AgID list (for example Aruba PEC, InfoCert, Namirial or Poste Italiane) and the type: smart card or token, or remote signing with a one-time code (OTP).',
                'Complete identification (in person, online or with SPID level 2, where offered) and activate the signature with a PIN or password.',
                'Sign the file: PAdES if it must stay a PDF, CAdES if a .p7m file is fine. Then check the signature with verification software listed by AgID.',
            ],
            doNow: [
                'Ask the recipient which signature is required',
                'Choose a provider from the AgID list',
            ],
            commonErrors: [
                'Signing with an expired, suspended or revoked certificate: it is as if you had not signed',
                'Mistaking the CIE signature (advanced) for the digital signature (qualified)',
                'Forgetting renewal: certificates expire (InfoCamere ones, for example, usually after 3 years)',
            ],
            dontDo: [
                'Do not paste a picture of your signature into a PDF thinking it counts as a digital signature',
                'Never give anyone your PIN, password or OTP codes: use of the device is presumed to be yours',
                'Do not change the document after signing it: verification may fail',
            ],
            ifYouHaveProblems: [
                'Verification shows an error: check the certificate expiry and try another verification tool listed by AgID',
                'PIN blocked or reader not detected: use the PUK or your provider’s support',
            ],
            askHelpWhen: [
                'The recipient rejects the file: ask which format and type of signature they accept',
                'You suspect someone is using your signature: ask your provider to suspend or revoke the certificate at once',
            ],
            whoCanHelp: [
                'The provider that issued your signature',
                'AgID: list of providers and verification software',
            ],
            officialLinksV2: [
                {
                    label: 'AgID: qualified electronic signature (in Italian)',
                    ente: 'AgID',
                    useWhen: 'Authorised providers and verification software',
                    beforeOpening: [],
                },
                {
                    label: 'Firma con IO (in Italian)',
                    useWhen: 'Sign for free a document a public body sends you through the IO app',
                    beforeOpening: ['IO app', 'Physical CIE with 8-digit PIN', 'NFC phone'],
                },
            ],
            checklist: [
                'Required type of signature confirmed with the recipient',
                'Provider chosen from the AgID list (if you need a digital signature)',
                'PIN and PUK stored safely',
                'Document signed and verified',
                'Certificate expiry date noted in your calendar',
            ],
            faqs: [
                {
                    q: 'Is a digital signature free?',
                    a: 'Usually not: providers sell it. You can sign for free with the CIE (advanced signature) and, for documents a public body asks you to sign, with “Firma con IO” (qualified).',
                },
                {
                    q: 'Is the CIE signature a digital signature?',
                    a: 'No: it is an advanced electronic signature. It works for many documents, but not for acts that require a qualified signature, such as property sales.',
                },
                {
                    q: 'How long does a digital signature last?',
                    a: 'It depends on the certificate. InfoCamere devices, for example, usually last 3 years and can be renewed before they expire.',
                },
                {
                    q: 'How do I check a signed document?',
                    a: 'With verification software listed by AgID: it shows who signed, whether the certificate was valid and whether the file has changed.',
                },
                {
                    q: 'What is the difference between PAdES and CAdES?',
                    a: 'PAdES puts the signature inside the PDF, which stays a PDF. CAdES creates a .p7m file that wraps the document and must be opened with verification software.',
                },
                {
                    q: 'Is it valid abroad?',
                    a: 'Yes: a qualified electronic signature is recognised in every EU country.',
                },
            ],
            sources: [
                {
                    title: 'Qualified electronic signature (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Legal value and how to get it',
                },
                {
                    title: 'Trust service providers active in Italy (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Choosing a provider',
                },
                {
                    title: 'Verification software (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Checking signed documents',
                },
                {
                    title: 'Digital Administration Code, arts. 20, 21 and 24 (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Value of signatures, property deeds, expired certificates',
                },
                {
                    title: 'Signing with the CIE (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Free advanced signature with the CIE',
                },
                {
                    title: 'What Firma con IO is (in Italian)',
                    organization: 'PagoPA S.p.A.',
                    usedFor: 'Free qualified signature for public-body documents',
                },
                {
                    title: 'Firma con IO: level 3 authentication from 21 May 2026 (in Italian)',
                    organization: 'Department for Youth Policies',
                    usedFor: 'Requirements: physical CIE and 8-digit PIN',
                },
                {
                    title: 'Digital signature devices: validity and renewal (in Italian)',
                    organization: 'Ferrara and Ravenna Chamber of Commerce',
                    usedFor: 'How long InfoCamere devices last',
                },
            ],
            newcomersNote: 'Italian offices often ask for PAdES (the file stays a .pdf) or CAdES (a .p7m envelope that you open with verification software). If you hold an Italian electronic identity card (CIE), the free CieSign app creates an advanced signature that works for many documents, but not for acts that require a qualified signature.',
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
            whenToDo:
                'As soon as you arrive in Italy: you need it to work, rent a home, open a bank account and sign any contract.',
            whatToPrepare: [
                'Valid passport with entry visa (where required)',
                'Permesso di soggiorno (residence permit) or postal application receipt',
                'Completed Form AA4/8',
            ],
            steps: [
                'If you hold an entry visa for work or family reasons, your Codice Fiscale is often assigned directly by the Sportello Unico per l’Immigrazione (unified immigration desk)',
                'If you are already lawfully in Italy, visit any Agenzia delle Entrate (Italian Revenue Agency) office with your passport or Permesso di soggiorno',
                'Complete Form AA4/8: at the counter you immediately receive the certificate with your code; the plastic card is then posted to your home if you have a stable address',
                'If you are abroad, apply through the competent Italian Consulate for your place of residence',
            ],
            dontDo: [
                'Do not pay anyone to get your Codice Fiscale: it is issued free of charge',
            ],
            commonErrors: [
                'Using a tax code generated by unofficial online calculators: only the code issued by Agenzia delle Entrate is legally valid.',
                'Holding two different tax codes due to name transcription mismatches: you must request immediate consolidation.',
                'Failing to update your personal or residential address records, causing issues with your Tessera Sanitaria, contracts and tax refunds.',
                'Confusing the provisional Codice Fiscale (numbers only) with the definitive one.',
            ],
            ifYouHaveProblems: [
                'If your code is wrong or duplicated (omocodia), or you have lost the card, go to an Agenzia delle Entrate office; a patronato can help you.',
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
                {
                    q: 'Does the Codice Fiscale expire?',
                    a: 'No, it never expires, unlike the Permesso di soggiorno.',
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
