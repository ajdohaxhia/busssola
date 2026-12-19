import test from 'node:test'
import assert from 'node:assert/strict'
import { indexItem, normalize, searchItems, tokenize } from '../src/lib/search'
import type { SearchItem } from '../src/types/search'

const ITEMS: SearchItem[] = [
    {
        title: 'SPID: come richiederlo e recuperarlo',
        summary: 'Identità digitale gratuita o a pagamento presso i gestori accreditati AgID.',
        url: '/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid/',
        type: 'modello',
        category: 'Documenti',
        keywords: 'identita digitale agid',
    },
    {
        title: 'ISEE e DSU: come fare la dichiarazione',
        summary: 'Attestazione ISEE necessaria per bonus, assegno unico e prestazioni universitarie.',
        url: '/moduli/modulo-23-bonus-isee/isee-cose-e-quando-serve/',
        type: 'modello',
        category: 'Bonus e ISEE',
        keywords: 'dsu precompilata inps',
    },
    {
        title: 'Trova le tue agevolazioni e bonus',
        summary: 'Questionario guidato per capire quali bonus possono interessarti.',
        url: '/tool/trova-bonus/',
        type: 'strumento',
        category: 'Bonus e ISEE',
        keywords: 'agevolazioni bonus sociali',
    },
    {
        title: '730 precompilato: guida alla dichiarazione',
        summary: 'Come consultare, correggere e inviare il modello 730 precompilato.',
        url: '/moduli/modulo-25-fisco-cittadini/730-precompilato-orientamento-base/',
        type: 'modello',
        category: 'Soldi',
        keywords: 'agenzia entrate dichiarazione redditi',
    },
    {
        title: 'Phishing: come riconoscere un messaggio falso',
        summary: 'Segnali di allarme, cosa fare e come segnalare alla Polizia Postale.',
        url: '/novita/phishing/',
        type: 'novita',
        category: 'Truffe',
        keywords: 'sms email truffa',
    },
]

const INDEXED = ITEMS.map(indexItem)

test('normalize rimuove accenti e maiuscole', () => {
    assert.equal(normalize('Città È'), 'citta e')
})

test('tokenize scarta le stopword e mantiene i termini utili', () => {
    assert.deepEqual(tokenize('come fare lo SPID'), ['spid'])
    assert.deepEqual(tokenize('quali bonus posso richiedere'), ['bonus', 'richiedere'])
})

test('query vuota non restituisce risultati', () => {
    assert.deepEqual(searchItems(INDEXED, '   '), [])
})

test('una parola chiave esatta trova la pagina giusta', () => {
    const results = searchItems(INDEXED, 'spid')
    assert.equal(results[0]?.url, '/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid/')
})

test('una domanda naturale trova lo strumento bonus', () => {
    const results = searchItems(INDEXED, 'quali bonus posso richiedere')
    assert.ok(results.some((item) => item.url === '/tool/trova-bonus/'))
})

test('il filtro per tipo esclude gli altri contenuti', () => {
    const results = searchItems(INDEXED, 'bonus', 'novita')
    assert.equal(results.length, 0)

    const models = searchItems(INDEXED, 'bonus', 'modello')
    assert.ok(models.every((item) => item.type === 'modello'))
})

test('la ricerca senza accenti trova il termine accentato', () => {
    const results = searchItems(INDEXED, 'identita')
    assert.ok(results.some((item) => item.url === '/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid/'))
})

test('la ricerca inglese usa stopword inglesi e trova risultati pertinenti', () => {
    const enItems = (
        [
            {
                title: 'SOS Centre: 112, 1522 & digital emergency protocols',
                summary: 'Call 112 in immediate danger in Italy. Help for hijacked accounts and scams.',
                url: '/en/sos/',
                type: 'sezione',
                category: 'Emergency',
                keywords: '112 1522 scam hijacked',
            },
            {
                title: 'About Busssola',
                summary: 'Independent civic guide to Italian paperwork in English.',
                url: '/en/about/',
                type: 'sezione',
                category: 'Project',
                keywords: 'about project italy',
            },
        ] satisfies SearchItem[]
    ).map(indexItem)

    assert.deepEqual(tokenize('how can I get help for scams', 'en'), ['help', 'scams'])
    const results = searchItems(enItems, 'how to report a scam in emergency', 'all', 40, 'en')
    assert.equal(results[0]?.url, '/en/sos/')
})

