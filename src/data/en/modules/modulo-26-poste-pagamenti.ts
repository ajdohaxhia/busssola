import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_26: EnglishModuleTranslation = {
    id: 'modulo-26-poste-pagamenti',
    title: 'Post Office, Payments and Certificates',
    subtitle: 'PagoPA, IO, PEC, registered mail and self-certifications',
    description:
        'How to pay with PagoPA, use the IO app, send a certified email or a registered letter, recover SPID credentials and write a simple delegation.',
    seoTitle: 'PagoPA, PEC, Registered Mail and Certificates in Italy',
    seoDescription:
        'How to pay safely with PagoPA, read F24 forms and bulletins, check an IBAN, write a delegation and use self-certifications instead of certificates.',
    mainEntity: 'pagoPA S.p.A.',
    topProcedures: ['Paying with PagoPA', 'Sending a PEC', 'Registered mail and delegations'],
    lessons: {
        'pagopa-sicuro': {
            id: 'pagopa-sicuro',
            title: 'PagoPA: How to Pay Safely',
            seoTitle: 'PagoPA: Safe Payments to Public Bodies',
            seoDescription:
                'How to pay taxes, fines and school fees online or in shops with PagoPA, read the IUV code and keep a valid digital receipt.',
            audience: ['cittadini'],
            mainEntity: 'pagoPA S.p.A.',
            summary:
                'Everything you need to pay taxes, fines and school fees online or locally with the PagoPA system.',
            synthesis: 'A single, traceable and secure payment system towards public administrations.',
            whenToDo: 'When you receive a payment notice with the PagoPA logo (fines, waste tax, car tax, school meals).',
            steps: [
                'Scan the QR code on the notice with the IO app or your banking app',
                'Alternatively, enter the IUV code (Unique Payment Identifier) on the body’s website',
                'Choose the payment method (card, bank account, shops)',
                'Keep the digital receipt: it is valid proof of payment',
            ],
            doNow: [
                'Download the IO app to receive notices directly on your phone',
                'Check that the PagoPA logo is on the notice',
            ],
            commonErrors: [
                'Paying notices from unknown senders without checking the notice code and the creditor body.',
                'Paying the same notice twice through different channels.',
                'Not keeping the payment receipt.',
            ],
            checklist: ['PagoPA logo checked', 'IUV code entered correctly', 'Payment made', 'Receipt downloaded and saved'],
            faqs: [
                {
                    q: '“PagoPA: How to Pay Safely”: when is it needed?',
                    a: 'When you receive a payment notice with the PagoPA logo (fines, waste tax, car tax, school meals).',
                },
                {
                    q: '“PagoPA: How to Pay Safely”: what is the commonest mistake to avoid?',
                    a: 'Paying notices from unknown senders without checking the notice code and the creditor body.',
                },
                {
                    q: '“PagoPA: How to Pay Safely”: what is the first step?',
                    a: 'Scan the QR code on the notice with the IO app or your banking app.',
                },
            ],
            sources: [
                {
                    title: 'What pagoPA is',
                    organization: 'pagoPA S.p.A.',
                    usedFor: 'Service description',
                },
            ],
        },
        'app-io-guida': {
            id: 'app-io-guida',
            title: 'IO App: Public Services in Your Pocket',
            seoTitle: 'IO App: Setup and Public Service Notifications',
            seoDescription:
                'How to set up the IO app, sign in with SPID or CIE, add payment methods and get deadlines and messages from public bodies.',
            audience: ['cittadini'],
            mainEntity: 'pagoPA S.p.A.',
            summary: 'How to set up and use the app that gathers services from INPS, the Revenue Agency, municipalities and more.',
            synthesis: 'A single online access point to public administration services.',
            whenToDo: 'Right away, to get notices about deadlines, bonuses and payments in progress.',
            steps: [
                'Download the IO app from the official stores',
                'Sign in with SPID or CIE',
                'Set up your payment methods in the wallet',
                'Turn on notifications for your municipality’s services',
            ],
            doNow: ['Sign in with SPID or CIE', 'Check for incoming messages'],
            commonErrors: [
                'Turning notifications off and missing deadlines and messages from public bodies.',
                'Trusting SMS or emails that ask you to “update IO” through a link: the app only updates from official stores.',
                'Sharing the app unlock code with other people.',
            ],
            checklist: ['App installed', 'Signed in with SPID or CIE', 'Payment methods set up', 'Notifications on'],
            faqs: [
                {
                    q: '“IO App: Public Services in Your Pocket”: when is it needed?',
                    a: 'Right away, to get notices about deadlines, bonuses and payments in progress.',
                },
                {
                    q: '“IO App: Public Services in Your Pocket”: what is the commonest mistake to avoid?',
                    a: 'Turning notifications off and missing deadlines and messages from public bodies.',
                },
                {
                    q: '“IO App: Public Services in Your Pocket”: what is the first step?',
                    a: 'Download the IO app from the official stores.',
                },
            ],
            sources: [
                {
                    title: 'IO app – official website',
                    organization: 'pagoPA S.p.A.',
                    usedFor: 'Feature description',
                },
            ],
        },
        'pec-disdetta-reclamo': {
            id: 'pec-disdetta-reclamo',
            title: 'PEC: Cancellations and Complaints',
            seoTitle: 'PEC: Formal Cancellations and Complaints',
            seoDescription:
                'How to use certified email (PEC) for cancellations and formal complaints, check the recipient address and keep the acceptance and delivery receipts.',
            audience: ['cittadini', 'lavoratori'],
            mainEntity: 'AgID',
            summary:
                'Certified email has the same legal value as a registered letter. Learn to use it to enforce your rights.',
            synthesis: 'Using PEC for formal communications with the legal value of a registered letter with return receipt.',
            whenToDo: 'To cancel subscriptions, send formal complaints or enter public competitions.',
            steps: [
                'Find the recipient’s PEC address (often on INI-PEC or the official website)',
                'Send the message from your own PEC address (not from a normal email)',
                'Check that you received both receipts: “Acceptance” and “Delivery”',
                'Keep the receipts: they are your legal proof',
            ],
            doNow: [
                'Find the PEC address of the company you want to complain to',
                'Write the subject line as “COMPLAINT” or “CANCELLATION”',
            ],
            dontDo: [
                'Do not delete the delivery receipts',
                'Do not send normal emails to PEC addresses (they are often rejected or have no legal value)',
            ],
            checklist: [
                'Recipient PEC address correct',
                'Clear and formal subject',
                'Attachments in PDF (preferred)',
                'Acceptance receipt received',
                'Delivery receipt received',
            ],
            faqs: [
                {
                    q: '“PEC: Cancellations and Complaints”: when is it needed?',
                    a: 'To cancel subscriptions, send formal complaints or enter public competitions.',
                },
                {
                    q: '“PEC: Cancellations and Complaints”: what is the commonest mistake to avoid?',
                    a: 'Do not delete the delivery receipts.',
                },
                {
                    q: '“PEC: Cancellations and Complaints”: what is the first step?',
                    a: 'Find the recipient’s PEC address (often on INI-PEC or the official website).',
                },
            ],
            sources: [
                {
                    title: 'PEC – guidelines',
                    organization: 'AgID',
                    usedFor: 'Legal definition',
                },
            ],
        },
        'raccomandata-ar-guida': {
            id: 'raccomandata-ar-guida',
            title: 'Registered Mail with Return Receipt: sending, cost and timing',
            seoTitle: 'Registered mail with return receipt in Italy',
            seoDescription: 'Send a raccomandata A/R at the post office or online: prices by weight, delivery times, what to do if it is late and when certified email (PEC) works instead.',
            audience: ['cittadini'],
            mainEntity: 'Poste Italiane',
            summary: 'At the counter a registered letter with return receipt costs €7.05 up to 20 g, online from €5.37. Delivery usually takes 5 working days.',
            question: 'How do I send a registered letter with return receipt?',
            synthesis: 'Registered mail gives you a posting receipt with legal value. With the return receipt (avviso di ricevimento) you get back, by ordinary post, proof of delivery with the date and signature of whoever received it.',
            whenToDo: 'When you need proof of posting and delivery, for example for a cancellation or a complaint.',
            whereToDo: 'At a post office (Monday to Saturday) or online on the Poste Italiane website (every day).',
            estimatedCosts: '€7.05 at the counter with return receipt (up to 20 g); online from €5.37',
            timeToComplete: 'Delivery usually takes 5 working days',
            whatToPrepare: [
                'The document to send (maximum 2 kg)',
                'The addressee’s full address, with postcode',
                'Your address, so the return receipt can come back',
                'For online sending: a file (for example .pdf or .doc, up to 50 sheets and 10 MB) and a payment card',
            ],
            steps: [
                'If the addressee has a PEC (certified email), consider writing from your own PEC: it has the same legal value as registered mail with return receipt',
                'At the counter, bring the envelope with sender and addressee and ask for a raccomandata with avviso di ricevimento (return receipt)',
                'Fill in the card in block letters: on the front who should get it back, on the back the addressee’s details',
                'Or send it online: write or upload the document on poste.it (A4 sheets with a 1 cm margin), add the return receipt and pay',
                'Keep the posting receipt: it has the code you need to track the item and to complain',
                'Check where it is with “Cerca spedizioni” or by calling 803 160 (free from a landline) or 06 4526 3160',
            ],
            officialLinksV2: [
                {
                    label: 'Registered mail: formats, rules and online sending (in Italian)',
                    ente: 'Poste Italiane',
                    useWhen: 'To send online or check formats and conditions',
                    beforeOpening: ['The file ready', 'A payment card'],
                },
                {
                    label: 'Track an item (Cerca spedizioni, in Italian)',
                    ente: 'Poste Italiane',
                    useWhen: 'To find out where the registered letter is',
                    beforeOpening: ['The code on the posting receipt'],
                },
                {
                    label: 'Poste Italiane complaints (in Italian)',
                    ente: 'Poste Italiane',
                    useWhen: 'If it is late, lost or damaged',
                    beforeOpening: ['The posting receipt'],
                },
            ],
            preserveEvidence: [
                'The posting receipt (with the code)',
                'The signed return receipt, when it comes back',
                'A copy of the document you sent',
            ],
            commonErrors: [
                'Throwing away the posting receipt: you need it to track the item and to complain',
                'Expecting the card straight away: the return receipt comes back by ordinary post',
                'Using a square envelope or one thicker than 2.5 cm: up to 1 kg you pay the next weight band',
                'Sending more than 2 kg: you need a different Poste product',
            ],
            dontDo: [
                'Do not send money, valuables or bearer instruments: it is not allowed',
                'Do not send an important document without keeping a copy',
            ],
            ifYouHaveProblems: [
                'The addressee is out: the letter is held free of charge for 30 days, then returned to the sender',
                'It does not show as delivered: from working day 10 after posting (two days later if sent online) and within 3 months you can complain',
                'The return receipt does not come back: you can ask for a free duplicate within 3 years of posting',
            ],
            whoCanHelp: [
                'The post office',
                'Poste Italiane: 803 160 (free from a landline) or 06 4526 3160, Monday to Saturday 8-20, holidays excluded',
                'A consumer association, for conciliation',
            ],
            checklist: [
                'Addresses and postcodes checked',
                'Return receipt requested, if I need proof of delivery',
                'Posting receipt kept',
                'Delivery checked with “Cerca spedizioni”',
            ],
            faqs: [
                {
                    q: 'How much does registered mail with return receipt cost?',
                    a: 'At the counter, within Italy: €6.00 up to 20 g plus €1.05 for the return receipt (€7.05 in total). The price rises with weight: €7.75 from 20 to 50 g and €8.35 from 50 to 100 g, plus the receipt. Online with return receipt it starts at €5.37 (price list of May 2026).',
                },
                {
                    q: 'How long does a registered letter take?',
                    a: 'Poste’s standard is 5 working days in 90% of cases and 6 days in 98%, not counting Saturdays and holidays. Online, one day for printing is added if you send it by 14 on Monday to Friday.',
                },
                {
                    q: 'What happens if the addressee does not collect it?',
                    a: 'It is held free of charge for 30 days at the post office shown on the notice, then returned to the sender as uncollected. Keep the returned envelope.',
                },
                {
                    q: 'The return receipt has not come back: what do I do?',
                    a: 'A late or lost receipt gives no right to compensation, but you can ask for a duplicate at no cost within 3 years of posting.',
                },
                {
                    q: 'Does a PEC count like registered mail with return receipt?',
                    a: 'Yes, if the message is sent from a PEC address to another PEC address: it has the same legal value as registered mail with return receipt.',
                },
                {
                    q: 'The letter is late: am I entitled to a refund?',
                    a: 'Within Italy, after a complaint: beyond working day 10 the shipping cost; beyond day 20 €15.00 plus the cost; beyond day 30, or for non-delivery, €30.00 plus the cost. Online, the limits are two days longer.',
                },
            ],
            sources: [
                {
                    title: 'Registered mail: features, times and online sending (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Delivery times, holding period, online sending, limits, return receipt',
                },
                {
                    title: 'Universal service price list, May 2026 (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Prices by weight, return receipt and holding period',
                },
                {
                    title: 'Online registered mail price list for individuals (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Online prices with return receipt',
                },
                {
                    title: 'Universal Postal Service Charter (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Duplicate receipt, complaints, compensation and conciliation',
                },
                {
                    title: 'How to fill in the return receipt card (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Filling in the card',
                },
                {
                    title: 'Certified email (PEC, in Italian)',
                    organization: 'AgID',
                    usedFor: 'Legal value of PEC',
                },
            ],
        },
        'posteid-spid-recupero': {
            id: 'posteid-spid-recupero',
            title: 'Recovering your PosteID password (Poste Italiane SPID)',
            seoTitle: 'PosteID (SPID) password and code recovery',
            seoDescription: 'Forgot your PosteID password or code? Reset it by phone or with an SMS code, create a new PosteID code in the app and avoid fake Poste operators.',
            audience: ['cittadini', 'anziani'],
            mainEntity: 'Poste Italiane',
            summary: 'Password: call 06 4526 3893 from your certified mobile or use the link on posteid.poste.it. You create a new PosteID code in the app.',
            question: 'I forgot my password or PosteID code: how do I get them back?',
            synthesis: 'You reset the password with a link sent by email: you get it by calling 06 4526 3893 from the linked mobile, or with your details and a code by SMS. You create the PosteID code again in the app; the SPID 3 PIN cannot be recovered, you choose a new one.',
            whenToDo: 'When you do not remember your username, password, PosteID code or SPID 3 PIN.',
            whereToDo: 'On posteid.poste.it, in the PosteID app or at a post office.',
            estimatedCosts: 'The Poste SPID fee is €6 a year after the first year, with some exemptions',
            timeToComplete: 'A few minutes',
            prerequisites: ['Having the mobile and email linked to your digital identity'],
            whatToPrepare: [
                'The certified mobile linked to PosteID',
                'Access to your email inbox',
                'Codice Fiscale and ID document, if you have to go to a post office',
            ],
            steps: [
                'Forgotten username: on posteid.poste.it press “Hai dimenticato il nome utente o la password?” and follow the instructions',
                'Password (if you are an adult): call 06 4526 3893 from your certified mobile. The call ends by itself and you get an email with the link to choose a new password',
                'Alternatively open the recovery page, enter the requested details and the code received by SMS: the link arrives by email',
                'Forgotten PosteID code: open the PosteID app, choose “Non ricordo il codice PosteID” and follow the instructions',
                'Forgotten SPID 3 PIN: in the Area Personale choose “Non ricordo il PIN” and use the latest SPID 3 activation code you received by SMS',
                'If you cannot do it online or need to change the contacts you gave at the counter (such as your number), go to a post office',
            ],
            officialLinksV2: [
                {
                    label: 'PosteID: login and credential recovery (in Italian)',
                    ente: 'Poste Italiane',
                    useWhen: 'To press “Hai dimenticato il nome utente o la password?”',
                    beforeOpening: ['Certified mobile', 'Linked email'],
                },
                {
                    label: 'PosteID: frequently asked questions (in Italian)',
                    ente: 'Poste Italiane',
                    useWhen: 'For password, PosteID code, SPID 3 PIN and minors procedures',
                    beforeOpening: ['The kind of credential you lost'],
                },
                {
                    label: 'Poste online security (in Italian)',
                    ente: 'Poste Italiane',
                    useWhen: 'If you get suspicious texts, calls or emails',
                    beforeOpening: ['Do not open suspicious links'],
                },
            ],
            commonErrors: [
                'Calling the recovery number from a mobile other than the certified one',
                'Requesting a new identity instead of recovering the one you already have',
                'Thinking an unpaid fee deletes SPID: the identity stays active, but access to services is suspended until you pay',
            ],
            dontDo: [
                'Do not give your password, PosteID code or SMS codes to anyone who contacts you: Poste never asks for them',
                'Do not install a “security” app because a supposed operator asks you to',
            ],
            ifYouHaveProblems: [
                'No email or SMS arrives: check you are using the linked contacts and call 06 977 977 77',
                'Stolen phone or suspicious access: call 06 977 977 77 to suspend the credentials (the suspension service runs 24 hours a day)',
                'SPID access suspended for an unpaid fee: pay on posteid.poste.it or at a post office',
                'Suspicious message in Poste’s name: report it to antiphishing@posteitaliane.it',
            ],
            whoCanHelp: [
                'Poste Italiane: 06 977 977 77, Monday to Saturday 8-20 (credential suspension 24 hours a day)',
                'A post office',
            ],
            checklist: [
                'Certified mobile and email at hand',
                'New password set from the link received',
                'PosteID code created again in the app, if needed',
                'Login tried on a service with SPID',
                'Fee expiry date checked in the Area Personale or the app',
            ],
            faqs: [
                {
                    q: 'How do I recover my PosteID password?',
                    a: 'If you are an adult, call 06 4526 3893 from your certified mobile: the call ends by itself and you receive a link by email to set the new password. Alternatively use the recovery page with the code sent by SMS.',
                },
                {
                    q: 'How do I recover the PosteID code of the app?',
                    a: 'In the app choose “Non ricordo il codice PosteID”. Alternatively you can cancel it by calling 06 977 977 77 or from “Dispositivi e sicurezza” in your poste.it profile, then create a new one.',
                },
                {
                    q: 'Can the SPID 3 PIN be recovered?',
                    a: 'No. You can choose a new one in the Area Personale, under “Non ricordo il PIN”, with the latest SPID 3 activation code received by SMS.',
                },
                {
                    q: 'How does a minor recover the password?',
                    a: 'The parent who requested the identity can reset it from their Area Personale or by calling 06 977 977 77. If the minor has a certified mobile different from the parent’s, they can call 06 4526 3893.',
                },
                {
                    q: 'How much does Poste SPID cost?',
                    a: 'From 01/01/2026, after the first year the fee is €6 a year (VAT included). Minors, people aged 75 or over, residents abroad and holders of professional-use identities do not pay. Pay on posteid.poste.it or at a post office.',
                },
                {
                    q: 'What happens if I do not pay the fee?',
                    a: 'The identity stays active but access to SPID services is suspended until you pay. You can pay at any time within the validity set by the contract.',
                },
            ],
            sources: [
                {
                    title: 'PosteID: frequently asked questions (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Recovering username, password, PosteID code and PIN, fee and suspension',
                },
                {
                    title: 'PosteID: login page (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Credential recovery, support number and hours',
                },
                {
                    title: 'PosteID with SPID (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Annual fee and exemptions',
                },
                {
                    title: 'Online security (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Scams, requests for credentials and reporting',
                },
            ],
        },
        'bollettini-pagopa-differenze': {
            id: 'bollettini-pagopa-differenze',
            title: 'Payment Slips and PagoPA Notices',
            seoTitle: 'Postal Slips vs PagoPA Notices: Differences',
            seoDescription:
                'How to tell a white or pre-printed postal slip from a PagoPA notice by the logo, the 18-digit IUV code and the postal account number.',
            audience: ['cittadini', 'anziani'],
            mainEntity: 'pagoPA S.p.A.',
            summary: 'White postal slip, pre-printed slip or PagoPA notice? Learn to tell them apart so you do not use the wrong desk or app.',
            synthesis: 'Comparison between the different paper and digital payment forms.',
            whenToDo: 'When you have a paper form in your hand and must decide how to pay it.',
            steps: [
                'Look for the PagoPA logo (two arrows meeting): if it is there, use PagoPA',
                'Look for the 18-digit numeric code (IUV): typical of PagoPA',
                'If you find a postal account number (for example 12345678), it is a classic slip',
                'White slips must be filled in by hand; pre-printed ones already carry your details',
            ],
            commonErrors: [
                'Paying a PagoPA notice as an ordinary postal slip.',
                'Changing amounts by hand on a pre-printed slip.',
                'Not keeping the receipt, the only proof of payment in case of dispute.',
            ],
            checklist: ['Logo identified', 'IUV or account number found', 'Payment method chosen (app or tobacconist)', 'Receipt obtained'],
            faqs: [
                {
                    q: '“Payment Slips and PagoPA Notices”: when is it needed?',
                    a: 'When you have a paper form in your hand and must decide how to pay it.',
                },
                {
                    q: '“Payment Slips and PagoPA Notices”: what is the commonest mistake to avoid?',
                    a: 'Paying a PagoPA notice as an ordinary postal slip.',
                },
                {
                    q: '“Payment Slips and PagoPA Notices”: what is the first step?',
                    a: 'Look for the PagoPA logo (two arrows meeting): if it is there, use PagoPA.',
                },
            ],
            sources: [
                {
                    title: 'Payments guide',
                    organization: 'pagoPA S.p.A.',
                    usedFor: 'Clarification of payment forms',
                },
            ],
        },
        'f24-orientamento-base': {
            id: 'f24-orientamento-base',
            title: 'F24: The Basics',
            seoTitle: 'F24 Form: How to Read and Pay It',
            seoDescription:
                'How to read the F24 form, find the section, tax code and year, and pay taxes such as IMU, waste tax and IRPEF online.',
            audience: ['cittadini'],
            mainEntity: 'Agenzia delle Entrate',
            summary: 'The F24 form pays almost all taxes (IMU, waste tax, IRPEF). Here is how to read it and pay it online.',
            synthesis: 'A single form for paying taxes, duties and contributions.',
            whenToDo: 'For tax deadlines set by your accountant, the municipality or the Revenue Agency.',
            steps: [
                'Check the “Section” (for example IMU and other local taxes)',
                'Check the “Tax code” (for example 3912 for IMU on the main home)',
                'Enter the reference year',
                'Pay through your bank’s online banking or the Revenue Agency website',
            ],
            doNow: [
                'Check whether your bank has an “F24 payment” section',
                'Check the tax codes on the notice you received',
            ],
            commonErrors: [
                'Getting the tax code, reference year or municipal cadastral code wrong.',
                'Paying after the deadline without the “ravvedimento operoso” procedure, then paying full penalties.',
                'Not keeping the payment receipt.',
            ],
            checklist: [
                'Tax code correct',
                'Tax code checked',
                'Reference year correct',
                'Amount entered correctly',
                'Electronic receipt saved',
            ],
            faqs: [
                {
                    q: '“F24: The Basics”: when is it needed?',
                    a: 'For tax deadlines set by your accountant, the municipality or the Revenue Agency.',
                },
                {
                    q: '“F24: The Basics”: what is the commonest mistake to avoid?',
                    a: 'Getting the tax code, reference year or municipal cadastral code wrong.',
                },
                {
                    q: '“F24: The Basics”: what is the first step?',
                    a: 'Check the “Section” (for example IMU and other local taxes).',
                },
            ],
            sources: [
                {
                    title: 'F24 – instructions',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Tax guidance',
                },
            ],
        },
        'iban-verifica-bonifici': {
            id: 'iban-verifica-bonifici',
            title: 'IBAN: Checking and Safe Transfers',
            seoTitle: 'IBAN Check: Send Bank Transfers Safely',
            seoDescription:
                'How to read an IBAN, check its structure, verify the beneficiary and the payment reference before confirming a transfer or instant payment.',
            audience: ['cittadini'],
            summary: 'How to read an IBAN and be sure you do not send money to the wrong recipient.',
            synthesis: 'The structure of the International Bank Account Number and safety checks before sending.',
            whenToDo: 'Before confirming a transfer, especially the first time you pay that recipient.',
            steps: [
                'Check that the IBAN starts with “IT” for Italy',
                'Use an online IBAN calculator to check the formal correctness of the code',
                'Enter the recipient’s name (beneficiary) correctly',
                'Check the payment reference carefully: it is essential to trace the payment',
            ],
            dontDo: [
                'Do not trust IBANs sent by SMS or email without a voice confirmation (risk of man-in-the-email fraud)',
                'Do not make instant transfers to strangers on classified sites',
            ],
            checklist: [
                'Full IBAN (27 characters for IT)',
                'Beneficiary checked',
                'Payment reference entered',
                'Transfer confirmed',
                'PDF receipt downloaded',
            ],
            faqs: [
                {
                    q: '“IBAN: Checking and Safe Transfers”: when is it needed?',
                    a: 'Before confirming a transfer, especially the first time you pay that recipient.',
                },
                {
                    q: '“IBAN: Checking and Safe Transfers”: what is the commonest mistake to avoid?',
                    a: 'Do not trust IBANs sent by SMS or email without a voice confirmation (risk of man-in-the-email fraud).',
                },
                {
                    q: '“IBAN: Checking and Safe Transfers”: what is the first step?',
                    a: 'Check that the IBAN starts with “IT” for Italy.',
                },
            ],
            sources: [
                {
                    title: 'Payment security',
                    organization: 'Banca d’Italia',
                    usedFor: 'Security standards',
                },
            ],
        },
        'deleghe-semplici-guida': {
            id: 'deleghe-semplici-guida',
            title: 'Simple Delegations: How to Write Them',
            seoTitle: 'Simple Delegation: Collect Post or Documents',
            seoDescription:
                'How to write a valid delegation in 2 minutes to collect mail or documents, with the data of both people and a copy of the delegator’s ID.',
            audience: ['cittadini', 'anziani'],
            summary: 'Cannot go and collect a parcel or a document? Learn to write a valid delegation in 2 minutes.',
            synthesis: 'A document by which one person authorises another to act on their behalf.',
            whenToDo: 'To collect post, documents at the town hall, or for simple procedures.',
            steps: [
                'Write your details (delegator): name, surname, place and date of birth, tax code',
                'Write the details of the person collecting (delegate): name, surname, place and date of birth',
                'State the subject: “Delegation to collect registered letter no. X”',
                'Sign legibly',
                'Always attach a photocopy of your identity document (front and back)',
            ],
            doNow: ['Prepare a photocopy of your identity card', 'Sign the delegation'],
            commonErrors: [
                'Forgetting the copy of the delegator’s identity document.',
                'Writing generic delegations without saying what must be collected or done.',
                'Using a simple delegation for acts that need a power of attorney or the body’s online service delegation.',
            ],
            checklist: [
                'Delegator details entered',
                'Delegate details entered',
                'Specific subject stated',
                'Handwritten signature present',
                'Copy of the delegator’s document attached',
            ],
            faqs: [
                {
                    q: '“Simple Delegations: How to Write Them”: when is it needed?',
                    a: 'To collect post, documents at the town hall, or for simple procedures.',
                },
                {
                    q: '“Simple Delegations: How to Write Them”: what is the commonest mistake to avoid?',
                    a: 'Forgetting the copy of the delegator’s identity document.',
                },
                {
                    q: '“Simple Delegations: How to Write Them”: what is the first step?',
                    a: 'Write your details (delegator): name, surname, place and date of birth, tax code.',
                },
            ],
            sources: [
                {
                    title: 'Delegation forms',
                    organization: 'Comuni d’Italia',
                    usedFor: 'Administrative practice',
                },
            ],
        },
        'autocertificazioni-guida': {
            id: 'autocertificazioni-guida',
            title: 'Self-Certifications: What They Are and How to Use Them',
            seoTitle: 'Self-Certification: Replace Certificates with a Signature',
            seoDescription:
                'When a signed self-certification replaces a certificate under DPR 445/2000, how to fill it in, and why a false statement is a crime.',
            audience: ['cittadini'],
            mainEntity: 'Ministro per la Pubblica Amministrazione',
            summary: 'Save time and money: for many documents you do not need to go to an office. A signed statement is enough.',
            synthesis: 'A substitutive declaration of certification under DPR 445/2000.',
            whenToDo:
                'To declare residence, household status, education qualification or birth to public offices or public service providers.',
            steps: [
                'Download a self-certification form (for example from the ANPR website or your municipality’s site)',
                'Fill in the fields with your real details',
                'Sign the document (no stamp duty is needed)',
                'Remember: public administrations are OBLIGED to accept it instead of certificates',
            ],
            doNow: [
                'Download the certificate or self-certification from ANPR with SPID',
                'Check whether the recipient is a public office',
            ],
            dontDo: [
                'Do not declare false information: it is a criminal offence',
                'Do not use self-certification with private parties (banks, insurers) unless they explicitly accept it',
            ],
            checklist: [
                'Correct form chosen',
                'Complete personal details',
                'Handwritten signature added',
                'Identity document ready to show or attach',
                'Recipient confirmed as a public body or public service provider',
            ],
            faqs: [
                {
                    q: '“Self-Certifications: What They Are and How to Use Them”: when is it needed?',
                    a: 'To declare residence, household status, education qualification or birth to public offices or public service providers.',
                },
                {
                    q: '“Self-Certifications: What They Are and How to Use Them”: what is the commonest mistake to avoid?',
                    a: 'Do not declare false information: it is a criminal offence.',
                },
                {
                    q: '“Self-Certifications: What They Are and How to Use Them”: what is the first step?',
                    a: 'Download a self-certification form (for example from the ANPR website or your municipality’s site).',
                },
            ],
            sources: [
                {
                    title: 'Substitutive declarations',
                    organization: 'Dipartimento della Funzione Pubblica',
                    usedFor: 'Legal reference',
                },
            ],
        },
    },
}
