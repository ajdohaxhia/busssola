import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_13: EnglishModuleTranslation = {
    id: 'modulo-13-casa-residenza',
    title: 'Housing, Rentals & Municipal Residence',
    subtitle: 'Tenancy contracts, utility transfers, TARI waste tax, ISEE, energy bonuses and housing rights',
    description:
        'Practical English guides to renting a home in Italy, registering leases with Agenzia delle Entrate, transferring or reactivating utilities, handling deposits, TARI waste tax, ISEE and social utility discounts.',
    seoTitle: 'Housing & Renting in Italy: Leases, Utilities, TARI & ISEE',
    seoDescription:
        'Clear English guides to renting and setting up a home in Italy: checking and registering leases (4+4, 3+2), utility voltura and subentro, security deposits, TARI, ISEE and energy bonuses.',
    mainEntity: 'Agenzia delle Entrate / ARERA / Comune',
    topProcedures: [
        'How to check a tenancy contract before signing',
        'How to transfer or reactivate electricity and gas utilities',
        'How to declare TARI waste tax after moving home',
        'ISEE documents & automatic energy bill bonuses',
    ],
    relatedTemplateSlugs: ['contratto-affitto'],
    lessons: {
        'riscaldamento-zone-climatiche': {
            id: 'riscaldamento-zone-climatiche',
            title: 'Heating rules: switch-on dates, climate zones and boiler checks',
            seoTitle: 'Italian heating rules: climate zones and switch-on dates',
            seoDescription:
                'National heating calendar by climate zone, maximum daily hours, temperature limits and mandatory boiler maintenance under D.P.R. 74/2013.',
            audience: ['residents & citizens', 'families'],
            mainEntity: 'MASE',
            summary:
                'National heating switch-on calendar by climate zone (A–F), maximum daily hours, permitted temperatures and mandatory maintenance.',
            synthesis:
                'D.P.R. 74/2013 sets the dates and maximum daily heating hours according to Italy’s 6 climate zones. In Zone D, standard operation is permitted from 1 November to 15 April for a maximum of 12 hours a day, between 5 and 23, at 20°C (+2°C tolerance). Municipalities may set different dates and times by ordinance.',
            whenToDo:
                'At the start of the autumn/winter season and before switching on an independent or centralised heating system.',
            scenario:
                'Autumn arrives and you want to know when radiators can be switched on in your Comune and what checks to carry out on the boiler.',
            steps: [
                'Identify your Comune’s climate zone (from Zone A for the warm islands to Zone F for the Alpine areas)',
                'Check the switch-on dates and maximum daily hours set by law or by mayoral ordinances',
                'Do not exceed 20°C (+2°C tolerance), the legal limit: keeping 19°C in living areas and 18°C in bedrooms also helps reduce your bill (according to ENEA, each extra degree can raise the gas bill by 7-8%)',
                'Carry out routine maintenance and flue checks with a qualified technician who issues the green sticker (bollino verde)',
                'Check the boiler pressure and bleed the radiators before the first switch-on: with the system cold the ideal pressure is between 1.2 and 1.5 bar; bleed until only water comes out of the valve',
            ],
            doNow: [
                'Check whether your Comune has issued a mayoral ordinance with reduced hours or dates',
                'Check the date of the last maintenance recorded in the heating system logbook',
            ],
            dontDo: [
                'Do not exceed the daily hours allowed for your climate zone',
                'Do not place furniture or heavy curtains right next to radiators',
            ],
            whatToPrepare: [
                'Heating system logbook (libretto di impianto termico)',
                'Contact details of the qualified boiler maintenance technician',
                'Bleed key for the radiator valves',
            ],
            commonErrors: [
                'Confusing the dates for your climate zone (e.g. Zone E from 15 October, Zone D from 1 November) or forgetting your Comune’s ordinance',
                'Forgetting to register the energy efficiency report with the regional heating system registry',
            ],
            askHelpWhen: [
                'If the boiler locks out or the pressure drops below 1 bar',
                'If in a condominium the radiators stay lukewarm because the heating column is not balanced',
            ],
            whoCanHelp: [
                'Qualified heating system maintenance technician',
                'Condominium administrator',
                'Comune or regional energy desk',
            ],
            officialLinksV2: [
                {
                    useWhen: 'National rules on climate zones and operating hours',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Guide to energy efficiency and gas savings',
                    beforeOpening: [],
                },
            ],
            checklist: [
                'Climate zone and municipal ordinances checked',
                'Boiler maintenance and green sticker up to date',
                'Thermostat programmed within the permitted hours',
                'Radiators bled and thermostatic valves open',
            ],
            sources: [
                {
                    title: 'D.P.R. 74/2013 — Rules for the operation of heating systems (in Italian)',
                    organization: 'Gazzetta Ufficiale',
                    usedFor: 'D.P.R. 74/2013 regulatory framework and climate zones',
                },
                {
                    title: 'ENEA — Guide to efficient winter heating (in Italian)',
                    organization: 'ENEA',
                    usedFor: 'Thermostat settings and energy efficiency',
                },
            ],
            faqs: [
                {
                    q: '“Heating rules: switch-on dates, climate zones and boiler checks”: when do you need it?',
                    a: 'At the start of the autumn/winter season and before switching on an independent or centralised heating system.',
                },
                {
                    q: '“Heating rules: switch-on dates, climate zones and boiler checks”: what is the most common mistake to avoid?',
                    a: 'Confusing the dates for your climate zone (e.g. Zone E from 15 October, Zone D from 1 November).',
                },
                {
                    q: '“Heating rules: switch-on dates, climate zones and boiler checks”: who can I ask for help?',
                    a: 'You can contact a qualified heating system maintenance technician, the condominium administrator or your Comune or regional energy desk, especially if the boiler locks out or the pressure drops below 1 bar.',
                },
                {
                    q: '“Heating rules: switch-on dates, climate zones and boiler checks”: what should I have ready?',
                    a: 'Heating system logbook; contact details of the qualified boiler maintenance technician; bleed key for the radiator valves.',
                },
            ],
        },
        'contratto-affitto-controllo': {
            id: 'contratto-affitto-controllo',
            title: 'How to check a tenancy contract',
            seoTitle: 'How to check an Italian tenancy contract before signing',
            seoDescription: 'What to check in an Italian lease (4+4, 3+2, transitional, students): 3-month deposit cap, registration within 30 days, APE certificate and notice rules.',
            audience: ['residents & citizens', 'students'],
            mainEntity: 'Agenzia delle Entrate',
            summary: 'Before signing check duration, rent, charges, deposit (at most 3 months), notice rules, the APE energy certificate and registration within 30 days.',
            question: 'What should I check before signing a tenancy contract?',
            synthesis: 'The contract must be written and registered within 30 days. Check type and duration, rent, charges you pay, deposit (at most 3 months), notice rules and APE. An agreement to pay more than the registered rent is void.',
            whenToDo: 'Before signing and before handing over money.',
            whereToDo: 'On the draft contract; for registration and taxes, on the Agenzia delle Entrate website.',
            scenario: 'You have found a flat to rent and the landlord has sent a draft contract. You want to avoid irregular clauses or hidden costs.',
            estimatedCosts: 'Checking the draft is free; registration involves registration tax and stamp duty, unless cedolare secca applies',
            timeToComplete: 'About 20 minutes of careful reading',
            prerequisites: ['Having the written draft contract before paying'],
            whatToPrepare: [
                'Draft contract',
                'APE (energy performance certificate) of the property',
                'Identity document and Codice Fiscale',
                'Inventory of the furniture, if the home is furnished',
            ],
            steps: [
                'Check that the parties (names and Codice Fiscale), the address and the land-registry details of the property are stated',
                'Look at the type of contract: free-market 4+4, agreed rent 3+2, transitional (up to 18 months, with a documented reason) or for students (6 to 36 months)',
                'Check rent, payment dates and service charges: unless agreed otherwise you pay cleaning, lift, water, electricity and heating of shared services',
                'Check the deposit: it cannot exceed 3 months’ rent and it earns legal interest',
                'Read the rules on termination and withdrawal: for serious reasons you can leave with 6 months’ notice',
                'Get the APE and check the clause where you declare you have received it',
                'Ask whether cedolare secca applies and who registers: the landlord must register within 30 days and prove it to you within the following 60 days',
                'When you receive the keys, sign a handover report with photos and meter readings',
            ],
            officialLinksV2: [
                {
                    label: 'Agenzia delle Entrate: registering a lease (in Italian)',
                    ente: 'Agenzia delle Entrate',
                    useWhen: 'For deadlines, methods and registration taxes',
                    beforeOpening: ['Draft or copy of the contract'],
                },
                {
                    label: 'Cedolare secca: rules (in Italian)',
                    ente: 'Agenzia delle Entrate',
                    useWhen: 'If the landlord chooses cedolare secca',
                    beforeOpening: ['Type of contract'],
                },
            ],
            preserveEvidence: [
                'Signed contract and proof of registration',
                'Traceable receipts for deposit and rent',
                'Handover report with photos',
            ],
            commonErrors: [
                'Confusing your withdrawal for serious reasons with the landlord’s notice at expiry',
                'Accepting all repairs at your expense: as a rule you pay only minor maintenance',
                'Not getting proof of registration',
                'Not documenting the condition of the home when you move in',
            ],
            dontDo: [
                'Do not pay a deposit or rent without a written contract',
                'Do not agree to pay part of the rent off the books: rent above the registered amount is not due',
                'Do not sign blank sheets or clauses you do not understand',
            ],
            ifYouHaveProblems: [
                'The landlord does not register the contract in time: you can ask a court to bring it into line with the law',
                'You paid more than the registered rent: you can ask for it back within 6 months of handing the home back',
                'You are asked for unexplained sums before signing: ask for everything in writing and talk to a tenants’ union',
            ],
            whoCanHelp: [
                'Tenants’ unions (SUNIA, SICET, UNIAT)',
                'Property owners’ associations',
                'Agenzia delle Entrate (registration and taxes)',
            ],
            checklist: [
                'Parties, address and land-registry details stated',
                'Type and duration of the contract correct',
                'Rent, charges and deposit written down',
                'Withdrawal and termination clear',
                'APE received and mentioned in the contract',
                'Registration within 30 days and proof received',
                'Handover report with photos',
            ],
            faqs: [
                {
                    q: 'What is the maximum security deposit?',
                    a: 'No more than 3 months’ rent. It earns legal interest that the landlord must pay you at the end of each year.',
                },
                {
                    q: 'Who pays to register the contract?',
                    a: 'By law landlord and tenant in equal parts; towards the tax office they are jointly liable for the whole amount. With cedolare secca no registration tax or stamp duty is paid.',
                },
                {
                    q: 'How much does registering a lease cost?',
                    a: 'Registration tax is 2% of the yearly rent for each year, with at least €67 for the first year. Stamp duty is €16 every 4 pages or 100 lines, per copy.',
                },
                {
                    q: 'Can I leave before the contract expires?',
                    a: 'Yes, for serious reasons with 6 months’ notice, even if the contract does not say so. The contract may also allow free withdrawal.',
                },
                {
                    q: 'Can the landlord refuse to renew at the first expiry?',
                    a: 'Only for the reasons set by law (for example to use the home for themselves or family members, or to sell it under certain conditions) and with 6 months’ notice.',
                },
                {
                    q: 'Who pays for repairs?',
                    a: 'The landlord pays necessary repairs; the tenant only minor maintenance (Civil Code, art. 1576).',
                },
                {
                    q: 'What happens if the contract is not registered?',
                    a: 'If registration is compulsory and missing, the lease is void (Law 311/2004); according to the Supreme Court, registration, even late, remedies this. If the landlord does not register in time, you can ask a court to bring the lease into line with the law: a tenants’ union can help.',
                },
            ],
            sources: [
                {
                    title: 'L. 431/1998, art. 1 (written form, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Written form requirement',
                },
                {
                    title: 'L. 431/1998, art. 13 (unlawful agreements, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Registered rent, registration deadlines and tenant remedies',
                },
                {
                    title: 'L. 431/1998, art. 2 (types of contract, in Italian)',
                    organization: 'Normattiva',
                    usedFor: '4+4 and 3+2 contracts and renewals',
                },
                {
                    title: 'L. 431/1998, art. 3 (notice and withdrawal, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Landlord’s notice and withdrawal for serious reasons',
                },
                {
                    title: 'DM of 16 January 2017 (transitional and student leases, in Italian)',
                    organization: 'Ministry of Infrastructure and Transport',
                    usedFor: 'Duration of transitional and student contracts',
                },
                {
                    title: 'L. 392/1978, art. 8 (registration costs, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'How registration costs are split',
                },
                {
                    title: 'L. 392/1978, art. 9 (service charges, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Service charges paid by the tenant',
                },
                {
                    title: 'L. 392/1978, art. 11 (security deposit, in Italian)',
                    organization: 'Normattiva',
                    usedFor: '3-month cap and interest',
                },
                {
                    title: 'Civil Code, art. 1576 (repairs, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Repairs paid by landlord and tenant',
                },
                {
                    title: 'd.lgs. 192/2005, art. 6 (APE, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'APE handover and contract clause',
                },
                {
                    title: 'A void lease is revived by registration (in Italian)',
                    organization: 'FiscoOggi (Agenzia delle Entrate)',
                    usedFor: 'Nullity of unregistered leases and late registration',
                },
                {
                    title: 'Registering a new lease (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: '30-day deadline and methods',
                },
                {
                    title: 'Lease registration: how much you pay (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Registration tax and stamp duty',
                },
            ],
            newcomersNote: 'In Italy a residential lease must be in writing, and the landlord must register it within 30 days and give you proof. Where registration is compulsory, an unregistered lease is void until it is registered. Keep a copy of the registration receipt: you will usually need the lease details to register your residence (anagrafe) and to apply for rent support.',
        },
        'registrazione-locazione': {
            id: 'registrazione-locazione',
            title: 'How to register a tenancy contract',
            seoTitle: 'How to register an Italian rental contract (RLI Web)',
            seoDescription:
                'Step-by-step guide to registering an Italian residential lease online via RLI Web within 30 days: cadastral details, 2% registration tax and cedolare secca option.',
            audience: ['residents & citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'The step-by-step procedure to give an Italian rental agreement full tax and legal validity with Agenzia delle Entrate.',
            synthesis:
                'Online (RLI Web) or in-person filing within 30 days of signing to give the lease legal and tax validity.',
            whenToDo: 'Within 30 days of the signing date or contract start date (whichever is earlier).',
            scenario:
                'You have signed a lease and must ensure it is officially registered so you can claim rental tax reliefs or apply for municipal residence.',
            steps: [
                'Sign in to Agenzia delle Entrate (Italian Revenue Agency) using SPID or CIE',
                'Open the RLI Web online software to complete the filing',
                'Enter details of landlord, tenant and property (dati catastali — official Land Registry details)',
                'Upload the signed lease copy in PDF/A or TIF format',
                'Pay any taxes due via direct bank-account debit',
            ],
            doNow: [
                'Retrieve the property’s cadastral details',
                'Make sure your SPID or CIE login credentials are active',
            ],
            dontDo: [
                'Do not leave a tenancy agreement unregistered (it is legally null and void)',
                'Do not miscalculate ordinary registration tax (2% of annual rent, split equally)',
            ],
            whatToPrepare: [
                'Signed lease contract saved as PDF',
                'Dati catastali (Foglio, Particella, Subalterno)',
                'IBAN for tax payment if due',
            ],
            commonErrors: [
                'Forgetting to register contract extensions (proroghe) or early terminations (risoluzioni)',
                'Failing to tick the “Cedolare Secca” option when agreed',
                'Entering a lower rent than actually agreed',
            ],
            askHelpWhen: [
                'If the landlord has not handed over the official registration receipt',
                'If you have difficulty converting your contract into the required PDF/A or TIF format',
            ],
            whoCanHelp: [
                'Agenzia delle Entrate',
                'CAF (authorised tax assistance centres)',
                'Tenants’ unions',
            ],
            checklist: [
                'PDF/A file generated properly',
                'Cadastral details checked',
                'Cedolare secca choice confirmed',
                'Online RLI submission sent',
                'Registration receipt downloaded and saved',
            ],
            faqs: [
                {
                    q: '“How to register a tenancy contract”: when is this needed?',
                    a: 'Within 30 days of the signing date or contract start date (whichever is earlier).',
                },
                {
                    q: '“How to register a tenancy contract”: what is the most common mistake to avoid?',
                    a: 'Forgetting to register contract extensions or early terminations.',
                },
                {
                    q: '“How to register a tenancy contract”: who can I ask for help?',
                    a: 'You can contact Agenzia delle Entrate, a CAF (tax assistance centre) or tenants’ unions, especially if the landlord fails to provide the registration receipt.',
                },
                {
                    q: '“How to register a tenancy contract”: what should I have ready?',
                    a: 'Signed contract in PDF; cadastral details (Foglio, Particella, Subalterno); IBAN for tax payment if required.',
                },
            ],
            sources: [
                {
                    title: 'Registration of tenancy agreements (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'RLI Web registration instructions',
                },
            ],
            newcomersNote:
                'Although the landlord usually submits RLI registration, both landlord and tenant are jointly liable before Italian tax law unless cedolare secca applies. Once registered, both parties can view the registration receipt in their reserved area on agenziaentrate.gov.it.',
        },
        'voltura-luce-gas': {
            id: 'voltura-luce-gas',
            title: 'How to transfer electricity & gas utilities (voltura)',
            seoTitle: 'Utility transfer (voltura) in Italy: electricity and gas',
            seoDescription:
                'How to transfer active electricity and gas contracts in Italy into your name using POD and PDR codes without disconnection or taking on prior tenant debts.',
            audience: ['residents & citizens'],
            mainEntity: 'ARERA (Regulatory Authority for Energy, Networks and Environment)',
            summary:
                'How to put active electricity and gas bills into your own name when moving into a home whose meters are still connected.',
            synthesis:
                'A voltura transfers an active utility contract from the outgoing occupant to the incoming occupant with no supply interruption.',
            whenToDo: 'Immediately after moving into your new home if the meters are still supplying power and gas.',
            scenario:
                'You have moved in and the lights still work, but the contract is still registered under the previous tenant’s name.',
            steps: [
                'Obtain an older bill to read the POD (electricity) and PDR (gas) meter codes',
                'Take up-to-date meter readings (photo recommended)',
                'Contact the current energy supplier (or choose a new one where voltura with switch is available: compare offers on ARERA’s Portale Offerte)',
                'Provide your personal details and occupancy title (for example tenancy contract registration details)',
                'Receive and sign the new utility contract',
            ],
            doNow: [
                'Take a clear photograph of each meter reading',
                'Ask the previous tenant or landlord for a recent utility bill',
            ],
            dontDo: [
                'Do not agree to pay unpaid arrears left by the previous tenant (ask for a “voltura senza accollo”, i.e. without assuming prior debt)',
                'Do not delay: if the old tenant cancels the contract, you will need a slower, costlier subentro (reactivation)',
                'Do not accept phone offers from unknown numbers (for example “your supplier is closing down”): arrange the voltura only on the website or through the official contacts of the supplier you have chosen',
            ],
            whatToPrepare: [
                'POD and PDR meter codes',
                'Current meter reading',
                'Identity document and Codice Fiscale',
                'IBAN for direct debit (domiciliazione)',
            ],
            commonErrors: [
                'Confusing voltura (active meter transfer) with subentro (reactivating a shut-off meter)',
                'Failing to record the exact handover date',
                'Misreading or mistyping the POD or PDR codes',
            ],
            askHelpWhen: [
                'If a supplier asks you to pay another occupant’s unpaid bills',
                'If you cannot trace the outgoing account holder’s details',
            ],
            whoCanHelp: [
                'ARERA (Italy’s energy regulator)',
                'Sportello per il consumatore Energia (ARERA Consumer Helpdesk)',
                'Consumer associations',
            ],
            checklist: [
                'POD and PDR codes ready',
                'Meter readings photographed',
                'Outgoing tenant details (if requested)',
                'Contract signed',
                'First bill in your own name checked',
            ],
            faqs: [
                {
                    q: '“How to transfer electricity & gas utilities (voltura)”: when is this needed?',
                    a: 'Immediately after moving into your new home if the meters are still active.',
                },
                {
                    q: '“How to transfer electricity & gas utilities (voltura)”: what is the most common mistake to avoid?',
                    a: 'Confusing voltura (meter still live) with subentro (meter sealed off).',
                },
                {
                    q: '“How to transfer electricity & gas utilities (voltura)”: who can I ask for help?',
                    a: 'You can contact ARERA, the Sportello per il consumatore Energia helpdesk or consumer associations, particularly if a supplier demands payment of someone else’s arrears.',
                },
                {
                    q: '“How to transfer electricity & gas utilities (voltura)”: what should I have ready?',
                    a: 'POD and PDR codes; meter reading; identity document and Codice Fiscale; IBAN for direct debit.',
                },
            ],
            sources: [
                {
                    title: 'Guide to utility transfers — Voltura (in Italian)',
                    organization: 'ARERA',
                    usedFor: 'Definitions, consumer protections and charges',
                },
                {
                    title: 'ARERA Offers Portal (in Italian)',
                    organization: 'ARERA',
                    usedFor: 'Price comparison',
                },
            ],
            newcomersNote:
                'Unless you are legally inheriting the previous occupant’s estate or business, you are not responsible for unpaid arrears left by an unrelated previous tenant: ask explicitly for a “voltura senza accollo”. Keep your move-in meter photos in case estimated bills need correction later.',
        },
        'subentro-utenze': {
            id: 'subentro-utenze',
            title: 'How to reactivate closed utilities (subentro)',
            seoTitle: 'Utility reactivation (subentro) in Italy: electricity and gas',
            seoDescription:
                'How to reactivate shut-off electricity (up to 7 working days) and gas (up to 12 working days) meters in Italy using POD/PDR codes and cadastral details.',
            audience: ['residents & citizens'],
            mainEntity: 'ARERA',
            summary:
                'How to switch electricity and gas back on when moving into a flat whose previous occupant closed the utility contracts.',
            synthesis:
                'A subentro is required whenever the previous tenant cancelled the supply and the meter has been shut off or sealed.',
            whenToDo: 'At least a week before moving in so essential supplies are active on arrival.',
            scenario:
                'You move into a flat with no power and no gas. The meters are physically installed, but supply has been shut off.',
            steps: [
                'Find the POD and PDR meter identification codes on the meters or older paperwork',
                'Choose an electricity/gas supplier on the free market (mercato libero) or regulated tariff (mercato tutelato, where eligible)',
                'Submit the subentro reactivation request with the property’s cadastral details',
                'Wait for reactivation (usually 7 working days for electricity, 12 working days for gas)',
                'Ensure a technician can physically access the gas meter if required to unseal it',
            ],
            doNow: [
                'Locate your POD and PDR meter codes',
                'Compare tariffs on official portals before choosing a supplier',
            ],
            dontDo: [
                'Do not leave reactivation to moving day: technical lead times are not instant',
                'Never tamper with or force utility meter seals (this is a criminal offence in Italy)',
            ],
            whatToPrepare: [
                'POD / PDR codes',
                'Identity document',
                'Occupancy title (such as registered lease date)',
                'Cadastral details (dati catastali)',
            ],
            commonErrors: [
                'Not being at home when the gas distribution technician attends to reopen supply',
                'Requesting reactivation without checking if the meter was locked due to an unresolved issue',
            ],
            askHelpWhen: [
                'If the meter is sealed due to prior non-payment and a supplier wrongly blocks reactivation',
                'If statutory maximum reactivation deadlines pass without supply turning on',
            ],
            whoCanHelp: [
                'Sportello per il consumatore Energia',
                'ARERA',
                'Your chosen utility supplier',
            ],
            checklist: [
                'Meter ID codes found',
                'Reactivation order submitted to supplier',
                'Property occupancy documents sent',
                'Technician visit booked (if gas meter sealed)',
                'Supply activation verified',
            ],
            faqs: [
                {
                    q: '“How to reactivate closed utilities (subentro)”: when is this needed?',
                    a: 'At least a week before moving in so services are working when you arrive.',
                },
                {
                    q: '“How to reactivate closed utilities (subentro)”: what is the most common mistake to avoid?',
                    a: 'Missing the gas distributor technician’s appointment when meter access is required.',
                },
                {
                    q: '“How to reactivate closed utilities (subentro)”: who can I ask for help?',
                    a: 'Contact Sportello per il consumatore Energia, ARERA or your supplier, especially if a supplier tries to refuse reactivation over a former occupant’s debt.',
                },
                {
                    q: '“How to reactivate closed utilities (subentro)”: what should I have ready?',
                    a: 'POD/PDR codes; identity document; occupancy title (tenancy contract date); cadastral details.',
                },
            ],
            sources: [
                {
                    title: 'Returning to utility supply — Subentro (in Italian)',
                    organization: 'ARERA',
                    usedFor: 'Statutory technical timelines and procedures',
                },
            ],
            newcomersNote:
                'Update under ARERA rules: Italy closed the ordinary regulated market (mercato tutelato) for gas in January 2024 and electricity in July 2024. Ordinary households now choose from the free market (mercato libero, compare offers cleanly on ARERA’s official ilportaleofferte.it) or transitional Gradual Protection Service (Servizio a Tutele Graduali) where eligible, while the regulated Servizio di Tutela della Vulnerabilità remains reserved for vulnerable customers (such as adults over 75, social bonus recipients or recognised disability holders).',
        },
        'gestione-cauzione-non-restituita': {
            id: 'gestione-cauzione-non-restituita',
            title: 'How to handle an unreturned security deposit',
            seoTitle: 'Unreturned rental security deposit in Italy: what to do',
            seoDescription:
                'How to recover a tenancy security deposit in Italy: handover report, legal interest, 15-day formal demand (PEC or registered post) and limits on landlord deductions.',
            audience: ['residents & citizens'],
            mainEntity: 'Ministry of Justice',
            summary:
                'What to do if your landlord withholds your security deposit without justification when your lease ends.',
            synthesis:
                'The security deposit must be refunded with statutory legal interest, unless real, documented and quantified damages are proven.',
            whenToDo: 'At the handover of the keys or immediately afterwards.',
            scenario:
                'You moved out leaving the flat in good order, but the landlord invents excuses or ignores calls instead of returning your deposit.',
            steps: [
                'Always sign a key handover report (verbale di riconsegna delle chiavi) recording the property’s condition',
                'Send a formal written demand for repayment via PEC (certified email) or registered post with advice of receipt (Raccomandata A/R)',
                'Remind the landlord that statutory legal interest applies to the deposit balance',
                'If the landlord deducts money for damage, demand real invoices or formal repair quotes',
                'Send a formal letter of default (messa in mora) if no bank transfer arrives within 15 days',
            ],
            doNow: [
                'Take detailed timestamped photos of the empty, cleaned property',
                'Check the exact deposit figure written in your contract',
            ],
            dontDo: [
                'Do not arbitrarily “offset” the last month’s rent against the deposit unless agreed in writing (doing so without agreement is unlawful)',
                'Do not sign a handover report acknowledging damage you did not cause',
            ],
            whatToPrepare: [
                'Copy of the lease showing deposit payment',
                'Signed key handover report',
                'Photos of the flat at lease end',
            ],
            commonErrors: [
                'Moving out without a written, signed key handover protocol',
                'Accepting vague damage claims with no proof or quote',
                'Forgetting to claim statutory legal interest',
            ],
            askHelpWhen: [
                'If the landlord retains the deposit for ordinary fair wear and tear (“usura normale”), which is not lawful',
                'If months pass with no written justification',
            ],
            whoCanHelp: [
                'Tenants’ unions',
                'Civil-law solicitors (avvocati civilisti)',
                'Mediation bodies (Organismi di Mediazione)',
            ],
            checklist: [
                'Key handover report signed',
                'Move-out photos taken',
                'Written demand sent',
                'Statutory interest calculated',
                'Formal notice of default prepared if needed',
            ],
            faqs: [
                {
                    q: '“How to handle an unreturned security deposit”: when is this needed?',
                    a: 'At the time of handing back the keys or straight after leaving the property.',
                },
                {
                    q: '“How to handle an unreturned security deposit”: what is the most common mistake to avoid?',
                    a: 'Leaving the property without a written, signed key handover report.',
                },
                {
                    q: '“How to handle an unreturned security deposit”: who can I ask for help?',
                    a: 'You can approach tenants’ unions, civil lawyers or accredited Mediation Bodies, particularly if a landlord retains your deposit for ordinary fair wear and tear.',
                },
                {
                    q: '“How to handle an unreturned security deposit”: what should I have ready?',
                    a: 'Copy of the signed contract showing the deposit paid; signed key handover report; photos of the property at the end of the tenancy.',
                },
            ],
            sources: [
                {
                    title: 'Statutory rules on security deposits (in Italian)',
                    organization: 'Codice Civile Art. 11 Legge 392/78',
                    usedFor: 'Statutory legal basis',
                },
            ],
            newcomersNote:
                'Under Article 11 of Law 392/1978, a residential security deposit accrues statutory annual interest even if the contract says otherwise, and normal ageing (such as faded paint from ordinary living) cannot be deducted unless the tenant damaged fixtures beyond normal use.',
        },
        'condominio-spese': {
            id: 'condominio-spese',
            title: 'Condominium costs: ordinary vs extraordinary charges',
            seoTitle: 'Condominium fees in Italy: tenant vs landlord charges',
            seoDescription:
                'How to tell ordinary condominium building costs paid by the tenant from extraordinary structural costs paid by the landlord in Italy.',
            audience: ['residents & citizens'],
            mainEntity: 'Confedilizia / Tenants’ Unions',
            summary:
                'How to distinguish building service charges paid by the tenant from major capital works paid by the landlord.',
            synthesis:
                'As a rule, the tenant pays routine running and shared utility costs, while the landlord pays structural and extraordinary building works.',
            steps: [
                'Check the cost-split table attached to your tenancy contract',
                'Remember: stairwell lighting, cleaning, shared water and routine lift running costs are ordinary charges (tenant)',
                'Remember: facade renovation, roof repairs and full boiler replacement are extraordinary charges (landlord)',
                'Always ask for the building administrator’s annual statement (rendiconto) before paying adjustments',
            ],
            commonErrors: [
                'Paying extraordinary charges as a tenant without checking the contract and statutory allocation rules.',
                'Failing to request the annual condominium statement and supporting invoices before settling year-end balancing bills.',
                'Skipping building charges owed under your lease: the administrator can pursue recovery from the owner via an injunction, affecting your tenancy.',
            ],
            checklist: [
                'Cost-allocation schedule checked',
                'Building administrator’s statement requested',
                'Extraordinary items separated out',
            ],
            faqs: [
                {
                    q: '“Condominium costs: ordinary vs extraordinary charges”: what is the most common mistake to avoid?',
                    a: 'Paying extraordinary structural costs as a tenant without checking your lease and the statutory split.',
                },
                {
                    q: '“Condominium costs: ordinary vs extraordinary charges”: what is the first step?',
                    a: 'Check the cost-allocation table attached to your tenancy contract.',
                },
            ],
            sources: [
                {
                    title: 'Owner and tenant condominium charge allocation (in Italian)',
                    organization: 'Confedilizia',
                    usedFor: 'Reference cost-allocation tables',
                },
            ],
        },
        'orientamento-sfratto': {
            id: 'orientamento-sfratto',
            title: 'What to do if you face eviction (basics)',
            seoTitle: 'Facing eviction (sfratto) in Italy: urgent steps and support',
            seoDescription:
                'What to do after a court eviction order in Italy: bailiff dates, municipal Social Services, arrears funds and when a grace period is still possible.',
            audience: ['residents & citizens', 'people seeking help'],
            mainEntity: 'Comune / Social Services',
            summary:
                'Urgent practical orientation if an Italian court has validated an eviction order (convalida di sfratto) and you need housing support.',
            synthesis:
                'Legal and social steps to manage leaving the property safely and access public housing assistance.',
            whenToDo: 'As soon as you receive a court eviction summons or writ of enforcement (precetto).',
            scenario:
                'You fell behind on rent and the judge has confirmed the eviction order. A court bailiff enforcement date is approaching.',
            steps: [
                'Check the exact enforcement date scheduled for the bailiff’s first visit',
                'Go immediately to your Comune’s Social Services (Servizi Sociali) to report a housing emergency',
                'Check whether you qualify for the “Fondo Morosità Incolpevole” (involuntary rent-arrears support fund, where active locally)',
                'If the hearing has not taken place yet, go: there you can pay the arrears, with interest and costs, or, if you can prove hardship, ask the judge for a grace period (“termine di grazia”, Article 55 of Law 392/1978). Once the eviction is validated, you no longer can',
                'Contact a tenants’ union to check whether grounds for postponement apply (for example dependent minors or severe disability)',
            ],
            doNow: [
                'Take all court papers straight to municipal Social Services',
                'Contact a tenants’ union without delay',
            ],
            dontDo: [
                'Do not ignore court notices: eviction proceedings do not stop on their own',
                'Do not wait until the final day to look for emergency housing or social support',
            ],
            whatToPrepare: [
                'Validated eviction court order',
                'Up-to-date ISEE certificate',
                'Medical certificates if vulnerable household members are present',
            ],
            commonErrors: [
                'Assuming having children automatically stops eviction permanently (at most it postpones enforcement)',
                'Failing to attend the court hearing',
            ],
            askHelpWhen: [
                'If you receive a “Precetto” or “Preavviso di rilascio” (enforcement notice)',
                'If the eviction was validated without you because you did not know about the hearing or could not attend: in certain cases you can still oppose it (Article 668 of the Code of Civil Procedure), but time is short',
                'If you have nowhere to stay after moving out',
            ],
            whoCanHelp: [
                'Tenants’ unions (SUNIA, SICET and others)',
                'Municipal Social Services',
                'Municipal Housing Agency (Agenzia Sociale per la Casa)',
                'Avvocato di Strada (street-law legal aid volunteers)',
            ],
            checklist: [
                'Enforcement date noted',
                'Social Services appointment held',
                'ISEE updated',
                'Involuntary-arrears grant checked or applied for',
                'Temporary housing option identified',
            ],
            faqs: [
                {
                    q: '“What to do if you face eviction (basics)”: when is this needed?',
                    a: 'As soon as you receive an eviction summons or formal enforcement notice.',
                },
                {
                    q: '“What to do if you face eviction (basics)”: what is the most common mistake to avoid?',
                    a: 'Assuming the presence of children automatically cancels eviction (it only slows enforcement).',
                },
                {
                    q: '“What to do if you face eviction (basics)”: who can I ask for help?',
                    a: 'Contact tenants’ unions (SUNIA, SICET, etc.), municipal Social Services, a Social Housing Agency or Avvocato di Strada, especially once a Precetto or Preavviso di rilascio arrives.',
                },
                {
                    q: '“What to do if you face eviction (basics)”: what should I have ready?',
                    a: 'Validated eviction order; up-to-date ISEE certificate; medical certificates where vulnerable persons live in the household.',
                },
            ],
            sources: [
                {
                    title: 'Involuntary rent-arrears support fund (in Italian)',
                    organization: 'Ministry of Infrastructure and Transport',
                    usedFor: 'Support scheme rules and criteria',
                },
                {
                    title: 'Article 55 of Law 392/1978 (paying rent arrears, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Payment at the hearing and grace period',
                },
                {
                    title: 'Article 668 of the Code of Civil Procedure (opposing a validated eviction, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'When opposition is still possible',
                },
            ],
            newcomersNote:
                'Italy’s 2025 Budget Law refinanced the national Fondo Morosità Incolpevole for 2025–2026, while regions and municipalities manage local tenders and allocations directly. Check your Comune’s housing office (politiche abitative) immediately, as active local calls vary by municipality.',
        },
        'bonus-affitto-comunali': {
            id: 'bonus-affitto-comunali',
            title: 'Rent support in Italy: where to find it and how to apply',
            seoTitle: 'Municipal rent support grants in Italy (bonus affitto)',
            seoDescription: 'No national rent bonus for everyone in Italy: how to find Comune and Region calls, the separated-parent and student grants and the tax deductions for tenants.',
            audience: ['residents & citizens', 'families'],
            mainEntity: 'Comune',
            summary: 'There is no national rent bonus for everyone: help comes from Comune and Region calls. Where to look and what else you can still claim.',
            question: 'How do I find my Comune’s rent support?',
            synthesis: 'Since 2023 the State has not refinanced the national rent fund: any grant is decided by your Region or Comune through a call, with local requirements and deadlines. There are still 730 tax deductions and some targeted help.',
            whenToDo: 'When the call is open: dates vary from Comune to Comune.',
            whereToDo: 'Comune website (Casa, Servizi sociali or Bandi) and Region website.',
            scenario: 'You struggle to pay the rent and want to know whether your Comune offers help.',
            estimatedCosts: 'Applying to the Comune is normally free: check the call',
            timeToComplete: 'About 30 minutes, if you already have your ISEE',
            prerequisites: ['A registered lease', 'A valid ISEE, if the call asks for it'],
            whatToPrepare: [
                'ISEE certificate',
                'Lease with its registration details',
                'Receipts of the rent paid',
                'ID, Codice Fiscale and IBAN',
            ],
            steps: [
                'Search the Comune website for “contributo affitto” or “sostegno alla locazione”',
                'If you find nothing, ask the URP or social services whether Region funds or calls are planned',
                'Read the call: who can apply, ISEE threshold, eligible leases, deadline and documents',
                'File or renew the DSU for your ISEE, online on the INPS website or through a CAF',
                'Send the application the way the call requires and keep the receipt or protocol number',
                'Check the rankings and answer any request for extra documents',
            ],
            officialLinksV2: [
                {
                    label: 'Ministry: access to housing (in Italian)',
                    ente: 'Ministry of Infrastructure and Transport',
                    useWhen: 'To see which State housing funds exist',
                    beforeOpening: ['Your Comune of residence'],
                },
                {
                    label: 'INPS: ISEE (in Italian)',
                    ente: 'INPS',
                    useWhen: 'To file the DSU and get your ISEE',
                    beforeOpening: ['SPID, CIE or CNS', 'Household details'],
                },
            ],
            commonErrors: [
                'Using an expired ISEE: one filed in a given year is valid until 31 December',
                'Not attaching the lease registration details',
                'Getting the IBAN for payment wrong',
            ],
            dontDo: [
                'Do not wait for the last day of the call: several documents are needed',
                'Do not pay anyone who promises to get you the bonus: you apply as the call says',
            ],
            ifYouHaveProblems: [
                'No call open: look at the 730 deductions and, if you qualify, the grant for separated parents or for out-of-town students',
                'You risk eviction for arrears: ask social services at once whether funds for blameless arrears are available',
                'Left out of the ranking: read the reason and the deadlines for review set in the call',
            ],
            whoCanHelp: [
                'Comune URP and social services',
                'CAF (ISEE and tax return)',
                'Tenants’ unions',
            ],
            checklist: [
                'Call read and requirements checked',
                'Valid ISEE',
                'Registered lease and rent receipts',
                'Application sent before the deadline',
                'Receipt or protocol number kept',
            ],
            faqs: [
                {
                    q: 'Is there a national rent bonus?',
                    a: 'Not for everyone: since 2023 the national rent fund has received no new State money. There may be Region and Comune calls; some State help is reserved for specific groups.',
                },
                {
                    q: 'How do I know if my Comune has an open call?',
                    a: 'Search the Comune website, in the Casa, Servizi sociali or Bandi sections, or ask the URP. Check the Region website too.',
                },
                {
                    q: 'What rent deduction can I get in the 730?',
                    a: 'In the 730/2026 (2025 income), for your main home: €300 with income up to €15,493.71 and €150 up to €30,987.41; with an agreed-rent lease €495.80 or €247.90. The deductions cannot be added together.',
                },
                {
                    q: 'I am under 31: what am I entitled to?',
                    a: 'Aged 20 or over and not yet 31, with income up to €15,493.71, you deduct 20% of the rent (from €991.60 to €2,000) for the first 4 years of the lease, if the home is different from your parents’.',
                },
                {
                    q: 'I am a separated parent: is there a grant?',
                    a: 'The Ministry of Infrastructure grant covers 50% of the rent up to €6,000 a year, with income up to €35,000 and other requirements. The 2026 window (7-28 October) is closed; the 2027 fund rises to 50 million euros, but the new notice is not out yet.',
                },
                {
                    q: 'Is there help for out-of-town students?',
                    a: 'Yes, for students of State universities with ISEE up to €20,000 and merit requirements: you apply to your own university as its call says. The 730 also gives a 19% deduction on rent up to €2,633, if the university is at least 100 km away and in another province.',
                },
            ],
            sources: [
                {
                    title: 'Rent fund: regional assembly resolution (December 2025, in Italian)',
                    organization: 'Emilia-Romagna Legislative Assembly',
                    usedFor: 'National fund not refinanced since 2023',
                },
                {
                    title: 'Access to housing (in Italian)',
                    organization: 'Ministry of Infrastructure and Transport',
                    usedFor: 'State housing funds',
                },
                {
                    title: 'Separated parents: grant requirements (ministry FAQ, in Italian)',
                    organization: 'Ministry of Infrastructure and Transport',
                    usedFor: 'Requirements and amount of the grant',
                },
                {
                    title: 'Separated parents: all payments completed (in Italian)',
                    organization: 'Ministry of Infrastructure and Transport',
                    usedFor: '2026 payments and 2027 fund',
                },
                {
                    title: 'DM 630 of 10/9/2025: out-of-town students (in Italian)',
                    organization: 'Ministry of University and Research',
                    usedFor: 'Rent grant for out-of-town students',
                },
                {
                    title: '730/2026 instructions (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Deductions for tenants',
                },
                {
                    title: 'ISEE portal (in Italian)',
                    organization: 'INPS',
                    usedFor: 'DSU and ISEE validity',
                },
            ],
        },
        'tari-cambio-casa': {
            id: 'tari-cambio-casa',
            title: 'How to declare TARI waste tax after moving home',
            seoTitle: 'TARI waste tax in Italy after moving home: 90-day rule',
            seoDescription:
                'How to register for TARI household waste collection tax in a new home and cancel your previous address within 90 days of moving.',
            audience: ['residents & citizens'],
            mainEntity: 'Comune / Local Waste Operator',
            summary:
                'How to notify your municipality of a new occupancy for local household waste tax (TARI) and stop charges on your previous flat.',
            synthesis:
                'Mandatory declaration to activate waste billing at your new address and close your account at your previous home.',
            whenToDo: 'Within 90 days of moving in (or by the deadline set in your local municipal bylaws).',
            scenario:
                'You have moved into a new home and must make sure TARI bills go to your new address while stopping bills from your old home.',
            steps: [
                'Identify the local waste management operator for your new Comune',
                'Download the “Inizio Occupazione” (start of occupancy) form from the Comune or operator website',
                'Retrieve the property’s cadastral details and usable floor area (square metres)',
                'Submit the declaration by PEC, email or counter appointment',
                'At the same time, submit a “Cessazione” (termination) declaration for your previous home',
            ],
            doNow: [
                'Check the net floor area on the property floor plan',
                'Confirm the exact filing deadline in your new Comune',
            ],
            dontDo: [
                'Do not leave out garages or storage cellars (they count toward taxable area)',
                'Do not wait until next year: late or omitted filings trigger fines',
            ],
            whatToPrepare: [
                'Dati catastali (Foglio, Particella, Subalterno)',
                'Net usable square metres (metri quadri calpestabili)',
                'Number of household occupants',
                'Occupancy start date (for example move-in date)',
            ],
            commonErrors: [
                'Under-declaring floor area (risk of municipal tax audit)',
                'Forgetting to close your TARI account in the previous municipality',
                'Failing to update changes in the number of occupants',
            ],
            askHelpWhen: [
                'If the property is empty and disconnected from utilities (you may qualify for exemption)',
                'If you receive overlapping bills for the same period',
            ],
            whoCanHelp: [
                'Comune Tax Office (Ufficio Tributi)',
                'Local waste operator’s TARI desk',
                'CAF',
            ],
            checklist: [
                'New occupancy form sent',
                'Previous home cessation form sent',
                'Correct cadastral details entered',
                'Floor area checked',
                'Filing confirmation received',
            ],
            faqs: [
                {
                    q: '“How to declare TARI waste tax after moving home”: when is this needed?',
                    a: 'Within 90 days of moving in (or according to municipal bylaws).',
                },
                {
                    q: '“How to declare TARI waste tax after moving home”: what is the most common mistake to avoid?',
                    a: 'Declaring fewer square metres than the actual floor area.',
                },
                {
                    q: '“How to declare TARI waste tax after moving home”: who can I ask for help?',
                    a: 'Contact your Comune’s Tax Office, local waste-operator TARI desk or a CAF, especially if an unfurnished property without active utilities might qualify for exemption.',
                },
                {
                    q: '“How to declare TARI waste tax after moving home”: what should I have ready?',
                    a: 'Cadastral details (Foglio, Particella, Subalterno); usable square metres; number of occupants; occupancy start date.',
                },
            ],
            sources: [
                {
                    title: 'Municipal Waste Tax — TARI (in Italian)',
                    organization: 'Ministry of Economy and Finance',
                    usedFor: 'General statutory TARI framework',
                },
            ],
            newcomersNote:
                'Unlike utility contracts, closing your residence with ANPR does not automatically close TARI in your previous Comune. Always keep your TARI cessation filing receipt so you are not billed twice after moving out.',
        },
        'isee-documenti-necessari': {
            id: 'isee-documenti-necessari',
            title: 'ISEE: documents required',
            seoTitle: 'ISEE in Italy: complete checklist of required documents',
            seoDescription:
                'Documents needed for your Italian ISEE (household income and assets indicator): bank balances on 31/12 two years prior, Modello 730/CU, cadastral values and vehicle plates.',
            audience: ['residents & citizens', 'families'],
            mainEntity: 'INPS (National Social Security Institute)',
            summary:
                'Full list of financial and household paperwork needed to apply for Italy’s ISEE (household income and assets indicator).',
            synthesis:
                'Gathering income and asset records from two years earlier to qualify for reduced fees and social benefits.',
            whenToDo: 'Every year, usually in January, to renew benefits such as Assegno Unico and utility social bonuses. The ordinary ISEE expires on 31 December.',
            scenario:
                'You want to claim energy bill discounts or nursery fee reductions and need an up-to-date ISEE certificate.',
            steps: [
                'Retrieve the closing balance and average balance (giacenza media) of bank accounts as of 31/12 two years earlier (for the 2027 ISEE: as of 31/12/2025). Include every account held in the household, including joint ones and those of minor children: prepaid cards with an IBAN, postal savings books, deposit accounts and postal savings bonds. Many banks provide these figures ready to download in online banking',
                'Gather your Certificazione Unica (CU) or Modello 730 from two years earlier',
                'Collect vehicle registration plates and cadastral property records: you need the plates of cars, motorbikes of 500 cc or more and boats registered to household members',
                'Sign in to the INPS portal to file the pre-filled ISEE (ISEE Precompilato, much faster)',
            ],
            doNow: [
                'Request your bank closing balances and average annual balances',
                'Download your prior income tax returns',
            ],
            dontDo: [
                'Do not omit bank accounts or prepaid cards (even with small balances)',
                'Do not omit details of a registered residential lease',
                'Do not declare a different household composition from your municipal Anagrafe register',
            ],
            whatToPrepare: [
                'Household status certificate details and Codice Fiscale codes',
                'Account closing balances and average balances on 31/12 (from 2 years earlier)',
                'Real-estate and financial asset records',
                'Disability certificate (if applicable)',
            ],
            commonErrors: [
                'Using last year’s bank figures instead of figures from two years earlier',
                'Omitting bank accounts or assets held outside Italy',
                'Using the wrong IMU taxable base for real estate',
            ],
            askHelpWhen: [
                'If you have a complex household setup (for instance non-cohabiting parents)',
                'If you spot discrepancies in pre-filled INPS or Revenue Agency figures',
            ],
            whoCanHelp: [
                'CAF (tax assistance centres)',
                'Patronati (welfare advice centres)',
                'INPS website (Pre-filled ISEE)',
            ],
            checklist: [
                'Bank average-balance statements obtained',
                'Tax returns gathered',
                'Property and cadastral records ready',
                'Vehicle number plates noted',
                'DSU (Dichiarazione Sostitutiva Unica) submitted',
            ],
            faqs: [
                {
                    q: '“ISEE: documents required”: when is this needed?',
                    a: 'Each year, typically in January, to keep benefits like Assegno Unico and utility bonuses running.',
                },
                {
                    q: '“ISEE: documents required”: what is the most common mistake to avoid?',
                    a: 'Entering last year’s financial figures instead of data from two years earlier.',
                },
                {
                    q: '“ISEE: documents required”: who can I ask for help?',
                    a: 'Contact a CAF, a Patronato or use INPS’s pre-filled ISEE portal, especially for complex family situations.',
                },
                {
                    q: '“ISEE: documents required”: what should I have ready?',
                    a: 'Household Codice Fiscale numbers; bank closing balances and average balances on 31/12 (from 2 years earlier); real-estate and movable asset records; disability certification if applicable.',
                },
            ],
            sources: [
                {
                    title: 'ISEE — Service Guide (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and pre-filled DSU rules',
                },
                {
                    title: 'INPS — Single pre-filled ISEE portal (in Italian)',
                    organization: 'INPS',
                    usedFor: 'DSU instructions and deadlines',
                },
            ],
            newcomersNote:
                'Foreign bank accounts and properties abroad must also be declared in the DSU if held by household members resident in Italy. Under Italian rules in force from 2025, Italian government bonds (BTP, BOT) and state-guaranteed postal savings up to €50,000 per household are excluded from ISEE movable wealth calculations.',
        },
        'bonus-sociali-energia': {
            id: 'bonus-sociali-energia',
            title: 'Social energy, gas & water bonuses',
            seoTitle: 'Italian social utility bonuses: electricity, gas and water discounts',
            seoDescription:
                'How Italy’s automatic utility bill discounts work: obtain a valid ISEE (no separate application needed since 2021) or ASL medical certification for physical hardship.',
            audience: ['residents & citizens', 'families'],
            mainEntity: 'ARERA',
            summary:
                'How automatic electricity, gas and water bill discounts work in Italy for eligible low-income households.',
            synthesis:
                'Automatic discounts applied directly to bills for households whose ISEE falls below statutory limits.',
            whenToDo: 'Automatically triggered after receiving a valid ISEE certificate.',
            scenario:
                'You have a modest income or large family and want lower electricity, gas and water bills.',
            steps: [
                'Obtain your ISEE certificate through a CAF or online',
                'Check the current year’s eligible ISEE threshold: from 1 January 2026 it is 9,796 euro, or 20,000 euro with at least 4 dependent children',
                'Make sure utility bills are registered under someone in your ISEE household',
                'Check your utility bill for the line item “Bonus Sociale”: the discount lasts 12 months, then a new DSU is needed',
            ],
            doNow: [
                'Get an updated ISEE certificate',
                'Check your latest bill line items',
            ],
            dontDo: [
                'Do not submit a separate application to the Comune or supplier for income-based bonuses (automatic since 2021)',
                'Do not forget to renew your ISEE every year',
                'Do not overlook the physical-hardship electricity bonus for people who use life-saving medical equipment: it has no ISEE threshold and is requested from the Comune or an authorised CAF, with a certificate from the ASL',
                'Do not pay intermediaries to “activate” a bonus that is automatic',
            ],
            whatToPrepare: [
                'Valid ISEE certificate',
                'Recent utility bill to verify contract-holder details',
            ],
            commonErrors: [
                'Thinking a separate application is required for economic-hardship utility discounts',
                'Keeping utility contracts registered under someone outside the municipal household',
                'Failing to notice if the discount has not appeared despite eligible ISEE',
            ],
            askHelpWhen: [
                'If your ISEE is below the threshold but the discount still has not appeared after several months',
                'To claim the physical-hardship bonus (for life-supporting medical equipment at home)',
            ],
            whoCanHelp: [
                'ARERA',
                'Sportello per il consumatore',
                'Comune (physical-hardship claims only)',
                'SGAE (bonus management system)',
            ],
            checklist: [
                'ISEE renewed',
                'Contract holder inside the ISEE household',
                'Income threshold checked',
                'Bonus item checked on bills',
            ],
            faqs: [
                {
                    q: '“Social energy, gas & water bonuses”: when is this needed?',
                    a: 'It applies automatically once you hold a valid qualifying ISEE.',
                },
                {
                    q: '“Social energy, gas & water bonuses”: what is the most common mistake to avoid?',
                    a: 'Believing you must file a separate form for economic-hardship energy discounts.',
                },
                {
                    q: '“Social energy, gas & water bonuses”: who can I ask for help?',
                    a: 'Contact ARERA, Sportello per il consumatore, your Comune (for physical-hardship claims) or SGAE if an eligible discount fails to appear after a few months.',
                },
                {
                    q: '“Social energy, gas & water bonuses”: what should I have ready?',
                    a: 'Valid ISEE certificate; recent utility bill showing account holder details.',
                },
                {
                    q: 'I have district heating: does the bonus apply to me too?',
                    a: 'Yes. With ARERA Resolution 385/2026/R/tlr the economic-hardship bonus also covers household supplies served by district heating networks, with the same ISEE thresholds and the same automatic recognition through the DSU. The amounts for 2026 and 2027 will be paid out as compensation by October 2027.',
                },
            ],
            sources: [
                {
                    title: 'Social utility bonuses (in Italian)',
                    organization: 'ARERA',
                    usedFor: 'Automatic discount rules',
                },
                {
                    title: 'ARERA — ISEE threshold for social bonuses on electricity, gas, water and waste (in Italian)',
                    organization: 'ARERA',
                    usedFor: 'ISEE thresholds €9,796 and €20,000',
                },
                {
                    title: 'How the bonuses are obtained (in Italian)',
                    organization: 'ARERA',
                    usedFor: 'Automatic recognition through the DSU',
                },
                {
                    title: 'ARERA — Resolution 385/2026/R/tlr on the district heating social bonus (in Italian)',
                    organization: 'ARERA',
                    usedFor: 'Rules for the district heating social bonus',
                },
            ],
            newcomersNote:
                'On ARERA’s current portal, the ordinary ISEE ceiling for automatic electricity, gas and water bonuses is €9,796 (or €20,000 for large families with at least 4 dependent children). No separate form is needed: submitting your annual ISEE (DSU) starts the data match automatically.',
        },
        'residenza-senza-dimora': {
            id: 'residenza-senza-dimora',
            title: 'Registered residence without a fixed address',
            seoTitle: 'Registering municipal residence without a fixed address in Italy',
            seoDescription:
                'Right to municipal registration in Italy without a fixed home (via fittizia): how to apply with your Comune and Social Services to access SSN healthcare and benefits.',
            audience: ['residents & citizens', 'people seeking help'],
            mainEntity: 'Comune',
            summary:
                'The legal right to municipal residence in Italy for people without stable housing, using a virtual municipal street (“via fittizia”).',
            synthesis:
                'Registry enrolment in the municipality where you normally stay so essential civic rights remain protected.',
            whenToDo: 'When living rough, in shelters or in severe housing insecurity.',
            scenario:
                'You lost your housing and stay in temporary accommodation. Without Anagrafe residence you cannot keep a GP, vote or receive official post.',
            steps: [
                'Identify the Comune where you habitually stay',
                'Go to the municipal Anagrafe office or local Social Services',
                'Declare no fixed address and ask to register under a “via fittizia” (virtual street such as Via della Casa Comunale)',
                'Provide a reliable contact address or desk to receive official notifications',
            ],
            doNow: [
                'Contact municipal Social Services',
                'Apply for virtual-street registration (via fittizia)',
            ],
            dontDo: [
                'Do not accept informal verbal refusals (municipal registration is a statutory right and duty, not a discretionary favour)',
                'Do not assume you must own or rent a property to be registered',
                'Do not lose touch with Social Services after submitting the request',
            ],
            whatToPrepare: [
                'Identity document (if available)',
                'Any documentation showing loss of housing',
                'Telephone number or email address',
            ],
            commonErrors: [
                'Fearing virtual-street registration reduces entitlement to welfare support',
                'Missing municipal verification follow-ups',
                'Confusing domicile (domicilio) with official registered residence (residenza)',
            ],
            askHelpWhen: [
                'If the Anagrafe counter refuses registration despite your declaration',
                'If you do not know which local NGOs partner with the Comune to collect post',
            ],
            whoCanHelp: [
                'Municipal Social Services',
                'Homeless-rights associations (such as Avvocato di Strada)',
                'Local Ombudsperson for persons deprived of liberty / social rights desks',
            ],
            checklist: [
                'Habitual municipality identified',
                'Social worker meeting completed',
                'Registry enrolment request submitted',
                'Notification contact address provided',
                'Tessera Sanitaria updated',
            ],
            faqs: [
                {
                    q: '“Registered residence without a fixed address”: when is this needed?',
                    a: 'When living without stable housing, in shelters or in severe precarious accommodation.',
                },
                {
                    q: '“Registered residence without a fixed address”: what is the most common mistake to avoid?',
                    a: 'Assuming virtual-street registration blocks welfare benefits.',
                },
                {
                    q: '“Registered residence without a fixed address”: who can I ask for help?',
                    a: 'Ask municipal Social Services, Avvocato di Strada or rights-protection NGOs if the registry desk turns away your application.',
                },
                {
                    q: '“Registered residence without a fixed address”: what should I have ready?',
                    a: 'Any available ID; evidence of housing loss if available; phone number or email.',
                },
            ],
            sources: [
                {
                    title: 'Municipal registration of persons with no fixed address (in Italian)',
                    organization: 'Ministry of the Interior',
                    usedFor: 'Official Anagrafe circulars and law',
                },
            ],
        },
        'imu-e-visura-dopo-trasloco': {
            id: 'imu-e-visura-dopo-trasloco',
            title: 'IMU property tax & cadastral search after moving or buying',
            seoTitle: 'IMU property tax & Land Registry search (Visura catastale) in Italy',
            seoDescription:
                'How to check your Visura catastale, use Voltura catastale Web (replacing Voltura 2.0 since 12 January 2026) and verify municipal IMU rules vs ANPR residence.',
            audience: ['residents & citizens'],
            mainEntity: 'Comune / Agenzia delle Entrate',
            summary:
                'After a purchase, inheritance or change of main home, check your Agenzia delle Entrate cadastral search, Voltura Web filing and local IMU rules. Utility transfers do not affect IMU.',
            steps: [
                'Download a free cadastral search (visura catastale) of your properties in your Agenzia delle Entrate reserved area (free for owners).',
                'If ownership details are not updated after an inheritance, use Voltura catastale Web (Voltura 2.0 was permanently retired on 12 January 2026).',
                'Check your Comune’s website for this year’s IMU rates and due dates; the national legal framework sits with MEF (Ministry of Economy and Finance).',
                'Electricity and gas transfers (voltura) are utility contracts managed under ARERA rules, completely separate from the Land Registry.',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To download the cadastral search for properties you own.',
                    beforeOpening: ['SPID, CIE or CNS'],
                },
                {
                    useWhen: 'To read the national IMU property tax framework.',
                    beforeOpening: [],
                },
                {
                    useWhen: 'To submit an online cadastral ownership update (Voltura Web) after an inheritance or deed.',
                    beforeOpening: ['SPID, CIE or CNS'],
                },
            ],
            commonErrors: [
                'Thinking an ANPR change of residence automatically updates Land Registry ownership records',
            ],
            dontDo: [
                'Do not pay IMU using tax rates from a different municipality',
            ],
            checklist: [
                'Cadastral record downloaded and checked',
                'Local municipal IMU rates checked',
                'Utilities and IMU handled as separate procedures',
            ],
            faqs: [
                {
                    q: 'Does registering residence automatically exempt a property from IMU?',
                    a: 'Main-residence (abitazione principale) exemption follows specific cadastral-category and municipal rules. Check MEF guidance and local bylaws rather than relying on ANPR alone.',
                },
                {
                    q: 'Who pays IMU on a rented property?',
                    a: 'As a rule, the property owner pays IMU. While a lease may regulate internal clauses, liability for the local tax follows ownership and Italian law.',
                },
            ],
            sources: [
                {
                    title: 'Online cadastral search — Visura catastale (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Official Land Registry property records',
                },
                {
                    title: 'IMU — local property taxation framework (in Italian)',
                    organization: 'Ministry of Economy and Finance',
                    usedFor: 'National IMU legal rules',
                },
            ],
            newcomersNote:
                'Foreign property owners living in their sole non-luxury Italian residence (cadastral categories other than A/1, A/8 or A/9) generally qualify for the main-residence IMU exemption once both their registered Anagrafe residence and actual habitual dwelling are at that property. Always check municipal resolutions on the MEF portal.',
        },
    },
}
