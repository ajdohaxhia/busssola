export const EN_COMPARISONS_HUB = {
    badge: 'Comparisons & Decision Tables',
    title: 'Clear Comparisons for Stress-Free Decisions',
    description:
        'Side-by-side comparisons of Italian digital identities and public-service tools: plain tables, concrete pros and cons, no obscure jargon and a practical verdict on what to choose.',
    courtesyNotice:
        'This is a courtesy translation. Official Italian sources prevail.',
    verdictPrefix: 'Practical verdict: ',
    updatedLabel: 'Analysis checked against official sources',
    readCta: 'Read full comparison',
    cards: [
        {
            slug: 'spid-cie-it-wallet',
            title: 'SPID vs CIE vs IT-Wallet: Which Digital Identity Should You Choose?',
            category: 'Identity & Documents',
            tag: 'Most Requested',
            summary:
                'Detailed comparison table between SPID (private accredited Identity Providers), Italy’s Electronic Identity Card (CIE 3.0) and IT-Wallet on App IO: costs, security levels (LoA 1, 2, 3), hardware requirements and use abroad.',
            verdict:
                'If you hold a CIE and an NFC smartphone, activate CieID at Levels 2 and 3 right away: it is State-issued, free to use digitally and valid long term. Keep a free SPID as a backup if your phone lacks NFC.',
            href: '/confronti/spid-cie-it-wallet/',
        },
        {
            slug: 'truffe-come-riconoscerle',
            title: 'Scams & Phishing: Channel-by-Channel Detection Matrix',
            category: 'Safety & Scams',
            tag: 'Active Alert',
            summary:
                'Comparative matrix to spot fraud attempts straight away: fake bank and courier SMS messages (smishing), emails with malicious attachments (phishing), calls from bogus security officers (vishing) and tampered QR codes (quishing).',
            verdict:
                'No bank, public body or police force will ever ask you by phone or SMS to move funds to a “safe account” or read out single-use OTP codes.',
            href: '/confronti/truffe-come-riconoscerle/',
        },
        {
            slug: 'modello-730-vs-redditi',
            title: 'Modello 730 vs Modello Redditi Persone Fisiche (Individual Tax Return)',
            category: 'Taxes & Revenue',
            tag: 'Tax Filing',
            summary:
                'Practical comparison between Modello 730 (ordinary or without withholding agent) and Modello Redditi PF: who qualifies, refund payout timelines (July payslip vs bank transfer after 18 months) and special schedules for foreign investments or cryptoassets.',
            verdict:
                'Always choose Modello 730 if you are an employee or pensioner: you receive tax refunds directly via your pay packet or pension within weeks.',
            href: '/moduli/modulo-25-fisco-cittadini',
        },
        {
            slug: 'fondo-pensione-vs-etf',
            title: 'Pension Fund vs ETFs and Deposit Accounts for the Long Term',
            category: 'Pensions & Savings',
            tag: 'Personal Finance',
            summary:
                'Pros and cons of supplementary pensions (IRPEF deduction of up to €5,300 a year from 2026, employer contribution, final tax rate of 9-15%) and independent investment in equity or bond ETFs (maximum flexibility, 26% tax).',
            verdict:
                'A negotiated pension fund lets you receive the employer contribution and the IRPEF deduction, which counts for more on middle and higher incomes; ETFs keep money available before retirement. Educational content, not personalised financial advice.',
            href: '/moduli/modulo-27-pensioni-previdenza',
        },
        {
            slug: 'forfettario-vs-ordinario',
            title: 'Partita IVA: Regime Forfetario vs Simplified Ordinary Tax Regime',
            category: 'Work & Partita IVA',
            tag: 'Tax Guide',
            summary:
                'What changes for self-employed workers in Italy: flat substitute tax at 5% (first 5 years) or 15% up to €85,000 turnover, VAT and cross-border reporting exemptions, compared against simplified ordinary accounting with itemised business-expense deductions.',
            verdict:
                'Regime Forfetario is almost always stronger for freelancers with low documented overheads (consultants, developers, creatives). If real business costs exceed your ATECO profitability allowance, check the ordinary regime with an accountant.',
            href: '/moduli/modulo-29-partita-iva-forfettario',
        },
    ],
    methodologyHeading: 'How we build our comparisons',
    methodologyBody:
        'All technical specifications, fee thresholds, costs and security levels come directly from primary Italian and EU legislation (the Digital Administration Code, EU eIDAS Regulation and ministerial guidance). We do not accept sponsorships or commercial partnerships to influence verdicts.',
    methodLinkLabel: 'Read our editorial method ↗',
    sourcesLinkLabel: 'Official Italian sources list ↗',
}

