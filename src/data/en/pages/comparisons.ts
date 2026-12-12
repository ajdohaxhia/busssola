export const EN_COMPARISONS_HUB = {
    badge: 'Comparisons & Decision Tables',
    title: 'Clear Comparisons for Stress-Free Decisions',
    description:
        'Side-by-side comparisons of Italian digital identities and public-service tools: plain tables, concrete pros and cons, no obscure jargon and a practical verdict on what to choose.',
    courtesyNotice:
        'This is a courtesy translation. Official Italian sources prevail. Currently only the digital-identity comparison below is published in English; remaining Italian comparisons remain accessible on the Italian page (IT).',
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
    updatedBadge: 'Data reviewed November 2026',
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
            wallet: 'Completely free (built inside App IO)',
        },
        {
            feature: 'Maximum security level (eIDAS)',
            spid: 'Level 2 (username + password + OTP code from mobile app or SMS)',
            cie: 'Level 3 (maximum security via cryptographic NFC microchip) + Level 2 with username/password',
            wallet: 'Level 3 (hardware cryptography inside your smartphone secure enclave with biometrics)',
        },
        {
            feature: 'Hardware requirements',
            spid: 'Any smartphone, tablet or computer with an internet browser',
            cie: 'Smartphone with NFC chip for Level 3. Any smartphone running the CieID app suffices for Levels 1 and 2',
            wallet: 'Recent iOS or Android smartphone supporting biometrics (Face ID or fingerprint)',
        },
        {
            feature: 'Supported digital documents',
            spid: 'None: strictly for login and authentication only',
            cie: 'Acts as a physical EU travel ID card and supports Advanced Electronic Signature (FEA)',
            wallet: 'Italian driving licence, Tessera Sanitaria / EHIC and European Disability Card on smartphone with legal force',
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
            body: 'Log in to App IO using your CIE. Inside the “Portafoglio” (Wallet) section you can enable IT-Wallet to add your driving licence, Tessera Sanitaria and Disability Card with legal validity.',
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
            question: 'Will SPID be shut down now that IT-Wallet has launched?',
            answer: 'No, there is no sudden shutdown. SPID continues operating as normal to provide a smooth transition for the millions of users who rely on it daily. Over the medium to long term, Italy’s ecosystem is converging toward the EU EUDI Wallet framework with CIE as the State anchor credential.',
        },
        {
            question: 'Do documents inside IT-Wallet (driving licence, health card) carry full legal force?',
            answer: 'Yes. The digital driving licence and Tessera Sanitaria displayed in App IO carry full legal validity during police roadside checks across Italy thanks to a dynamic anti-counterfeit QR code generated in real time by the app.',
        },
        {
            question: 'What happens if I lose the PIN or PUK code of my Electronic Identity Card (CIE)?',
            answer: 'If your email address and mobile number were linked at request time or you kept the paper half-codes delivered with your card, you can recover your PUK via the CieID app or visit your Comune’s municipal Anagrafe office.',
        },
    ],
    sourcesLabel: 'Verified sources: AgID (Agency for Digital Italy), Official CIE Portal (Ministry of the Interior) and Department for Digital Transformation.',
    sourceCieLabel: 'CIE Portal (in Italian) ↗',
    sourceSpidLabel: 'SPID Portal (in Italian) ↗',
}
