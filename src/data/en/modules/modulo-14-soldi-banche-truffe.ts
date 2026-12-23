import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_14: EnglishModuleTranslation = {
    id: 'modulo-14-soldi-banche-truffe',
    title: 'Money, Banking and Scams',
    subtitle: 'Protecting your savings, reacting to fake transfers, vishing, marketplace fraud and PayPal disputes',
    description:
        'Practical English guides to protecting your bank account and online purchases in Italy: recalling fraudulent transfers, spotting spoofed bank vishing calls, disputing PayPal payments, avoiding fake courier texts and checking CONSOB before investing.',
    seoTitle: 'Money, Banking & Financial Scams in Italy: Defence Guides',
    seoDescription:
        'What to do in Italy if you face a bank transfer scam, fake bank security call (vishing), marketplace fraud, PayPal dispute, fake courier SMS or online trading scam.',
    mainEntity: 'Polizia Postale / Bank of Italy / CONSOB',
    topProcedures: [
        'How to react to a scam bank transfer (first 10 min)',
        'How to tell if a call from your bank is fake (vishing)',
        'How to dispute a PayPal payment and convert to a claim',
        'How to react to a marketplace scam (Vinted / eBay / Subito)',
        'How to spot a fake courier parcel text (smishing)',
        'How to verify online trading and crypto platforms via CONSOB',
    ],
    lessons: {
        'reagire-bonifico-truffa': {
            id: 'reagire-bonifico-truffa',
            title: 'How to React to a Scam Bank Transfer (First 10 min)',
            seoTitle: 'Scam Bank Transfer in Italy: First 10 Minutes & SEPA Recall',
            seoDescription:
                'What to do in Italy right after sending a transfer to a scammer: call your bank, try to cancel it, ask for a SEPA recall and report it to the police.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'Polizia Postale',
            summary: 'Immediate actions to take in the first minutes after sending money to a scammer by bank transfer.',
            synthesis: 'Speed is everything: an ordinary transfer can be revoked only until it has been executed. An instant one is irrevocable: all you can do is ask your bank for a “recall” straight away.',
            whenToDo: 'Immediately after realising that the recipient is a scammer.',
            scenario: 'You have just sent a bank transfer for an online purchase or to “help a relative” and realise you were deceived.',
            prerequisites: ['Have the transfer TRN or CRO (Italian interbank transaction reference) code to hand'],
            whatToPrepare: [
                'Recipient details (IBAN)',
                'Exact transfer amount',
                'Your banking app or customer-support phone number',
            ],
            estimatedCosts: 'Transfer recall bank fee (varies by bank)',
            timeToComplete: '10 minutes',
            steps: [
                'Log in to your banking app and try clicking “Revoke transfer” (if it is an ordinary transfer still within cut-off limits)',
                'If cancellation is unavailable, call your bank’s Fraud Department straight away',
                'Explicitly ask to trigger the SEPA “Recall” procedure for suspected fraud',
                'Inform the bank that you will file a formal police report immediately',
                'If you also gave away OTP codes (single-use verification codes) or login credentials, ask to block online banking',
            ],
            doNow: [
                'Call your bank’s fraud service',
                'Try to revoke the transfer inside your banking app',
            ],
            dontDo: [
                'Do not call the scammer first to “ask for explanations”',
                'Do not wait until the branch opens if it is night-time: call the 24/7 emergency numbers',
            ],
            commonErrors: [
                'Assuming your bank can reverse an instant SEPA transfer with a single click',
                'Forgetting to file a formal police report immediately after calling your bank',
            ],
            ifYouHaveProblems: [
                'If your bank says it cannot do anything, insist that it sends a fraud notification to the recipient’s bank anyway',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To report the fraud and read official legal guidance',
                    beforeOpening: ['Prepare screenshots of the scam'],
                },
            ],
            checklist: [
                'Bank contacted',
                'Recall / revocation procedure started',
                'Scammer’s IBAN noted for the police report',
                'Police report ready to be filed',
            ],
            sources: [
                {
                    title: 'Instant credit transfers (in Italian)',
                    organization: 'Banca d’Italia',
                    usedFor: 'Why they cannot be cancelled',
                },
                {
                    title: 'Payment scams and cybersecurity (in Italian)',
                    organization: 'Banca d’Italia',
                    usedFor: 'What to do and when a refund is due',
                },
                {
                    title: 'Instant transfers: benefits, risks and protections (in Italian)',
                    organization: 'Banca d’Italia',
                    usedFor: 'Share of money returned by banks',
                },
                {
                    title: 'SEPA transfer: revocation and recall (in Italian)',
                    organization: 'Poste Italiane',
                    usedFor: 'Deadline and conditions for a recall',
                },
            ],
            faqs: [
                {
                    q: 'What is a transfer recall? Does it always work?',
                    a: 'No. It is the request to return the money that your bank sends to the recipient’s bank, and it succeeds only if the recipient agrees. At Poste Italiane, for example, you must ask within 10 working days of the transfer.',
                },
                {
                    q: 'I made the transfer to the scammer myself: does the bank have to refund me?',
                    a: 'Usually not: the refund required by law covers payments you did not authorise, and the Banking and Financial Ombudsman (ABF) does not handle those made with your consent. Ask anyway: in the second half of 2024 banks returned 29% of the money lost to transfer scams.',
                },
            ],
            newcomersNote:
                'Since October 2025, Italian and euro-area banks provide mandatory free Verification of Payee (VoP), warning you before payment if the recipient name does not match the IBAN. Keep your CRO/TRN code ready when calling your bank’s toll-free fraud desk and follow up with a police report at Polizia Postale (commissariatodips.it) or Carabinieri.',
        },
        'capire-chiamata-banca-falsa': {
            id: 'capire-chiamata-banca-falsa',
            title: 'How to Tell If a Call From Your Bank Is Fake',
            seoTitle: 'Fake Bank Calls (Vishing) in Italy: Caller ID Spoofing Defence',
            seoDescription:
                'How to recognise vishing calls impersonating your Italian bank’s anti-fraud team, why caller ID can be spoofed and what never to share.',
            audience: ['Adults', 'Prevention'],
            mainEntity: 'CERTFin',
            summary: 'Spot the “vishing” (voice phishing) techniques used by scammers pretending to be bank operators.',
            synthesis: 'Your real bank will NEVER ask you for OTP codes or instruct you to move money to keep it “safe”.',
            whenToDo: 'Every time you receive an unexpected call from “your bank”, even when the caller number looks genuine.',
            scenario: 'You receive a call from a number that matches your bank. The caller claims there are suspicious transactions and says you must transfer your money to a “safe account”.',
            prerequisites: ['Understanding that caller phone numbers can be faked (spoofing)'],
            whatToPrepare: ['No documents (you must not share any information on the call)'],
            estimatedCosts: 'Free',
            timeToComplete: '2 minutes',
            steps: [
                'Listen closely: if the caller rushes you or creates alarm, be suspicious',
                'If they ask for an OTP code you just received by SMS, hang up immediately',
                'If they tell you to make a bank transfer to another account to “protect your money”, it is a scam',
                'Hang up and dial the official bank number printed on the back of your card yourself',
                'Never use your phone’s “call back” button: type the official number manually',
            ],
            doNow: [
                'Hang up on the suspicious call',
                'Dial your bank’s official number yourself',
            ],
            dontDo: [
                'Never read aloud verification codes received by SMS',
                'Never confirm sensitive data such as passwords or PINs',
                'Never install remote-access apps (such as AnyDesk) if an operator asks you to',
            ],
            commonErrors: [
                'Trusting the call because the number shown on screen is your bank’s genuine number (caller-ID spoofing)',
                'Panicking at threats such as “account blocked” or “theft in progress”',
            ],
            warningSigns: [
                'An SMS, for example in Nexi’s name, reports a suspicious payment or a “limited” card and asks you to call a number: a fake operator answers, sometimes backed up by a fake police officer',
            ],
            ifYouHaveProblems: [
                'If you have already given out codes, call your bank’s official number straight away to freeze access',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To learn how to spot new vishing techniques',
                    beforeOpening: [],
                },
            ],
            checklist: [
                'Call ended immediately',
                'No codes shared',
                'Verified by calling the official number myself',
            ],
            sources: [
                {
                    title: 'CERTFin — Payment Security and Vishing Prevention',
                    organization: 'CERTFin',
                    usedFor: 'Defence techniques',
                },
                {
                    title: 'Polizia Postale — Commissariato di P.S. Online: Reports and Complaints',
                    organization: 'Polizia di Stato',
                    usedFor: 'Fake Nexi SMS messages and the official reporting channel',
                },
                {
                    title: 'Blocking of calls with a fake number (in Italian)',
                    organization: 'AGCOM',
                    usedFor: 'Which calls are stopped and which are not',
                },
                {
                    title: 'Beware of spoofing scams (in Italian)',
                    organization: 'Polizia di Stato',
                    usedFor: 'Faked numbers and fake officers',
                },
            ],
            faqs: [
                {
                    q: 'Now that fake numbers are blocked, can I trust the one on my display?',
                    a: 'No. Since 19 November 2025, calls from abroad showing an Italian number have been stopped, except those from people who are really travelling. But the trick can also start from within Italy: the number on the display does not prove who is calling you.',
                },
                {
                    q: 'They put me through to the Polizia Postale to confirm: is it real?',
                    a: 'No, it is part of the scam. The display may show the genuine number of a police office, and they even invite you to check it on the Internet. Hang up and call your bank or 112 yourself.',
                },
            ],
        },
        'contestare-pagamento-paypal': {
            id: 'contestare-pagamento-paypal',
            title: 'How to Dispute a PayPal Payment',
            seoTitle: 'How to Dispute a PayPal Payment in Italy: Resolution Centre',
            seoDescription: 'Open a PayPal dispute within 180 days of payment (30 days from delivery if not as described), escalate to a claim within 20 days and check the exclusions.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'PayPal',
            summary: 'In the Resolution Centre you have 180 days from payment (30 from delivery if the item differs). It is free; escalate to a claim within 20 days.',
            question: 'I paid with PayPal and something is wrong: how do I get my money back?',
            synthesis: 'Open a dispute in the Resolution Centre and talk to the seller. If you cannot settle it, escalate it to a claim within 20 days: otherwise it closes by itself and cannot be reopened.',
            whenToDo: 'When the item does not arrive or is significantly different from the description. A charge you did not authorise must be reported straight away, using the dedicated option.',
            whereToDo: 'In the Resolution Centre of your PayPal account (website or app).',
            scenario: 'You bought clothes online with PayPal and the parcel arrives empty, or with a completely different item.',
            estimatedCosts: 'Free (any return shipping is at your expense)',
            timeToComplete: '15 minutes to open it; the decision on a claim usually comes within 14 days',
            prerequisites: [
                'Having paid for a purchase from your PayPal account with “Goods and Services”, not “Friends and Family”',
                'Not having already been refunded in another way',
            ],
            whatToPrepare: [
                'PayPal transaction ID',
                'The original listing or description (screenshot)',
                'Photos of the parcel and the item received',
                'Messages exchanged with the seller',
            ],
            steps: [
                'Message the seller: this is often enough to get a refund or a new shipment',
                'In the Resolution Centre click “Report a problem”, choose the payment and the type of problem (not received or significantly not as described)',
                'Inside the dispute, write to the seller and attach your evidence',
                'If you cannot settle it, click “Escalate to a PayPal claim” within 20 days of opening (PayPal may ask you to wait at least 7 days from payment)',
                'Reply in time if PayPal asks for more information',
                'If PayPal asks you to send the item back, use shipping with proof of delivery: you pay for the return',
            ],
            officialLinksV2: [
                {
                    label: 'PayPal Resolution Centre (in Italian)',
                    ente: 'PayPal',
                    useWhen: 'To open the dispute and follow it',
                    beforeOpening: ['Access to your PayPal account', 'Transaction ID'],
                },
                {
                    label: 'PayPal Buyer Protection terms (in Italian)',
                    ente: 'PayPal',
                    useWhen: 'To check deadlines, exclusions and return costs',
                    beforeOpening: ['Type of problem and payment date'],
                },
            ],
            preserveEvidence: [
                'Screenshots of the listing and description',
                'Messages with the seller',
                'Photos of the parcel and item, tracking and shipping receipts',
            ],
            commonErrors: [
                'Waiting too long: for an item that differs, the 30 days from delivery count',
                'Not escalating the dispute to a claim within 20 days: it closes by itself',
                'Having paid with “Friends and Family”: those payments are not covered',
                'Disputing the same payment with both PayPal and your bank: you have to choose one route',
            ],
            dontDo: [
                'Do not close the dispute until you have the refund: you cannot reopen it',
                'Do not accept refund promises outside PayPal in exchange for closing it',
            ],
            ifYouHaveProblems: [
                'A payment you did not make: “Report a problem”, choose unauthorised activity. The limit is 13 months, but act at once',
                'PayPal rejects the claim and you paid by card: ask your bank or card issuer for a chargeback',
                'Excluded purchase (for example vehicles, property or gift cards): Buyer Protection does not cover it, consumer rights still apply',
            ],
            whoCanHelp: [
                'PayPal support, from the Resolution Centre',
                'Your bank or card issuer',
                'A consumer association',
            ],
            checklist: [
                'Dispute opened within the right deadline',
                'Evidence attached',
                '20-day deadline for the claim saved in your calendar',
                'Tracked return, if PayPal asks for it',
            ],
            faqs: [
                {
                    q: 'By when can I dispute a PayPal payment?',
                    a: 'For an item not received, within 180 days of payment. For an item significantly not as described, within 30 days of delivery or 180 days of payment, whichever comes first.',
                },
                {
                    q: 'What is the difference between a dispute and a claim?',
                    a: 'A dispute is for settling things with the seller. With a claim you ask PayPal to review the case and decide: open it within 20 days of the dispute.',
                },
                {
                    q: 'How long does PayPal take to decide?',
                    a: 'Usually within 14 days, but some cases take more than 30 days.',
                },
                {
                    q: 'I paid with “Friends and Family”: can I dispute it?',
                    a: 'Buyer Protection does not cover payments between private people sent that way. If it is a scam, report it to PayPal, your bank and the Postal Police.',
                },
                {
                    q: 'Can I run a PayPal claim and a chargeback together?',
                    a: 'No, you must choose one route: if you dispute with your card issuer, PayPal closes its case. After an unfavourable PayPal decision you can still go to the card issuer.',
                },
                {
                    q: 'Do I also have rights against the seller?',
                    a: 'Yes, if the seller is a business and you buy as a consumer: for online purchases you generally have 14 days to withdraw, and a legal warranty for defects that appear within 2 years of delivery.',
                },
            ],
            sources: [
                {
                    title: 'PayPal Buyer Protection programme (in Italian)',
                    organization: 'PayPal',
                    usedFor: '180 and 30 day deadlines, exclusions, return costs and chargeback',
                },
                {
                    title: 'How to escalate a PayPal dispute to a claim (in Italian)',
                    organization: 'PayPal',
                    usedFor: '20-day limit, 7-day wait and decision times',
                },
                {
                    title: 'Reporting an unauthorised transaction (in Italian)',
                    organization: 'PayPal',
                    usedFor: '13-month limit for unauthorised payments',
                },
                {
                    title: 'Consumer Code, art. 52 (right of withdrawal, in Italian)',
                    organization: 'Normattiva',
                    usedFor: '14-day withdrawal for distance purchases',
                },
                {
                    title: 'Consumer Code, art. 133 (seller’s liability, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Defects appearing within 2 years of delivery',
                },
            ],
            newcomersNote: 'The pages linked here are the PayPal terms for Italy, mostly in Italian. If your PayPal account is registered in another country, read the Buyer Protection terms of that country.',
        },
        'reagire-truffa-marketplace': {
            id: 'reagire-truffa-marketplace',
            title: 'How to React to a Marketplace Scam (Vinted/eBay/Subito)',
            seoTitle: 'Marketplace Scams in Italy (Vinted, eBay, Subito): Buyer Steps',
            seoDescription:
                'What to do straight away if you are scammed on Vinted, eBay or Subito: freeze escrow payout, collect chat screenshots and report to Polizia Postale.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'Polizia Postale',
            summary: 'What to do if you are scammed during a private sale on online marketplace platforms.',
            synthesis: 'Act immediately inside the platform app to freeze the payout to the seller.',
            whenToDo: 'As soon as you discover the item received is counterfeit, damaged or the seller has disappeared.',
            scenario: 'You bought a smartphone on Subito or Vinted using the platform’s built-in checkout, but received a parcel containing a brick.',
            prerequisites: ['Having completed the purchase through the site’s internal payment system'],
            whatToPrepare: [
                'Screenshots of the chat',
                'Photos of the parcel and shipping label',
                'Unboxing video (if available)',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '20 minutes',
            steps: [
                'Do not tap “Everything is OK” or “Confirm receipt” inside the app',
                'Tap “I have an issue” or “Dispute” on the order page',
                'Report the user to the marketplace customer-support team',
                'Save the entire chat history (take screenshots before the seller can delete messages or get suspended)',
                'If the loss exceeds a few tens of euros, file a police report with the Polizia Postale or the Carabinieri',
            ],
            doNow: [
                'Freeze the payout inside the marketplace app',
                'Take screenshots of the chat and listing',
            ],
            dontDo: [
                'Do not move the conversation onto WhatsApp: stay inside the platform chat',
                'Do not accept excuses from the seller asking you to wait “a few days” before raising a dispute',
            ],
            commonErrors: [
                'Paying outside the platform (e.g. a PostePay top-up): platform protection is nil in that case',
                'Throwing away the parcel’s original outer packaging',
            ],
            ifYouHaveProblems: [
                'If the marketplace cannot resolve the claim, check whether your credit card includes online-purchase protection insurance',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To report the seller if the platform does not resolve it: it does not replace a police report',
                    beforeOpening: ['Prepare the seller’s details and payment records'],
                },
            ],
            checklist: [
                'Dispute opened on the platform',
                'Customer support contacted',
                'Screenshots saved',
                'Police report filed (if needed)',
            ],
            sources: [
                {
                    title: 'Safe Online Shopping',
                    organization: 'Polizia di Stato',
                    usedFor: 'Prevention and reporting',
                },
            ],
        },
        'riconoscere-finto-corriere': {
            id: 'riconoscere-finto-corriere',
            title: 'How to Spot a Fake Courier Message',
            seoTitle: 'Fake Courier SMS & Email Scams in Italy: ACN Defence Guide',
            seoDescription:
                'How to tell genuine BRT, Poste or UPS delivery notifications from smishing texts demanding €1.99 or 2 euros to clear customs.',
            audience: ['Adults', 'Prevention'],
            mainEntity: 'ACN',
            summary: 'How to protect yourself from SMS texts and emails demanding payment to release parcels held in customs or never ordered.',
            synthesis: 'No genuine courier (BRT, Poste, UPS) will ever ask you for money by SMS to release a delivery.',
            whenToDo: 'Every time you receive a message about a parcel delivery, especially if it contains a link.',
            scenario: 'You receive an SMS: “Your parcel is held at customs, pay €1.99 to release it”. There is a link that looks like the courier’s website.',
            prerequisites: ['Healthy caution toward unsolicited urgent messages'],
            whatToPrepare: ['No documents needed'],
            estimatedCosts: 'Free',
            timeToComplete: '1 minute',
            steps: [
                'Inspect the wording: there are often spelling mistakes or odd accents',
                'Check the link: if the address is not the official website (e.g. bit.ly or unfamiliar domains), it is a scam',
                'Do not click the link under any circumstances',
                'If you really are waiting for a parcel, visit the courier’s official site and enter your tracking number manually',
                'Report the message as spam and delete it',
            ],
            doNow: [
                'Ignore and delete the message',
                'Block the sender',
            ],
            dontDo: [
                'Never enter your credit card details “just to pay 2 euros”',
                'Do not download attached files or apps recommended in the message',
            ],
            commonErrors: [
                'Trusting the message simply because you happen to be expecting a parcel (scammers blast millions of texts at random)',
                'Assuming that because the amount is small it cannot be a scam',
            ],
            ifYouHaveProblems: [
                'If you already entered your card details, block the card right away: their goal was to steal your card details, not 2 euros. Check your statement too: the card is often used to set up subscriptions with recurring charges of tens of euros a month',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To learn how to distinguish genuine notices from fake ones',
                    beforeOpening: [],
                },
            ],
            checklist: [
                'Link NOT clicked',
                'Message deleted',
                'Sender blocked',
            ],
            sources: [
                {
                    title: 'Smishing and Parcel Scams',
                    organization: 'National Cybersecurity Agency (ACN)',
                    usedFor: 'Security alert',
                },
                {
                    title: 'Polizia Postale — Online Police Station (Commissariato di PS Online)',
                    organization: 'Polizia Postale',
                    usedFor: 'Phishing and smishing alerts, reports',
                },
            ],
        },
        'truffa-trading-online': {
            id: 'truffa-trading-online',
            title: 'Investment Scams (Online Trading)',
            seoTitle: 'Online Trading & Crypto Scams in Italy: CONSOB Checks',
            seoDescription:
                'How to check CONSOB authorisation and blacklists in Italy before depositing €250 into advertised crypto or share trading platforms.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'CONSOB',
            summary: 'How to spot bogus trading platforms promising easy profits from cryptocurrency or shares.',
            synthesis: 'Check CONSOB (Italy’s financial markets regulator) authorisation and distrust promises of unrealistic above-market returns.',
            whenToDo: 'Before depositing even a single euro into platforms advertised on social media or pitched by phone.',
            scenario: 'You saw an advert featuring a celebrity talking about a new way to make money with Bitcoin. You sign up and an “adviser” calls to get you to make a first deposit of €250.',
            prerequisites: ['Access to the CONSOB website'],
            whatToPrepare: [
                'Platform name',
                'Website URL',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '10 minutes to check',
            steps: [
                'Check whether the broker appears on the register of authorised firms on the CONSOB website',
                'Check CONSOB’s “Warning” section for flagged or blocked websites',
                'Look for independent reviews (not testimonials hosted on the broker’s own site)',
                'Cut off all contact if anyone demands money to “unlock” withdrawals',
            ],
            doNow: [
                'Check the CONSOB list of authorised brokers',
                'Check the CONSOB Blacklist',
            ],
            dontDo: [
                'Never invest money you cannot afford to lose',
                'Never let anyone access your computer remotely using software such as AnyDesk or TeamViewer',
                'Do not believe anyone claiming the risk is zero',
            ],
            commonErrors: [
                'Believing an initial small payout is genuine profit (it is bait to make you deposit far more)',
                'Paying extra “taxes” or “fees” to get your own money back (this is a second theft)',
            ],
            ifYouHaveProblems: [
                'If you have already sent money and cannot withdraw it, stop all further payments immediately and file a police report',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To verify whether a trading platform is legally authorised',
                    beforeOpening: [],
                },
            ],
            checklist: [
                'CONSOB authorisation checked',
                'Blacklist consulted',
                'Remote-control apps NOT installed',
            ],
            sources: [
                {
                    title: 'Watch Out for Scams!',
                    organization: 'CONSOB',
                    usedFor: 'Anti-fraud financial handbook',
                },
            ],
            newcomersNote:
                'Under Italian law (TUF), only firms authorised by CONSOB / Bank of Italy or properly passported EU intermediaries—and financial advisers listed on the official OCF register (organismocf.it)—may legally offer investment services in Italy. Use CONSOB’s public “Occhio alle truffe” warnings before sending funds.',
        },
        'bloccare-carta-clonata': {
            id: 'bloccare-carta-clonata',
            title: 'How to block a cloned card',
            seoTitle: 'Cloned card in Italy: how to block it immediately',
            seoDescription:
                'Emergency procedure to block a cloned credit or debit card at once: your bank’s 24/7 blocking line or app, the blocking code and checking the statement for other suspicious transactions.',
            audience: ['adults', 'victims'],
            mainEntity: 'Bank of Italy',
            summary:
                'Emergency procedure to block a credit or debit card instantly in the event of unauthorised use.',
            synthesis:
                'Blocking the card is the only action that immediately stops further theft from your account.',
            whenToDo: 'As soon as you receive an SMS about a suspicious payment or can no longer find your card.',
            scenario:
                'You receive a purchase notification from a foreign website that you did not make, or you realise you have lost your wallet.',
            prerequisites: ['You are the cardholder or you have the cardholder’s details'],
            whatToPrepare: [
                'Last 4 digits of the card (if available)',
                'Codice Fiscale (Italian tax code)',
                'Your bank’s card-blocking number',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '2 minutes',
            steps: [
                'Call your bank’s card-blocking line immediately (open 24/7)',
                'Alternatively, use the “Block card” option in your bank’s app',
                'Give the operator your details and the reason for the block',
                'Write down the “blocking code” you are given (it is the legal proof that the block was made)',
                'Check the statement for any other suspicious transactions',
            ],
            doNow: [
                'Use the bank’s app for an instant block',
                'Call the blocking line if the app is not accessible',
            ],
            dontDo: [
                'Do not wait until the next morning to call',
                'Do not contact the Carabinieri first: blocking must be the first thing you do',
            ],
            commonErrors: [
                'Thinking that blocking your bank account also blocks the physical card',
                'Not writing down the blocking code given to you over the phone',
            ],
            ifYouHaveProblems: [
                'If you cannot find the blocking number, call your bank’s general number and ask for the blocking service',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To understand your rights if your card is cloned',
                    beforeOpening: ['Check your bank’s contact details'],
                },
            ],
            checklist: [
                'Card blocked via the app or by phone',
                'Blocking code saved',
                'Bank notifications enabled for the future',
            ],
            sources: [
                {
                    title: 'Guide to electronic payments',
                    organization: 'Bank of Italy',
                    usedFor: 'Security procedures',
                },
            ],
        },
        'disconoscere-operazione-bancaria': {
            id: 'disconoscere-operazione-bancaria',
            title: 'How to dispute an unauthorised bank transaction',
            seoTitle: 'Disputing a fraudulent card payment in Italy: refund and ABF',
            seoDescription:
                'How to dispute fraudulent payments and claim a refund from your bank in Italy: dispute form, documents to attach, PEC or recorded post and the 13-month deadline.',
            audience: ['adults', 'victims'],
            mainEntity: 'Banking and Financial Ombudsman (ABF)',
            summary:
                'Formal procedure for disputing fraudulent payments and requesting a refund from your bank.',
            synthesis:
                'The bank must refund transactions you did not authorise. It may keep at most €50 in some cases of a lost or stolen card, and nothing if you could not have noticed beforehand; it does not refund in cases of intent or gross negligence (D.Lgs. 11/2010).',
            whenToDo:
                'Immediately, as soon as you discover the charge. The legal deadline to dispute a transaction is 13 months from the charge date; the bank refunds by the first working day after the dispute, except in cases of intent or gross negligence.',
            scenario:
                'You have blocked your card because it was cloned and now need to formalise the claim to get back the €200 that was taken from you.',
            prerequisites: [
                'You have already blocked the card (and your online banking access, if that is where the fraud started)',
            ],
            whatToPrepare: [
                'Copy of the police report, if you have already filed one',
                'The card’s blocking code',
                'Dispute form (provided by the bank)',
                'Statement with the transaction highlighted',
                'Full screenshots of any misleading SMS, emails or messages you received (in phishing cases)',
            ],
            estimatedCosts: 'Free',
            timeToComplete:
                '30 minutes for the claim; the bank must refund by the next working day, unless fraud is suspected',
            steps: [
                'Download the dispute form from your bank’s website or ask for it at the branch',
                'Complete the form stating the date, time, amount and type of the fraudulent transaction',
                'Attach your identity document and, if you have already filed one, a copy of the police report',
                'Send everything by PEC or recorded delivery to the bank, or hand it in at the branch and ask for a stamped copy as receipt',
                'File a report with the Polizia or Carabinieri: it is not required for the refund, but the bank may ask for it later',
            ],
            doNow: [
                'Send the dispute form by PEC',
                'File the police report',
            ],
            dontDo: [
                'Do not send the claim by ordinary email',
                'Do not wait: dispute it immediately, and in any case within 13 months of the charge',
            ],
            commonErrors: [
                'Putting off the dispute because you have not filed a police report yet',
                'Forgetting to sign the form',
            ],
            ifYouHaveProblems: [
                'If the bank refuses the refund or does not reply within 15 working days, you can file an online appeal with the ABF. Remember that it is up to the bank to prove any gross negligence on your part (D.Lgs. 11/2010)',
            ],
            officialLinksV2: [
                {
                    useWhen: 'If the bank does not refund the sums you disputed',
                    beforeOpening: ['Make sure you have the bank’s written refusal'],
                },
            ],
            checklist: [
                'Form completed and signed',
                'Trackable dispatch made (PEC or recorded delivery)',
                'Copy of all the documentation saved',
                'Police report filed',
            ],
            sources: [
                {
                    title: 'Unauthorised payment transactions (in Italian)',
                    organization: 'Banca d’Italia',
                    usedFor: 'Refund, police report and re-charging',
                },
                {
                    title: 'D.Lgs. 11/2010, art. 10 (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'What the bank has to prove',
                },
                {
                    title: 'The ABF in plain language (in Italian)',
                    organization: 'Banking and Financial Ombudsman (ABF)',
                    usedFor: 'Cost and deadlines of the appeal',
                },
            ],
            faqs: [
                {
                    q: 'Do I have to file a police report to get a refund from the bank?',
                    a: 'No. The law does not require it and the bank cannot demand it to open the claim, although it may ask for it later.',
                },
                {
                    q: 'The bank says my code was used: do I lose the refund?',
                    a: 'Not for that reason. The use of the code alone does not prove that you authorised the payment or were careless: it is up to the bank to prove fraud or gross negligence.',
                },
                {
                    q: 'The bank has already refunded me: can it take the money back?',
                    a: 'Yes, if after its checks it concludes that you acted with fraud or gross negligence, for example by giving your codes to someone. If you disagree you can complain and then appeal.',
                },
                {
                    q: 'How much does an appeal to the Banking and Financial Ombudsman (ABF) cost?',
                    a: '20 euros, which the bank gives back if you win even in part. You do not need a lawyer. You have 12 months from your complaint to the bank.',
                },
            ],
        },
        'salvare-prove-truffa-online': {
            id: 'salvare-prove-truffa-online',
            title: 'How to preserve digital evidence of an online scam',
            seoTitle: 'Saving evidence of an online scam in Italy: screenshots and receipts',
            seoDescription:
                'The correct method for collecting digital evidence valid for a police report or a refund request: full chat screenshots, the original listing, order emails, payment receipts and a backup.',
            audience: ['adults', 'victims'],
            mainEntity: 'Polizia Postale',
            summary:
                'The correct method for collecting digital evidence that is valid for a police report or a refund request.',
            synthesis: 'Do not delete anything: screenshots and receipts are your only legal weapons.',
            whenToDo: 'As soon as you suspect you are the victim of a scam, before the scammer disappears.',
            scenario:
                'You realise that the website you bought from is fake and the seller is not responding. You need to gather everything before going to the police.',
            prerequisites: ['Access to the chats and emails exchanged'],
            whatToPrepare: ['Smartphone or PC', 'Cloud storage or a USB stick for the backup'],
            estimatedCosts: 'Free',
            timeToComplete: '15 minutes',
            steps: [
                'Take screenshots of the whole chat, making sure the phone number or user ID is visible',
                'Save the original sales listing (even if it says “no longer available”)',
                'Save the order confirmation email and the payment receipt (PayPal, bank transfer, etc.)',
                'Do not delete the SMS messages or WhatsApp chats: the police may need the original files',
                'If possible, print everything as a PDF so you have a copy ready for the report',
            ],
            doNow: ['Take the screenshots now', 'Save the emails in a dedicated folder'],
            dontDo: [
                'Do not delete the chat “out of anger” or to tidy up',
                'Do not edit or crop the screenshots: they must be intact',
            ],
            commonErrors: [
                'Saving only part of the conversation',
                'Forgetting to save the URL (web address) of the fraudulent website',
            ],
            ifYouHaveProblems: [
                'If the website has disappeared, try searching for it on the “Wayback Machine” (Archive.org) to see whether a saved copy exists',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To send an online pre-report: for now it is on trial only at some offices in Lazio',
                    beforeOpening: ['Make sure you have all the files ready'],
                },
            ],
            checklist: [
                'Chat saved in full',
                'Payment receipt saved',
                'Website URL noted',
                'Backup made on a second device',
            ],
            sources: [
                {
                    title: 'Reporting online crimes (in Italian)',
                    organization: 'Polizia Postale',
                    usedFor: 'Online pre-report and offices in the trial',
                },
                {
                    title: 'The criminal complaint (in Italian)',
                    organization: 'Polizia di Stato',
                    usedFor: 'Deadline and contents of the complaint',
                },
            ],
            faqs: [
                {
                    q: 'Where do I report an online scam?',
                    a: 'At a Polizia di Stato office, including the Polizia Postale, or at a Carabinieri station. The police’s online pre-report (pre-denuncia) is for now on trial only at some offices in Lazio, and you still have to confirm it in person within 48 hours.',
                },
                {
                    q: 'How long do I have to file a criminal complaint (querela)?',
                    a: 'Three months from when you discover the scam. Usually, without a querela, the offender is not prosecuted: so state clearly that you are asking for them to be punished.',
                },
            ],
        },
    },
}