export const EN_SPID_CIE_WALLET = {
    seoTitle: 'SPID vs CIE vs IT-Wallet: costs and differences',
    seoDescription:
        'Independent comparison between SPID, Italy’s Electronic Identity Card (CIE 3.0) and IT-Wallet on App IO: fees, security levels 1–2–3, NFC chip, digital driving licence and validity.',
    keywords: [
        'spid vs cie',
        'difference between spid and cie',
        'it-wallet italy how it works',
        'cie without nfc',
        'cie level 2 and 3',
        'digital driving licence italy app io',
    ],
    breadcrumbAll: 'All comparisons',
    breadcrumbCurrent: 'SPID vs CIE vs IT-Wallet',
    badge: 'Official Comparative Guide',
    title: 'SPID vs CIE vs IT-Wallet: Which Digital Identity Is Best to Use?',
    description:
        'Independent side-by-side analysis to decide which tool to activate for logging in to Italian public services (INPS, Agenzia delle Entrate, Electronic Health Record) and showing documents with legal validity on your smartphone.',
    verdictTitle: 'Summary verdict: the best combination',
    verdictBodyPrefix: 'Activate your ',
    verdictBodyBold1: 'CIE with Levels 2 and 3',
    verdictBodyMid1: ' in the CieID app straight away: it is State-backed, free to use and does not renew every two years. Keep a ',
    verdictBodyBold2: 'free SPID',
    verdictBodyEnd: ' as a backup if you ever need to log in from a work computer without a smart-card reader.',
    verdictCta: 'CIE & ID guides',
    tableTitle: 'Full comparison table',
    updatedBadge: 'Data reviewed December 2026',
    courtesyNotice:
        'This is a courtesy translation. The official Italian sources prevail. Legal disclaimer: Busssola is an independent civic guide and does not replace official Italian Public Administration desks or professional legal advice.',
    newcomersNote:
        'For newcomers to Italy: Non-EU residents cannot obtain SPID using only a Permesso di soggiorno—you normally register municipal residence (residenza) at your Comune first, apply for an Italian CIE, and can then either log in directly with CieID or use your CIE to register a SPID. Note also that since recent provider pricing updates, PosteID charges a €6/year renewal fee from the second year (with limited exemptions such as over-75s, minors and AIRE residents), whereas providers such as SielteID or Lepida remain free for ordinary personal use.',
    columns: {
        feature: 'Feature',
        spid: 'SPID',
        cie: 'CIE 3.0 (CieID)',
        wallet: 'IT-Wallet (App IO)',
    },
    rows: [
        {
            feature: 'Issuer and operator',
            spid: 'Accredited private or public Identity Providers (Poste, Aruba, InfoCert, Sielte, Namirial…)',
            cie: 'Ministry of the Interior and Istituto Poligrafico e Zecca dello Stato (IPZS)',
            wallet: 'Department for Digital Transformation via App IO (PagoPA S.p.A.)',
        },
        {
            feature: 'Cost to the user',
            spid: 'Some remain free with online verification; many providers now charge €10–15 for verification or SMS fees',
            cie: 'Fixed municipal issuance fee (~€22.21 for the physical card, valid 10 years). Zero charge for digital login',
            wallet: 'Free: activating it requires a CIE, which has a municipal issuance fee',
        },
        {
            feature: 'Maximum security level (eIDAS)',
            spid: 'Level 2 (username + password + OTP code from mobile app or SMS)',
            cie: 'Level 3 (maximum security via cryptographic NFC microchip) + Level 2 with username/password',
            wallet: 'Activated with your CIE. A “Log in with IT-Wallet” button for websites will appear as organisations join',
        },
        {
            feature: 'Hardware requirements',
            spid: 'Any smartphone, tablet or computer with an internet browser',
            cie: 'Smartphone with NFC chip for Level 3. Any smartphone running the CieID app suffices for Levels 1 and 2',
            wallet: 'NFC smartphone with the IO app, plus your Electronic Identity Card (CIE)',
        },
        {
            feature: 'Supported digital documents',
            spid: 'None: strictly for login and authentication only',
            cie: 'Acts as a physical EU travel ID card and supports Advanced Electronic Signature (FEA)',
            wallet: 'Driving licence, Tessera Sanitaria / EHIC, European Disability Card, residence certificate and education records, valid in Italy',
        },
        {
            feature: 'Future outlook & EU alignment',
            spid: 'Set to integrate gradually alongside or transition into the national digital wallet ecosystem',
            cie: 'Core State-backed foundation of Italian digital identity for the coming decades',
            wallet: 'Aligned with the European Digital Identity Wallet (EUDI Wallet) regulation',
        },
    ],
    stepsTitle: 'Three recommended steps from Busssola',
    steps: [
        {
            number: '1',
            title: 'Activate CIE Levels 1 and 2',
            body: 'Go to cartaidentita.interno.gov.it and set up credentials with your email and mobile number. This lets you log in to Italian public portals without tapping the card physically on your phone or needing NFC.',
        },
        {
            number: '2',
            title: 'Download and enable App IO',
            body: 'Log in to App IO using your CIE and, in the “Portafoglio” (Wallet) section, activate IT-Wallet with your CIE. You can add your driving licence, Tessera Sanitaria, Disability Card, residence certificate and education records.',
        },
        {
            number: '3',
            title: 'Keep a free backup SPID',
            body: 'If you already hold an active SPID account (for example with PosteID or SielteID), keep it active. It remains helpful in an emergency or when logging in from someone else’s computer.',
        },
    ],
    faqsTitle: 'Frequently Asked Questions on SPID & CIE',
    faqs: [
        {
            question: 'Can I use my CIE even if my smartphone has no NFC chip?',
            answer: 'Yes. The Ministry of the Interior introduced security Levels 1 and 2 for CIE. By registering a password and mobile phone number on the official portal (cartaidentita.interno.gov.it), you can log in to INPS, Agenzia delle Entrate and your health record using a username, password and OTP SMS/push code—just like SPID, without tapping the card against your phone.',
        },
        {
            question: 'Since when has IT-Wallet been available?',
            answer: 'The public IT-Wallet in the IO app opened gradually from 23 November 2026 and has been available to all citizens and residents since 4 December 2026. You need an NFC smartphone and your CIE to activate it (you can also sign in with SPID, but you still need the CIE). Activation is voluntary. The earlier “Documents on IO” feature (2024) stays available until July 2027.',
        },
        {
            question: 'Will SPID be shut down now that IT-Wallet has launched?',
            answer: 'No, there is no sudden shutdown. SPID continues operating as normal to provide a smooth transition for the millions of users who rely on it daily. Over the medium to long term, Italy’s ecosystem is converging toward the EU EUDI Wallet framework with CIE as the State anchor credential.',
        },
        {
            question: 'Do documents inside IT-Wallet (driving licence, health card) carry full legal force?',
            answer: 'Yes, in Italy: digital documents can be used instead of the physical ones in the same situations, and the driving licence also works as an identity document. Whoever checks them uses the public app “Valida Documenti”. Abroad, carry the physical documents.',
        },
        {
            question: 'What happens if I lose the PIN or PUK code of my Electronic Identity Card (CIE)?',
            answer: 'If your email address and mobile number were linked at request time or you kept the paper half-codes delivered with your card, you can recover your PUK via the CieID app or visit your Comune’s municipal Anagrafe office.',
        },
    ],
    sourcesLabel: 'Verified sources: AgID (Agency for Digital Italy), Official CIE Portal (Ministry of the Interior) and Department for Digital Transformation.',
    sourceCieLabel: 'CIE Portal (in Italian) ↗',
    sourceSpidLabel: 'SPID Portal (in Italian) ↗',
    sourceWalletLabel: 'IT-Wallet announcement (in Italian) ↗',
}

