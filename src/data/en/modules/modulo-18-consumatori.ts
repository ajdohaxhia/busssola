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
    lessons: {
        'recesso-14-giorni': {
            id: 'recesso-14-giorni',
            title: '14-Day Right of Withdrawal',
            seoTitle: '14-Day Right of Withdrawal in Italy',
            seoDescription: 'How to cancel a contract signed online, by phone or at your door within 14 days without penalties, and which proof to keep.',
            audience: ['cittadini'],
            mainEntity: 'AGCM',
            summary: 'The “right to change your mind”: how to cancel a contract without penalties.',
            synthesis: 'The right of withdrawal (recesso or ripensamento) applies to contracts made away from business premises (online, by phone, in the street). You have 14 days from delivery of the goods or from signing the contract to cancel everything.',
            prerequisites: ['Contract signed at a distance or outside a shop'],
            whenToDo: 'When you regret a purchase or a change of supplier (electricity, gas, phone) made by phone or at your door.',
            doNow: [
                'Find the withdrawal form (usually attached to the contract).',
                'Send the form by registered letter with return receipt (Raccomandata A/R) or PEC (certified email) to have legal proof.',
                'If it is a service (for example phone), ask to go back to the previous situation.',
                'If it is a physical item, return it within a further 14 days of your notice.',
                'Check that the charge has been refunded to your account or card.',
            ],
            steps: [
                'Find the withdrawal form (usually attached to the contract).',
                'Send the form by registered letter with return receipt (Raccomandata A/R) or PEC (certified email) to have legal proof.',
                'If it is a service (for example phone), ask to go back to the previous situation.',
                'If it is a physical item, return it within a further 14 days of your notice.',
                'Check that the charge has been refunded to your account or card.',
            ],
            dontDo: [
                'Do not just phone the call centre: a call has no legal value without a written record.',
                'Do not wait until day 15: the deadline is strict.',
                'Do not fear retaliation or penalties: withdrawal is free by law (except shipping costs).',
            ],
            commonErrors: [
                'Confusing withdrawal (recesso) with cancellation (disdetta): cancellation ends a contract already running, withdrawal undoes it from the start.',
                'Thinking it also applies to purchases made in a physical shop (there it is up to the shopkeeper).',
                'Not checking your bank account after sending the registered letter.',
            ],
            askHelpWhen: ['If the company keeps sending bills after the withdrawal.', 'If you are the victim of a forged signature or an unrequested activation.'],
            whoCanHelp: ['Consumer associations', 'ARERA (for electricity and gas)', 'AGCOM (for telephony)'],
            whereToDo: 'By post (registered letter) or certified email (PEC).',
            timeToComplete: '15 minutes to send a PEC or go to the post office.',
            practicalDisclaimer: 'For contracts signed during unsolicited home visits or sales excursions, the deadline is 30 days. The deadline is extended by 12 months if the trader did not inform you properly of your right of withdrawal.',
            sources: [
                { title: 'Your Europe: returns and the right of withdrawal', organization: 'European Union', usedFor: 'Details on the right to change your mind.' },
                { title: 'Codice del Consumo — Consumer Code (in Italian)', organization: 'Gazzetta Ufficiale', usedFor: 'Text of the law.' },
            ],
            checklist: ['14-day deadline met', 'Sent by PEC or registered letter', 'Form filled in correctly', 'Copy of identity document attached', 'Proof of sending kept'],
        },
        'garanzia-legale': {
            id: 'garanzia-legale',
            title: '2-Year Legal Guarantee',
            seoTitle: '2-Year Legal Guarantee in Italy: Your Rights',
            seoDescription: 'The seller must repair or replace a faulty product for free for 2 years. Since 31 July 2026 choosing repair adds 12 months. How to use it, step by step.',
            audience: ['cittadini'],
            mainEntity: 'AGCM',
            summary: 'For two years the seller must repair or replace a faulty product for free. If you choose repair, purchases made from 31 July 2026 get 12 extra months.',
            synthesis: 'The seller, not the manufacturer, is responsible for two years from delivery for defects the product already had. Repair and replacement are free. For purchases from 31 July 2026, choosing repair adds 12 months to the guarantee, once only.',
            prerequisites: ['Receipt, invoice or proof of purchase', 'Item bought from a professional seller'],
            whenToDo: 'When a product stops working or shows defects you did not cause, within two years of delivery.',
            doNow: [
                'Find the proof of purchase: receipt, invoice or card statement.',
                'Write to the seller: under the legal guarantee the seller is responsible, not the manufacturer or the service centre.',
                'Describe the defect and choose between repair and replacement: both are free, shipping and labour included.',
                'If the product cannot be repaired or replaced, or the defect comes back, ask for a price reduction or a refund.',
                'Hand over the product and get a receipt with the date and the defect you reported.',
            ],
            steps: [
                'Find the proof of purchase: receipt, invoice or card statement.',
                'Write to the seller: under the legal guarantee the seller is responsible, not the manufacturer or the service centre.',
                'Describe the defect and choose between repair and replacement: both are free, shipping and labour included.',
                'If the product cannot be repaired or replaced, or the defect comes back, ask for a price reduction or a refund.',
                'Hand over the product and get a receipt with the date and the defect you reported.',
            ],
            dontDo: [
                'Do not have the product repaired by someone else before writing to the seller: they could claim that the repair caused the defect.',
                'Do not lose the receipt: take a photo straight away, because thermal paper fades.',
                'Do not pay for shipping, labour or spare parts: under the legal guarantee they are free.',
            ],
            commonErrors: [
                'Thinking the guarantee lasts one year: for a new product it is two.',
                'Contacting only the manufacturer: by law the seller is responsible.',
                'Confusing the legal guarantee with the commercial one, which is an optional extra.',
            ],
            askHelpWhen: [
                'If the seller talks about “normal wear” but you disagree.',
                'If the repair drags on with no date: the law requires a reasonable time, even though it does not set a number of days.',
            ],
            whoCanHelp: ['Consumer advice desks', 'Chambers of Commerce (mediation service)', 'AGCM (reports of unfair commercial practices)'],
            whereToDo: 'At the physical shop or through online customer service.',
            timeToComplete: '20 minutes for the report.',
            practicalDisclaimer: 'The guarantee does not cover accidental damage (for example a dropped phone).',
            sources: [
                {
                    title: 'Your Europe: guarantees on goods bought in the EU',
                    organization: 'European Union',
                    usedFor: 'Definition and obligations of the seller.',
                },
                {
                    title: 'Consumer Code, Article 133 (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'How long the seller is responsible and the 12 extra months after a repair.',
                },
                {
                    title: 'Legislative Decree No. 176 of 25 September 2026 (in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Right to repair and products the manufacturer must repair.',
                },
            ],
            checklist: ['Receipt found', 'Defect checked within 2 years', 'Seller contacted', 'Repair/replacement requested', 'Hand-over receipt obtained'],
            faqs: [
                {
                    q: 'Does the guarantee get longer after a repair?',
                    a: 'Yes, by 12 months and only once, if you bought the product from 31 July 2026 onwards and chose repair. For earlier purchases it stays at two years from delivery.',
                },
                {
                    q: 'Do I have to prove that the defect was already there?',
                    a: 'Not in the first year after delivery: the law presumes it was, and the seller has to prove otherwise. After the first year you may need evidence, for example a technician’s written opinion.',
                },
                {
                    q: 'Does the guarantee also cover a second-hand product?',
                    a: 'Yes, if you buy it from a professional seller. The contract can shorten it, but not below one year. If you buy from a private individual, this guarantee does not apply.',
                },
                {
                    q: 'The guarantee has expired: can the product still be repaired?',
                    a: 'For some products, yes. Since 22 October 2026 the manufacturer must repair them if you ask, free or at a reasonable price, when repair is possible. They include washing machines, tumble dryers, dishwashers, fridges, vacuum cleaners, displays, phones and tablets.',
                },
            ],
        },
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
                'Missing the deadline to open a dispute: 180 days from payment if the item never arrives; if it does not match the description, 30 days from delivery (and never more than 180 from payment).',
                'Paying with “Friends and family”: those payments have no Buyer Protection.',
                'Talking to the seller outside PayPal, losing the evidence trail in the Resolution Centre.',
            ],
            checklist: ['Dispute opened', 'Deadlines met', 'Dispute converted into a claim'],
            sources: [
                {
                    title: 'Can I cancel a payment? (in Italian)',
                    organization: 'PayPal',
                    usedFor: 'Payments already completed',
                },
                {
                    title: 'Pending or unclaimed payment (in Italian)',
                    organization: 'PayPal',
                    usedFor: 'When you can cancel and refund times',
                },
                {
                    title: 'Turning a dispute into a claim (in Italian)',
                    organization: 'PayPal',
                    usedFor: 'Minimum and maximum times',
                },
                {
                    title: 'PayPal Buyer Protection (in Italian)',
                    organization: 'PayPal',
                    usedFor: 'Cases covered and deadlines',
                },
            ],
            faqs: [
                {
                    q: 'Can I cancel a PayPal payment I have already sent?',
                    a: 'Usually not: the money reaches the seller straight away. Ask them for a refund; if they do not reply or refuse, open a dispute in the Resolution Centre.',
                },
                {
                    q: 'My PayPal payment is pending: can I cancel it?',
                    a: 'Yes, if the recipient’s email or phone number is not linked to a verified account: go to Activity and choose Cancel. The money returns within five working days to a bank account, up to 30 days to a card. If the recipient only has to accept the payment, you cannot cancel it: they have 30 days, then it is cancelled automatically.',
                },
                {
                    q: 'Why can’t I turn my PayPal dispute into a claim?',
                    a: 'It may be too early: at least seven days must have passed since the payment. But do not wait too long: after 20 days the dispute closes and you cannot reopen it.',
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
            whatToPrepare: [
                'POD code (electricity) or PDR code (gas), on the first page of the bill',
                'Copy of the complaint you sent and proof of delivery',
            ],
            steps: [
                'Check your own meter reading and compare it with the bill',
                'Send a written complaint to the supplier disputing the amount (preferably by PEC or recorded delivery with return receipt): the seller must give you a reasoned reply within 30 calendar days; if it replies late, you are owed automatic compensation on your bill (from €25 to €75)',
                'Do not stop payment (pay at least the undisputed part if possible)',
                'If the complaint is not enough, start conciliation with the ARERA consumer desk (after an unsatisfactory reply or 40 days without one): it is free, takes place online with a conciliator, and the agreement reached is enforceable like a court order (titolo esecutivo). Tax matters, such as duties and VAT, are excluded',
            ],
            commonErrors: [
                'Paying nothing: the supplier can start arrears proceedings. Pay the undisputed part.',
                'Disputing without your own meter reading or a dated photo of the meter.',
                'Ignoring the deadlines for the complaint and for conciliation.',
                'Complaining only by phone to the call centre, without leaving a written record.',
            ],
            checklist: ['Meter reading taken', 'Complaint sent', 'Correction request filed'],
            sources: [
                {
                    title: 'Complaints and conciliation',
                    organization: 'ARERA',
                    usedFor: 'Consumer protection in energy',
                },
                {
                    title: 'ARERA — Energy Consumer Desk',
                    organization: 'ARERA',
                    usedFor: 'Complaint and conciliation procedure',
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
            whatToPrepare: [
                'POD code (electricity) or PDR code (gas): you will find it on your bill',
                'A recent bill',
                'Identity document and tax code (codice fiscale)',
            ],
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
                {
                    q: 'I am a vulnerable customer: can I move to Maggior Tutela?',
                    a: 'For electricity, yes: if you are a vulnerable customer on the free market, you can ask to move to Maggior Tutela (the regulated service), with prices updated by ARERA. Your bill shows whether you are already in it.',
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
                {
                    useWhen: 'If your complaint to the seller does not solve the problem',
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
                {
                    title: 'ARERA press release — Maggior Tutela, third quarter of 2026',
                    organization: 'ARERA',
                    usedFor: 'Maggior Tutela for vulnerable customers',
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
