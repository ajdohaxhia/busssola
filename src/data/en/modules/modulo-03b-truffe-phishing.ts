import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_03B: EnglishModuleTranslation = {
    id: 'modulo-03b-truffe-phishing',
    title: 'Specific Scam Cases',
    subtitle: 'Deep dive into fake Vinted support, fake courier smishing and online marketplace buyer fraud',
    description:
        'In-depth analysis of the most common scams affecting Vinted, online marketplaces and parcel delivery notifications in Italy, with immediate steps and evidence to preserve.',
    seoTitle: 'Specific Scams in Italy: Vinted, Fake Couriers & Marketplaces',
    seoDescription:
        'How to respond immediately to fake Vinted support links, fake courier parcel-fee SMS messages (smishing) and marketplace scams where a seller disappears after off-platform payment.',
    mainEntity: 'Polizia Postale / Vinted Help Center',
    topProcedures: [
        'Vinted “Fake Support” SMS and phishing link scam',
        'Fake courier parcel-held smishing texts',
        'Marketplace scams after paying outside Buyer Protection',
    ],
    lessons: {
        'vinted-wallet-scam': {
            id: 'vinted-wallet-scam',
            title: 'Vinted: The “Fake Support” Scam',
            seoTitle: 'Vinted Fake Support Scam in Italy: How to Protect Your Card',
            seoDescription:
                'How to recognise fake Vinted support SMS or WhatsApp messages asking for your card balance and what to do straight away.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'Vinted',
            summary: 'How to recognise fake Vinted support messages arriving via SMS or WhatsApp to steal your bank card details.',
            scenario:
                'You have just listed an item for sale. You receive an SMS that looks as if it came from Vinted: “Your item has been purchased! Click here to receive the money into your balance”. The link leads to a site identical to Vinted asking you to enter your credit card details and current card balance.',
            question: 'Why is Vinted contacting me by SMS when I have the App?',
            whatIsHappening:
                'Vinted NEVER contacts you by SMS or WhatsApp to manage payments. All transactions take place strictly inside the App, in the “Vinted Balance” section. External links exist to steal your details via phishing.',
            warningSigns: [
                'Receiving an SMS from generic senders or private numbers regarding Vinted sales.',
                'The link sent is not “vinted.it” but lookalike variants such as “vinted-it-ordini.com”.',
                'You are asked to enter your current card balance (so scammers know how much they can steal).',
                'The buyer insists on obtaining your email address or mobile phone number.',
            ],
            doNow: [
                'Close the link immediately and do not enter any details.',
                'Check the order status only inside the official Vinted App.',
                'Report the user who contacted you and block them.',
                'If you have already entered your card details, contact your bank immediately to block the card.',
            ],
            steps: [
                'Close the link immediately and do not enter any details.',
                'Check the order status only inside the official Vinted App.',
                'Report the user who contacted you and block them.',
                'If you have already entered your card details, contact your bank immediately to block the card.',
            ],
            dontDo: [
                'Never share your email address or phone number inside Vinted chats.',
                'Never trust screenshots of “payment completed” sent by buyers in chat.',
                'Never click links claiming “confirm receipt of funds”.',
            ],
            preserveEvidence: [
                'Screenshots of the SMS received and the sender number.',
                'Screenshots of the chat with the scamming buyer.',
            ],
            askHelpWhen: [
                'If you shared your card details or OTP (single-use verification) codes.',
                'If your Vinted account has been compromised.',
            ],
            whoCanHelp: [
                'Official Vinted Support (in-app)',
                'Your Bank',
                'Polizia Postale (Italy’s Cybercrime Police)',
            ],
            checklist: [
                'In-app payments only',
                'No links via SMS',
                'No email or phone shared in chat',
                'Check the website URL',
            ],
            sources: [
                {
                    title: 'Staying safe on Vinted: Avoiding scams',
                    organization: 'Vinted Help Center',
                    usedFor: 'Official selling procedures and phishing warnings.',
                },
            ],
            faqs: [
                {
                    q: '“Vinted: The ‘Fake Support’ Scam”: what is the most common mistake to avoid?',
                    a: 'Never share your email address or phone number inside Vinted chats.',
                },
                {
                    q: '“Vinted: The ‘Fake Support’ Scam”: who can I ask for help?',
                    a: 'You can turn to: Official Vinted Support (in-app); your Bank; the Polizia Postale. Ask for help especially if you provided your card details or OTP codes.',
                },
                {
                    q: '“Vinted: The ‘Fake Support’ Scam”: what is the first step?',
                    a: 'Close the link immediately and do not enter any details.',
                },
            ],
            newcomersNote:
                'On Italian resale platforms (such as Vinted, Subito or Wallapop), sellers never have to type their card balance or CVV to receive a buyer’s payout. Keep all messages and payments strictly inside the platform’s app so Buyer/Seller Protection applies.',
        },
        'smishing-fake-courier': {
            id: 'smishing-fake-courier',
            title: 'Fake Courier: SMS Texts and Held Parcels',
            seoTitle: 'Fake Courier SMS Scam (Smishing) in Italy: What to Do',
            seoDescription:
                'How to spot fake POSTE, SDA or DHL parcel-held SMS messages requesting 1.99€ fees and how to protect your phone and bank card.',
            audience: ['Adults', 'Parents'],
            mainEntity: 'Polizia Postale',
            summary: 'One of the most common phishing attempts: an SMS alerting you to a blocked parcel or delivery fees that need paying.',
            scenario:
                'You receive an SMS: “Your parcel is being held at our shipping centre. To release it, pay 1.99€ by clicking here: bit.ly/pacco-info”. Often the sender name displays as “POSTE”, “SDA” or “DHL”.',
            question: 'How do I tell whether a delivery message is genuine?',
            whatIsHappening:
                'This is “Smishing” (SMS phishing). Its goal is either to make you enter your credit card details on a cloned site to steal them, or to trick you into downloading malware (especially on Android) that steals your banking passwords.',
            warningSigns: [
                'Use of shortened links (bit.ly, t.co) or URLs not ending in official domains (e.g. .com instead of .it).',
                'The message creates false urgency (“Action required within 2 hours”).',
                'A request for tiny payments (just a couple of euros) to release delivery.',
                'The text arrives even when you are not expecting any parcel.',
            ],
            doNow: [
                'Do not click the link.',
                'If you are expecting a parcel, visit the seller’s or courier’s official website and type your tracking code manually.',
                'Block the sender number (even though these numbers are often spoofed or auto-generated).',
                'If you have already clicked and entered card details, follow our protocol for compromised card data.',
            ],
            steps: [
                'Do not click the link.',
                'If you are expecting a parcel, visit the seller’s or courier’s official website and type your tracking code manually.',
                'Block the sender number (even though these numbers are often spoofed or auto-generated).',
                'If you have already clicked and entered card details, follow our protocol for compromised card data.',
            ],
            dontDo: [
                'Never download apps suggested by an SMS link: they carry viruses that read your messages and steal banking codes.',
                'Do not reply to the SMS.',
            ],
            preserveEvidence: [
                'Take a screenshot of the SMS clearly showing both the message text and sender.',
            ],
            askHelpWhen: [
                'If after clicking the link your phone begins behaving strangely (battery draining suddenly, apps opening by themselves).',
                'If you entered personal or banking details.',
            ],
            whoCanHelp: [
                'Polizia Postale',
                'Official Poste Italiane / Courier Customer Support',
                'An IT technician (if you downloaded suspicious apps)',
            ],
            checklist: [
                'Do not click links',
                'Verify on the official site',
                'Delete the SMS',
                'Check tracking manually',
            ],
            sources: [
                {
                    title: 'Polizia Postale — Alerts on Smishing and Fake Delivery SMS Texts',
                    organization: 'Polizia di Stato',
                    usedFor: 'Recognising smishing campaigns and prevention.',
                },
            ],
            faqs: [
                {
                    q: '“Fake Courier: SMS Texts and Held Parcels”: what is the most common mistake to avoid?',
                    a: 'Never download apps suggested by an SMS link: they contain viruses that read your text messages and steal banking codes.',
                },
                {
                    q: '“Fake Courier: SMS Texts and Held Parcels”: who can I ask for help?',
                    a: 'You can turn to: the Polizia Postale; official Poste Italiane or courier customer support; an IT technician (if you downloaded suspicious apps)—especially if after clicking your phone starts behaving strangely (battery draining quickly or apps opening by themselves).',
                },
                {
                    q: '“Fake Courier: SMS Texts and Held Parcels”: what is the first step?',
                    a: 'Do not click the link.',
                },
            ],
        },
        'marketplace-buyer-protection': {
            id: 'marketplace-buyer-protection',
            title: 'Marketplace Scam: Buyer Side',
            seoTitle: 'Online Marketplace Scam in Italy: What Buyers Can Do',
            seoDescription:
                'Steps to take if a seller vanishes after off-platform payment on Vinted, eBay, Subito or Facebook: evidence, bank recall and Polizia Postale report.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'Polizia Postale',
            summary: 'What to do if you paid for an item on Vinted, eBay or Facebook and the seller vanished without shipping.',
            scenario:
                'You spotted an incredible deal on an iPhone or designer clothing. The seller asked you to pay outside the platform (for instance via a PostePay top-up or PayPal “Friends and Family”) to avoid platform fees. Once paid, their profile disappears or stops answering.',
            question: 'Can I get my money back if I paid outside the official system?',
            whatIsHappening:
                'You have suffered a marketplace scam. By leaving the official payment system, you gave up the platform’s “Buyer Protection”. Recovering money in these cases is very difficult, but reporting it to the police is vital to stop the scammer.',
            warningSigns: [
                'A price far below market value.',
                'The seller insists on untraceable payment methods or “Friends and Family” transfers.',
                'The profile was created very recently or has reviews that look copy-pasted.',
                'They send photos of ID documents (often stolen from previous victims) to “prove” who they are.',
            ],
            doNow: [
                'Contact the platform’s support team (Vinted, eBay, etc.) immediately to report the profile.',
                'If you paid using PayPal (Goods and Services), open a dispute right away.',
                'If you paid by bank transfer, contact your bank to see whether it can be cancelled or recalled (rare once more than 24h have passed).',
                'Gather every piece of data: screenshots of the chat, the scammer’s card number or IBAN, and the profile link.',
            ],
            steps: [
                'Contact the platform’s support team (Vinted, eBay, etc.) immediately to report the profile.',
                'If you paid using PayPal (Goods and Services), open a dispute right away.',
                'If you paid by bank transfer, contact your bank to see whether it can be cancelled or recalled (rare once more than 24h have passed).',
                'Gather every piece of data: screenshots of the chat, the scammer’s card number or IBAN, and the profile link.',
            ],
            dontDo: [
                'Never keep sending money if the scammer follows up demanding “extra shipping fees” or “customs taxes”: that is part of the scam.',
                'Do not insult the scammer: gather the evidence and go to the authorities.',
            ],
            preserveEvidence: [
                'The entire unedited chat history with the seller.',
                'Your payment receipt.',
                'Links to the profile and listing (while still visible).',
            ],
            askHelpWhen: [
                'As soon as you realise the seller has vanished or fails to provide a valid tracking code.',
            ],
            whoCanHelp: [
                'Vinted / eBay / Subito Help Centre',
                'Polizia Postale',
                'Your Bank (to block cards or flag the recipient IBAN)',
            ],
            checklist: [
                'Report the profile',
                'Open a payment dispute',
                'Save chat screenshots',
                'Prepare police report',
            ],
            sources: [
                {
                    title: 'Buying safely: Avoiding scams',
                    organization: 'Vinted Help Center',
                    usedFor: 'Rules on safe purchases and buyer protection.',
                },
            ],
            faqs: [
                {
                    q: '“Marketplace Scam: Buyer Side”: what is the most common mistake to avoid?',
                    a: 'Do not keep sending money if the scammer contacts you asking for “extra shipping costs” or “customs taxes”: that is part of the scam.',
                },
                {
                    q: '“Marketplace Scam: Buyer Side”: who can I ask for help?',
                    a: 'You can turn to: Vinted / eBay / Subito Help Centre; the Polizia Postale; your Bank (for card blocks or IBAN flagging)—especially as soon as you realise the seller has vanished or is not providing a valid tracking number.',
                },
                {
                    q: '“Marketplace Scam: Buyer Side”: what is the first step?',
                    a: 'Contact the platform’s support team (Vinted, eBay, etc.) straight away to report the profile.',
                },
            ],
        },
    },
}