export const EN_SCAMS_COMPARISON = {
    seoTitle: 'Scams & phishing: how to spot them and protect yourself',
    seoDescription:
        'How to recognise scam SMS texts (smishing), fake bank security calls (vishing), malicious emails, ClickFix prompts and fake QR codes right away, plus what to do.',
    keywords: [
        'how to recognise scam SMS Italy',
        'fake bank security call Italy',
        'parcel customs fee SMS scam',
        'INPS Agenzia delle Entrate phishing',
        'WhatsApp hi mum lost phone scam',
        'what to do after clicking scam link',
        'SMS sender spoofing Italy',
    ],
    breadcrumbAll: 'All comparisons',
    breadcrumbCurrent: 'Scams & Phishing Matrix',
    badge: 'Fraud Alert & Prevention',
    title: 'Online Scams: How to Spot Them Immediately, Channel by Channel',
    description:
        'Digital self-defence matrix: how to detect spoofed bank SMS texts, calls from fake fraud-prevention officers, lure emails, deceptive WhatsApp messages and fake QR codes right away.',
    courtesyNotice:
        'This is a courtesy translation. The official Italian sources prevail. Legal disclaimer: Busssola is an independent civic guide and does not replace official Italian Public Administration desks or professional legal advice.',
    newcomersNote:
        'For newcomers to Italy: Italian banks never ask you to transfer funds to a “technical safe account” or read out OTP (single-use verification code) strings by phone, even if the caller ID matches your bank’s real branch number. If money has been stolen, block your card immediately, keep screenshots of every message and report the incident to the Polizia Postale (Italy’s Cybercrime Police) via Commissariato di PS Online.',
    sosTitle: 'Have you just clicked a link or shared a code?',
    sosBody:
        'Do not waste time: call your bank’s card-blocking number (printed on the back of your card), change your passwords from the official website and check our digital first-aid protocol right away.',
    sosCta: 'Open SOS Emergency Centre',
    matrixTitle: 'Channel matrix: how it works, red flags and what NEVER to do',
    howItWorksLabel: 'How the trap works:',
    redFlagsLabel: 'Immediate warning signs (Red Flags):',
    goldenRuleLabel: 'Golden rule: ',
    channels: [
        {
            id: 'smishing',
            name: 'SMS (Smishing) and Sender ID Spoofing',
            icon: 'MessageSquare' as const,
            color: 'text-amber-500',
            howItWorks:
                'The scam text appears inside the exact same SMS thread as genuine messages from your real bank, Poste Italiane or a courier. It claims access to your account is blocked or a parcel is held pending customs charges.',
            redFlags: [
                'A shortened link or suspicious domain (e.g. bit.ly, banca-sicura24.com, poste-aggiornamento.it)',
                'Dramatic urgency: “You have 15 minutes to unlock your account before it is deleted”',
                'A request to enter passwords, PINs or your card number on a web page',
            ],
            whatNeverToDo: 'Never click the link. Your bank will never ask you to click an SMS link to reactivate your login credentials.',
        },
        {
            id: 'vishing',
            name: 'Fake Bank Calls (Vishing / Caller ID Spoofing)',
            icon: 'PhoneCall' as const,
            color: 'text-red-500',
            howItWorks:
                'You receive a call from someone claiming to be from “anti-fraud security”. Your phone screen displays your bank’s genuine phone number (via caller-ID spoofing). They claim an unauthorised international bank transfer is underway.',
            redFlags: [
                'They ask you to read aloud or type an OTP code received on your phone',
                'They instruct you to move your savings urgently to a “safe technical account” or “guarantee fund”',
                'They tell you not to visit a branch and not to hang up because “branch staff may be involved”',
            ],
            whatNeverToDo: 'Hang up immediately. Transitory “safe accounts” DO NOT exist. A bank never needs you to transfer funds to stop an attack.',
        },
        {
            id: 'phishing',
            name: 'Fake Tax Refund or Court Notice Emails (Phishing)',
            icon: 'Mail' as const,
            color: 'text-blue-500',
            howItWorks:
                'Emails carrying forged logos of INPS, Agenzia delle Entrate or Polizia di Stato. They claim you are owed a tax refund or are under investigation, urging you to open an attached receipt.',
            redFlags: [
                'The sender’s true email address (visible when expanding header details) does not end in .gov.it or the official domain',
                'Attachments with dangerous extensions (.zip, .exe, .rar or fake PDFs with a double extension like fattura.pdf.exe)',
                'Absence of your codice fiscale (Italian tax code) or specific name inside the email body (generic “Dear taxpayer”)',
            ],
            whatNeverToDo: 'Never download or open the attachment. Delete the email and mark it as phishing in your email client.',
        },
        {
            id: 'whatsapp',
            name: 'WhatsApp “Child Who Lost Their Phone” Scam',
            icon: 'MessageSquare' as const,
            color: 'text-emerald-500',
            howItWorks:
                'A message arrives from an unknown number: “Hi Mum/Dad, I dropped my phone in the toilet, this is my temporary number. I urgently need €750 to pay an overdue bill before my account is blocked”.',
            redFlags: [
                'Immediate money demand via instant bank transfer, PostePay top-up or prepaid card',
                'Repeated excuses avoiding a voice or video call (“my microphone is broken”)',
                'Affectionate yet insistent tone meant to trigger parental panic',
            ],
            whatNeverToDo: 'Do not send a single cent. Call your child’s regular phone number or another family member immediately.',
        },
        {
            id: 'quishing',
            name: 'Fake QR Codes (Quishing)',
            icon: 'QrCode' as const,
            color: 'text-purple-500',
            howItWorks:
                'Counterfeit stickers pasted over real QR codes on EV charging stations, parking meters or café and restaurant menus. Scanning the code redirects you to a fraudulent payment portal.',
            redFlags: [
                'A sticker visibly layered on top, peeling slightly or misaligned with the original sign',
                'The web address preview shown by your phone camera before opening does not match the official operator',
                'A sudden prompt to install an external app or configuration profile',
            ],
            whatNeverToDo: 'Never enter payment details if the destination link does not belong to the official service provider.',
        },
        {
            id: 'cie-pec',
            name: 'Interactive CIE / SPID Phishing, InfoCamere & Fake Tax PECs',
            icon: 'KeyRound' as const,
            color: 'text-orange-500',
            howItWorks:
                'Sites on compromised domains mimic a CIE Level 2 login with Ministry of the Interior and Agenzia delle Entrate logos asking for your CIE number, tax code and password (harvested live via Telegram), or bogus InfoCamere portals disabling SPID/CIE and fake PEC messages about IRAP tax refunds.',
            redFlags: [
                'The address bar URL for CIE login is not `entrata.cie.interno.gov.it` or the genuine Chamber of Commerce domain',
                'SPID, CIE and CNS buttons on a portal are disabled/decorative, leaving only username and password active',
                'Tax PEC messages sent from lookalike domains instead of `@pec.agenziariscossione.gov.it` or official `agenziaentrate.gov.it` addresses',
            ],
            whatNeverToDo: 'Never enter your CIE number, password or business credentials after reaching a page from a link or an unexpected PEC.',
        },
        {
            id: 'clickfix',
            name: '“ClickFix” Technique (Fake CAPTCHAs) & Fake IO App APKs (Mirax)',
            icon: 'Terminal' as const,
            color: 'text-rose-500',
            howItWorks:
                'Compromised sites (including school portals) display a bogus Cloudflare check popup (“To better prove you are not a robot”) asking you to press Windows+X, open PowerShell and paste a command (`CTRL+V`), or fake tax portals offer an Android `.apk` disguised as an App IO update.',
            redFlags: [
                'A “Not a robot” / CAPTCHA check asks you to open PowerShell, Terminal or Run (Win+R) and paste commands',
                'A website offers direct download of an `.apk` package to update App IO, banking apps or Poste outside official app stores',
                'A follow-up request to grant Android “Accessibility” permissions to a newly sideloaded browser app',
            ],
            whatNeverToDo: 'A genuine CAPTCHA never asks you to run terminal commands; App IO and banking apps update only via Google Play Store and the Apple App Store.',
        },
    ],
    goldenRulesTitle: 'The 4 foolproof principles of defence',
    goldenRules: [
        {
            title: '1. Nobody asks for your OTP aloud',
            body: 'An OTP (One-Time Password) exists strictly to confirm an action YOU are carrying out. Anyone asking for it by phone or text message is a scammer, without exception.',
        },
        {
            title: '2. Transitory safe accounts do not exist',
            body: 'If a supposed anti-fraud officer tells you to move money to another IBAN to protect it, they are trying to get you to empty your account voluntarily so automated blocks cannot stop it.',
        },
        {
            title: '3. Hang up and call back yourself',
            body: 'Never trust the phone number shown on your handset display: it can be spoofed. Always hang up and dial your branch or official customer-service number manually.',
        },
        {
            title: '4. Never log in via links sent to you',
            body: 'If you receive an alert mentioning INPS, Agenzia delle Entrate, Poste or your bank, open the official app or type the web address yourself (e.g. www.inps.it). Never click links inside text messages.',
        },
    ],
    faqsTitle: 'Frequently Asked Questions on Scams and Refunds',
    faqs: [
        {
            question: 'How can a scam text appear inside the same SMS thread as real messages from my bank?',
            answer:
                'Traditional SMS protocols (SS7) allow the “Sender ID” field to be set to an alphanumeric string without cryptographic verification. Scammers use overseas messaging platforms to send texts displaying your bank’s exact name (for instance “Intesa”, “UniCredit”, “PosteInfo”). Your smartphone groups all messages carrying that sender label into the same legitimate thread.',
        },
        {
            question: 'What should I do in the first 10 minutes if I entered my card details on a scam site?',
            answer:
                '1) Block your payment card immediately by calling your bank’s 24/7 toll-free card-blocking number or directly inside your banking app. 2) If you shared online-banking login details, change your password right away from a clean device. 3) Take screenshots of the scam website, the message and any suspicious transaction. 4) File a formal police report with the Polizia Postale or the Carabinieri.',
        },
        {
            question: 'If a fake bank officer tricked me into authorising a transfer, must the bank refund me?',
            answer:
                'Decisions by the Arbitro Bancario Finanziario (ABF — Italy’s out-of-court banking ombudsman) and courts hold banks responsible where they fail to deploy strong systems against phone spoofing and anomalous transfers. Unless the bank proves gross negligence by the customer, the victim may be entitled to a full or partial refund.',
        },
        {
            question: 'I saw a Cloudflare check asking to open PowerShell (ClickFix) or an .apk App IO update: what are they?',
            answer:
                'These attacks were flagged by CERT-AgID and Agenzia delle Entrate in November 2026: “ClickFix” uses a fake CAPTCHA to make you run malicious commands on a PC installing trojans (such as Olympic RAT), while fake tax portals serve infected Android .apk files (such as Mirax) disguised as App IO updates. Close the page immediately and do not run or install anything.',
        },
        {
            question: 'How can I verify whether a CIE login screen or an Agenzia delle Entrate PEC is genuine?',
            answer:
                'CIE Level 2 login takes place exclusively on `entrata.cie.interno.gov.it` (paired with the official CieID app), while Agenzia delle Entrate operates on `agenziaentrate.gov.it` and never asks for card numbers or CVV codes to issue refunds. Official PEC messages from the tax-collection agency (Agenzia delle Entrate-Riscossione) come only from `@pec.agenziariscossione.gov.it`.',
        },
    ],
    supportLabel: 'For reports and formal complaints: Commissariato di P.S. Online (Polizia Postale) and CERT-AgID.',
    supportPoliziaLabel: 'Polizia Postale Online (in Italian) ↗',
    supportCertAgidLabel: 'CERT-AgID (in Italian) ↗',
    supportAdeLabel: 'AdE Phishing Hub (in Italian) ↗',
    supportModuleCta: 'Full scams & phishing guide ↗',
}
