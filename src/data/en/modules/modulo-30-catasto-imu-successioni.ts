import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_30: EnglishModuleTranslation = {
    id: 'modulo-30-catasto-imu-successioni',
    title: 'Property Cadastre (Catasto), IMU & Inheritance',
    subtitle: 'Free online visura for owners, municipal IMU tax, electronic inheritance & Voltura Web',
    description:
        'How Italian property and land registry records (Catasto) work on Agenzia delle Entrate: downloading free visure and floor plans, checking local IMU rates, filing an inheritance declaration (successione) and completing Voltura Web transfers.',
    seoTitle: 'Italian Cadastre (Visura), IMU Property Tax & Inheritance Guide',
    seoDescription:
        'How to get a free visura catastale online, check municipal IMU tax rules, file an electronic inheritance declaration within 12 months and use Voltura catastale Web.',
    mainEntity: 'Agenzia delle Entrate',
    topProcedures: [
        'How to request a visura catastale online',
        'IMU municipal property tax: taxpayer orientation',
        'Electronic inheritance declaration (successione)',
        'Voltura catastale Web (replacing Voltura 2.0 from 12 January 2026)',
        'Cadastral details for rental contracts, IMU and ISEE',
    ],
    relatedTemplateSlugs: [],
    lessons: {
        'visura-catastale-online': {
            id: 'visura-catastale-online',
            title: 'How to Get a Visura Catastale Online',
            seoTitle: 'Free Online Visura Catastale in Italy (Agenzia delle Entrate)',
            seoDescription:
                'Property owners can download visura catastale records, maps, floor plans (planimetria) and mortgage inspections free on Agenzia delle Entrate with SPID, CIE or CNS.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'If you hold ownership or real property rights (even a share), current/historical cadastral records (visure), maps, floor plans and land-registry inspections (ispezioni ipotecarie) are free in your AdE reserved area with SPID, CIE or CNS.',
            steps: [
                'Log in to Agenzia delle Entrate online services with SPID (Public Digital Identity System), CIE (Electronic Identity Card) or CNS (National Services Card).',
                'Open “Visure, planimetrie e ispezioni ipotecarie dei propri immobili” (personal property consultation).',
                'Download your current or historical visura, cadastral map extract, floor plan (planimetria) or land-registry inspection as a PDF.',
                'If you need records for a property you do not own, AdE provides a separate non-owner search using cadastral identifiers—check fees and limits on that page.',
                'Before an inheritance filing or property deed, AdE recommends checking that earlier title transfers (volture) are already recorded in the database.',
            ],
            commonErrors: [
                'Paying a commercial middleman for a visura of your own property, which AdE issues free of charge',
            ],
            dontDo: [
                'Do not use non-.gov.it websites selling overpriced copies as “official” visure',
            ],
            checklist: [
                'Sheet (foglio) and plot/sub-unit (particella/subalterno) noted',
                'PDF saved safely',
                'Logged in to Agenzia delle Entrate online services with SPID, CIE or CNS.',
                'Opened “Visure, planimetrie e ispezioni ipotecarie dei propri immobili” (personal consultation).',
                'Downloaded current/historical visura, map, floor plan or land-registry inspection PDF.',
            ],
            faqs: [
                {
                    q: 'Does a visura prove legal ownership?',
                    a: 'The Cadastre (Catasto) serves tax and inventory purposes. Legal property title appears in land-registry inspections (Conservatoria / ispezioni ipotecarie). AdE provides both free to owners in personal consultation.',
                },
                {
                    q: 'Do private citizens need the Sister platform?',
                    a: 'Sister is for registered professionals such as surveyors and notaries. Property owners use the ordinary AdE reserved area directly.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Online visura and non-owner cadastral searches',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Free personal property consultation for owners',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Visura Catastale Online (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Personal Property Consultation (Consultazione personale immobili) (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: A visura catastale records fiscal value (rendita catastale) and technical identifiers (foglio, particella, subalterno), NOT conclusive legal ownership—for legal ownership and mortgages check Conservatoria records (ispezione ipotecaria), which are also free for owners inside the same AdE portal.',
        },
        'imu-orientamento': {
            id: 'imu-orientamento',
            title: 'IMU Property Tax: Taxpayer Orientation',
            seoTitle: 'Italian IMU Municipal Property Tax: Official Rates & Payments',
            seoDescription:
                'How IMU works as a municipal tax in Italy: checking Comune rates and MEF rules, finding rendita catastale on your visura and paying via F24 or pagoPA.',
            audience: ['Citizens'],
            mainEntity: 'Comune / MEF',
            summary:
                'IMU is a municipal property tax. Rates, due dates and main-home (abitazione principale) rules must be checked on your municipality’s website (Comune) and on the Ministry of Economy and Finance (MEF) local-tax page—never copy figures from another town.',
            steps: [
                'Identify the municipality (Comune) where the property sits and open the current year’s IMU regulation and tax rates on its official website. The rates that apply are those the Comune publishes on the MEF Portale del Federalismo Fiscale by 28 October.',
                'Read the MEF “IMU — Imposta municipale propria” page for the national statutory framework.',
                'Use your AdE visura catastale (free for owners) to get the exact cadastral income (rendita catastale) and property category.',
                'Work out the taxable base: rendita × 1.05 × the category coefficient (160 for homes in group A, excluding A/10). Apply the municipal rate and scale the tax to your ownership share and the months you held the property.',
                'You pay in two instalments: the June advance, calculated on the previous year’s rates, and the balance by 16 December, which recalculates the year’s tax at the new rates and subtracts the advance already paid.',
                'Pay through the channels specified by your Comune (usually F24 or pagoPA), and keep your receipts. On the F24 (section “IMU e altri tributi locali”) enter the Comune’s cadastral code and the tax code: 3912 luxury main home, 3916 building land, 3918 other buildings.',
                'If buying, selling or inheriting property, check the transfer record (voltura) and who held title on 1 January: IMU follows statutory and municipal rules rather than private verbal agreements.',
            ],
            commonErrors: [
                'Applying another municipality’s tax rate to your property',
                'Forgetting properties or garages outside the main-home exemption',
            ],
            dontDo: [
                'Do not treat ad-supported online calculators as a substitute for your Comune’s official rate resolution',
            ],
            checklist: [
                'Up-to-date visura obtained',
                'Municipal IMU tax rates checked',
                'Payment receipt saved',
            ],
            faqs: [
                {
                    q: 'Is IMU payable on your main home (abitazione principale)?',
                    a: 'It depends on the cadastral category and national/municipal rules. By law a non-luxury main home (categories A/2 to A/7) where you have your registered residence and habitually live is exempt, with at most 3 appurtenances, one per category C/2, C/6 and C/7; categories A/1, A/8 and A/9 pay. Check with your Comune and the MEF page: Busssola never lists exemptions not verified directly on your municipality’s official notice.',
                },
                {
                    q: 'Who pays IMU when a property is co-owned?',
                    a: 'As a rule each co-owner pays in proportion to their ownership share, unless specific rules apply. Verify your visura and municipal rules.',
                },
                {
                    q: 'I missed the deadline: what should I do?',
                    a: 'Pay as soon as you can with the voluntary correction (ravvedimento operoso), without waiting for the Comune’s assessment notice, which applies the full penalty. With ravvedimento the penalty is reduced (0.0833% a day for the first 14 days of delay) and legal interest is added: 1.6% a year until 31 December 2026, 3.4% from 1 January 2027.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'National IMU legal framework',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Cadastral income and category needed for calculation',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'IMU — Local Taxation (in Italian)',
                    organization: 'Ministero dell’Economia e delle Finanze',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Visura Catastale Online (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Portale del Federalismo Fiscale — Municipal IMU Rate Resolutions (in Italian)',
                    organization: 'Dipartimento delle Finanze',
                    usedFor: 'Checking the rates adopted by each Comune',
                },
                {
                    title: 'Filling in the F24 Form for Municipal Taxes (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Instructions for tax codes 3918 and 3912',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: An exemption for your main home (abitazione principale, non-luxury categories) requires both holding registered anagrafe residence (residenza) AND habitual residence in the property—merely owning a single house in Italy while resident abroad does not automatically qualify as abitazione principale.',
        },
        'successione-telematica-ade': {
            id: 'successione-telematica-ade',
            title: 'Electronic Inheritance Declaration (Successione)',
            seoTitle: 'Italian Inheritance Tax Return (Successione): 12-Month Guide',
            seoDescription:
                'How heirs submit Italy’s electronic dichiarazione di successione within 12 months via Agenzia delle Entrate, pay self-assessed taxes and receive the second receipt.',
            audience: ['Citizens', 'Families'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Heirs, entitled beneficiaries and legatees submit the inheritance declaration within 12 months of the opening of succession (normally the date of death), filed electronically through the Agenzia delle Entrate reserved area.',
            steps: [
                'Gather up-to-date cadastral visure, identity details of the deceased and heirs, properties, bank accounts and inheritance shares. AdE recommends refreshing visure before compiling.',
                'Open “Dichiarazione di successione e domanda di volture catastali” inside the AdE reserved area (SPID, CIE, CNS), or appoint an authorised intermediary or tax office appointment.',
                'Provide an IBAN for automatic debit of self-assessed taxes, as AdE explains for concurrent payment.',
                'Official proof of submission is Agenzia delle Entrate’s second electronic receipt (seconda ricevuta telematica). In the declaration you can also ask for a certified copy (fourth receipt), useful for releasing bank accounts.',
                'Residents abroad: AdE allows paper filing exceptionally where electronic filing is barred. The 12-month deadline remains standard—verify exact details on the official sheet.',
            ],
            commonErrors: [
                'Missing the 12-month filing deadline',
                'Entering cadastral references that do not match the current visura',
            ],
            dontDo: [
                'Do not treat third-party non-AdE forms as an “official filing” without transmitting them to Agenzia delle Entrate',
            ],
            checklist: [
                '12-month deadline noted in diary',
                'Current visure downloaded',
                'Second electronic filing receipt saved',
            ],
            faqs: [
                {
                    q: 'Is the cadastral title transfer (voltura) automatic?',
                    a: 'Usually the inheritance filing includes the cadastral transfer request. AdE lists specific exceptions (land-book/libro tavolare areas, real charges, vacant estates, etc.) where transfer is not automatic—in those cases use Voltura catastale Web within 30 days of the declaration being registered.',
                },
                {
                    q: 'How are inheritance taxes paid?',
                    a: 'AdE notes concurrent account-debit payment, or F24 when filed via a tax office. For successions opened before 1 January 2025, AdE outlines official tax assessment and separate payment timing: read the “Come pagare le imposte” guide.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Filing deadlines and electronic submission channels',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Inheritance tax payment methods and F24 rules',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'How and When to File an Inheritance Declaration (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'How to Pay Inheritance Taxes (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'How and Where to Request a Cadastral Transfer (Voltura) (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Voltura after an inheritance, when it is not automatic',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Cross-border inheritances involving assets in Italy and another EU country often engage the EU Succession Regulation (Brussels IV), where applicable, as well as bilateral double-taxation treaties—consider taking specialist cross-border notarial or tax advice well ahead of the 12-month Italian deadline.',
        },
        'voltura-catastale-web-2026': {
            id: 'voltura-catastale-web-2026',
            title: 'Online Cadastral Transfer (Voltura Web from 12 January 2026)',
            seoTitle: 'Voltura Catastale Web: New AdE Property Transfer Service',
            seoDescription:
                'Agenzia delle Entrate retired Voltura 2.0 on 12 January 2026: how to update property ownership records via Voltura catastale Web after inheritance or usufruct.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Since 12 January 2026 the legacy Voltura 2.0 desktop software has been retired. Updates now use “Voltura catastale Web” inside the Agenzia delle Entrate reserved area, including after an inheritance where transfer is not automatic.',
            steps: [
                'Read the AdE notice: Order of 27 March 2025 retired Voltura 2.0 from 12 January 2026.',
                'Open “Voltura catastale Web” using SPID, CIE, CNS or AdE credentials where permitted.',
                'Use the exact cadastral identifiers reported in the inheritance declaration and matched to your current visura.',
                'Pay any statutory duties calculated by the online service, if due.',
                'For Trento and Bolzano, AdE directs users to the Autonomous Provinces’ land-registry offices.',
            ],
            commonErrors: [
                'Searching for the retired Voltura 2.0 desktop application inside Scrivania del Territorio',
                'Using cadastral identifiers that differ from those listed on the inheritance filing',
            ],
            dontDo: [
                'Do not leave non-automatic inheritance volture undone for years: AdE directs filers to submit promptly after registration under the inheritance schedule rules',
            ],
            checklist: [
                'Current visura checked',
                'Used Voltura Web, not 2.0',
                'Registration receipt saved',
            ],
            faqs: [
                {
                    q: 'Who must submit the voltura after an inheritance?',
                    a: 'AdE states it falls to whoever filed the inheritance declaration (heirs, guardians, curators, estate administrators or executors). If you did not request the automatic voltura in the declaration, you have 30 days from registration of the inheritance declaration: use Voltura catastale Web or the paper form at the Uffici Provinciali – Territorio.',
                },
                {
                    q: 'Who files the voltura after a property purchase deed (rogito)?',
                    a: 'Normally the notary handles it automatically via the Modello Unico Informatico. Private individuals mainly file for inheritances or specific usufruct/consolidation events listed by AdE.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Voltura Web service and retirement of Voltura 2.0',
                    beforeOpening: [],
                },
                {
                    useWhen: 'How cadastral transfers connect to inheritance filings',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'How and Where to Request a Cadastral Transfer (Voltura) (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'dati-catastali-per-atti': {
            id: 'dati-catastali-per-atti',
            title: 'Cadastral Data for Rental Contracts, IMU & ISEE',
            seoTitle: 'Italian Cadastral Details: Foglio, Particella & Rendita',
            seoDescription:
                'Where to find your property foglio, particella, subalterno and rendita catastale on your visura for rental contract registration, IMU calculations and ISEE declarations.',
            audience: ['Citizens', 'Families'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Sheet (foglio), plot (particella), sub-unit (subalterno) and cadastral income (rendita) are required to register a tenancy agreement, calculate IMU and complete an ISEE DSU. Always copy them from a current visura—never from memory.',
            steps: [
                'Download a current visura for your properties.',
                'Copy municipality, section (sezione, if shown), foglio, particella, subalterno, category, class, size (consistenza) and rendita catastale.',
                'For ISEE, the DSU asks for property details of your dwelling: rely on a current visura rather than an outdated purchase deed if details have changed.',
                'When registering a residential lease, Agenzia delle Entrate requires accurate cadastral data aligned with the visura.',
            ],
            commonErrors: [
                'Entering the wrong sub-unit number (subalterno) in an apartment building (condominio)',
            ],
            dontDo: [
                'Never estimate or guess the rendita catastale: read it directly off the visura',
            ],
            checklist: [
                'Visura PDF ready',
                'Cadastral details copied into lease contract or DSU accurately',
                'Downloaded a current visura for your properties.',
                'Copied Comune, section, foglio, particella, subalterno, category, class, size and rendita.',
                'Used the current visura rather than an old deed when completing the ISEE DSU.',
            ],
            faqs: [
                {
                    q: 'Is the rendita catastale the amount of IMU tax you pay?',
                    a: 'No. Rendita is a cadastral valuation figure. IMU is calculated under municipal rules starting (generally) from the revalued rendita. Verify with your Comune and MEF.',
                },
                {
                    q: 'Do you need the floor plan (planimetria) for ISEE?',
                    a: 'Usually no. Floor plans are required for deeds, building works or compliance checks. For ISEE and IMU the details on the visura suffice, unless a specific form states otherwise.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Downloading your visura and floor plan',
                    beforeOpening: [],
                },
                {
                    useWhen: 'INPS ISEE/DSU portal when entering property details',
                    beforeOpening: ['SPID, CIE or CNS if the service requires reserved login'],
                },
            ],
            sources: [
                {
                    title: 'Personal Property Consultation (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'INPS — Precompiled Single ISEE Portal (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
    },
}
