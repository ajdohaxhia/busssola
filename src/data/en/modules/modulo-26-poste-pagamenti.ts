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
            title: 'Registered Mail with Return Receipt',
            seoTitle: 'Registered Mail A/R: How to Send It',
            seoDescription:
                'How to send a registered letter with return receipt at the post office or online, fill in the orange card and keep proof of sending and delivery.',
            audience: ['cittadini'],
            mainEntity: 'Poste Italiane',
            summary: 'How to send a registered letter with return receipt, both from the post office and online.',
            synthesis: 'A postal service with proof of sending and of receipt by the addressee.',
            whenToDo: 'When you must send paper documents that need legal proof of receipt.',
            steps: [
                'Prepare the sealed envelope with sender and recipient addresses',
                'Fill in the “Registered mail” form and the “Return card” (ORANGE)',
                'Alternatively, use the Poste Italiane website to send it online (Poste prints and delivers it for you)',
                'Keep the receipt with the tracking code',
            ],
            doNow: [
                'Check whether you can use PEC (it saves time and money)',
                'If you use paper mail, make sure the postcode is correct',
            ],
            commonErrors: [
                'Losing the sending receipt with the tracking code.',
                'Not keeping the return card, which proves delivery.',
                'Using ordinary registered mail when you need proof of receipt.',
            ],
            checklist: [
                'Sender and recipient addresses checked',
                'A/R form filled in correctly',
                'Sending receipt kept',
                'Tracking checked online (optional)',
                'Return receipt received and kept',
            ],
            faqs: [
                {
                    q: '“Registered Mail with Return Receipt”: when is it needed?',
                    a: 'When you must send paper documents that need legal proof of receipt.',
                },
                {
                    q: '“Registered Mail with Return Receipt”: what is the commonest mistake to avoid?',
                    a: 'Losing the sending receipt with the tracking code.',
                },
                {
                    q: '“Registered Mail with Return Receipt”: what is the first step?',
                    a: 'Prepare the sealed envelope with sender and recipient addresses.',
                },
            ],
            sources: [
                {
                    title: 'Poste Italiane – registered mail',
                    organization: 'Poste Italiane',
                    usedFor: 'Postal procedures',
                },
            ],
        },
        'posteid-spid-recupero': {
            id: 'posteid-spid-recupero',
            title: 'PosteID/SPID: Recovering Your Credentials',
            seoTitle: 'PosteID: Recover SPID Password and Code',
            seoDescription:
                'What to do if you forgot your PosteID password or security code: reset the password, reactivate the app and avoid identity scams.',
            audience: ['cittadini', 'anziani'],
            mainEntity: 'Poste Italiane',
            summary: 'Forgot your PosteID password or code? Here is how to restore access to the most used SPID in Italy.',
            synthesis: 'Password reset and security code recovery for the PosteID digital identity.',
            whenToDo: 'When you do not remember the password, or the PosteID app asks for a code you do not remember.',
            steps: [
                'Go to the PosteID login page',
                'Click “Forgot your username or password?”',
                'Enter your tax code and follow the instructions by email or SMS',
                'For the app’s “PosteID code”, you may need to reset the app and set it up again with the new credentials',
            ],
            doNow: ['Keep the phone linked to your SPID at hand', 'Check your email'],
            commonErrors: [
                'Giving the PosteID code or OTPs to someone who calls pretending to be a Poste operator.',
                'Registering the recovery on a phone number that is not yours.',
                'Creating a new SPID instead of recovering the existing one, and then managing two identities.',
            ],
            checklist: [
                'Tax code entered',
                'Reset link received by email',
                'New password set',
                'PosteID app reactivated',
                'Access test done',
            ],
            faqs: [
                {
                    q: '“PosteID/SPID: Recovering Your Credentials”: when is it needed?',
                    a: 'When you do not remember the password, or the PosteID app asks for a code you do not remember.',
                },
                {
                    q: '“PosteID/SPID: Recovering Your Credentials”: what is the commonest mistake to avoid?',
                    a: 'Giving the PosteID code or OTPs to someone who calls pretending to be a Poste operator.',
                },
                {
                    q: '“PosteID/SPID: Recovering Your Credentials”: what is the first step?',
                    a: 'Go to the PosteID login page.',
                },
            ],
            sources: [
                {
                    title: 'PosteID support',
                    organization: 'Poste Italiane',
                    usedFor: 'Recovery procedures',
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
