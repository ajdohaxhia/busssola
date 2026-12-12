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
    relatedTemplateSlugs: ['spid', 'pagopa', 'cambio-residenza'],
    italianOnlyLessons: {
        'spid-request': {
            id: 'spid-request',
            title: 'How to apply for SPID',
            summary:
                'Currently available only in Italian while provider fees (such as annual renewal charges introduced by Poste Italiane and Aruba) are updated against official AgID sources.',
            reason: 'Pending update of recurring fee details for accredited SPID Identity Providers.',
        },
        'cie-puk-recovery': {
            id: 'cie-puk-recovery',
            title: 'How to recover CIE PIN/PUK codes',
            summary:
                'Currently available only in Italian while recovery steps (CieID app with NFC and mandatory 48-hour wait) and official link updates are verified.',
            reason: 'Pending update of CieID NFC app recovery steps and 48-hour waiting window.',
        },
        'it-wallet-documenti-digitali': {
            id: 'it-wallet-documenti-digitali',
            title: 'How to use IT-Wallet on App IO',
            summary:
                'Currently available only in Italian while the official portal link (wallet.gov.it) and CIE + NFC activation prerequisites are updated.',
            reason: 'Pending replacement of broken ministerial link and CIE + NFC prerequisite update.',
        },
    },
    lessons: {
        'spid-recovery': {
            id: 'spid-recovery',
            title: 'How to recover your SPID credentials',
            seoTitle: 'How to recover SPID credentials (username & password)',
            seoDescription:
                'Lost your SPID username or password? Follow these 5-minute official steps through your Italian Identity Provider or AgID HelpDesk.',
            audience: ['residents & citizens'],
            mainEntity: 'SPID Identity Provider',
            summary:
                'If you have lost the username or password for your SPID (Italy’s Public Digital Identity System), you can recover them in just a few minutes.',
            prerequisites: [
                'Access to the email address used for registration',
                'Mobile phone number linked to your SPID account',
            ],
            whatToPrepare: [
                'Codice Fiscale (Italian tax identification code)',
                'Name of your SPID Identity Provider',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '5 minutes',
            steps: [
                'Go to your SPID Identity Provider’s login page',
                'Click “Forgotten credentials?” (“Non ricordi le credenziali?”) or “Forgotten password” (“Password dimenticata”)',
                'Enter your Codice Fiscale and email address',
                'Follow the link received by email',
                'Set a new strong password',
                'If you have lost your username, check the welcome email you received when your account was activated',
            ],
            officialLinksV2: [
                {
                    useWhen: 'If you no longer remember which provider you had chosen.',
                    beforeOpening: ['Codice Fiscale'],
                },
            ],
            commonErrors: [
                'Trying to recover your password on a different SPID provider’s website',
                'No longer having access to the registered mobile phone number',
            ],
            dontDo: [
                'Do not create a second SPID if the first one is still active (recover it instead!)',
            ],
            ifYouHaveProblems: [
                'Use the customer support service of your Identity Provider',
            ],
            checklist: [
                'I found my provider’s website',
                'I entered my Codice Fiscale',
                'I received the password reset email',
                'I set the new password',
            ],
            faqs: [
                {
                    q: '“How to recover your SPID credentials”: how long does it take?',
                    a: 'Indicative time: 5 minutes.',
                },
                {
                    q: '“How to recover your SPID credentials”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to recover your SPID credentials”: what is the most common mistake to avoid?',
                    a: 'Trying to recover your password on a different provider’s website.',
                },
                {
                    q: '“How to recover your SPID credentials”: what do I need to have to hand?',
                    a: 'Your Codice Fiscale; the name of your SPID provider; access to the email address used for registration; and the mobile phone linked to your SPID.',
                },
            ],
            sources: [
                {
                    title: 'SPID Credential Recovery (in Italian)',
                    organization: 'AgID (Agency for Digital Italy)',
                    usedFor: 'Support procedures',
                },
            ],
            newcomersNote:
                'You need your Codice Fiscale (the tax identification code assigned by Agenzia delle Entrate) and access to the email or mobile phone linked to your account. If you changed your mobile phone number since moving or registering, contact your Identity Provider’s support desk listed on the SPID HelpDesk.',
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
                'Enter the new address details and basis of occupancy (ownership or rental)',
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
            ],
            dontDo: [
                'Do not submit the application if you do not yet have the keys to the new home',
            ],
            ifYouHaveProblems: [
                'Contact the Anagrafe (registry office) of the destination Comune',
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
                'Do not click on payment links received via suspicious SMS messages',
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