test('la ricerca inglese trova termini italiani e sinonimi inglesi', () => {
    const bilingualItems = (
        [
            {
                title: 'Online change of residence via ANPR',
                summary: 'Transfer your registered residence to another Comune online using SPID or CIE.',
                url: '/en/guides/identity-documents/online-change-of-residence-anpr/',
                type: 'lezione',
                category: 'Documents & Identity',
                keywords: 'cambio residenza anpr dati catastali permesso di soggiorno',
            },
            {
                title: 'SPID Application Kit',
                summary: 'What you need to obtain SPID: identity document, Tessera Sanitaria and Codice Fiscale.',
                url: '/en/guides/identity-documents/how-to-get-spid/',
                type: 'modello',
                category: 'Templates',
                keywords: 'kit richiesta spid agid cie tessera sanitaria codice fiscale',
            },
            {
                title: 'Residence permits in Italy',
                summary: 'How to apply for or renew your permesso di soggiorno at the Questura.',
                url: '/en/guides/immigration/residence-permit/',
                type: 'lezione',
                category: 'Immigration',
                keywords: 'permesso di soggiorno questura kit postale',
            },
        ] satisfies SearchItem[]
    ).map(indexItem)

    assert.equal(
        searchItems(bilingualItems, 'cambio residenza', 'all', 10, 'en')[0]?.url,
        '/en/guides/identity-documents/online-change-of-residence-anpr/',
    )
    assert.equal(
        searchItems(bilingualItems, 'registered residence', 'all', 10, 'en')[0]?.url,
        '/en/guides/identity-documents/online-change-of-residence-anpr/',
    )
    assert.ok(
        searchItems(bilingualItems, 'tax code', 'all', 10, 'en').some((i) => i.url === '/en/guides/identity-documents/how-to-get-spid/'),
    )
    assert.ok(
        searchItems(bilingualItems, 'health card', 'all', 10, 'en').some((i) => i.url === '/en/guides/identity-documents/how-to-get-spid/'),
    )
    assert.ok(
        searchItems(bilingualItems, 'ID card', 'all', 10, 'en').some((i) => i.url === '/en/guides/identity-documents/how-to-get-spid/'),
    )
    assert.equal(
        searchItems(bilingualItems, 'residence permit', 'all', 10, 'en')[0]?.url,
        '/en/guides/immigration/residence-permit/',
    )
})

test('la ricerca inglese gestisce nuovi sinonimi EHIC, PEC, firma digitale e cittadinanza', () => {
    const extendedItems = (
        [
            {
                title: 'European Health Insurance Card (EHIC / TEAM)',
                summary: 'Urgent public healthcare across the EU and Switzerland.',
                url: '/en/guides/identity-documents-advanced/european-health-insurance-card/',
                type: 'lezione',
                category: 'Documents',
                keywords: 'tessera sanitaria europea team ehic asl',
            },
            {
                title: 'Italian citizenship: overview',
                summary: 'Main legal routes by residence or marriage.',
                url: '/en/guides/immigration-and-permits/italian-citizenship-overview/',
                type: 'lezione',
                category: 'Immigration',
                keywords: 'cittadinanza b1 prefettura',
            },
            {
                title: 'PEC Certified Email Kit',
                summary: 'Certified email with legal force equivalent to registered post.',
                url: '/en/guides/identity-documents-advanced/pec-certified-email-guide/',
                type: 'modello',
                category: 'Templates',
                keywords: 'posta elettronica certificata agid inad',
            },
        ] satisfies SearchItem[]
    ).map(indexItem)

    assert.equal(
        searchItems(extendedItems, 'tessera sanitaria', 'all', 10, 'en')[0]?.url,
        '/en/guides/identity-documents-advanced/european-health-insurance-card/',
    )
    assert.equal(
        searchItems(extendedItems, 'citizenship', 'all', 10, 'en')[0]?.url,
        '/en/guides/immigration-and-permits/italian-citizenship-overview/',
    )
    assert.equal(
        searchItems(extendedItems, 'cittadinanza', 'all', 10, 'en')[0]?.url,
        '/en/guides/immigration-and-permits/italian-citizenship-overview/',
    )
    assert.equal(
        searchItems(extendedItems, 'certified email', 'all', 10, 'en')[0]?.url,
        '/en/guides/identity-documents-advanced/pec-certified-email-guide/',
    )
})

