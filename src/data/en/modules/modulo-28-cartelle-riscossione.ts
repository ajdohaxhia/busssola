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
    relatedTemplateSlugs: [],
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
                'Identify the creditor authority printed on the tax bill (municipality/Comune, INPS, Agenzia delle Entrate, or another body) and download the details: tax type, year, amounts already paid and active measures.',
                'Request an autotutela administrative review from that authority, attaching your evidence (receipts, F24 forms, sgravio notices already obtained, court rulings) and keeping the PEC (certified email) or filing receipt: AdeR explains that if the authority upholds your claim, it issues a sgravio and AdeR cancels the charge.',
                'At the same time, if you maintain the sum is not owed, you may ask AdeR to suspend collection in statutory cases and within statutory deadlines (AdeR notes, among others, 60 days from notification for certain suspension requests; the request cannot be repeated).',
                'AdeR forwards the evidence to the creditor authority; if there is no reply, for qualifying statutory cases AdeR outlines cancellation effects after 220 days—always verify the “Annullamento del debito” page.',
                'For formal defects in the tax bill or service notification, the notice itself specifies the competent court and filing deadlines. An AdeR customer complaint form cannot challenge the underlying debt roll.',
            ],
            commonErrors: [
                'Writing solely to AdeR expecting it to write off the underlying tax or fine on its own',
                'Using AdeR’s general complaint form to dispute liability for the debt',
                'Paying “just to get it over with” and then failing to claim a refund after sgravio',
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
                {
                    q: 'What if I already paid the creditor authority directly?',
                    a: 'Prior payment is one of the grounds on which AdeR lets you ask to suspend collection while the creditor authority checks. Attach your payment receipt.',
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
                'Italy’s Rottamazione-quinquies on 2000–2023 collection loads: the 2027 instalment dates, when you lose the benefits and the official AdE/AdeR tools.',
            audience: ['Citizens'],
            mainEntity: 'Agenzia delle entrate-Riscossione',
            summary:
                'The 2026 Budget Law introduced Definizione agevolata (tax settlement scheme) on 2000–2023 collection loads. Deadlines, instalments and eligibility must be verified strictly on AdE and AdeR portals.',
            steps: [
                'Open Agenzia delle Entrate’s “Definizione agevolata” page and AdeR’s “Rottamazione-quinquies” page (l. 199/2025): they cover debts entrusted from 1 January 2000 to 31 December 2023. Applications had to be filed by 30 April 2026.',
                'If you joined, check your payment summary (Comunicazione delle somme dovute). The single payment was due on 31 July 2026; with instalments (up to 54, over 9 years) the first three were due on 31 July, 30 September and 30 November 2026. From 2027 there are six due dates a year: 31 January, 31 March, 31 May, 31 July, 30 September and 30 November, with 3% annual interest and instalments of at least 100 euros.',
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
                    q: 'Can I still join?',
                    a: 'No: for the debts covered by Law 199/2025 the application was due by 30 April 2026; for debts of participating municipalities and regions by 15 December 2026. If you joined, you keep paying on the due dates of your plan.',
                },
                {
                    q: 'If I miss an instalment, do I lose the settlement?',
                    a: 'You lose the benefits if you miss two instalments, even non-consecutive, or the last instalment of the plan (or the only one, if you chose a single payment).',
                },
                {
                    q: 'How much of the debt is reduced?',
                    a: 'AdE explains that taxpayers pay principal and notification/enforcement fees. Penalties and default interest reductions follow the statute—read the exact wording on the official summary sheet.',
                },
                {
                    q: 'Which debts are covered?',
                    a: 'According to Agenzia delle Entrate, the scheme covers, among others, declared but unpaid taxes found through automated and formal checks, INPS contributions not arising from an assessment, and road-traffic fines imposed by Prefectures. Debts from earlier settlement schemes that lapsed may also be included; debts still in good standing under Rottamazione-quater on 30 September 2025 are excluded.',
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
                {
                    title: 'Rottamazione-quinquies FAQ: due dates, forfeiture and tolerance (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: '2027 due dates and forfeiture conditions',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: Under D.Lgs. 110/2024, ordinary simple-request instalment plans for debts up to €120,000 grant up to 84 monthly instalments for requests filed in 2025–2026 (rising to 96 instalments in 2027–2028 and 108 from 2029 onward), whereas Rottamazione-quinquies removes penalties and default interest, but the plan lapses if two instalments (even non-consecutive) or the last instalment are missed or underpaid.',
        },
        'rottamazione-quater-sesta-rata-tolleranza': {
            id: 'rottamazione-quater-sesta-rata-tolleranza',
            title: 'Rottamazione After 30 November: Grace Days and Next Instalments',
            seoTitle: 'Rottamazione: Grace Period and 2027 Instalment Dates',
            seoDescription:
                'What happens after the 30 November 2026 Rottamazione instalments: the 7 December grace deadline, forfeiture rules and the 2027 due dates for each plan.',
            audience: ['Citizens', 'Workers'],
            mainEntity: 'Agenzia delle entrate-Riscossione',
            summary:
                '30 November 2026 was the due date for Quater (instalment 14), readmitted plans (6) and Quinquies (3). Grace days ended on 7 December: here is what happens now and the next instalments.',
            steps: [
                'Check which plan you are paying: Rottamazione-quater (l. 197/2022, up to 18 instalments), readmitted plans (L. 15/2025) or Rottamazione-quinquies (L. 199/2025).',
                'Quater and readmitted plans: the 30 November instalment, with the 5 grace days, had to be paid by Monday 7 December 2026. Check in your reserved area that it shows as recorded.',
                'Quinquies: if you missed a single instalment other than the last one you do not lose the plan, but your next payment covers the missed one first. Catch up as soon as you can.',
                'Note the next dates: Quinquies on 31 January 2027 (a Sunday, so Monday 1 February) and 31 March 2027; Quater and readmitted plans on 28 February 2027, with grace until 8 March.',
                'Download the pagoPA slip for the instalment from the reserved area of agenziaentrateriscossione.gov.it or from the public area (with an ID document), pay and keep the receipt with the IUV code.',
                'Debts of participating municipalities and regions: applications closed on 15 December 2026. AdeR sends the outcome by 28 February 2027 and the first payment is due on 31 March 2027.',
            ],
            commonErrors: [
                'Thinking the grace days apply to every Quinquies instalment: they only apply to a single payment and to the last instalment',
                'Making only a partial payment (statute requires paying the full instalment)',
                'Paying by generic bank transfer instead of using the pagoPA notice code for the instalment',
            ],
            dontDo: [
                'Do not open email or SMS links promising extra discounts on tax settlement plans',
            ],
            checklist: [
                'November payment checked in the reserved area',
                'Next instalment in your diary (31 January or 28 February 2027)',
                'Receipt with IUV code saved',
            ],
            faqs: [
                {
                    q: 'I paid after 7 December: what happens?',
                    a: 'For Quater and readmitted plans, paying after the 5 grace days means losing the plan: sums already paid count as an advance and enforcement restarts on the remaining debt with penalties and interest. Quinquies lapses with two unpaid instalments, even non-consecutive, or if the last one is not paid.',
                },
                {
                    q: 'Can I pay by SDD direct debit?',
                    a: 'Yes, provided you activate bank direct debit on the AdER website at least 30 days before the due date.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Clarifications on the 30 November deadline for quinquies, quater and readmitted plans',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Calendar of tax-settlement due dates',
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
                    usedFor: 'November instalments and grace days',
                },
                {
                    title: 'Rottamazione-quater — Deadlines and Grace Days (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: 'Rules for Quater and readmitted plans',
                },
                {
                    title: 'Rottamazione-quinquies FAQ: due dates, forfeiture and tolerance (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: '2027 due dates and forfeiture conditions',
                },
                {
                    title: 'FiscoOggi — 30 November Deadline for Quinquies, Quater and Readmitted Plans (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: '30 November deadline',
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
                'For amounts up to 120 thousand euro (limit including instalment plans already under way) use “Rateizza adesso” with SPID/CIE/CNS, including via the Equiclick app. Alternatively, send form RS by PEC or hand it in at a desk.',
                'Select the documents that can be paid in instalments (AdeR publishes the list of bodies and taxes that cannot be split into instalments), check the plan simulation (up to 84 ordinary instalments, 96 from 2027 and 108 from 2029), choose constant instalments or instalments that increase year by year, and activate the plan.',
                'For amounts over €120,000 documentation is always required: form RDF (individuals and simplified sole traders) or RDG (other entities), up to 120 instalments. The difficulty is documented with the ISEE for individuals and simplified sole traders, and with the liquidity index or Alfa index for other applicants.',
                'Download the acceptance notice with the plan and the pagoPA slips, then pay the instalments: forfeiture is triggered only by non-payment of 8 instalments, even non-consecutive.',
            ],
            commonErrors: [
                'Splitting into instalments a debt you do not recognise without first requesting sgravio or suspension',
                'Reaching 8 unpaid instalments: this means definitive forfeiture of the benefit of the term after the 8th missed payment; the remaining debt becomes collectible in full in a single payment and, for requests filed from 16 July 2022, it can no longer be split into instalments',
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
                {
                    q: 'What happens to administrative freezes and garnishments after I apply?',
                    a: 'From the moment you file the request, as long as you keep up with the instalments, AdeR does not register new administrative freezes (fermi) or mortgages and does not start new enforcement proceedings. Paying the first instalment extinguishes enforcement proceedings already under way, unless they are at an advanced stage (for example, an auction already held with a successful outcome or garnished credits already assigned).',
                },
                {
                    q: 'Can I extend the plan or close it early?',
                    a: 'If your economic situation worsens and the plan has not lapsed, you can request an extension by documenting the worsening. At any time you can also pay off the remaining debt in a single payment, without penalties.',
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
                {
                    title: 'Instalment plans (in Italian)',
                    organization: 'Agenzia delle entrate-Riscossione',
                    usedFor: 'Lapse, debts that cannot be paid in instalments and effects of the request',
                },
            ],
        },
    },
}
