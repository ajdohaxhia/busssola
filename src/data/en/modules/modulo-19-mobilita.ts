import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_19: EnglishModuleTranslation = {
    id: 'modulo-19-mobilita',
    title: 'Mobility and Vehicles',
    subtitle: 'Fines, driving licence and vehicle paperwork',
    description:
        'Manage the deadlines and paperwork for your car and driving licence: fines, car tax and licence renewal without stress.',
    seoTitle: 'Mobility and Vehicles: Fines, Licence and Car Paperwork',
    seoDescription:
        'How to pay a fine online, appeal it, renew your driving licence, check penalty points, use the motorist portal and understand ZTL cameras.',
    mainEntity: 'ACI / Motorizzazione Civile',
    topProcedures: [
        'Paying a fine online',
        'Appealing a fine',
        'Renewing the driving licence',
        'Checking penalty points',
        'Updating your address on licence and vehicle documents',
        'Disabled parking permit',
        'Vehicle ownership transfer',
        'Checking car insurance',
        'ZTL cameras and notices',
    ],
    lessons: {
        'bollo-auto-guida': {
            id: 'bollo-auto-guida',
            title: 'Car Tax (Bollo Auto)',
            seoTitle: 'Bollo Auto: How to Pay Italian Car Tax',
            seoDescription: 'How to work out and pay the Italian regional car tax (bollo auto): deadlines, kW and Euro class, exemptions, PagoPA and late payment.',
            audience: ['cittadini'],
            mainEntity: 'ACI',
            summary: 'All about the regional car tax: how to calculate it and pay it without mistakes.',
            synthesis: 'The bollo auto is an ownership tax run by the Regions. It is paid every year by the last day of the month after the one in which it expires. The amount depends on engine power (kW) and environmental class (Euro).',
            prerequisites: ['Vehicle number plate'],
            whenToDo: 'Every year, usually in the month the car was registered.',
            doNow: [
                'Check the deadline and amount on the ACI website or in the IO app.',
                'Check whether you are entitled to an exemption (for example electric cars, Law 104, historic cars).',
                'Pay through PagoPA (online, tobacconist, post office).',
                'Keep the receipt for at least 3 years (the claim expires at the end of the third year after the one in which payment was due).',
                'If you pay late, add penalties and interest (reduced if you pay within the year through ravvedimento operoso, voluntary correction).',
            ],
            steps: [
                'Check the deadline and amount on the ACI website or in the IO app.',
                'Check whether you are entitled to an exemption (for example electric cars, Law 104, historic cars).',
                'Pay through PagoPA (online, tobacconist, post office).',
                'Keep the receipt for at least 3 years (the claim expires at the end of the third year after the one in which payment was due).',
                'If you pay late, add penalties and interest (reduced if you pay within the year through ravvedimento operoso, voluntary correction).',
            ],
            dontDo: [
                'Do not drive without having paid: it is not a document checked at the roadside, but after several reminders your vehicle may be blocked by an administrative order (fermo amministrativo).',
                'Do not forget to pay the tax even if the car stays in the garage.',
                'Do not pay last year’s amount without checking for regional increases.',
            ],
            commonErrors: [
                'Getting the kW wrong by looking only at the power in horsepower (CV).',
                'Paying the wrong Region if you have recently moved residence.',
                'Forgetting to pay after first buying a used car.',
            ],
            askHelpWhen: ['If you receive an assessment for a tax you have already paid.', 'If you want a refund for a double payment.'],
            whoCanHelp: ['Tax office of your Region', 'ACI branches', 'Agenzia delle Entrate (only for Sardinia and Friuli Venezia Giulia)'],
            whereToDo: 'Online (ACI, IO app) or in person (tobacconists, post offices).',
            timeToComplete: '5 minutes.',
            practicalDisclaimer: 'Since 2020, car tax payments must go through PagoPA.',
            sources: [{ title: 'Car tax service (in Italian)', organization: 'ACI', usedFor: 'Checking the amount and deadline.' }],
            checklist: ['Deadline checked', 'Amount calculated', 'Payment made', 'Receipt saved', 'Exemptions checked'],
            faqs: [
                { q: '“Car tax”: when is it due?', a: 'Every year, usually in the month the car was registered.' },
                { q: '“Car tax”: where do I pay?', a: 'Online (ACI, IO app) or in person (tobacconists, post offices).' },
                { q: '“Car tax”: how long does it take?', a: 'Approximate time: 5 minutes.' },
                { q: '“Car tax”: what is the most common mistake to avoid?', a: 'Getting the kW wrong by looking only at the power in horsepower (CV).' },
            ],
        },
        'pagare-multa-online': {
            id: 'pagare-multa-online',
            title: 'Paying a Fine Online',
            seoTitle: 'Paying a Traffic Fine Online with PagoPA',
            seoDescription:
                'How to pay a traffic fine with PagoPA, the IO app or your bank: scan the QR code, enter the report number and keep the electronic receipt.',
            audience: ['cittadini'],
            mainEntity: 'PagoPA',
            summary: 'How to pay fines through PagoPA, the IO app or town websites.',
            synthesis:
                'Most fines can now be paid digitally through PagoPA. This guarantees that the payment is received and your position updated immediately.',
            prerequisites: ['Report with an IUV code or a PagoPA notice', 'IO app or home banking access'],
            whenToDo: 'Within 5 days for the 30% discount, or within 60 days for the full amount.',
            doNow: [
                'Scan the QR code on the PagoPA notice with the IO app or your bank app.',
                'Alternatively, log in to the citizen portal of the town that issued the fine.',
                'Enter the report number and the number plate if asked.',
                'Choose the payment method (card, bank account, PayPal).',
                'Download and keep the electronic receipt (RT).',
            ],
            steps: [
                'Scan the QR code on the PagoPA notice with the IO app or your bank app.',
                'Alternatively, log in to the citizen portal of the town that issued the fine.',
                'Enter the report number and the number plate if asked.',
                'Choose the payment method (card, bank account, PayPal).',
                'Download and keep the electronic receipt (RT).',
            ],
            dontDo: [
                'Do not make a generic bank transfer unless expressly stated (the payment would not be linked to the report).',
                'Do not pay twice if the IO app still shows the debt (the system can take a few hours to update).',
                'Do not lose the digital receipt: it is your only proof of payment.',
            ],
            commonErrors: [
                'Entering the wrong amount (for example forgetting the cents).',
                'Using old postal slips that are not PagoPA when the report requires the new system.',
                'Paying after midnight on day 5 and losing the discount.',
            ],
            askHelpWhen: [
                'If the PagoPA system keeps returning errors.',
                'If you have paid but still receive a reminder.',
            ],
            whoCanHelp: [
                'PagoPA support',
                'The town’s online desk',
                'Your bank (for technical payment problems)',
            ],
            whereToDo: 'Smartphone or PC.',
            timeToComplete: '5 minutes.',
            practicalDisclaimer:
                'Online payments made on public holidays or after the bank cut-off time are recorded on the next working day.',
            checklist: [
                'IUV code found',
                'Correct amount entered',
                'Transaction confirmed',
                'Receipt downloaded',
                'Receipt saved in the cloud or by email',
            ],
            faqs: [
                {
                    q: '“Paying a Fine Online”: when is it needed?',
                    a: 'Within 5 days for the 30% discount, or within 60 days for the full amount.',
                },
                {
                    q: '“Paying a Fine Online”: where do I do it?',
                    a: 'Smartphone or PC.',
                },
                {
                    q: '“Paying a Fine Online”: how long does it take?',
                    a: 'Approximate time: 5 minutes.',
                },
                {
                    q: '“Paying a Fine Online”: what is the commonest mistake to avoid?',
                    a: 'Entering the wrong amount (for example forgetting the cents).',
                },
            ],
            sources: [
                {
                    title: 'How to pay with PagoPA',
                    organization: 'PagoPA S.p.A.',
                    usedFor: 'Instructions on the national payment system',
                },
                {
                    title: 'IO app services',
                    organization: 'App IO',
                    usedFor: 'Fines and payments integration',
                },
            ],
        },
        'multa-ricorso': {
            id: 'multa-ricorso',
            title: 'Fines: Pay or Appeal',
            seoTitle: 'Traffic Fine Appeal: Prefect or Justice of the Peace',
            seoDescription:
                'When it is worth contesting a fine, the 60-day Prefect appeal and the 30-day Justice of the Peace route, and why paying ends your right to appeal.',
            audience: ['cittadini'],
            mainEntity: 'Prefettura / Giudice di Pace',
            summary: 'Deciding when it is worth contesting a fine, and how to file an appeal.',
            synthesis:
                'An appeal is the act by which you contest the validity of a fine. You can file it with the Prefect (free, but the penalty doubles if you lose) or with the Justice of the Peace (court fee). Paying the fine ends the right to appeal.',
            prerequisites: ['Notified report', 'Evidence (photos, witnesses, formal defects)'],
            whenToDo: 'Within 60 days of notification (Prefect) or 30 days (Justice of the Peace).',
            doNow: [
                'Study the report for formal defects (wrong plate, wrong rule, missing mandatory elements).',
                'Check whether notification came more than 90 days after the offence.',
                'Choose between an appeal to the Prefect (registered letter or PEC) or the Justice of the Peace.',
                'Prepare the written defence with evidence (for example no sign photo, valid ZTL permit).',
                'If you choose the Prefect, wait for the order (if there is no reply within the deadlines, the appeal is accepted by silence-assent).',
            ],
            steps: [
                'Study the report for formal defects (wrong plate, wrong rule, missing mandatory elements).',
                'Check whether notification came more than 90 days after the offence.',
                'Choose between an appeal to the Prefect (registered letter or PEC) or the Justice of the Peace.',
                'Prepare the written defence with evidence (for example no sign photo, valid ZTL permit).',
                'If you choose the Prefect, wait for the order (if there is no reply within the deadlines, the appeal is accepted by silence-assent).',
            ],
            dontDo: [
                'Do not pay the fine if you intend to appeal: payment equals acceptance of the penalty.',
                'Do not appeal based only on “good faith” or generic excuses: you need objective evidence or legal defects.',
                'Do not forget to sign the appeal, or it will be inadmissible.',
            ],
            commonErrors: [
                'Sending the appeal to the wrong authority.',
                'Sending the appeal after the deadlines (30 or 60 days).',
                'Not attaching a copy of the contested report.',
            ],
            askHelpWhen: [
                'If the penalty is very high or carries a licence suspension.',
                'If the appeal concerns complex parts of the Highway Code.',
            ],
            whoCanHelp: [
                'Consumer associations',
                'A lawyer (for complex appeals)',
                'The town’s citizen desk',
            ],
            whereToDo: 'PEC, registered letter or filing at the Justice of the Peace registry.',
            timeToComplete: '2 hours to prepare the document.',
            practicalDisclaimer:
                'If the Prefect rejects the appeal, the penalty is twice the statutory minimum (about double the original fine).',
            checklist: [
                'Formal defect identified',
                'Deadlines (30/60 days) met',
                'Authority chosen (Prefect or Justice of the Peace)',
                'Document signed',
                'Evidence attached',
            ],
            faqs: [
                {
                    q: '“Fines: Pay or Appeal”: when is it needed?',
                    a: 'Within 60 days of notification (Prefect) or 30 days (Justice of the Peace).',
                },
                {
                    q: '“Fines: Pay or Appeal”: where do I do it?',
                    a: 'PEC, registered letter or filing at the Justice of the Peace registry.',
                },
                {
                    q: '“Fines: Pay or Appeal”: how long does it take?',
                    a: 'Approximate time: 2 hours to prepare the document.',
                },
                {
                    q: '“Fines: Pay or Appeal”: what is the commonest mistake to avoid?',
                    a: 'Sending the appeal to the wrong authority.',
                },
            ],
            sources: [
                {
                    title: 'How to appeal to the Prefect',
                    organization: 'Ministero dell’Interno',
                    usedFor: 'Appeal procedures and forms',
                },
            ],
        },
        'patente-rinnovo': {
            id: 'patente-rinnovo',
            title: 'Driving Licence: Renewal',
            seoTitle: 'Driving Licence Renewal: Deadlines and Costs',
            seoDescription:
                'When the licence expires, how to book the medical visit, which PagoPA slips to pay and how the new licence arrives by insured post.',
            audience: ['cittadini'],
            mainEntity: 'Ministero delle Infrastrutture e dei Trasporti',
            summary: 'Deadlines, costs and steps to renew the validity of a driving licence.',
            synthesis:
                'A category B licence expires every 10 years up to age 50, then every 5 years. Renewal means a medical visit to check physical and mental requirements. The new expiry date falls on your birthday.',
            prerequisites: ['Licence expiring, or expired for less than 5 years', 'A recent passport photo'],
            whenToDo: 'Up to 4 months before the expiry date shown on the document.',
            doNow: [
                'Book a medical visit at an ASL, a driving school or an approved centre.',
                'Pay the PagoPA slips (tariff N004 for motorisation fees and stamp duty).',
                'Go to the visit with your licence, tax code and glasses (if needed).',
                'The doctor issues a temporary document valid for driving.',
                'Receive the new licence at home by insured post (about €7 to pay to the postman).',
            ],
            steps: [
                'Book a medical visit at an ASL, a driving school or an approved centre.',
                'Pay the PagoPA slips (tariff N004 for motorisation fees and stamp duty).',
                'Go to the visit with your licence, tax code and glasses (if needed).',
                'The doctor issues a temporary document valid for driving.',
                'Receive the new licence at home by insured post (about €7 to pay to the postman).',
            ],
            dontDo: [
                'Do not drive with an expired licence: you risk a heavy fine and withdrawal of the document.',
                'Do not wait until the licence has been expired for more than 5 years (you will have to retake the theory and practical exams).',
                'Do not forget to declare chronic conditions (for example diabetes) that could affect the length of the renewal.',
            ],
            commonErrors: [
                'Forgetting to take the PagoPA payment receipts to the visit.',
                'Not having a paper passport photo with you (if the doctor does not scan it).',
                'Giving a delivery address where nobody can sign for the registered letter.',
            ],
            askHelpWhen: [
                'If you have conditions that require the local medical commission.',
                'If the new licence does not arrive within 15 days.',
            ],
            whoCanHelp: [
                'Driving schools (they handle the whole procedure)',
                'Approved medical centres',
                'Motorisation office',
            ],
            whereToDo: 'Medical visit at approved centres, document received at home.',
            timeToComplete: '30 minutes for the visit, 7 days to receive it.',
            practicalDisclaimer:
                'The temporary document issued by the doctor is valid only in Italy; you cannot drive abroad until the new licence arrives.',
            checklist: [
                'Expiry date checked',
                'PagoPA slips paid',
                'Medical visit booked',
                'Passport photo ready',
                'New licence received',
            ],
            faqs: [
                {
                    q: '“Driving Licence: Renewal”: when is it needed?',
                    a: 'Up to 4 months before the expiry date shown on the document.',
                },
                {
                    q: '“Driving Licence: Renewal”: where do I do it?',
                    a: 'Medical visit at approved centres, document received at home.',
                },
                {
                    q: '“Driving Licence: Renewal”: how long does it take?',
                    a: 'Approximate time: 30 minutes for the visit, 7 days to receive it.',
                },
                {
                    q: '“Driving Licence: Renewal”: what is the commonest mistake to avoid?',
                    a: 'Forgetting to take the PagoPA payment receipts to the visit.',
                },
            ],
            sources: [
                {
                    title: 'Licence renewal',
                    organization: 'Il Portale dell’Automobilista',
                    usedFor: 'Paying slips and checking the expiry date',
                },
            ],
        },
        'patente-punti-verifica': {
            id: 'patente-punti-verifica',
            title: 'Driving Licence: Points and Checks',
            seoTitle: 'Driving Licence Points: Check Your Balance',
            seoDescription:
                'How to check your licence points on the motorist portal or by phone, how the 2-point bonus works and what happens when you reach zero.',
            audience: ['cittadini'],
            mainEntity: 'Il Portale dell’Automobilista',
            summary: 'How to check your licence points balance and how to recover lost points.',
            synthesis:
                'Every licence starts with 20 points. With no offences you get a bonus of 2 points every 2 years (up to a maximum of 30). Offences deduct points. You can check the balance online or by phone.',
            prerequisites: ['SPID or CIE for online access'],
            whenToDo: 'Periodically to monitor your status, or after a fine that deducts points.',
            doNow: [
                'Log in to the “Portale dell’Automobilista” with SPID or CIE.',
                'Open the “Points statement” section to see the current balance and history.',
                'Alternatively, call 06 45775962 (active 24h) from a landline.',
                'If you have lost points, check whether you are entitled to automatic recovery (2 years without offences brings you back to 20 points if you had fewer).',
                'Consider a point-recovery course at a driving school if the balance is critical.',
            ],
            steps: [
                'Log in to the “Portale dell’Automobilista” with SPID or CIE.',
                'Open the “Points statement” section to see the current balance and history.',
                'Alternatively, call 06 45775962 (active 24h) from a landline.',
                'If you have lost points, check whether you are entitled to automatic recovery (2 years without offences brings you back to 20 points if you had fewer).',
                'Consider a point-recovery course at a driving school if the balance is critical.',
            ],
            dontDo: [
                'Do not wait until you reach zero points: the licence must then be reviewed (new theory and practical exam).',
                'Do not forget to report the driver’s details if you receive a fine at home: if you do not, you lose €286 but not the points, although reporting is a legal duty when you were driving.',
            ],
            commonErrors: [
                'Thinking points come back when you pay the fine (payment and deduction are separate processes).',
                'Not knowing that for new drivers (first 3 years) point penalties are doubled.',
            ],
            askHelpWhen: [
                'If the points balance on the portal does not match what you expect.',
                'If you receive a notice of licence suspension.',
            ],
            whoCanHelp: ['Motorisation office', 'Driving schools', 'Polizia Stradale'],
            whereToDo: 'Online (Portale dell’Automobilista) or the iPatente app.',
            timeToComplete: '5 minutes.',
            practicalDisclaimer:
                'The points balance is not updated immediately after the offence, only once the report becomes final.',
            checklist: [
                'Portal login completed',
                'Points balance displayed',
                'Offence history checked',
                'Two-year bonus checked',
                'iPatente app downloaded',
            ],
            faqs: [
                {
                    q: '“Driving Licence: Points and Checks”: when is it needed?',
                    a: 'Periodically to monitor your status, or after a fine that deducts points.',
                },
                {
                    q: '“Driving Licence: Points and Checks”: where do I do it?',
                    a: 'Online (Portale dell’Automobilista) or the iPatente app.',
                },
                {
                    q: '“Driving Licence: Points and Checks”: how long does it take?',
                    a: 'Approximate time: 5 minutes.',
                },
                {
                    q: '“Driving Licence: Points and Checks”: what is the commonest mistake to avoid?',
                    a: 'Thinking points come back when you pay the fine (payment and deduction are separate processes).',
                },
            ],
            sources: [
                {
                    title: 'Licence points check',
                    organization: 'Il Portale dell’Automobilista',
                    usedFor: 'Online balance service',
                },
            ],
        },
        'cambio-residenza-patente': {
            id: 'cambio-residenza-patente',
            title: 'Address Change on Licence and Vehicle Documents',
            seoTitle: 'Address Change: Licence and Vehicle Documents',
            seoDescription:
                'The address update is made with your residence change at the town hall, free of charge. No more stickers: the databases are updated electronically.',
            audience: ['cittadini'],
            mainEntity: 'Comune / ANPR',
            summary: 'How to update the address on vehicle documents automatically and free of charge.',
            synthesis:
                'When you change residence, the licence and registration certificate (DU) are updated together with the town hall application. Stickers are no longer sent: the databases are updated electronically.',
            prerequisites: ['New residence address', 'Number plates of the vehicles registered to you'],
            whenToDo: 'At the same time as the residence change application at your new town hall.',
            doNow: [
                'Give the licence details and the vehicle plates when you apply for the residence change at the town hall or on ANPR.',
                'The town hall sends the data to the Motorisation office.',
                'Check the update on the Portale dell’Automobilista after about 30 days.',
                'Download the certificate of change from the portal (keep it with your documents if you wish, but it is not mandatory).',
            ],
            steps: [
                'Give the licence details and the vehicle plates when you apply for the residence change at the town hall or on ANPR.',
                'The town hall sends the data to the Motorisation office.',
                'Check the update on the Portale dell’Automobilista after about 30 days.',
                'Download the certificate of change from the portal (keep it with your documents if you wish, but it is not mandatory).',
            ],
            dontDo: [
                'Do not look for stickers in the post any more: the procedure is simplified and no longer sends paper labels.',
                'Do not forget to update your insurance too (a change of province can change the motor premium).',
            ],
            commonErrors: [
                'Forgetting to include motorcycle or trailer plates in the application.',
                'Thinking the licence must be remade: the address is no longer printed on the plastic card.',
            ],
            askHelpWhen: [
                'If after 60 days the data on the Portale dell’Automobilista is still the old one.',
                'If the vehicle is leased or rented (a different procedure through the rental company).',
            ],
            whoCanHelp: [
                'Town hall registry office',
                'Motorisation office (800 23 23 23)',
                'Portale dell’Automobilista',
            ],
            whereToDo: 'Town hall (in person or through the ANPR portal).',
            timeToComplete: '5 minutes (within the residence procedure).',
            practicalDisclaimer:
                'The update is free and mandatory to avoid problems with fine notices or official acts.',
            checklist: [
                'Plates stated in the application',
                'Licence stated in the application',
                'Town hall receipt kept',
                'Portal check made after 30 days',
                'Insurance informed',
            ],
            faqs: [
                {
                    q: '“Address Change on Licence and Vehicle Documents”: when is it needed?',
                    a: 'At the same time as the residence change application at your new town hall.',
                },
                {
                    q: '“Address Change on Licence and Vehicle Documents”: where do I do it?',
                    a: 'Town hall (in person or through the ANPR portal).',
                },
                {
                    q: '“Address Change on Licence and Vehicle Documents”: how long does it take?',
                    a: 'Approximate time: 5 minutes (within the residence procedure).',
                },
                {
                    q: '“Address Change on Licence and Vehicle Documents”: what is the commonest mistake to avoid?',
                    a: 'Forgetting to include motorcycle or trailer plates in the application.',
                },
            ],
            sources: [
                {
                    title: 'Address change on the licence',
                    organization: 'Il Portale dell’Automobilista',
                    usedFor: 'Information and status check',
                },
            ],
        },
        'pass-disabili-richiesta': {
            id: 'pass-disabili-richiesta',
            title: 'Disabled Parking Permit',
            seoTitle: 'Disabled Parking Permit (CUDE): How to Apply',
            seoDescription:
                'How to get the European Disability Parking Card: medical certificate, town hall application, two photos and the rules for using the original.',
            audience: ['disabili', 'caregiver'],
            mainEntity: 'Comune / ASL',
            summary: 'How to obtain the European Disability Parking Card (CUDE) for parking and ZTL access.',
            synthesis:
                'The disabled parking permit is a strictly personal badge that allows parking in reserved spaces and access to restricted traffic zones. It is valid across Europe and is issued by the town of residence after a medical assessment.',
            prerequisites: ['Certificate from the legal medical commission or the ASL legal doctor'],
            whenToDo: 'When walking ability is significantly reduced or in case of total blindness.',
            doNow: [
                'Get the medical certificate from your ASL confirming the right to the permit.',
                'Apply to the mayor of your town (usually through the protocol office or local police).',
                'Attach the medical certificate and two passport photos.',
                'Once you have it, always display the ORIGINAL on the dashboard (not photocopies).',
                'If you travel to other towns, check whether you must report the plate in advance for ZTL access.',
            ],
            steps: [
                'Get the medical certificate from your ASL confirming the right to the permit.',
                'Apply to the mayor of your town (usually through the protocol office or local police).',
                'Attach the medical certificate and two passport photos.',
                'Once you have it, always display the ORIGINAL on the dashboard (not photocopies).',
                'If you travel to other towns, check whether you must report the plate in advance for ZTL access.',
            ],
            dontDo: [
                'Do not use the permit if the holder is not in the vehicle: it is a criminal offence (impersonation) with heavy fines and withdrawal of the permit.',
                'Do not photocopy the permit to use it on several cars: the original must be moved.',
                'Do not park where stopping is prohibited with removal (unless stated otherwise).',
            ],
            commonErrors: [
                'Forgetting to renew the permit (permanent permits expire every 5 years).',
                'Thinking the permit allows free parking anywhere (on paid spaces it depends on the town regulation).',
                'Not reporting a plate change if the permit is linked to a specific vehicle for automatic ZTL access.',
            ],
            askHelpWhen: [
                'If you need to travel abroad (the CUDE is valid in the EU, but parking rules vary).',
                'If the permit is lost or stolen (you need a police report).',
            ],
            whoCanHelp: [
                'The town’s disability office',
                'Local police',
                'Disability associations (ANMIC, etc.)',
            ],
            whereToDo: 'ASL for the visit, town hall for issue.',
            timeToComplete: '15-30 days.',
            practicalDisclaimer:
                'The permit is tied to the person, not the vehicle: it can be used in any car the disabled person is travelling in.',
            checklist: [
                'ASL medical visit done',
                'Town hall application filed',
                'Passport photos handed in',
                'Original permit collected',
                'Expiry date marked in the calendar',
            ],
            faqs: [
                {
                    q: '“Disabled Parking Permit”: when is it needed?',
                    a: 'When walking ability is significantly reduced or in case of total blindness.',
                },
                {
                    q: '“Disabled Parking Permit”: where do I do it?',
                    a: 'ASL for the visit, town hall for issue.',
                },
                {
                    q: '“Disabled Parking Permit”: how long does it take?',
                    a: 'Approximate time: 15-30 days.',
                },
                {
                    q: '“Disabled Parking Permit”: what is the commonest mistake to avoid?',
                    a: 'Forgetting to renew the permit (permanent permits expire every 5 years).',
                },
            ],
            sources: [
                {
                    title: 'European disabled parking permit',
                    organization: 'ACI / Ministero delle Infrastrutture',
                    usedFor: 'Rules and rights',
                },
            ],
        },
        'passaggio-proprieta-veicolo': {
            id: 'passaggio-proprieta-veicolo',
            title: 'Vehicle Sold: Ownership Transfer',
            seoTitle: 'Selling a Used Car: Ownership Transfer Steps',
            seoDescription:
                'Authenticate the seller’s signature, register the sale at the PRA within 60 days, keep a copy of the deed and inform the insurer.',
            audience: ['cittadini'],
            mainEntity: 'ACI / PRA',
            summary: 'The steps to sell or buy a used car privately, safely.',
            synthesis:
                'The ownership transfer updates the vehicle holder at the Public Car Register (PRA). It must be done within 60 days of signing the authenticated sale deed.',
            prerequisites: ['Single circulation document (or logbook and ownership certificate)', 'Identity documents of seller and buyer'],
            whenToDo: 'Immediately after reaching a sale agreement.',
            doNow: [
                'Authenticate the seller’s signature on the sale deed (at the town hall, ACI or an STA office).',
                'Within 60 days the buyer must register the deed at the PRA and update the Single Document.',
                'If you use a Computerised Motorist Desk (STA), the procedure is immediate.',
                'The seller must keep a copy of the authenticated deed as proof of sale (useful for car tax and post-sale fines).',
                'Tell your insurer about the sale to end or transfer the policy.',
            ],
            steps: [
                'Authenticate the seller’s signature on the sale deed (at the town hall, ACI or an STA office).',
                'Within 60 days the buyer must register the deed at the PRA and update the Single Document.',
                'If you use a Computerised Motorist Desk (STA), the procedure is immediate.',
                'The seller must keep a copy of the authenticated deed as proof of sale (useful for car tax and post-sale fines).',
                'Tell your insurer about the sale to end or transfer the policy.',
            ],
            dontDo: [
                'Do not hand over the keys and the car before authenticating the signature on the sale deed.',
                'Do not trust a buyer who says “I will do the transfer later” without going to a desk together: you remain the legal owner of the vehicle.',
                'Do not forget to check for administrative seizures on the vehicle before buying it.',
            ],
            commonErrors: [
                'Not updating the registration certificate, risking heavy fines.',
                'Losing the paper ownership certificate (for older vehicles, now digital).',
                'Not checking the buyer’s identity with the original document.',
            ],
            askHelpWhen: [
                'If months later you still receive fines for the car you sold (the transfer was not registered).',
                'If the car is inherited (a specific inheritance procedure applies).',
            ],
            whoCanHelp: [
                'Local ACI offices (PRA)',
                'Car paperwork agencies (higher cost but no queues)',
                'STA (Computerised Motorist Desk)',
            ],
            whereToDo: 'ACI, STA or car paperwork agencies.',
            timeToComplete: '30-60 minutes at an STA.',
            practicalDisclaimer:
                'The transfer cost depends on the vehicle power (kW) and the buyer’s province of residence (IPT).',
            checklist: [
                'Single Document ready',
                'Stamp duty bought (if needed)',
                'Signature authenticated',
                'IPT paid',
                'Insurance informed',
            ],
            faqs: [
                {
                    q: '“Vehicle Sold: Ownership Transfer”: when is it needed?',
                    a: 'Immediately after reaching a sale agreement.',
                },
                {
                    q: '“Vehicle Sold: Ownership Transfer”: where do I do it?',
                    a: 'ACI, STA or car paperwork agencies.',
                },
                {
                    q: '“Vehicle Sold: Ownership Transfer”: how long does it take?',
                    a: 'Approximate time: 30-60 minutes at an STA.',
                },
                {
                    q: '“Vehicle Sold: Ownership Transfer”: what is the commonest mistake to avoid?',
                    a: 'Not updating the registration certificate, risking heavy fines.',
                },
            ],
            sources: [
                {
                    title: 'Ownership transfer',
                    organization: 'ACI',
                    usedFor: 'Procedure and cost guide',
                },
            ],
        },
        'assicurazione-rca-controlli': {
            id: 'assicurazione-rca-controlli',
            title: 'Car Insurance: What to Check',
            seoTitle: 'Car Insurance: What to Check in a Quote',
            seoDescription:
                'Check the policy limits, deductibles, driver clauses and recourse clauses, and verify that the company is authorised on the IVASS website.',
            audience: ['cittadini'],
            mainEntity: 'IVASS',
            summary: 'How to read a quote, check the cover and avoid online policy scams.',
            synthesis:
                'Motor liability insurance is compulsory by law. Besides price, you must check limits, deductibles and exclusion clauses (for example recourse). Always verify that the company is authorised, to avoid driving with a fake policy.',
            prerequisites: ['Vehicle number plate', 'Digital risk certificate'],
            whenToDo: 'At least 15-30 days before the current policy expires.',
            doNow: [
                'Use “Preventivass” (official public portal) to compare offers impartially.',
                'Check the limit: the legal one is about 6 million for people and 1.3 for property; consider raising it.',
                'Check the “exclusive driver” or “expert driver” clause: if drivers under 26 use the car, “free driver” cover must be active.',
                'Check the “recourse” clause: make sure the company waives it for cases such as an expired licence or drink-driving (if you want maximum protection).',
                'Check on the IVASS website whether the site or company is on the list of irregular operators.',
            ],
            steps: [
                'Use “Preventivass” (official public portal) to compare offers impartially.',
                'Check the limit: the legal one is about 6 million for people and 1.3 for property; consider raising it.',
                'Check the “exclusive driver” or “expert driver” clause: if drivers under 26 use the car, “free driver” cover must be active.',
                'Check the “recourse” clause: make sure the company waives it for cases such as an expired licence or drink-driving (if you want maximum protection).',
                'Check on the IVASS website whether the site or company is on the list of irregular operators.',
            ],
            dontDo: [
                'Never pay a policy by Postepay top-up or anonymous money transfer systems: serious companies use bank transfers, cards or PayPal.',
                'Do not lie about your residence or where the car is parked at night to lower the premium: the insurer may refuse to pay after a claim.',
                'Do not forget that the 15-day “grace period” applies only in Italy and only to basic motor liability cover.',
            ],
            commonErrors: [
                'Choosing a policy only on the lowest price and ignoring high deductibles.',
                'Leaving out roadside assistance to save a few euros (a tow truck costs much more).',
                'Thinking theft and fire cover is included in basic motor liability.',
            ],
            askHelpWhen: [
                'If you are unsure whether an insurance website is genuine.',
                'If the insurer refuses to pay for damage after an accident.',
            ],
            whoCanHelp: [
                'IVASS (insurance supervision authority)',
                'Insurance intermediaries registered with RUI',
                'Consumer associations',
            ],
            whereToDo: 'Online (Preventivass) or at physical agencies.',
            timeToComplete: '20 minutes.',
            practicalDisclaimer:
                'Since 2015 you no longer have to display the paper certificate on the windscreen: checks are made by number plate.',
            checklist: [
                'Company authorised by IVASS',
                'Adequate limits',
                'Recourse excluded',
                'Correct driver type',
                'Traceable payment made',
            ],
            faqs: [
                {
                    q: '“Car Insurance: What to Check”: when is it needed?',
                    a: 'At least 15-30 days before the current policy expires.',
                },
                {
                    q: '“Car Insurance: What to Check”: where do I do it?',
                    a: 'Online (Preventivass) or at physical agencies.',
                },
                {
                    q: '“Car Insurance: What to Check”: how long does it take?',
                    a: 'Approximate time: 20 minutes.',
                },
                {
                    q: '“Car Insurance: What to Check”: what is the commonest mistake to avoid?',
                    a: 'Choosing a policy only on the lowest price and ignoring high deductibles.',
                },
            ],
            sources: [
                {
                    title: 'Preventivass',
                    organization: 'IVASS',
                    usedFor: 'Certified quote comparison',
                },
                {
                    title: 'Motor liability cover check',
                    organization: 'Il Portale dell’Automobilista',
                    usedFor: 'Checking whether a vehicle is insured',
                },
            ],
        },
        'ztl-notifiche-guida': {
            id: 'ztl-notifiche-guida',
            title: 'ZTL Cameras and Notices',
            seoTitle: 'ZTL in Italy: Cameras, Permits and Fines',
            seoDescription:
                'How restricted traffic zones work, how to read the entry signs, register a disabled permit or electric car, and check the times before entering.',
            audience: ['cittadini'],
            mainEntity: 'Comune',
            summary: 'How ZTL cameras work, how to request permits and what to do if you receive a notice.',
            synthesis:
                'Restricted traffic zones (ZTL) are urban areas where access is limited to certain vehicle categories or at certain times. Unauthorised access is detected by cameras and leads to an automatic fine.',
            prerequisites: ['Vehicle number plate'],
            whenToDo: 'Before entering an unfamiliar historic centre, or if you must carry a disabled person into a ZTL area.',
            doNow: [
                'Check the signs at the entrance: the light panel must show “Camera Active” (do not enter) or “Camera Inactive” (you may enter).',
                'If you have a disabled permit, report the plate to the destination town before entering (or within the following 48h, depending on the local regulation).',
                'Check the time bands on the town website (many ZTLs are open at night or on Sundays).',
                'Use up-to-date navigation apps (for example Waze or Google Maps) that flag camera gates.',
                'If you receive a fine, check that the photo clearly shows the plate and that the gate was properly signed.',
            ],
            steps: [
                'Check the signs at the entrance: the light panel must show “Camera Active” (do not enter) or “Camera Inactive” (you may enter).',
                'If you have a disabled permit, report the plate to the destination town before entering (or within the following 48h, depending on the local regulation).',
                'Check the time bands on the town website (many ZTLs are open at night or on Sundays).',
                'Use up-to-date navigation apps (for example Waze or Google Maps) that flag camera gates.',
                'If you receive a fine, check that the photo clearly shows the plate and that the gate was properly signed.',
            ],
            dontDo: [
                'Do not enter hoping the camera is off: modern systems have almost no error rate.',
                'Do not follow other vehicles (for example taxis or buses) thinking the road is open to everyone.',
                'Do not forget that each separate passage under a different gate can generate a separate fine (even on the same trip).',
            ],
            commonErrors: [
                'Confusing a ZTL with a pedestrian area (where not even residents can drive).',
                'Entering with an electric vehicle without registering it (many towns offer free access but require plate registration).',
                'Getting the exit time wrong: if you enter when it is open but leave when it is active, you get a fine.',
            ],
            askHelpWhen: [
                'If you received a fine although you had a valid permit.',
                'If you must enter for a medical emergency (often you can regularise later with hospital documents).',
            ],
            whoCanHelp: [
                'The town’s mobility office',
                'Local police (ZTL office)',
                'The town parking operator',
            ],
            whereToDo: 'Town website or mobility desks.',
            timeToComplete: '5 minutes for the online check.',
            practicalDisclaimer:
                'There are also Low Emission Zones (ZEL), where access depends on the vehicle’s Euro class.',
            checklist: [
                'Camera active or inactive checked',
                'ZTL times checked',
                'Plate registered (if electric or disabled permit)',
                'Navigator configured',
                'Temporary permits requested',
            ],
            faqs: [
                {
                    q: '“ZTL Cameras and Notices”: when is it needed?',
                    a: 'Before entering an unfamiliar historic centre, or if you must carry a disabled person into a ZTL area.',
                },
                {
                    q: '“ZTL Cameras and Notices”: where do I do it?',
                    a: 'Town website or mobility desks.',
                },
                {
                    q: '“ZTL Cameras and Notices”: how long does it take?',
                    a: 'Approximate time: 5 minutes for the online check.',
                },
                {
                    q: '“ZTL Cameras and Notices”: what is the commonest mistake to avoid?',
                    a: 'Confusing a ZTL with a pedestrian area (where not even residents can drive).',
                },
            ],
            sources: [
                {
                    title: 'ZTL regulation (Rome and Milan examples)',
                    organization: 'Comune di residenza',
                    usedFor: 'Examples of access rules',
                },
            ],
        },
        'portale-automobilista-servizi': {
            id: 'portale-automobilista-servizi',
            title: 'Portale dell’Automobilista',
            seoTitle: 'Portale dell’Automobilista: Services Guide',
            seoDescription:
                'How to use the official motorisation portal: log in with SPID, check licence and points, verify the MOT and pay motorisation fees.',
            audience: ['cittadini'],
            mainEntity: 'Ministero delle Infrastrutture e dei Trasporti',
            summary: 'How to navigate the official motorisation website to manage licence and vehicles.',
            synthesis:
                'The Portale dell’Automobilista is the digital reference point for every driver. It lets you check your licence data, verify MOT deadlines, pay motorisation fees and much more.',
            prerequisites: ['SPID or CIE for personal services'],
            whenToDo: 'Always useful to monitor deadlines, or before selling or buying a vehicle.',
            doNow: [
                'Log in with SPID to open your “Driver file”.',
                'Check your licence expiry date and points balance.',
                'Use the “MOT check” service by entering the plate to see the last test and the recorded kilometres.',
                'Download the “iPatente” app to keep everything in sync on your smartphone.',
                'Use the “Online fee payment” section if you need a renewal or a duplicate document.',
            ],
            steps: [
                'Log in with SPID to open your “Driver file”.',
                'Check your licence expiry date and points balance.',
                'Use the “MOT check” service by entering the plate to see the last test and the recorded kilometres.',
                'Download the “iPatente” app to keep everything in sync on your smartphone.',
                'Use the “Online fee payment” section if you need a renewal or a duplicate document.',
            ],
            dontDo: [
                'Do not trust lookalike sites that charge for services that are free on the official portal.',
                'Do not forget to update your email in the profile to receive automatic expiry notices.',
            ],
            commonErrors: [
                'Thinking the portal shows fines (it does not: fines are managed by each town or enforcement body).',
                'Looking for the data of a vehicle not registered to you (you can see only public data such as the MOT, not the owner’s personal data).',
            ],
            askHelpWhen: [
                'If you find errors in the technical data of your vehicle.',
                'If the system does not recognise your licence even though it is valid.',
            ],
            whoCanHelp: [
                'Portal technical support (800 23 23 23)',
                'Local motorisation offices',
            ],
            whereToDo: 'Online at www.ilportaledellautomobilista.it.',
            timeToComplete: '10 minutes for a full tour.',
            practicalDisclaimer:
                'The portal is run directly by the Department for Transport, which guarantees that the data is official.',
            checklist: [
                'SPID login completed',
                'Points balance checked',
                'MOT deadline checked',
                'iPatente app installed',
                'Profile email updated',
            ],
            faqs: [
                {
                    q: '“Portale dell’Automobilista”: when is it needed?',
                    a: 'Always useful to monitor deadlines, or before selling or buying a vehicle.',
                },
                {
                    q: '“Portale dell’Automobilista”: where do I do it?',
                    a: 'Online at www.ilportaledellautomobilista.it.',
                },
                {
                    q: '“Portale dell’Automobilista”: how long does it take?',
                    a: 'Approximate time: 10 minutes for a full tour.',
                },
                {
                    q: '“Portale dell’Automobilista”: what is the commonest mistake to avoid?',
                    a: 'Thinking the portal shows fines (it does not: fines are managed by each town or enforcement body).',
                },
            ],
            sources: [
                {
                    title: 'Portale dell’Automobilista home',
                    organization: 'Ministero delle Infrastrutture e dei Trasporti',
                    usedFor: 'Access to all motorisation services',
                },
            ],
        },
        'leggere-verbale-multa': {
            id: 'leggere-verbale-multa',
            title: 'Traffic fine: how to read the report',
            seoTitle: 'Reading a traffic fine in Italy: amounts, points and deadlines',
            seoDescription:
                'How to read an Italian traffic fine: notification date, the 30% discount within 5 days, reporting the driver’s details, the issuing authority and the 60-day appeal deadline.',
            audience: ['cittadini'],
            mainEntity: 'Comune (municipality)',
            summary:
                'Understanding the sections of an administrative penalty and the deadlines for the reduced payment.',
            synthesis:
                'A traffic report contains crucial information: the rule breached, the penalty amount, the points deducted and how to appeal. It is essential to distinguish between the base penalty and the notification/assessment costs.',
            prerequisites: ['Receipt of a penalty report'],
            whenToDo: 'As soon as you receive a fine by post or find the notice on your windscreen.',
            doNow: [
                'Look for the “Data di notifica” (notification date): the date you received the recorded letter, not the date of the offence.',
                'Check whether the 30% discount applies if you pay within 5 days.',
                'Check whether you must report the driver’s details (for licence points).',
                'Identify the issuing authority (Polizia Locale, Carabinieri, Polizia Stradale).',
                'Check the number plate and vehicle model to rule out mistakes about the person.',
            ],
            steps: [
                'Look for the “Data di notifica” (notification date): the date you received the recorded letter, not the date of the offence.',
                'Check whether the 30% discount applies if you pay within 5 days.',
                'Check whether you must report the driver’s details (for licence points).',
                'Identify the issuing authority (Polizia Locale, Carabinieri, Polizia Stradale).',
                'Check the number plate and vehicle model to rule out mistakes about the person.',
            ],
            dontDo: [
                'Do not ignore the fine hoping that it will expire (it takes 5 years and the amount soon doubles).',
                'Do not pay the reduced amount if more than 5 days have passed since notification.',
                'Do not forget to report the driver’s details if required, even if you pay straight away (you risk another heavy fine).',
            ],
            commonErrors: [
                'Confusing the assessment notice (on the windscreen) with the notified report (at home).',
                'Paying only the penalty and forgetting the notification costs.',
                'Getting the day count wrong (it runs from the day after notification).',
            ],
            askHelpWhen: [
                'If you believe the fine is unfair and want to appeal.',
                'If you receive a fine for a car you have already sold.',
            ],
            whoCanHelp: [
                'The fines office (Ufficio Contravvenzioni) of the issuing authority',
                'The Prefettura (for a free appeal)',
                'The Justice of the Peace (for a paid appeal)',
            ],
            whereToDo: 'At home, analysing the document you received.',
            timeToComplete: '10 minutes.',
            practicalDisclaimer:
                'If the postman leaves a collection notice, notification is deemed complete after 10 days even if you do not collect the envelope.',
            sources: [
                {
                    title: 'Highway Code (Codice della Strada)',
                    organization: 'ACI',
                    usedFor: 'Legal framework for penalties.',
                },
                {
                    title: 'Guide to fines',
                    organization: 'Polizia di Stato',
                    usedFor: 'Notification and payment arrangements.',
                },
            ],
            checklist: [
                'Notification date noted',
                'Reduced amount (-30%) calculated',
                'Driver details requirement checked',
                'Plate and model correct',
                '60-day appeal deadline noted',
            ],
            faqs: [
                {
                    q: '“Traffic fine: how to read the report”: when do I need this?',
                    a: 'As soon as you receive a fine by post or find the notice on your windscreen.',
                },
                {
                    q: '“Traffic fine: how to read the report”: where do I do it?',
                    a: 'At home, analysing the document you received.',
                },
                {
                    q: '“Traffic fine: how to read the report”: how long does it take?',
                    a: 'Indicative time: 10 minutes.',
                },
                {
                    q: '“Traffic fine: how to read the report”: what is the most common mistake to avoid?',
                    a: 'Confusing the assessment notice (on the windscreen) with the notified report (at home).',
                },
            ],
        },
    },
}