test('la ricerca inglese Fase 2B trova casa, sanita, busta paga, dimissioni e naspi', () => {
    const fase2bItems = (
        [
            {
                title: 'How to check a tenancy contract',
                summary: 'Inspect rent, security deposit, APE energy certificate and registration clauses.',
                url: '/en/guides/housing-and-residence/how-to-check-a-tenancy-contract/',
                type: 'lezione',
                category: 'Housing',
                keywords: 'contratto di affitto locazione cedolare secca deposito cauzionale',
            },
            {
                title: 'Choosing or changing your family doctor (GP)',
                summary: 'Select an SSN Medico di Medicina Generale online via regional portal or ASL.',
                url: '/en/guides/healthcare-and-ssn/choosing-or-changing-your-gp/',
                type: 'lezione',
                category: 'Healthcare',
                keywords: 'medico di base mmg tessera sanitaria asl fse',
            },
            {
                title: 'Core lines on your monthly payslip',
                summary: 'Understand RAL, IRPEF tax, INPS contributions and net pay on your cedolino.',
                url: '/en/guides/work-and-unemployment/how-to-read-an-italian-payslip/',
                type: 'lezione',
                category: 'Money',
                keywords: 'busta paga cedolino ral irpef inps',
            },
            {
                title: 'Online Resignation Kit (Dimissioni telematiche)',
                summary: 'Submit mandatory online resignations through the Ministry of Labour portal.',
                url: '/en/guides/work-and-unemployment/submit-online-resignation/',
                type: 'modello',
                category: 'Templates',
                keywords: 'dimissioni telematiche ccnl preavviso lavoro',
            },
        ] satisfies SearchItem[]
    ).map(indexItem)

    assert.equal(
        searchItems(fase2bItems, 'rental contract', 'all', 10, 'en')[0]?.url,
        '/en/guides/housing-and-residence/how-to-check-a-tenancy-contract/',
    )
    assert.equal(
        searchItems(fase2bItems, 'medico di base', 'all', 10, 'en')[0]?.url,
        '/en/guides/healthcare-and-ssn/choosing-or-changing-your-gp/',
    )
    assert.equal(
        searchItems(fase2bItems, 'family doctor', 'all', 10, 'en')[0]?.url,
        '/en/guides/healthcare-and-ssn/choosing-or-changing-your-gp/',
    )
    assert.equal(
        searchItems(fase2bItems, 'payslip', 'all', 10, 'en')[0]?.url,
        '/en/guides/work-and-unemployment/how-to-read-an-italian-payslip/',
    )
    assert.equal(
        searchItems(fase2bItems, 'busta paga', 'all', 10, 'en')[0]?.url,
        '/en/guides/work-and-unemployment/how-to-read-an-italian-payslip/',
    )
    assert.equal(
        searchItems(fase2bItems, 'resignation', 'all', 10, 'en')[0]?.url,
        '/en/guides/work-and-unemployment/submit-online-resignation/',
    )
})

