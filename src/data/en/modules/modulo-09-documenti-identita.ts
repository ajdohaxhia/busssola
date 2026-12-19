import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_09: EnglishModuleTranslation = {
    id: 'modulo-09-documenti-identita',
    title: 'Documents & Identity',
    subtitle: 'Italian digital identity and core municipal procedures',
    description:
        'Practical guide to the main Italian identity documents, IT-Wallet and digital tools for accessing public services.',
    seoTitle: 'Italian Documents & Digital Identity Guides',
    seoDescription:
        'Step-by-step English courtesy guides on recovering SPID credentials, filing an online ANPR change of residence and paying pagoPA notices safely.',
    mainEntity: 'AgID / Ministry of the Interior / pagoPA',
    topProcedures: [
        'SPID credential recovery',
        'Online change of residence via ANPR',
        'Paying a pagoPA notice',
    ],
    relatedTemplateSlugs: [],
    lessons: {
        'spid-request': {
            id: 'spid-request',
            title: 'How to apply for SPID',
            seoTitle: 'How to apply for SPID in Italy: providers, costs and activation',
            seoDescription:
                'How to choose a SPID Identity Provider, complete identity verification and activate Italy’s Public Digital Identity System.',
            audience: ['residents & citizens', 'workers', 'students'],
            mainEntity: 'AgID / SPID Identity Provider',
            summary:
                'SPID is your digital key for signing in to Italian public administration websites.',
            prerequisites: ['Personal email address', 'Mobile phone number', 'Identity document'],
            whatToPrepare: [
                'Identity card (or passport/driving licence)',
                'Tessera Sanitaria (for your Codice Fiscale)',
                'Smartphone with a camera',
            ],
            estimatedCosts:
                'Depends on the provider: some are free, others charge an annual fee from the second year or a fee for identity verification',
            timeToComplete: '15–20 minutes to register, activation times vary',
            steps: [
                'Compare providers on spid.gov.it and check the activation cost and annual fee before choosing',
                'Enter your personal details on the provider’s website',
                'Create your credentials (username and password)',
                'Choose the identification method (CIE, digital signature, in person or via video call)',
                'Complete the identification following the instructions',
                'Download the provider’s app to generate your access codes',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To start the procedure and compare providers.',
                    beforeOpening: ['Identity document', 'Tessera Sanitaria'],
                    warning: 'Check which providers offer the service free of charge.',
                },
                {
                    useWhen: 'If you have problems during registration with a specific provider.',
                    beforeOpening: ['Name of the chosen provider'],
                },
            ],
            commonErrors: [
                'Using a work or shared email address',
                'Forgetting your password immediately after creating it',
                'Not having your Tessera Sanitaria to hand',
            ],
            dontDo: [
                'Never give your credentials to third parties',
                'Do not create SPID on behalf of other people under your own name',
            ],
            ifYouHaveProblems: [
                'Contact your chosen provider’s support desk',
                'Consult the AgID HelpDesk',
            ],
            checklist: [
                'I chose the provider',
                'I entered my details correctly',
                'I completed the identification check',
                'I installed the app on my phone',
                'I tested access on a website (e.g. INPS)',
            ],
            faqs: [
                {
                    q: 'How much does it cost to get SPID?',
                    a: 'Activation can be free with CIE, CNS or a digital signature, but many providers have introduced an annual fee from the second year: PosteID €6, Aruba €4.90 plus VAT, InfoCert €5.98. Other providers, such as LepidaID and SielteID, remain free. Check the cost before choosing a provider.',
                },
                {
                    q: 'Do I need SPID to check my pension?',
                    a: 'Yes, SPID is one of the main methods (together with CIE and CNS) for accessing the INPS portal and checking your social security position.',
                },
                {
                    q: 'Can I have two SPID accounts?',
                    a: 'Yes, you can have multiple SPID identities issued by different providers, but they are all linked to you as a natural person through your Codice Fiscale.',
                },
            ],
            sources: [
                {
                    title: 'SPID Guidelines (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Standard procedure and requirements',
                },
            ],
        },
        'anpr-residenza': {
            id: 'anpr-residenza',
            title: 'How to apply for a change of residence online',
            seoTitle: 'Online change of residence in Italy via ANPR: official guide',
            seoDescription:
                'How to register a change of address or move Comune online for free via ANPR using SPID, CIE or CNS, what documents you need and the 45-day check.',
            audience: ['residents & citizens', 'families'],
            mainEntity: 'Ministry of the Interior / ANPR',
            summary:
                'You can transfer your registered residence to another Comune (municipality) or change your address online without visiting an office.',
            prerequisites: [
                'Active SPID (Italy’s Public Digital Identity System), CIE (Electronic Identity Card) or CNS (National Services Card)',
                'Details of your new address',
            ],
            whatToPrepare: [
                'Cadastral details of the property (dati catastali) or tenancy contract details',
                'Personal details of all family members moving with you',
                'Identity document',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '20–30 minutes to submit, around 45 days for the file to close',
            steps: [
                'Sign in to the ANPR (National Resident Population Register) portal with SPID or CIE',
                'Select “Registry Services” (“Servizi Anagrafici”) and then “Change of Residence” (“Cambio di Residenza”)',
                'Choose whether you are moving to a new Comune or within the same one',
                'Enter the new address details and basis of occupancy (ownership or rental) and attach the documents requested, such as the tenancy contract or deed of ownership',
                'Add any family members who are moving with you',
                'Submit the declaration and save the official receipt reference number (numero di protocollo)',
                'Wait for the local municipal police check (within 45 days)',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To submit the official declaration.',
                    beforeOpening: ['SPID or CIE', 'New address details'],
                    warning: 'Use only the official Ministry ANPR portal.',
                },
            ],
            commonErrors: [
                'Forgetting to enter the cadastral property details',
                'Failing to include all family members involved',
                'Incomplete address (missing flat number or staircase)',
                'Not being at home for the municipal police check: the application can be rejected and your residence not confirmed',
            ],
            dontDo: [
                'Do not submit the application if you do not yet have the keys to the new home, but do not wait more than 20 days after moving',
                'Do not declare a residence where you do not habitually live: a fictitious residence is unlawful and a false declaration has criminal consequences',
            ],
            ifYouHaveProblems: [
                'Contact the Anagrafe (registry office) of the destination Comune, including if you have not received confirmation that your application has been opened after a few days',
            ],
            checklist: [
                'I signed in to ANPR',
                'I entered the exact address',
                'I specified the housing occupancy basis',
                'I added any moving family members',
                'I submitted the application and saved the receipt',
            ],
            faqs: [
                {
                    q: '“How to apply for a change of residence online”: how long does it take?',
                    a: 'Indicative time: 20–30 minutes to submit, around 45 days for the file to close.',
                },
                {
                    q: '“How to apply for a change of residence online”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to apply for a change of residence online”: what is the most common mistake to avoid?',
                    a: 'Forgetting to enter the cadastral property details.',
                },
                {
                    q: '“How to apply for a change of residence online”: what do I need to have to hand?',
                    a: 'Cadastral property details (or tenancy contract details); details of all family members relocating with you; an identity document; and an active SPID, CIE or CNS.',
                },
            ],
            sources: [
                {
                    title: 'ANPR Portal — Change of Residence (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Official online procedure',
                },
            ],
            newcomersNote:
                'Online ANPR filing is available to residents already registered in Italy’s National Resident Population Register (ANPR) or repatriating via AIRE. According to the official ANPR portal, non-EU nationals must attach their Permesso di soggiorno (residence permit), and any other adults moving together must log into ANPR to confirm the application before final submission. If you are registering your very first residence in Italy after moving from abroad, apply through your Comune’s Anagrafe desk.',
        },
        'cie-puk-recovery': {
            id: 'cie-puk-recovery',
            title: 'How to recover your CIE PIN/PUK codes',
            seoTitle: 'How to recover CIE PIN and PUK codes',
            seoDescription:
                'Lost the PIN or PUK for your Italian Electronic Identity Card? Recover them through the CieID app with NFC or at your Comune.',
            audience: ['residents & citizens'],
            mainEntity: 'Ministry of the Interior',
            summary:
                'If you have lost the codes for your Electronic Identity Card, you can recover them online or at your Comune.',
            prerequisites: ['Physical CIE', 'Access to the CieID app or CIE portal'],
            whatToPrepare: [
                'CIE number',
                'Email address or mobile phone number provided when you applied',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '5 minutes (online) or waiting time at the counter',
            steps: [
                'Download or update the CieID app on a smartphone with an NFC reader',
                'Open “PUK recovery” from the app menu and hold the CIE near the phone',
                'Enter the card serial number and the contact details you gave to your Comune',
                'Wait 48 hours, then open the notification received by SMS or email and enter the OTP',
                'Hold the CIE near the phone again to display the PUK and generate a new PIN from the app',
                'If you did not provide contact details, ask a Comune to reprint your PUK',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To recover your PUK code online.',
                    beforeOpening: ['CIE card number', 'Codice Fiscale'],
                },
                {
                    useWhen: 'To understand how you receive the two halves of the PIN and PUK and when the PIN gets blocked.',
                    beforeOpening: ['None'],
                },
            ],
            commonErrors: [
                'Confusing the PIN with the PUK',
                'Entering the wrong PIN too many times and blocking the card (3 wrong attempts in a row are enough; you need the PUK to unblock it)',
                'Thinking you need a new card: if you have lost the codes, recovering the PUK and setting a new PIN is enough',
            ],
            dontDo: [
                'Do not throw away the Comune receipt (first half of the PIN and PUK) or the letter that came with your CIE (second half)',
                'Do not write the PIN and PUK on the card or on a note in your wallet: join the two halves and save them in a password manager or a password-protected file',
            ],
            ifYouHaveProblems: ['Go to your Comune’s Anagrafe office'],
            checklist: [
                'I found my card number',
                'I tried the online recovery procedure',
                'I received the PUK',
                'I reset the PIN using the CieID app',
            ],
            sources: [
                {
                    title: 'CIE Code Recovery (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Code recovery procedure',
                },
            ],
            faqs: [
                {
                    q: '“How to recover your CIE PIN/PUK codes”: how long does it take?',
                    a: 'Indicative time: 5 minutes (online) or waiting time at the counter.',
                },
                {
                    q: '“How to recover your CIE PIN/PUK codes”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to recover your CIE PIN/PUK codes”: what is the most common mistake to avoid?',
                    a: 'Confusing the PIN with the PUK.',
                },
                {
                    q: '“How to recover your CIE PIN/PUK codes”: what do I need to have to hand?',
                    a: 'The CIE number; the email address or mobile phone number provided when you applied; the physical CIE; and access to the CieID app or CIE portal.',
                },
            ],
        },
        'pagopa-payment': {
            id: 'pagopa-payment',
            title: 'How to pay a pagoPA notice',
            seoTitle: 'How to pay a pagoPA notice in Italy safely',
            seoDescription:
                'Pay Italian fines, school fees or public taxes securely using a pagoPA QR code or 18-digit notice code, online or in person.',
            audience: ['residents & citizens', 'families', 'students'],
            mainEntity: 'pagoPA S.p.A.',
            summary:
                'Pay fines, school fees or taxes to the Italian State securely and with a traceable receipt.',
            prerequisites: [
                'Payment notice (paper or digital)',
                'Payment method (card, bank account or app)',
            ],
            whatToPrepare: [
                '18-digit IUV (Notice Code / Codice Avviso)',
                'Codice Fiscale of the creditor public body',
            ],
            estimatedCosts: 'Variable commission fee (from €0 to around €2)',
            timeToComplete: '2 minutes',
            steps: [
                'Scan the notice QR code with App IO (Italy’s public services app) or your bank’s app',
                'Alternatively, enter the Notice Code / IUV manually on the creditor’s website or in your online banking',
                'Check the amount due and the recipient public body',
                'Choose your preferred payment method',
                'Confirm the payment and download the digital receipt',
                'You can also pay in person at a tobacconist (tabaccheria), post office or bank by showing the notice',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To check all available payment channels.',
                    beforeOpening: ['None'],
                },
                {
                    useWhen: 'To check whether a notice you received is genuine or a scam.',
                    beforeOpening: ['The notice you received'],
                },
            ],
            commonErrors: [
                'Forgetting to download the receipt',
                'Paying the same notice twice (pagoPA prevents duplicate payments if you use digital channels)',
            ],
            dontDo: [
                'Do not click on payment links received via suspicious SMS messages: pagoPA does not ask for your SPID password by SMS',
            ],
            ifYouHaveProblems: [
                'Consult official pagoPA support',
            ],
            checklist: [
                'I have the notice to hand',
                'I scanned the QR code',
                'I checked the amount due',
                'I completed the payment',
                'I saved the receipt',
            ],
            faqs: [
                {
                    q: '“How to pay a pagoPA notice”: how long does it take?',
                    a: 'Indicative time: 2 minutes.',
                },
                {
                    q: '“How to pay a pagoPA notice”: how much does it cost?',
                    a: 'Variable commission fee (from €0 to around €2).',
                },
                {
                    q: '“How to pay a pagoPA notice”: what is the most common mistake to avoid?',
                    a: 'Forgetting to download the receipt.',
                },
                {
                    q: '“How to pay a pagoPA notice”: what do I need to have to hand?',
                    a: 'The 18-digit IUV (Notice Code); the creditor public body’s Codice Fiscale; the payment notice (paper or digital); and a payment method (card, bank account or app).',
                },
            ],
            sources: [
                {
                    title: 'How to pay with pagoPA (in Italian)',
                    organization: 'pagoPA S.p.A.',
                    usedFor: 'Payment methods and channels',
                },
            ],
            newcomersNote:
                'You do not need an Italian bank account to pay a pagoPA notice. Official channels listed on pagopa.gov.it allow card payments online and cash or card payments in person at post offices, banks and participating tobacconists (tabaccherie), even if you are not an account holder. The exact commission is displayed before you confirm.',
        },
    },
}
