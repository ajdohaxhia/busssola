import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_28: EnglishModuleTranslation = {
    id: 'modulo-28-cartelle-riscossione',
    title: 'Tax Bills & Debt Collection (AdeR)',
    subtitle: 'Checking tax demands, paying online, debt cancellation (sgravio) and Rottamazione schemes',
    description:
        'How to check tax collection notices (cartelle esattoriali), pay via pagoPA or Equiclick, request debt cancellation or suspension, and track Rottamazione-quater and Rottamazione-quinquies on Agenzia delle entrate-Riscossione.',
    seoTitle: 'Italian Tax Collection Bills (AdeR): Check, Pay & Dispute',
    seoDescription:
        'Guide to Agenzia delle entrate-Riscossione (AdeR): how to view your debt statement online, pay tax bills, request sgravio or autotutela cancellation, use Equiclick and check Rottamazione dates.',
    mainEntity: 'Agenzia delle entrate-Riscossione',
    topProcedures: [
        'How to view AdeR tax bills in the reserved area',
        'How to pay an AdeR tax bill (within or after 60 days)',
        'Debt cancellation (sgravio) and autotutela if you do not owe it',
        'What to do if you do not recognise an AdeR tax debt',
        'AdeR reserved area, accountant delegations and Equiclick app',
        'Rottamazione-quinquies and 30 November payment tolerances',
    ],
    relatedTemplateSlugs: ['cartelle-ader'],
    lessons: {
        'consultare-cartelle-ader': {
            id: 'consultare-cartelle-ader',
            title: 'How to Check AdeR Tax Bills Online',
            seoTitle: 'Check Italian Tax Collection Bills Online (AdeR)',
            seoDescription:
                'How to log in to Agenzia delle entrate-Riscossione with SPID, CIE or CNS to view unpaid, suspended and settled tax bills via Situazione debitoria and Equiclick.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle entrate-Riscossione',
            summary:
                'Inside the reserved area (with SPID, CIE or CNS), the “Situazione debitoria – consulta e paga” service lists all tax bills and notices due, suspended or already paid.',
            steps: [
                'Only open agenziaentrateriscossione.gov.it directly or follow the link on the Agenzia delle Entrate (AdE) portal. Never follow links sent by SMS.',
                'Log in to the reserved area with SPID (Public Digital Identity System), CIE (Electronic Identity Card) or CNS (National Services Card); businesses may also use Entratel credentials where applicable.',
                'Open “Situazione debitoria – consulta e paga” (also available in the official Equiclick app under “La mia situazione debitoria”).',
                'Separate items still to pay from settled and suspended items, and check for any active instalment plans or enforcement measures.',
                'Download the breakdown of individual charges. If you do not recognise the creditor authority, note the authority name and tax year before paying.',
            ],
            commonErrors: [
                'Paying through a lookalike website imitating AdeR',
                'Confusing AdE (Agenzia delle Entrate — tax assessments) with AdeR (Agenzia delle entrate-Riscossione — debt collection)',
            ],
            dontDo: [
                'Never share your SPID credentials with callers claiming to represent Equitalia or AdeR',
            ],
            checklist: [
                'Logged in exclusively via an official .gov.it domain',
                'Debt statement downloaded',
                'Creditor authorities identified',
            ],
            faqs: [
                {
                    q: 'Is Equitalia still the name of Italy’s tax collection agency?',
                    a: 'The national collection agent is Agenzia delle entrate-Riscossione (AdeR). The official mobile app is still called Equiclick, while all web services run on the AdeR site.',
                },
                {
                    q: 'Can I request a statement at an office counter?',
                    a: 'Yes: via the online reserved area, Equiclick app, regional walk-in desks or the online video counter, as explained on Agenzia delle Entrate pages for requesting payment and procedure records.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Official Agenzia delle entrate-Riscossione portal',
                    beforeOpening: [],
                },
                {
                    useWhen: 'How to read your debt statement',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Full list of public and reserved AdeR services',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Services on the AdeR Website (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Debt Statement and Payment Documents (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'pagare-cartelle-ader': {
            id: 'pagare-cartelle-ader',
            title: 'How to Pay an AdeR Tax Bill',
            seoTitle: 'Pay an AdeR Tax Bill Within or After 60 Days',
            seoDescription:
                'How payment amounts work within 60 days vs after day 60 on Agenzia delle entrate-Riscossione, and where to pay safely via AdeR, pagoPA, Equiclick or banks.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle entrate-Riscossione',
            summary:
                'Within 60 days of service (notifica), you pay the amount due to the creditor authority plus service notification fees. After that deadline, default interest is added. Pay via AdeR, pagoPA, banks or Poste Italiane.',
            steps: [
                'Check the service notification date and the breakdown table on the tax bill (explained on the official AdeR second-page guide).',
                'If paying within 60 days: pay the principal claimed by the creditor authority plus notification costs as shown in the official guide.',
                'After day 60, AdeR states that statutory default interest accrues until the date of actual payment.',
                'Pay inside the reserved area (“Paga cartelle e avvisi” / generate a RAV code), via Paga online on the portal, the Equiclick app, online banking or pagoPA payment providers.',
                'Save your receipt and confirm the debt statement updates.',
            ],
            commonErrors: [
                'Paying an amount read out in an unverified SMS',
                'Entering an IUV or RAV payment reference with a typo',
            ],
            dontDo: [
                'Do not ignore a tax bill: even if you intend to dispute it, read the appeal deadlines printed on the notice',
            ],
            checklist: [
                'Amount checked directly on the tax bill or AdeR statement',
                'Payment receipt saved',
                'Checked the notification date and amount table on the tax bill (per the official AdeR guide).',
                'Confirmed payment rule within 60 days (creditor sum plus notification costs).',
                'Checked that after day 60 AdeR adds default interest up to payment date.',
            ],
            faqs: [
                {
                    q: 'Can I pay in cash?',
                    a: 'Accepted channels (AdeR portal, app, banks, Post Offices and participating pagoPA providers) are listed by AdeR. Check on the official portal which channels accept your specific payment notice.',
                },
                {
                    q: 'What is a RAV code?',
                    a: 'Inside the reserved area AdeR explains that once you select the documents you wish to pay, the system generates a RAV payment code for pagoPA portal payment or online banking.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Amounts before/after 60 days and payment channels',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Pay online directly on the official AdeR portal',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Paying safely with pagoPA without phishing risk',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Tax Bill Guide — Amounts and Payment (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'AdeR Services Overview (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'sgravio-autotutela-cartelle': {
            id: 'sgravio-autotutela-cartelle',
            title: 'Debt Cancellation (Sgravio) & Autotutela Review',
            seoTitle: 'Tax Bill Cancellation (Sgravio) and Autotutela in Italy',
            seoDescription:
                'Why only the creditor authority issues sgravio (cancellation) in Italy, when AdeR can suspend collection (60 days / 220 days rule), and when court appeals apply.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle entrate-Riscossione',
            summary:
                'Only the creditor authority orders sgravio (administrative cancellation under autotutela), not AdeR itself. AdeR can suspend collection and pass your evidence along. In certain cases you can also appeal to the court named on the notice.',
            steps: [
                'Identify the creditor authority printed on the tax bill (municipality/Comune, INPS, Agenzia delle Entrate, or another body).',
                'Request an autotutela administrative review from that authority: AdeR explains that if the authority upholds your claim, it issues a sgravio and AdeR cancels the charge.',
                'At the same time, if you maintain the sum is not owed, you may ask AdeR to suspend collection in statutory cases and within statutory deadlines (AdeR notes, among others, 60 days from notification for certain suspension requests).',
                'AdeR forwards the evidence to the creditor authority; if there is no reply, for qualifying statutory cases AdeR outlines cancellation effects after 220 days—always verify the “Annullamento del debito” page.',
                'For formal defects in the tax bill or service notification, the notice itself specifies the competent court and filing deadlines. An AdeR customer complaint form cannot challenge the underlying debt roll.',
            ],
            commonErrors: [
                'Writing solely to AdeR expecting it to write off the underlying tax or fine on its own',
                'Using AdeR’s general complaint form to dispute liability for the debt',
            ],
            dontDo: [
                'Do not let court appeal deadlines expire while waiting for an informal reply',
            ],
            checklist: [
                'Creditor authority identified',
                'Autotutela review request sent and receipted',
                'Copy of the tax bill kept safely',
            ],
            faqs: [
                {
                    q: 'Can AdeR cancel a tax bill on its own?',
                    a: 'No. AdeR’s “Annullamento del debito” guidance states that without a sgravio order from the creditor authority or court decision, AdeR is legally obliged to collect.',
                },
                {
                    q: 'Is there a deadline for requesting autotutela?',
                    a: 'AdeR notes there is no fixed deadline to request cancellation from the creditor authority itself, though acting promptly is crucial. Court appeals and statutory collection-suspension requests, by contrast, carry strict mandatory deadlines shown on the notice and official website.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Sgravio, autotutela review and court appeal rules',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Collection suspension services in the reserved area',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Debt Cancellation and Suspension (Annullamento del debito) (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'cartella-non-riconosciuta': {
            id: 'cartella-non-riconosciuta',
            title: 'What to Do If You Do Not Recognise an AdeR Debt',
            seoTitle: 'Unrecognised Italian Tax Bill (Cartella Esattoriale): Next Steps',
            seoDescription:
                'How to verify an unrecognised tax bill: check tax code, year, creditor authority and past F24 receipts before applying for autotutela, suspension or appeal.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle entrate-Riscossione',
            summary:
                'Do not pay blindly and do not ignore legal deadlines. Check the creditor authority, tax year and any prior payments; then choose autotutela, an AdeR suspension request or court appeal according to the notice.',
            steps: [
                'Download the tax bill details: tax type, year, creditor authority, amounts already paid and active measures.',
                'Gather receipts, F24 payment forms, previous sgravio notices, court rulings or limitation arguments (prescrizione): AdeR lists the qualifying grounds for legal suspension.',
                'Write to the creditor authority (autotutela) attaching proof, and keep the PEC (certified email) or filing receipt.',
                'If you qualify under statutory grounds, file a legal suspension request with AdeR within the stated deadline (AdeR notes it is a one-off application filed, under penalty of forfeiture, within 60 days of service for that procedure).',
                'Where the notice requires judicial challenge, follow the court name and time limits printed on the bill. For purely formal defects of the bill or service, AdeR refers taxpayers to the competent judicial authority.',
            ],
            commonErrors: [
                'Paying “just to get it over with” and then failing to claim a refund after sgravio',
                'Messaging unofficial social media pages instead of contacting the creditor authority',
            ],
            dontDo: [
                'Do not sign private “write-off settlements” not published by AdeR: Rottamazione-quinquies is governed solely through official AdE and AdeR pages',
            ],
            checklist: [
                'Tax bill breakdown checked carefully',
                'Payment receipts or non-liability proof collected',
                'Appeal deadline written down',
            ],
            faqs: [
                {
                    q: 'Is there an official tax settlement scheme (rottamazione) in 2026?',
                    a: 'Yes: AdE and AdeR set out the Definizione agevolata (Rottamazione-quinquies) covering 2000–2023 collection loads introduced by the 2026 Budget Law. Read only those official pages and the AdeR calendar rather than advertising banners.',
                },
                {
                    q: 'What if I already paid the creditor authority directly?',
                    a: 'Prior payment is one of the statutory grounds allowing you to ask AdeR to suspend collection while the creditor verifies. Attach your payment receipt.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'What to ask the creditor authority, court or AdeR',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Viewing the detailed debt breakdown',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Debt Cancellation (Annullamento del debito) (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Tax Bill Guide (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'ader-area-riservata-deleghe': {
            id: 'ader-area-riservata-deleghe',
            title: 'AdeR Reserved Area, Delegations & Equiclick App',
            seoTitle: 'AdeR Reserved Area, Tax Accountant Delegations & Equiclick',
            seoDescription:
                'How citizens log in to AdeR with SPID, CIE or CNS, authorise a trusted person or tax adviser, and verify the official Equiclick app.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle entrate-Riscossione',
            summary:
                'Citizens access AdeR using SPID, CIE or CNS and may delegate a trusted person or intermediary. The official mobile app is Equiclick. General complaint forms never replace instalment or suspension applications.',
            steps: [
                'Sign in from agenziaentrateriscossione.gov.it using your digital identity.',
                'If a commercialista (accountant) handles your affairs, set up the official delegation (AdE outlines authorisations for trusted individuals and qualified intermediaries).',
                'Download Equiclick only from official app stores and sign in with SPID or CIE—never via QR codes sent by SMS.',
                'To report service-delivery issues, use AdeR’s complaints channel—remember it cannot be used to contest liability on the debt roll.',
            ],
            commonErrors: [
                'Installing an unofficial app sharing a similar name rather than the genuine AdeR app',
            ],
            dontDo: [
                'Never email copies of ID documents to addresses outside .gov.it',
            ],
            checklist: [
                'Reserved area login completed',
                'Official app verified before installing',
                'Signed in via agenziaentrateriscossione.gov.it with digital identity.',
                'Set up official intermediary or trusted-person delegation if using an accountant.',
                'Installed Equiclick from official app stores and signed in with SPID or CIE (not via SMS QR codes).',
            ],
            faqs: [
                {
                    q: 'Is Equiclick an official app?',
                    a: 'Yes: AdE and AdeR refer to Equiclick for viewing your debt statement and requesting instalments. Always reach the store download via official AdeR guidance.',
                },
                {
                    q: 'Does submitting a complaint form suspend my tax bill?',
                    a: 'No. AdeR explicitly states the complaint form cannot be used to challenge a debt roll, nor to apply for instalments or collection suspension.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'AdeR reserved-area services and official app guidance',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Official AdeR homepage',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'The AdeR Website and Services (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'How to Request Instalments and Delegations (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'rottamazione-quinquies-orientamento': {
            id: 'rottamazione-quinquies-orientamento',
            title: 'Rottamazione-quinquies: 2026 Overview',
            seoTitle: 'Rottamazione-quinquies 2026 Tax Settlement Guide',
            seoDescription:
                'Overview of Italy’s Definizione agevolata (Rottamazione-quinquies) on 2000–2023 collection loads: official dates (31 July, 30 September, 30 November 2026) and AdE/AdeR tools.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle entrate-Riscossione',
            summary:
                'The 2026 Budget Law introduced Definizione agevolata (tax settlement scheme) on 2000–2023 collection loads. Deadlines, instalments and eligibility must be verified strictly on AdE and AdeR portals.',
            steps: [
                'Open Agenzia delle Entrate’s “Definizione agevolata” page and AdeR’s “Rottamazione-quinquies” page: they cover debts entrusted from 1 January 2000 to 31 December 2023.',
                'If you joined the scheme, check your official payment summary (Comunicazione delle somme dovute) and AdeR calendar. Single-lump-sum settlement falls on 31 July 2026; instalment payments begin with the first three due dates on 31 July, 30 September and 30 November 2026.',
                'Pay solely through AdeR or pagoPA channels. Where enabled on the AdeR website, the ContiTu service lets you select specific tax bills from your settlement plan.',
                'Do not confuse this relief scheme with ordinary instalment plans (up to 84 monthly instalments on simple request, as described on AdE/AdeR pages).',
            ],
            commonErrors: [
                'Paying a payment slip not issued by AdeR',
                'Confusing Rottamazione-quater with Rottamazione-quinquies',
            ],
            dontDo: [
                'Do not use links sent by SMS pretending to offer tax-amnesty enrolment',
            ],
            checklist: [
                'Official AdE/AdeR scheme pages read',
                'Payment summary notice downloaded',
                'Next statutory due date noted',
            ],
            faqs: [
                {
                    q: 'Can you still join in August 2026?',
                    a: 'Application windows are published exclusively on the AdeR page. Once enrolment closes, only payments and scheduled instalments remain open for enrolled taxpayers. Check the date on the official site rather than news blogs.',
                },
                {
                    q: 'How much of the debt is reduced?',
                    a: 'AdE explains that taxpayers pay principal and notification/enforcement fees. Penalties and default interest reductions follow the statute—read the exact wording on the official summary sheet.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'AdE official guidance on Definizione agevolata',
                    beforeOpening: [],
                },
                {
                    useWhen: 'AdeR calendar and official scheme rules',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Tax Settlement Scheme (Definizione agevolata) (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Rottamazione-quinquies Information Page (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Under D.Lgs. 110/2024, ordinary simple-request instalment plans for debts up to €120,000 grant up to 84 monthly instalments for requests filed in 2025–2026 (rising to 96 instalments in 2027–2028 and 108 from 2029 onward), whereas Rottamazione-quinquies removes penalties and default interest under stricter single-missed-instalment forfeiture rules.',
        },
        'rottamazione-quater-sesta-rata-tolleranza': {
            id: 'rottamazione-quater-sesta-rata-tolleranza',
            title: '30 November Rottamazione Deadlines: Quater, Quinquies & Grace Days',
            seoTitle: '30 November Rottamazione Deadlines & 5-Day Grace Period',
            seoDescription:
                'How 30 November 2026 payment deadlines apply across Rottamazione-quater (instalment 14), readmitted plans (instalment 6) and Quinquies (instalment 3), including the 7 December tolerance rule.',
            audience: ['Citizens', 'Workers'],
            mainEntity: 'Agenzia delle entrate-Riscossione',
            summary:
                'On 30 November 2026 instalments fall due for Quater (instalment 14), readmitted plans (instalment 6) and Quinquies (instalment 3). Grace days up to 7 December apply to Quater and readmitted plans, while stricter rules govern Quinquies.',
            steps: [
                'Check which plan you are paying on 30 November 2026: instalment 14 of Rottamazione-quater, instalment 6 of readmitted plans (L. 15/2025) or instalment 3 of Rottamazione-quinquies (2026 Budget Law). For municipal and regional local-authority debts, check instead the local Rottamazione-quinquies application deadline of 15 December 2026.',
                'For Quater and readmitted plans the 5 grace days apply (timely payment up to Monday 7 December 2026); for Quinquies meet the due date directly without relying on an ordinary grace window.',
                'Download your pagoPA slip for the instalment from the reserved area of agenziaentrateriscossione.gov.it or via the public area without login by uploading an ID copy.',
                'Pay via the AdER website, Equiclick app, pagoPA/CBILL home banking, authorised tobacconists, Post Offices or participating banks.',
                'Keep your digital receipt showing the IUV payment code to prove timely payment and prevent forfeiture.',
            ],
            commonErrors: [
                'Paying Quater or readmitted instalments after 7 December 2026, or assuming the 5-day grace rule automatically applies to intermediate Quinquies instalments',
                'Making only a partial payment (statute requires paying the full instalment)',
            ],
            dontDo: [
                'Do not open email or SMS links promising extra discounts on tax settlement plans',
            ],
            checklist: [
                'Instalment pagoPA slip downloaded',
                'Due date verified (30 November / grace up to 7 December for Quater and readmitted plans only)',
                'Receipt with IUV code saved',
            ],
            faqs: [
                {
                    q: 'What happens if I pay late?',
                    a: 'You forfeit the settlement plan: sums already paid remain treated as partial payments on account, and normal enforcement restarts on the remaining balance including penalties and interest.',
                },
                {
                    q: 'Can I pay by SDD direct debit?',
                    a: 'Yes, provided you activate bank direct debit on the AdER portal at least 30 days before the due date.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'AdE clarifications on the 30 November deadlines across plans',
                    beforeOpening: [],
                },
                {
                    useWhen: '2026 tax-settlement due dates calendar',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Reserved area and payment slip retrieval',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'AdER Press Release 26/11/2026 — 30 November Instalments (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Rottamazione-quater — Deadlines and Grace Days (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'FiscoOggi — 30 November Deadline for Quinquies, Quater and Readmitted Plans (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'rateizzare-cartelle-ader': {
            id: 'rateizzare-cartelle-ader',
            title: 'How to Split a Tax Bill into Instalments',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle entrate-Riscossione',
            summary:
                'For debts up to 120 thousand euro you can request up to 84 instalments (extended to 96 from 2027) with «Rateizza adesso» in the reserved area without ISEE or documents. Forfeiture is triggered by the 8th unpaid instalment.',
            steps: [
                'Check the AdE page “Come chiedere la rateizzazione” and the AdeR “Rateizza il debito” services.',
                'For amounts up to 120 thousand euro (limit including instalment plans already under way) use “Rateizza adesso” with SPID/CIE/CNS, including via the Equiclick app.',
                'Select the documents that can be paid in instalments, check the plan simulation (up to 84 ordinary instalments, 96 from 2027) and activate the plan.',
                'For amounts over €120,000 documentation is always required: form RDF (individuals and simplified sole traders) or RDG (other entities), up to 120 instalments.',
                'Pay the instalments with a pagoPA slip: forfeiture is triggered only by non-payment of 8 instalments, even non-consecutive.',
            ],
            commonErrors: [
                'Splitting into instalments a debt you do not recognise without first requesting sgravio or suspension',
                'Reaching 8 unpaid instalments: this means definitive forfeiture of the benefit of the term after the 8th missed payment',
            ],
            dontDo: [
                'Do not use undelegated intermediaries who ask for cash advances to “sort out” the tax bill, and do not miss 8 instalments, even non-consecutive',
            ],
            checklist: [
                'Total amount checked and within €120,000',
                'Plan simulated and downloaded',
                'pagoPA slips saved; 8-instalment forfeiture rule checked',
            ],
            faqs: [
                {
                    q: 'Is the ISEE required?',
                    a: 'For the “on simple request” instalment plan up to 120 thousand euro (D.Lgs. 110/2024), AdeR grants up to 84 instalments in 2025-2026 and 96 from 2027 without economic documentation. The ISEE is required for debts over €120,000 or if you request from 85 to 120 instalments (from 97 in 2027).',
                },
                {
                    q: 'What happens if I miss an instalment?',
                    a: 'In ordinary AdER plans you do not lose the benefit for a single instalment: forfeiture is triggered by the 8th unpaid instalment. However, late-payment interest accrues on instalments paid late.',
                },
                {
                    q: 'Can I delegate my accountant?',
                    a: 'Yes: AdE specifies that a trusted person or a delegated tax intermediary can use “Rateizza adesso” on your behalf.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Rules and channels for instalment plans',
                    beforeOpening: [],
                },
                {
                    useWhen: '“Rateizza adesso” and plans in the reserved area',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'How to request an instalment plan (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official website',
                },
                {
                    title: 'AdeR services — pay your debt in instalments (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official website',
                },
                {
                    title: 'Instalment reform — D.Lgs. 110/2024 (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: 'Procedure and requirements on the official website',
                },
            ],
        },
    },
}