test('la ricerca inglese Fase 2C trova truffe, phishing, vishing, bonifico, paypal e aiuto', () => {
    const fase2cItems = (
        [
            {
                title: 'How to React to a Scam Bank Transfer (First 10 min)',
                summary: 'Revoke or start a SEPA recall and call your bank’s fraud service.',
                url: '/en/guides/money-banking-and-scams/react-to-a-scam-bank-transfer/',
                type: 'lezione',
                category: 'Money, Banking and Scams',
                keywords: 'bonifico truffa recall richiamo bonifico cro trn polizia postale',
            },
            {
                title: 'Fake Courier: SMS Texts and Held Parcels',
                summary: 'Spot smishing parcel texts claiming 1.99€ customs or delivery charges.',
                url: '/en/guides/specific-scam-cases/fake-courier-held-parcel-smishing/',
                type: 'lezione',
                category: 'Specific Scam Cases',
                keywords: 'finto corriere smishing pacco poste sda dhl truffa',
            },
            {
                title: 'How to Dispute a PayPal Payment',
                summary: 'Open a Resolution Centre dispute within 180 days and escalate to a claim.',
                url: '/en/guides/money-banking-and-scams/dispute-a-paypal-payment/',
                type: 'lezione',
                category: 'Money, Banking and Scams',
                keywords: 'contestare pagamento paypal beni e servizi buyer protection',
            },
            {
                title: 'How to Tell If a Call From Your Bank Is Fake',
                summary: 'Recognise vishing calls using caller-ID spoofing.',
                url: '/en/guides/money-banking-and-scams/spot-a-fake-bank-call/',
                type: 'lezione',
                category: 'Money, Banking and Scams',
                keywords: 'vishing finta chiamata banca spoofing otp certfin',
            },
            {
                title: 'Quishing: Spotting Fake QR Codes on Parking Meters and Fines',
                summary: 'Detect tampered QR stickers on street parking meters and chargers.',
                url: '/en/guides/scams-and-phishing/quishing-fake-qr-codes-parking-and-fines/',
                type: 'lezione',
                category: 'Scams and Phishing',
                keywords: 'quishing qr code parcometri strisce blu truffa',
            },
            {
                title: 'Help Centre',
                summary: 'How Busssola works, local storage privacy and schools use.',
                url: '/en/help/',
                type: 'sezione',
                category: 'Support',
                keywords: 'help centre aiuto centro aiuto support',
            },
        ] satisfies SearchItem[]
    ).map(indexItem)

    assert.equal(
        searchItems(fase2cItems, 'bonifico truffa', 'all', 10, 'en')[0]?.url,
        '/en/guides/money-banking-and-scams/react-to-a-scam-bank-transfer/',
    )
    assert.equal(
        searchItems(fase2cItems, 'fake courier', 'all', 10, 'en')[0]?.url,
        '/en/guides/specific-scam-cases/fake-courier-held-parcel-smishing/',
    )
    assert.equal(
        searchItems(fase2cItems, 'paypal dispute', 'all', 10, 'en')[0]?.url,
        '/en/guides/money-banking-and-scams/dispute-a-paypal-payment/',
    )
    assert.equal(
        searchItems(fase2cItems, 'finta chiamata banca', 'all', 10, 'en')[0]?.url,
        '/en/guides/money-banking-and-scams/spot-a-fake-bank-call/',
    )
    assert.equal(
        searchItems(fase2cItems, 'quishing', 'all', 10, 'en')[0]?.url,
        '/en/guides/scams-and-phishing/quishing-fake-qr-codes-parking-and-fines/',
    )
    assert.equal(
        searchItems(fase2cItems, 'aiuto', 'all', 10, 'en')[0]?.url,
        '/en/help/',
    )
})

