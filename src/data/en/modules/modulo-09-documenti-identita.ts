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
            summary: 'How to report a move to another Comune, or to another home in the same Comune, on the national population register website, without going to an office.',
            prerequisites: [
                'Active SPID (Italy’s Public Digital Identity System), CIE (Electronic Identity Card) or CNS (National Services Card)',
                'Details of your new address',
            ],
            whatToPrepare: [
                'Cadastral details (dati catastali) if you own the home, or the contract details and the owner’s identity document',
                'Details of the family members moving with you',
                'Identity document (for non-EU citizens, also the residence permit)',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '20–30 minutes to submit; registration within 2 working days and up to 45 days for the checks',
            steps: [
                'Sign in to the ANPR services with SPID, CIE or CNS and choose “Cambio di residenza” (change of residence)',
                'Choose “Nuova residenza” (new residence), or “Residenza in famiglia esistente” (joining an existing household) if someone you have a family or emotional bond with already lives there',
                'Select the family members moving with you',
                'Enter the new address and on what basis you occupy the home (ownership, rental or other)',
                'Attach useful documents, such as the rental contract, and check the summary',
                'Submit the declaration: if other adults are involved, they must first confirm the data from their own account',
                'Follow the case under “Le tue richieste” (your requests): the Comune has 45 days for its checks, including at your home',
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
                    q: 'From when is the new residence valid?',
                    a: 'From the day you submit the declaration, if the checks go well. The Comune registers it within 2 working days.',
                },
                {
                    q: 'What do I risk if I report it late?',
                    a: 'You have 20 days from the move. The fine ranges from 100 to 500 euros, but drops to 10 euros if you put it right within 90 days and the Comune has not already started its checks.',
                },
                {
                    q: 'I am moving in with someone who already lives there: what do I choose?',
                    a: '“Residenza in famiglia esistente” if you have a family or emotional bond. “Nuova residenza” if you only share the home, as students do.',
                },
            ],
            sources: [
                {
                    title: 'ANPR Portal — Change of Residence (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Official online procedure',
                },
                {
                    title: 'Real-time change of residence (Decree-Law 5/2012, Article 5, in Italian)',
                    organization: 'Normattiva',
                    usedFor: '20-day limit and registration within 2 working days',
                },
                {
                    title: 'Registry fines (Law 1228/1954, Article 11, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Amount of the fine for late declarations',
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
            summary: 'If you have lost the codes of your electronic identity card, you can recover the PUK from the CieID app in 48 hours, or have them reprinted at a Comune.',
            prerequisites: [
                'The card, to use the app',
                'A smartphone with an NFC reader',
            ],
            whatToPrepare: [
                'Card serial number (top right)',
                'Email address or mobile number you gave the Comune when you applied for the card',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '5 minutes plus a 48-hour wait',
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
                    useWhen: 'To read the recovery procedure.',
                    beforeOpening: [],
                },
                {
                    useWhen: 'To understand how you receive the two halves of the PIN and PUK and when the PIN gets blocked.',
                    beforeOpening: [],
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
            ifYouHaveProblems: [
                'Call the CIE helpline on 06 4298 5699 or write to cie.cittadini@interno.it',
                'Go to the registry office (anagrafe) of any Comune',
            ],
            checklist: [
                'I found my card number',
                'I tried the online recovery procedure',
                'I received the PUK',
                'I reset the PIN using the CieID app',
            ],
            sources: [
                {
                    title: 'How to recover the CIE PUK (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Recovery procedure and 48-hour wait',
                },
                {
                    title: 'PIN and PUK security codes (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'What the codes are for and when the PIN gets blocked',
                },
            ],
            faqs: [
                {
                    q: 'How long does it take to get the PUK back?',
                    a: '48 hours from the request in the CieID app. Then you get a text message or email to finish the procedure and read the code.',
                },
                {
                    q: 'What if I did not leave an email address or mobile number?',
                    a: 'Go to the registry office of any Comune: they update your contact details and, if needed, reprint the PIN and PUK.',
                },
                {
                    q: 'I have only lost the PIN: do I have to go to the Comune?',
                    a: 'No, if you have the PUK. Set a new PIN from the CieID app on your phone or from the Software CIE on your computer.',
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
                '18-digit Notice Code (Codice Avviso)',
                'Codice Fiscale of the creditor public body',
            ],
            estimatedCosts: 'Variable commission fee (from €0 to around €2)',
            timeToComplete: '2 minutes',
            steps: [
                'Scan the notice QR code with App IO (Italy’s public services app) or your bank’s app',
                'Alternatively, type the Notice Code (Codice Avviso) and the creditor body’s tax code (Codice Fiscale dell’Ente Creditore) on the pagoPA website, in App IO or in your bank’s app',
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
            sources: [
                {
                    title: 'How to pay with pagoPA (in Italian)',
                    organization: 'pagoPA S.p.A.',
                    usedFor: 'Payment methods and channels',
                },
                {
                    title: 'Scanning the QR code on a pagoPA notice (in Italian)',
                    organization: 'pagoPA S.p.A.',
                    usedFor: 'What to do if the QR code does not work',
                },
                {
                    title: 'How to pay if you have not received a notice (in Italian)',
                    organization: 'pagoPA S.p.A.',
                    usedFor: 'Notices created on the body’s website',
                },
                {
                    title: 'Why you have to pay a commission (in Italian)',
                    organization: 'pagoPA S.p.A.',
                    usedFor: 'Who sets the cost',
                },
            ],
            faqs: [
                {
                    q: 'If I scan the QR code, do I also have to enter the IUV?',
                    a: 'No. The amount and the public body already appear: check them and pay. But scan it from App IO, the pagoPA website or your bank’s app, not with your phone camera.',
                },
                {
                    q: 'I have to pay today but the QR code is missing or unreadable: what do I do?',
                    a: 'Type in the Notice Code and the creditor body’s tax code (Codice Fiscale dell’Ente Creditore). Some banks ask for the CBILL code instead: everything is on the notice. If you do not have the notice, ask the public body for it; in some cases you can create it on its website.',
                },
                {
                    q: 'What is the difference between the IUV and the Notice Code?',
                    a: 'The IUV is the number that identifies the payment and is already inside the Notice Code (Codice Avviso). To pay you need the latter, which has 18 digits.',
                },
                {
                    q: 'Why do I pay a commission with pagoPA?',
                    a: 'It is charged by whoever processes the payment, for example the bank, not by pagoPA. With App IO, on the pagoPA website or on the public body’s site, you can choose the provider that costs least.',
                },
            ],
            newcomersNote:
                'You do not need an Italian bank account to pay a pagoPA notice. Official channels listed on pagopa.gov.it allow card payments online and cash or card payments in person at post offices, banks and participating tobacconists (tabaccherie), even if you are not an account holder. The exact commission is displayed before you confirm.',
        },
    },
}
