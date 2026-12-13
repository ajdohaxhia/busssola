import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_18: EnglishModuleTranslation = {
    id: 'modulo-18-consumatori',
    title: 'Consumer Rights',
    subtitle: 'Returns, guarantees, chargebacks and complaints',
    description:
        'Know your rights when you buy online or in a shop: returns, 2-year legal guarantee, chargebacks, PayPal disputes, telecom complaints and energy bills explained simply.',
    seoTitle: 'Consumer Rights in Italy: Returns, Guarantees and Complaints',
    seoDescription:
        'How to return an online purchase, what to do with a lost parcel or a faulty product, how chargeback and Conciliaweb work, and how to dispute an energy bill.',
    mainEntity: 'AGCM / AGCOM / ARERA',
    topProcedures: [
        'Returning an online purchase',
        'Handling a lost or damaged parcel',
        'Claiming for a faulty product',
        'Card chargeback and PayPal disputes',
        'Complaints for telecoms and energy',
    ],
    italianOnlyLessons: {
        'garanzia-legale': {
            id: 'garanzia-legale',
            title: '2-Year Legal Guarantee',
            summary:
                'Currently available only in Italian while the AGCM page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'Source https://www.agcm.it/consumatore/diritti-del-consumatore/garanzia-legale returns HTTP 404.',
        },
        'recesso-14-giorni': {
            id: 'recesso-14-giorni',
            title: '14-Day Right of Withdrawal',
            summary:
                'Currently available only in Italian while the consumer association page referenced in the lesson (HTTP 404) is replaced with a working link.',
            reason: 'Source https://www.consumatori.it/recesso-ripensamento/ returns HTTP 404; the Gazzetta Ufficiale text is still online.',
        },
    },
    lessons: {
        'reso-online': {
            id: 'reso-online',
            title: 'Online Returns',
            seoTitle: 'Online Returns: How to Send Back a Purchase',
            seoDescription:
                'How to return a product bought online, keep the packaging, use a tracked shipment and get the refund within the legal deadlines.',
            audience: ['cittadini'],
            mainEntity: 'AGCM',
            summary: 'How to send back a product bought online and get a refund.',
            synthesis:
                'Online returns are a right under the Consumer Code. You can send back a product bought at a distance without giving reasons. The seller must refund the price paid, usually within 14 days of the notice.',
            prerequisites: ['Purchase made online or away from business premises', 'Product intact (as far as possible)'],
            whenToDo: 'When you receive a product you do not like or that does not meet your expectations.',
            doNow: [
                'Check the return policy on the seller’s website.',
                'Fill in the online return form or send a written notice.',
                'Pack the product carefully in its original packaging.',
                'Attach the shipping label provided or book the courier.',
                'Keep the shipping receipt until the refund arrives.',
            ],
            steps: [
                'Check the return policy on the seller’s website.',
                'Fill in the online return form or send a written notice.',
                'Pack the product carefully in its original packaging.',
                'Attach the shipping label provided or book the courier.',
                'Keep the shipping receipt until the refund arrives.',
            ],
            dontDo: [
                'Do not remove the tags or damage the original boxes if you want a secure refund.',
                'Do not miss the 14-day deadline to give notice of withdrawal.',
                'Do not send the parcel without tracking.',
            ],
            commonErrors: [
                'Forgetting to put the return form inside the parcel.',
                'Thinking the return is free by law (shipping costs can be charged to the consumer if stated).',
                'Using the product before returning it (this can reduce the refund).',
            ],
            askHelpWhen: [
                'If the seller refuses the return without a valid reason.',
                'If the refund does not arrive after 30 days.',
            ],
            whoCanHelp: [
                'Consumer associations (Altroconsumo, UNC, etc.)',
                'European Consumer Centre (for EU purchases)',
                'AGCM (competition and market authority)',
            ],
            whereToDo: 'Online through the seller’s website.',
            timeToComplete: '15 minutes to prepare the parcel.',
            practicalDisclaimer:
                'Some products, such as sealed software, personalised goods or underwear, cannot be returned.',
            checklist: [
                'Notice sent within 14 days',
                'Product packed correctly',
                'Label attached',
                'Photos of the product before closing the parcel',
                'Shipping receipt saved',
            ],
            faqs: [
                {
                    q: '“Online Returns”: when is it needed?',
                    a: 'When you receive a product you do not like or that does not meet your expectations.',
                },
                {
                    q: '“Online Returns”: where do I do it?',
                    a: 'Online through the seller’s website.',
                },
                {
                    q: '“Online Returns”: how long does it take?',
                    a: 'Approximate time: 15 minutes to prepare the parcel.',
                },
                {
                    q: '“Online Returns”: what is the commonest mistake to avoid?',
                    a: 'Forgetting to put the return form inside the parcel.',
                },
            ],
            sources: [
                {
                    title: 'The right of withdrawal',
                    organization: 'Ministero delle Imprese e del Made in Italy',
                    usedFor: 'Reference rules',
                },
                {
                    title: 'Online shopping: tips to avoid problems',
                    organization: 'Altroconsumo',
                    usedFor: 'Practical advice and templates',
                },
            ],
        },
        'pacco-smarrito': {
            id: 'pacco-smarrito',
            title: 'Lost or Damaged Parcel',
            seoTitle: 'Lost or Damaged Parcel: What to Do',
            seoDescription:
                'The seller is responsible until you receive the parcel: check the tracking, sign with reserve, take photos and send a written complaint.',
            audience: ['cittadini'],
            mainEntity: 'Venditore / Corriere',
            summary: 'What to do if your online purchase does not arrive or arrives broken.',
            synthesis: 'The seller is responsible for delivery until you receive the parcel.',
            steps: [
                'Check the tracking to see where the parcel is',
                'If it shows as delivered but you do not have it, contact the seller at once',
                'If it arrives damaged, sign “with reserve” if possible or take photos immediately',
                'Send a written complaint to the seller asking for a reshipment or a refund',
            ],
            commonErrors: [
                'Waiting too long to report: couriers and sellers have short complaint deadlines.',
                'Signing for delivery “without reserve” on a visibly damaged parcel.',
                'Turning only to the courier: for online purchases the party responsible for delivery to the consumer is the seller.',
            ],
            checklist: ['Tracking checked', 'Photos of the damage taken', 'Complaint sent'],
            faqs: [
                {
                    q: '“Lost or Damaged Parcel”: what is the commonest mistake to avoid?',
                    a: 'Waiting too long before reporting: couriers and sellers have short complaint deadlines.',
                },
                {
                    q: '“Lost or Damaged Parcel”: what is the first step?',
                    a: 'Check the tracking to see where the parcel is.',
                },
            ],
            sources: [
                {
                    title: 'E-commerce: your rights if the parcel does not arrive',
                    organization: 'Altroconsumo',
                    usedFor: 'Practical advice',
                },
            ],
        },
        'prodotto-difettoso': {
            id: 'prodotto-difettoso',
            title: 'Faulty Product',
            seoTitle: 'Faulty Product: How to Claim Under the Legal Guarantee',
            seoDescription:
                'What counts as a conformity defect, how to document it, ask the seller for repair or replacement, and when a refund is due.',
            audience: ['cittadini'],
            mainEntity: 'AGCM',
            summary: 'Practical steps to handle an item that arrives broken or does not conform.',
            synthesis:
                'A product is faulty if it does not work as promised or has structural damage. You are entitled to restoration of conformity at no cost. If the defect appears within 1 year, it is presumed to have existed at the time of purchase.',
            prerequisites: ['The product does not conform to the description or its intended use'],
            whenToDo: 'As soon as you notice the malfunction.',
            doNow: [
                'Take photos or a video of the defect.',
                'Send a written complaint (email or PEC) to the seller, putting them on notice.',
                'State clearly whether you prefer replacement or repair.',
                'Make the item available for collection or take it to the shop.',
                'Note every communication and the name of the operator.',
            ],
            steps: [
                'Take photos or a video of the defect.',
                'Send a written complaint (email or PEC) to the seller, putting them on notice.',
                'State clearly whether you prefer replacement or repair.',
                'Make the item available for collection or take it to the shop.',
                'Note every communication and the name of the operator.',
            ],
            dontDo: [
                'Do not keep using a faulty product, especially if it is dangerous.',
                'Do not accept vouchers if you are entitled to a cash refund.',
                'Do not pay for a repair quote while the item is under guarantee.',
            ],
            commonErrors: [
                'Waiting too long to report the defect.',
                'Not documenting the condition of the item before shipping it.',
                'Forgetting to include all original accessories in the return.',
            ],
            askHelpWhen: [
                'If the product explodes, catches fire or harms people (product safety).',
                'If the seller has disappeared or gone bankrupt.',
            ],
            whoCanHelp: [
                'Consumer associations',
                'A lawyer (for large damages)',
                'The police (if the product is counterfeit or dangerous)',
            ],
            whereToDo: 'Direct contact with the shop or customer service.',
            timeToComplete: '30 minutes.',
            practicalDisclaimer: 'Always keep the original packaging for at least the first 14-30 days.',
            checklist: [
                'Photos of the defect taken',
                'Written complaint sent',
                'Repair or replacement choice stated',
                'Accessories ready for the return',
                '2-year deadline checked',
            ],
            faqs: [
                {
                    q: '“Faulty Product”: when is it needed?',
                    a: 'As soon as you notice the malfunction.',
                },
                {
                    q: '“Faulty Product”: where do I do it?',
                    a: 'Direct contact with the shop or customer service.',
                },
                {
                    q: '“Faulty Product”: how long does it take?',
                    a: 'Approximate time: 30 minutes.',
                },
                {
                    q: '“Faulty Product”: what is the commonest mistake to avoid?',
                    a: 'Waiting too long to report the defect.',
                },
            ],
            sources: [
                {
                    title: 'Liability for defective products',
                    organization: 'Commissione Europea',
                    usedFor: 'Product safety information',
                },
                {
                    title: 'Practical complaint guide',
                    organization: 'Unione Nazionale Consumatori',
                    usedFor: 'Complaint forms',
                },
            ],
        },
        'chargeback-pagamento': {
            id: 'chargeback-pagamento',
            title: 'Disputing a Card Payment / Chargeback',
            seoTitle: 'Card Chargeback: How to Dispute a Payment',
            seoDescription:
                'Ask your bank to reverse a card payment after a scam or a missing delivery: contact the seller, file the form within the bank deadlines and attach evidence.',
            audience: ['cittadini'],
            mainEntity: 'Banca / Circuito Carta',
            summary:
                'How to ask your bank to reverse a card payment made after a scam or a missing delivery.',
            synthesis: 'Chargeback is a procedure to reverse unauthorised or irregular transactions.',
            steps: [
                'Contact the seller to try to settle the matter directly',
                'If that fails, contact your bank (within 60-120 days)',
                'Fill in the transaction dispute form',
                'Attach evidence (emails, screenshots, order receipt not fulfilled)',
                'Wait for the outcome of the reversal procedure',
            ],
            commonErrors: [
                'Missing the bank or card network deadlines for disputing the charge.',
                'Having no proof that you tried to settle with the seller (emails, chats, order number).',
                'Using chargeback for a change of mind: for that you have the right of withdrawal towards the seller.',
            ],
            checklist: ['Attempt to contact the seller made', 'Dispute form sent', 'Evidence attached'],
            faqs: [
                {
                    q: '“Disputing a Card Payment / Chargeback”: what is the commonest mistake to avoid?',
                    a: 'Missing the bank or card network deadlines for disputing the charge.',
                },
                {
                    q: '“Disputing a Card Payment / Chargeback”: what is the first step?',
                    a: 'Contact the seller to try to settle the matter directly.',
                },
            ],
            sources: [
                {
                    title: 'How to dispute a card charge',
                    organization: 'Altroconsumo',
                    usedFor: 'Chargeback guide',
                },
            ],
        },
        'paypal-reclamo': {
            id: 'paypal-reclamo',
            title: 'PayPal Claim',
            seoTitle: 'PayPal Claim: Using Buyer Protection',
            seoDescription:
                'How to open a dispute in the PayPal Resolution Centre, talk to the seller, convert it into a claim within 20 days and get a decision.',
            audience: ['cittadini'],
            mainEntity: 'PayPal',
            summary: 'How to use PayPal buyer protection to get your money back.',
            synthesis: 'Protection covers products not received or clearly different from the description.',
            steps: [
                'Log in to your PayPal account and open the Resolution Centre',
                'Open a “Dispute” for that specific transaction',
                'Message the seller through PayPal',
                'If you cannot settle it, convert the dispute into a “Claim” within 20 days',
                'Let PayPal decide after reviewing the evidence',
            ],
            commonErrors: [
                'Letting the 180 days after payment pass without opening a dispute.',
                'Paying with “Friends and family”: those payments have no Buyer Protection.',
                'Talking to the seller outside PayPal, losing the evidence trail in the Resolution Centre.',
            ],
            checklist: ['Dispute opened', 'Deadlines met', 'Dispute converted into a claim'],
            faqs: [
                {
                    q: '“PayPal Claim”: what is the commonest mistake to avoid?',
                    a: 'Letting the 180 days after payment pass without opening a dispute.',
                },
                {
                    q: '“PayPal Claim”: what is the first step?',
                    a: 'Log in to your PayPal account and open the Resolution Centre.',
                },
            ],
            sources: [
                {
                    title: 'PayPal buyer protection',
                    organization: 'PayPal',
                    usedFor: 'Protection rules',
                },
            ],
        },
        'truffa-marketplace': {
            id: 'truffa-marketplace',
            title: 'Vinted, Subito and Marketplace: Scams',
            seoTitle: 'Marketplace Scams: How to Spot and Avoid Them',
            seoDescription:
                'Why you should keep the chat in the app, avoid untraceable payments, check profiles and reviews, and never ship before the payment is confirmed.',
            audience: ['cittadini'],
            mainEntity: 'Forze dell’ordine / Piattaforme',
            summary: 'How to recognise and avoid scams on second-hand buying and selling sites.',
            synthesis: 'Advice for buying and selling second-hand safely.',
            steps: [
                'Distrust anyone who wants to move the conversation off the platform (for example to WhatsApp)',
                'Never pay with untraceable methods (for example a Postepay top-up or PayPal “friends and family”)',
                'Check the seller’s reviews and the profile creation date',
                'If you sell, do not ship before the payment is confirmed in your official wallet',
            ],
            commonErrors: [
                'Clicking payment or “guaranteed shipping” links received in chat: they are fake pages that steal card details.',
                'Accepting deposits or payments outside the platform.',
                'Shipping before checking the payment in the official app, trusting screenshots or emails.',
            ],
            checklist: ['Secure payment used', 'Conversation kept in the app', 'Feedback checked'],
            faqs: [
                {
                    q: '“Vinted, Subito and Marketplace: Scams”: what is the commonest mistake to avoid?',
                    a: 'Clicking payment or “guaranteed shipping” links received in chat: they are fake pages that steal card details.',
                },
                {
                    q: '“Vinted, Subito and Marketplace: Scams”: what is the first step?',
                    a: 'Distrust anyone who wants to move the conversation off the platform (for example to WhatsApp).',
                },
            ],
            sources: [
                {
                    title: 'Scams on classified sites',
                    organization: 'Polizia Postale',
                    usedFor: 'Scam prevention',
                },
            ],
        },
        'reclamo-telefonico-agcom': {
            id: 'reclamo-telefonico-agcom',
            title: 'Telecom Complaint and Conciliaweb',
            seoTitle: 'Telecom Complaint: How Conciliaweb Works',
            seoDescription:
                'Send a formal complaint to your operator, wait 45 days, then open a Conciliaweb case with SPID and request compensation at the online hearing.',
            audience: ['cittadini'],
            mainEntity: 'AGCOM',
            summary: 'How to settle disputes with telecom operators through the regulator.',
            synthesis: 'Conciliaweb is the mandatory platform to settle disputes with phone and pay-TV operators.',
            steps: [
                'Send a formal complaint to your operator (PEC or registered letter)',
                'Wait 45 days for a reply',
                'If the reply is negative or missing, access Conciliaweb with SPID',
                'Enter the details of the dispute and ask for compensation',
                'Attend the online conciliation hearing',
            ],
            commonErrors: [
                'Going to ConciliaWeb without first sending a written complaint to the operator.',
                'Stopping payment on every bill: you risk suspension. Dispute only the amounts in question.',
                'Not keeping a copy of the complaint, receipts and case numbers.',
            ],
            checklist: ['Formal complaint sent', 'Conciliaweb accessed', 'Evidence (bills, contracts) attached'],
            faqs: [
                {
                    q: '“Telecom Complaint and Conciliaweb”: what is the commonest mistake to avoid?',
                    a: 'Going to ConciliaWeb without first sending a written complaint to the operator.',
                },
                {
                    q: '“Telecom Complaint and Conciliaweb”: what is the first step?',
                    a: 'Send a formal complaint to your operator (PEC or registered letter).',
                },
            ],
            sources: [
                {
                    title: 'Conciliaweb',
                    organization: 'AGCOM',
                    usedFor: 'Conciliation platform',
                },
            ],
        },
        'bollette-contestate': {
            id: 'bollette-contestate',
            title: 'Disputed Energy Bills',
            seoTitle: 'Disputed Electricity and Gas Bills: What to Do',
            seoDescription:
                'Check your own meter reading, send a written complaint, keep paying the undisputed part and use the ARERA conciliation service if needed.',
            audience: ['cittadini'],
            mainEntity: 'ARERA / Sportello Consumatore',
            summary: 'What to do if you get a very high energy bill or wrong estimated consumption.',
            synthesis: 'Procedure to dispute amounts you do not owe and ask for a correction.',
            steps: [
                'Check your own meter reading and compare it with the bill',
                'Send a written complaint to the supplier disputing the amount',
                'Do not stop payment (pay at least the undisputed part if possible)',
                'If the complaint is not enough, start conciliation with the ARERA consumer desk',
            ],
            commonErrors: [
                'Paying nothing: the supplier can start arrears proceedings. Pay the undisputed part.',
                'Disputing without your own meter reading or a dated photo of the meter.',
                'Ignoring the deadlines for the complaint and for conciliation.',
            ],
            checklist: ['Meter reading taken', 'Complaint sent', 'Correction request filed'],
            faqs: [
                {
                    q: '“Disputed Energy Bills”: what is the commonest mistake to avoid?',
                    a: 'Paying nothing: the supplier can start arrears proceedings. Pay the undisputed part.',
                },
                {
                    q: '“Disputed Energy Bills”: what is the first step?',
                    a: 'Check your own meter reading and compare it with the bill.',
                },
            ],
            sources: [
                {
                    title: 'Complaints and conciliation',
                    organization: 'ARERA',
                    usedFor: 'Consumer protection in energy',
                },
            ],
        },
        'abbonamenti-non-richiesti': {
            id: 'abbonamenti-non-richiesti',
            title: 'Unwanted Subscriptions',
            seoTitle: 'Unwanted Phone Subscriptions: How to Block Them',
            seoDescription:
                'How to stop premium-rate services (VAS) that drain your phone credit, ask for a refund and check the balance after the block.',
            audience: ['cittadini'],
            mainEntity: 'Operatore Telefonico / AGCOM',
            summary: 'How to block premium-rate services (VAS) that drain your smartphone credit.',
            synthesis:
                'Premium-rate services can be blocked permanently by asking your operator for “blacklisting”.',
            steps: [
                'Call customer service or use your operator’s app',
                'Ask to block (bar) premium-rate VAS services',
                'If money has already been taken, ask for a refund for the unauthorised activation',
                'The refund must be paid within a few days',
            ],
            commonErrors: [
                'Tapping banner ads on apps and websites carelessly: that is how many premium services get activated.',
                'Asking only for deactivation and not also for a refund of what was already charged.',
                'Not activating the free advance block on VAS services.',
            ],
            checklist: ['Block activated', 'Refund requested', 'Credit checked'],
            faqs: [
                {
                    q: '“Unwanted Subscriptions”: what is the commonest mistake to avoid?',
                    a: 'Tapping banner ads on apps and websites carelessly: that is how many premium services get activated.',
                },
                {
                    q: '“Unwanted Subscriptions”: what is the first step?',
                    a: 'Call customer service or use your operator’s app.',
                },
            ],
            sources: [
                {
                    title: 'Premium-rate services',
                    organization: 'AGCOM',
                    usedFor: 'Blocking rules',
                },
            ],
        },
        'salvare-prove-acquisto': {
            id: 'salvare-prove-acquisto',
            title: 'How to Keep Proof of Purchase',
            seoTitle: 'Proof of Purchase: How to Keep Receipts Safe',
            seoDescription:
                'Photograph the receipt at once, archive order confirmations, store scans in the cloud and keep bank transactions as extra evidence.',
            audience: ['cittadini'],
            mainEntity: 'AGCM',
            summary: 'Effective ways to keep receipts and use the legal guarantee.',
            synthesis: 'Proof of purchase is the only way to enforce your rights; here is how to keep it.',
            steps: [
                'Photograph the receipt as soon as you get it (thermal paper fades with heat)',
                'Save order confirmation emails in a dedicated folder',
                'Use receipt apps or upload them to the cloud',
                'Keep bank transactions as additional evidence',
            ],
            commonErrors: [
                'Keeping only the thermal receipt, which fades in a few months.',
                'Throwing away the box and instructions before the return period ends.',
                'Not noting the purchase date: the legal guarantee from the seller lasts 2 years from delivery.',
            ],
            checklist: ['Photos taken', 'Emails archived', 'Cloud updated'],
            faqs: [
                {
                    q: '“How to Keep Proof of Purchase”: what is the commonest mistake to avoid?',
                    a: 'Keeping only the thermal receipt, which fades in a few months.',
                },
                {
                    q: '“How to Keep Proof of Purchase”: what is the first step?',
                    a: 'Photograph the receipt as soon as you get it (thermal paper fades with heat).',
                },
            ],
            sources: [
                {
                    title: 'Legal guarantee: a lost receipt',
                    organization: 'Altroconsumo',
                    usedFor: 'Storage advice',
                },
            ],
        },
        'switching-fornitore-arera': {
            id: 'switching-fornitore-arera',
            title: 'How to Change Electricity or Gas Supplier',
            seoTitle: 'Switching Energy Supplier: ARERA Rules',
            seoDescription:
                'You sign only the new contract and the new seller handles switching and withdrawal. No exit fees for household customers, apart from stamp duty.',
            audience: ['cittadini'],
            mainEntity: 'ARERA',
            summary:
                'You sign the new contract: the incoming seller activates the switching and withdraws from the old one. For households ARERA says switching has no exit costs, apart from stamp duty and legal charges.',
            steps: [
                'Open the ARERA “single digital gateway” pages for electricity and gas: they explain transfer and supplier switching.',
                'Compare offers; when you choose, you sign only the new contract. The new seller handles withdrawal and switching.',
                'Do not cancel the old contract yourself if you are only changing seller: the new one does it, according to ARERA.',
                'If you move and the supply is already active, ask for a transfer (with a supplier change at the same time where provided).',
                'If there are problems: written complaint to the seller, then the ARERA Conciliation Service.',
            ],
            commonErrors: [
                'Cancelling the old contract and ending up without supply',
                'Confusing a transfer with switching',
            ],
            dontDo: ['Do not sign with a door-to-door seller without reading the ARERA conditions and the contract'],
            checklist: ['POD/PDR to hand', 'New contract kept', 'No double cancellation'],
            faqs: [
                {
                    q: 'Does switching cost anything?',
                    a: 'ARERA: for electricity and gas customers, switching supplier has no costs, apart from those linked to signing (for example stamp duty if due). Check the updated page.',
                },
                {
                    q: 'Do I lose the social bonus?',
                    a: 'Economic bonuses are automatic with the ISEE, not “requested” from the seller. After switching the DSU stays: see ARERA bonus.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Switching supplier and electricity transfer',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Switching supplier and gas transfer',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Automatic social bonus with ISEE',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'ARERA — electricity service, changing supplier',
                    organization: 'ARERA',
                    usedFor: 'Switching and transfer for electricity',
                },
                {
                    title: 'ARERA — gas service, changing supplier',
                    organization: 'ARERA',
                    usedFor: 'Switching and transfer for gas',
                },
            ],
        },
        'reclamo-conciliazione-arera': {
            id: 'reclamo-conciliazione-arera',
            title: 'ARERA Complaint and Conciliation',
            seoTitle: 'ARERA Complaint and Conciliation: Step by Step',
            seoDescription:
                'First the complaint to the seller, then the free ARERA Conciliation Service, a mandatory attempt before court for energy, gas, water and district heating.',
            audience: ['cittadini'],
            mainEntity: 'ARERA',
            summary:
                'First the complaint to the seller. Then the free ARERA Conciliation Service, the mandatory attempt before court for energy, gas, water and district heating (waste follows different rules).',
            steps: [
                'Send a written complaint to the seller (or to the distributor only for connections and metering, according to ARERA).',
                'Wait for the deadlines ARERA sets (the conciliation FAQ mentions, among others, 40 days for energy; check the page for water and waste).',
                'If the issue is not solved, start the ARERA Conciliation Service (web or call conference with a conciliator).',
                'The attempt is a condition for going to court in the matters set by TICO (deliberation 209/2016/E/com), with exceptions (for example waste).',
                'Keep the complaint, the replies and the conciliation report.',
            ],
            commonErrors: [
                'Skipping the complaint and opening conciliation at once',
                'Using the Revenue Agency complaints form for an energy bill',
            ],
            dontDo: ['Do not stop payments entirely without reading the ARERA arrears protections'],
            checklist: [
                'Complaint sent and registered',
                'Deadlines expired or reply unsatisfactory',
                'Conciliation application filed',
            ],
            faqs: [
                {
                    q: 'Does it cost anything?',
                    a: 'ARERA describes the Conciliation Service as free for final customers.',
                },
                {
                    q: 'Can I use an ADR body?',
                    a: 'Yes, for household consumers ARERA also mentions registered ADR bodies and chambers of commerce that joined the agreement.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'FAQ and access to the Conciliation Service',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Who to complain to (seller or distributor)',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'ARERA Conciliation Service',
                    organization: 'ARERA',
                    usedFor: 'Mandatory attempt and deadlines',
                },
            ],
        },
    },
}