test('la ricerca inglese Fase 3 trova fisco, bonus ISEE, pensioni, cartelle AdeR, P.IVA, catasto/IMU e strumenti', () => {
    const fase3Items = (
        [
            {
                title: 'ISEE / DSU Mini 2026 Preparation Kit',
                summary: 'What to prepare for the precompiled DSU household financial declaration.',
                url: '/en/guides/benefits-and-isee/what-is-isee-and-when-you-need-it/',
                type: 'modello',
                category: 'Templates',
                keywords: 'isee dsu precompilata assegno unico inps',
            },
            {
                title: 'Precompiled 730 (2026): Calendar and Submission',
                summary: 'Italian income tax return Modello 730/2026 viewed from 30 April.',
                url: '/en/guides/taxes-and-citizens/precompiled-730-tax-return-calendar/',
                type: 'lezione',
                category: 'Taxes & Citizens',
                keywords: 'modello 730 precompilato tax return agenzia delle entrate',
            },
            {
                title: 'How to Apply for an INPS Pension',
                summary: 'Online claim on INPS with SPID or CIE after checking your contribution record.',
                url: '/en/guides/pensions-and-social-security/how-to-apply-for-inps-pension/',
                type: 'lezione',
                category: 'Pensions & Social Security',
                keywords: 'pensione domanda pensione inps estratto contributivo',
            },
            {
                title: 'How to Check AdeR Tax Bills Online',
                summary: 'Debt statement inside Situazione debitoria on Agenzia delle entrate-Riscossione.',
                url: '/en/guides/tax-bills-and-collections/check-tax-bills-ader/',
                type: 'lezione',
                category: 'Tax Bills & Debt Collection (AdeR)',
                keywords: 'cartelle esattoriali cartella ader equiclick',
            },
            {
                title: 'How to Open a Partita IVA',
                summary: 'Freelancers file Form AA9/12 within 30 days; businesses file ComUnica.',
                url: '/en/guides/self-employment-and-vat/how-to-open-partita-iva/',
                type: 'lezione',
                category: 'Self-Employment, Partita IVA & Flat-Tax Regime',
                keywords: 'partita iva vat number aa9 12 comunica regime forfetario',
            },
            {
                title: 'How to Get a Visura Catastale Online',
                summary: 'Free cadastral records and floor plans for owners on Agenzia delle Entrate.',
                url: '/en/guides/property-cadastre-imu-and-inheritance/visura-catastale-online/',
                type: 'lezione',
                category: 'Property Cadastre (Catasto), IMU & Inheritance',
                keywords: 'visura catastale catasto land registry cadastre',
            },
            {
                title: 'Electricity Cost Calculator',
                summary: 'Estimate running costs in euro with ARERA domestic tariffs.',
                url: '/en/tools/electricity-cost-calculator/',
                type: 'guida',
                category: 'Tools',
                keywords: 'calcolo consumo elettrico kwh calculator arera',
            },
        ] satisfies SearchItem[]
    ).map(indexItem)

    assert.equal(
        searchItems(fase3Items, 'isee', 'all', 10, 'en')[0]?.url,
        '/en/guides/benefits-and-isee/what-is-isee-and-when-you-need-it/',
    )
    assert.equal(
        searchItems(fase3Items, 'tax return', 'all', 10, 'en')[0]?.url,
        '/en/guides/taxes-and-citizens/precompiled-730-tax-return-calendar/',
    )
    assert.equal(
        searchItems(fase3Items, 'pensione', 'all', 10, 'en')[0]?.url,
        '/en/guides/pensions-and-social-security/how-to-apply-for-inps-pension/',
    )
    assert.equal(
        searchItems(fase3Items, 'cartelle', 'all', 10, 'en')[0]?.url,
        '/en/guides/tax-bills-and-collections/check-tax-bills-ader/',
    )
    assert.equal(
        searchItems(fase3Items, 'partita iva', 'all', 10, 'en')[0]?.url,
        '/en/guides/self-employment-and-vat/how-to-open-partita-iva/',
    )
    assert.equal(
        searchItems(fase3Items, 'land registry', 'all', 10, 'en')[0]?.url,
        '/en/guides/property-cadastre-imu-and-inheritance/visura-catastale-online/',
    )
    assert.equal(
        searchItems(fase3Items, 'kwh calculator', 'all', 10, 'en')[0]?.url,
        '/en/tools/electricity-cost-calculator/',
    )
})

test('la ricerca inglese Fase 4 trova life hacks, consumatori, patente a crediti, animali e concorsi', () => {
    const fase4Items = (
        [
            {
                title: 'Photograph the meters when you move in',
                summary: 'Take a readable photo of every meter on the day you get the keys and email it to yourself.',
                url: '/en/tips/photograph-meters-on-moving-in/',
                type: 'trucco',
                category: 'Home',
                keywords: 'life hacks trucchi contatori bolletta luce gas trasloco',
            },
            {
                title: 'Legal warranty and returns',
                summary: 'How consumer rights work for faulty goods, refunds and complaints.',
                url: '/en/guides/consumer-rights/legal-warranty/',
                type: 'lezione',
                category: 'Consumer Rights',
                keywords: 'garanzia legale recesso consumatori rimborso',
            },
            {
                title: 'Construction Licence Credits',
                summary: 'How companies and self-employed workers obtain construction site safety credits.',
                url: '/en/templates/construction-site-licence/',
                type: 'modello',
                category: 'Templates',
                keywords: 'patente a crediti sicurezza cantieri construction licence',
            },
            {
                title: 'Registering a pet and microchip rules',
                summary: 'National pet register, microchip deadlines and the pet passport for travel.',
                url: '/en/guides/pets-and-registration/microchip/',
                type: 'lezione',
                category: 'Pets & Registration',
                keywords: 'pets animali domestici microchip veterinario',
            },
            {
                title: 'inPA public competitions: how to apply',
                summary: 'Find a public sector job competition and submit the application on inPA.',
                url: '/en/guides/public-sector-competitions/inpa-application/',
                type: 'lezione',
                category: 'Public Sector Competitions',
                keywords: 'concorso pubblico inpa bando public competition',
            },
            {
                title: 'Chamber of Commerce company extract (visura camerale)',
                summary: 'Official company report from the Italian business register.',
                url: '/en/guides/sole-traders-and-chamber-of-commerce/company-extract/',
                type: 'lezione',
                category: 'Business Register',
                keywords: 'visura camerale registro imprese business register camera di commercio',
            },
            {
                title: 'University scholarships and tuition fees',
                summary: 'How to apply for a scholarship and calculate university tuition from your ISEE.',
                url: '/en/guides/university-and-students/scholarships/',
                type: 'lezione',
                category: 'University',
                keywords: 'universita borse di studio scholarship tasse universitarie isee',
            },
        ] satisfies SearchItem[]
    ).map(indexItem)

    assert.equal(
        searchItems(fase4Items, 'life hacks', 'all', 10, 'en')[0]?.url,
        '/en/tips/photograph-meters-on-moving-in/',
    )
    assert.equal(
        searchItems(fase4Items, 'trucchi', 'all', 10, 'en')[0]?.url,
        '/en/tips/photograph-meters-on-moving-in/',
    )
    assert.equal(
        searchItems(fase4Items, 'construction licence', 'all', 10, 'en')[0]?.url,
        '/en/templates/construction-site-licence/',
    )
    assert.equal(
        searchItems(fase4Items, 'patente a crediti', 'all', 10, 'en')[0]?.url,
        '/en/templates/construction-site-licence/',
    )
    assert.equal(
        searchItems(fase4Items, 'pets', 'all', 10, 'en')[0]?.url,
        '/en/guides/pets-and-registration/microchip/',
    )
    assert.equal(
        searchItems(fase4Items, 'concorso pubblico', 'all', 10, 'en')[0]?.url,
        '/en/guides/public-sector-competitions/inpa-application/',
    )
    assert.equal(
        searchItems(fase4Items, 'visura camerale', 'all', 10, 'en')[0]?.url,
        '/en/guides/sole-traders-and-chamber-of-commerce/company-extract/',
    )
    assert.equal(
        searchItems(fase4Items, 'university scholarship', 'all', 10, 'en')[0]?.url,
        '/en/guides/university-and-students/scholarships/',
    )
})
