import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_03: EnglishModuleTranslation = {
    id: 'modulo-03-truffe-phishing',
    title: 'Scams and Phishing',
    subtitle: 'Spot phishing, fake pagoPA notices, quishing QR codes, malicious APKs and ClickFix traps',
    description:
        'How to spot online scam attempts, protect your personal and banking data, verify official Italian public-administration domains and respond safely if you click a malicious link.',
    seoTitle: 'Scams & Phishing in Italy: How to Spot & Stop Fraud',
    seoDescription:
        'Practical English guides to recognising phishing emails, fake pagoPA payment notices, quishing QR codes, fake IO App .apk files, bogus tax PECs and ClickFix scams in Italy.',
    mainEntity: 'Polizia Postale / CERT-AgID / Agenzia delle Entrate',
    topProcedures: [
        'How to recognise phishing emails and SMS messages',
        'How to check whether a pagoPA payment notice is genuine',
        'Spot tampered quishing QR codes and fake parking or fine notices',
        'Protect yourself from fake App IO .apk files, fake tax PECs and CIE phishing',
    ],
    lessons: {
        'phishing-basics': {
            id: 'phishing-basics',
            title: 'How to Recognise Phishing',
            seoTitle: 'How to Recognise Phishing in Italy: Official Checks',
            seoDescription:
                'How to verify sender email addresses, inspect links before clicking and protect your Italian accounts from phishing messages.',
            audience: ['Adults', 'Minors', 'Prevention'],
            mainEntity: 'Polizia Postale',
            summary: 'Phishing is the most common technique used to steal passwords. Learn the warning signs so you do not fall for the trap.',
            estimatedCosts: 'Free',
            timeToComplete: '2 minutes to verify',
            prerequisites: ['Receiving an email or SMS'],
            whatToPrepare: ['No documents needed'],
            steps: [
                'Check the sender carefully: the email address must be the genuine official domain (for example @inps.it, not @inps-assistenza.com)',
                'Beware of messages creating panic or urgency (e.g. “Account blocked!”, “Pay now or lose everything”)',
                'Inspect links without clicking: hover your mouse over them to check the real destination web address',
                'Look out for poor grammar, awkward phrasing or low-resolution, pixelated logos',
                'Never enter a password after opening a link sent to you: always open your browser and type the official website address yourself',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To read updated Polizia Postale alerts on new active scams in Italy',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Trusting a message merely because it displays genuine-looking official logos',
                'Assuming an SMS text message is safer than an email, even when it appears in the same conversation as genuine messages from INPS or the Agenzia delle Entrate: the sender can be faked (spoofing)',
            ],
            dontDo: [
                'Never click links sent in messages to “unlock” an account',
                'Never download attachments from unknown or unexpected senders',
            ],
            ifYouHaveProblems: [
                'If you already clicked and entered details, change the service password right away and enable 2FA (two-factor authentication)',
            ],
            checklist: [
                'I checked the sender’s actual address',
                'I verified the real link URL',
                'I did not enter sensitive details',
            ],
            sources: [
                {
                    title: 'Polizia Postale — Alerts and News on Online Scams',
                    organization: 'Polizia Postale',
                    usedFor: 'Definition and safety guidance',
                },
            ],
            faqs: [
                {
                    q: '“How to Recognise Phishing”: how long does it take?',
                    a: 'Estimated time: 2 minutes to verify.',
                },
                {
                    q: '“How to Recognise Phishing”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to Recognise Phishing”: what is the most common mistake to avoid?',
                    a: 'Trusting a message because it has the right logos.',
                },
                {
                    q: '“How to Recognise Phishing”: what do I need to hand?',
                    a: 'No documents needed; an email or SMS you received.',
                },
            ],
            newcomersNote:
                'When living in Italy, check the sender domain closely: Italian ministries and tax authorities use .gov.it or institutional .it domains (such as inps.it or poste.it), never hyphens like @inps-assistenza.com. Alerts and reporting tools on Commissariato di PS Online are published by the Polizia Postale (Italy’s Cybercrime Police).',
        },
        'phishing-pagopa': {
            id: 'phishing-pagopa',
            title: 'How to Tell If a pagoPA Notice Is Genuine',
            seoTitle: 'Fake pagoPA Payment Notices: How to Verify Genuine Bills',
            seoDescription:
                'How to verify a genuine Italian pagoPA payment notice using the 18-digit IUV code and App IO, and avoid SMS or email scams.',
            audience: ['Adults', 'Prevention'],
            mainEntity: 'pagoPA S.p.A.',
            summary: 'More and more scammers send bogus pagoPA payment notices. Here is how to tell real notices from fake ones.',
            estimatedCosts: 'Free',
            timeToComplete: '2 minutes',
            prerequisites: ['Receiving a payment notice'],
            whatToPrepare: ['The paper or digital notice you received'],
            steps: [
                'Check that both the pagoPA logo and the creditor authority (Comune, INPS, tax agency, etc.) are present',
                'Verify the IUV code (Identificativo Univoco di Versamento — 18 digits): each notice must carry a unique code',
                'Check inside the official App IO: if the notice is genuine, it is often already loaded in your messages inbox',
                'Try scanning the QR code directly with App IO or your banking app: if the official system rejects or does not recognise it, the notice is fake',
                'Never pay through links received via SMS that direct you to generic card-payment websites',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To check whether a payment notice meets official pagoPA security standards',
                    beforeOpening: ['Keep the notice to hand'],
                },
            ],
            commonErrors: [
                'Paying straight away out of fear of penalties without verifying the issuing authority',
                'Entering bank-card details on websites other than your own bank or official pagoPA channels',
            ],
            dontDo: [
                'Do not trust notices demanding payment in cryptocurrency or via PostePay top-ups',
                'Do not pay fines announced by an SMS in the name of SEND: SEND never asks you to pay through a link in a text message. Check genuine notifications only in App IO or by logging in to notifichedigitali.it with SPID or CIE',
            ],
            ifYouHaveProblems: [
                'If you are unsure, contact the URP (Ufficio Relazioni con il Pubblico — public enquiries office) of the creditor authority named on the notice',
            ],
            checklist: [
                'Creditor authority logo present',
                '18-digit IUV code present',
                'QR code verified inside an official app',
            ],
            sources: [
                {
                    title: 'pagoPA Security',
                    organization: 'pagoPA S.p.A.',
                    usedFor: 'Fraud indicators',
                },
                {
                    title: 'SEND — Digital Notifications Service',
                    organization: 'PagoPA S.p.A.',
                    usedFor: 'How genuine notifications are received and read',
                },
            ],
            faqs: [
                {
                    q: '“How to Tell If a pagoPA Notice Is Genuine”: how long does it take?',
                    a: 'Estimated time: 2 minutes.',
                },
                {
                    q: '“How to Tell If a pagoPA Notice Is Genuine”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to Tell If a pagoPA Notice Is Genuine”: what is the most common mistake to avoid?',
                    a: 'Paying straight away out of fear of fines without verifying the authority.',
                },
                {
                    q: '“How to Tell If a pagoPA Notice Is Genuine”: what do I need to hand?',
                    a: 'The paper or digital notice you received; receiving a payment notice.',
                },
            ],
            newcomersNote:
                'Genuine pagoPA notices—used across Italy for municipal fees, traffic fines, university tuition and healthcare tickets—can always be paid directly inside your banking app, App IO or at a Post Office / authorised tobacconist by entering the 18-digit IUV code, without clicking links inside SMS messages.',
        },
        'falsi-rilevatori-truffe-ia': {
            id: 'falsi-rilevatori-truffe-ia',
            title: 'Why Not to Trust Fake “AI Scam Checkers”',
            seoTitle: 'Fake AI Scam Checkers: Why Avoid Unofficial Scanners',
            seoDescription:
                'Why unofficial AI link scanners are unreliable and how to check Italian public domains and report phishing via Polizia Postale and CERT-AgID.',
            audience: ['Adults', 'Prevention', 'Residents'],
            mainEntity: 'Polizia Postale',
            summary: 'Websites claiming to “analyse scams using AI” are often unreliable or harvest private data. Here is the official way to check a suspicious message.',
            estimatedCosts: 'Free',
            timeToComplete: '1 minute',
            prerequisites: ['Receiving a suspicious message, email or SMS'],
            whatToPrepare: ['Web address (URL) or sender of the message to inspect'],
            steps: [
                'Do not paste private messages or screenshots containing sensitive details into supposed “online AI scanners”: many are unofficial sites that may store your data.',
                'Check the real domain name: Italian public administration sites use domains ending in .gov.it, .inps.it, .agenziaentrate.gov.it, .carabinieri.it or .poliziadistato.it. Anything with different endings (such as .cc, .top, .online or .info-inps) is a scam.',
                'Apply the direct-contact rule: neither banks nor Italian public bodies ever ask for passwords, banking PINs, SMS OTP codes (single-use verification codes) or transfer authorisations by message.',
                'Use only the official app downloaded from verified stores (Apple App Store or Google Play) or type the institution’s official website address manually.',
                'If you are still unsure or facing an extortion attempt, report it on the Polizia Postale’s official Commissariato di P.S. Online portal.',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To report a scam or fake institutional website to the Polizia Postale',
                    beforeOpening: ['Do not click links inside the scam message'],
                },
                {
                    useWhen: 'To check the official CERT-AgID bulletin on active malicious campaigns',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Believing that an algorithm or fake AI prompt can guarantee 100% that a link is safe',
                'Sending phone numbers, IBANs or codice fiscale (tax codes) to bots or unofficial online tools',
            ],
            dontDo: [
                'Never trust invented “security seals” displayed on third-party websites',
                'Do not reply to the scam SMS or WhatsApp message even to tell the scammers off (it confirms your number is active)',
            ],
            ifYouHaveProblems: [
                'If you already entered login details on a clone site, block your cards straight away and change passwords through official channels',
            ],
            checklist: [
                'I did not enter sensitive data on third-party websites',
                'I checked the official address directly in the browser',
                'I reported the phishing attempt to the Polizia Postale if needed',
            ],
            sources: [
                {
                    title: 'How to Protect Yourself from Phishing and Online Scams',
                    organization: 'Polizia Postale — Commissariato di P.S. Online',
                    usedFor: 'Official verification guidelines',
                },
            ],
            faqs: [
                {
                    q: '“Why Not to Trust Fake ‘AI Scam Checkers’”: how long does it take?',
                    a: 'Estimated time: 1 minute.',
                },
                {
                    q: '“Why Not to Trust Fake ‘AI Scam Checkers’”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“Why Not to Trust Fake ‘AI Scam Checkers’”: what is the most common mistake to avoid?',
                    a: 'Believing that an algorithm or fake AI prompt can certify 100% that a link is safe.',
                },
                {
                    q: '“Why Not to Trust Fake ‘AI Scam Checkers’”: what do I need to hand?',
                    a: 'Web address (URL) or sender of the message to inspect; receiving a suspicious message, email or SMS.',
                },
            ],
        },
        'quishing-qr-code-truffe': {
            id: 'quishing-qr-code-truffe',
            title: 'Quishing: Spotting Fake QR Codes on Parking Meters and Fines',
            seoTitle: 'Quishing in Italy: Spot Fake QR Codes on Parking Meters',
            seoDescription:
                'How quishing (QR-code phishing) works on Italian blue-line parking meters, EV chargers and windscreens, and how to pay safely.',
            audience: ['Residents', 'Workers'],
            mainEntity: 'Polizia Postale',
            summary: 'Quishing is phishing via QR codes. Learn how scammers tamper with municipal parking meters, EV charging points and postal notices to steal payment card details.',
            synthesis:
                'Quishing (QR phishing) uses counterfeit stickers placed over genuine QR codes on street parking meters, EV charging stations or fake parking fines left on windscreens. Scanning them takes you to cloned payment sites designed to steal card numbers.',
            whenToDo: 'Whenever you pay for blue-line (strisce blu) parking, use EV chargers or find a paper notice carrying a QR code.',
            scenario: 'You are parking your car and walk up to the parking meter to pay for strisce blu (blue-zone paid parking) by scanning the QR code on your smartphone.',
            whatToPrepare: [
                'Official app of your local parking or mobility operator (e.g. EasyPark, MooneyGo or municipal parking app)',
                'Vehicle registration number and parking zone code',
            ],
            doNow: [
                'Run a finger gently over the sign or sticker first to check it has not been tampered with before scanning',
                'Always read the full destination URL in the camera preview before tapping the link',
            ],
            steps: [
                'Check the QR code physically: run a finger across the surface to make sure no sticker has been pasted over the original sign',
                'Use your phone’s built-in Camera app only—never third-party QR scanner apps',
                'Before opening the web page, read the domain preview shown on your screen',
                'Check that the address belongs to the official service operator or an institutional domain (.gov.it)',
                'If you prefer, enter the bay or zone code manually inside the official parking app already installed on your phone',
                'If the page demands urgent card entry or unusual fees, close the browser page immediately',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To read the official Polizia Postale alert on quishing scams',
                    beforeOpening: ['Always inspect the destination web address'],
                },
                {
                    useWhen: 'To report fraud attempts and tampered QR codes online',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Assuming any QR code printed on a public street sign is genuine',
                'Confusing cloned PagoPA graphics with Italy’s genuine national payment portal',
            ],
            dontDo: [
                'Never enter CVC/CVV security codes or bank login details on web pages opened from street QR codes',
                'Never install APK files or device configuration profiles downloaded after scanning a street code',
            ],
            askHelpWhen: [
                'If you spot parking meters or public signs clearly tampered with using overlaid stickers',
                'If you scanned a suspicious QR code and entered your payment card details: block the card and check your statement, as these sites often set up recurring subscriptions or fraudulent charges from outside the EU',
            ],
            whoCanHelp: [
                'Your Comune’s Polizia Locale (municipal police, to report physical tampering)',
                'Polizia Postale e delle Comunicazioni (via commissariatodips.it)',
                'Your bank’s anti-fraud team (to block your card as a precaution)',
            ],
            checklist: [
                'I checked that the QR code is not a sticker pasted over the original plate',
                'I read the preview domain before opening the browser',
                'I did not enter bank card details on dubious websites',
                'I used the official parking app instead',
            ],
            sources: [
                {
                    title: 'Polizia Postale — Alerts on Quishing and Forged QR Codes',
                    organization: 'Polizia Postale',
                    usedFor: 'Fraud mechanics and protection guidelines',
                },
                {
                    title: 'CERT-AgID — Alert on the Quishing Threat',
                    organization: 'CERT-AgID',
                    usedFor: 'Safety advice',
                },
            ],
            faqs: [
                {
                    q: '“Quishing: Spotting Fake QR Codes on Parking Meters and Fines”: when do I need this?',
                    a: 'Whenever you pay for blue-line (strisce blu) parking, use EV chargers or find a paper notice carrying a QR code.',
                },
                {
                    q: '“Quishing: Spotting Fake QR Codes on Parking Meters and Fines”: what is the most common mistake to avoid?',
                    a: 'Assuming that a QR code printed on a public street sign is automatically genuine.',
                },
                {
                    q: '“Quishing: Spotting Fake QR Codes on Parking Meters and Fines”: who can I ask for help?',
                    a: 'You can contact your municipality’s Polizia Locale (to report tampering), the Polizia Postale e delle Comunicazioni (via commissariatodips.it) or your bank’s anti-fraud service (for preventive card blocking)—especially if you notice parking meters or signs visibly altered with stickers.',
                },
                {
                    q: '“Quishing: Spotting Fake QR Codes on Parking Meters and Fines”: what do I need to hand?',
                    a: 'The official parking or mobility operator app (e.g. EasyPark, MooneyGo or municipal app), your vehicle number plate and the parking zone code.',
                },
                {
                    q: 'I found a fine with a QR code on my windscreen: how do I pay it safely?',
                    a: 'Do not scan the QR code: type the notice’s IUV code yourself on your Comune’s website, in your banking app or in App IO. Fake fine notices also turn up in letterboxes, with fake Comune or Polizia Locale logos.',
                },
            ],
        },
        'malware-apk-falso-app-io-pec-truffa': {
            id: 'malware-apk-falso-app-io-pec-truffa',
            title: 'Fake IO App (.apk) and Fake Tax PECs: How to Stay Safe',
            seoTitle: 'Fake App IO .apk & Fake Tax PEC Scams in Italy',
            seoDescription:
                'How to spot fake App IO updates distributing Android Mirax malware and fraudulent PEC emails mimicking Agenzia delle Entrate and AdER.',
            audience: ['Residents', 'Workers'],
            mainEntity: 'CERT-AgID / Agenzia delle Entrate',
            summary: 'How to recognise bogus App IO updates installing Android banking trojans (Mirax) and fake IRAP refund or collection PECs flagged by CERT-AgID, Agenzia delle Entrate and AdER.',
            steps: [
                'Never download apps or `.apk` installer files from websites or links sent by text message: App IO installs and updates only from the Google Play Store or Apple App Store.',
                'Always check the address bar: genuine Agenzia delle Entrate and public-body portals end in `.gov.it` or `.italia.it` (watch out for lookalike domains or fake Google Play Protect badges painted on web pages).',
                'In tax-related PEC (certified email) messages, check the exact sender domain: AdER (Agenzia delle Entrate-Riscossione) sends exclusively from `@pec.agenziariscossione.gov.it`, whereas addresses such as `pec.dp2romarimborsiagenziaentrate.it` are scams.',
                'Never fill in or reply to forms asking for business or personal data in response to PEC emails promising “simulated IRAP tax refunds”.',
                'If you installed an unknown `.apk` file on Android, disconnect your phone immediately (flight mode), revoke Accessibility permissions for the suspicious app, uninstall it (or restore the phone to factory settings), change your banking passwords from another, clean device and contact your bank.',
            ],
            warningSigns: [
                'A PEC with a .zip attachment about invoices or payment reminders: electronic invoices arrive through the SDI (Italy’s e-invoicing exchange system) as .xml or .xml.p7m files, not as a .zip archive.',
                'A PEC “from the Public Prosecutor’s Office” or “from the Polizia Postale” asking a hotel or estate agency for its clients’ documents within a few hours and threatening criminal consequences: check by calling the office on the contact details published on its official website.',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To read CERT-AgID’s analysis of the Mirax malware and fake App IO update',
                    beforeOpening: [],
                },
                {
                    useWhen: 'To read the Agenzia delle Entrate warning on fake refund PECs',
                    beforeOpening: [],
                },
                {
                    useWhen: 'To check AdER’s official PEC domain',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Granting Android Accessibility permissions to an app downloaded outside Google Play Store',
                'Replying to a fraudulent PEC under the mistaken belief that “PEC” automatically guarantees sender identity',
            ],
            dontDo: [
                'Do not disable Android security settings to sideload `.apk` packages sent through browsers or messaging chats',
            ],
            ifYouHaveProblems: [
                'If you opened the attachment or the file downloaded from a suspicious PEC, disconnect the computer from the network, tell whoever manages your IT security, keep the original PEC and report it to CERT-AgID (malware@cert-agid.gov.it).',
            ],
            checklist: [
                'App IO updated only via the official app store',
                'PEC sender domain checked before opening attachments',
                'No .apk files downloaded from external sites',
            ],
            sources: [
                {
                    title: 'CERT-AgID — Mirax Malware via Fake AdE Domain and Fake IO App Update',
                    organization: 'CERT-AgID',
                    usedFor: 'Technical indicators of compromise',
                },
                {
                    title: 'Agenzia delle Entrate — Alert of 23 November 2026 on Fake Refund PECs',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Spotting fake tax PEC emails',
                },
                {
                    title: 'CERT-AGID — Fake Payment Reminders via PEC: HTML Attachments Spreading MintsLoader on Windows, 15 December 2026',
                    organization: 'AgID',
                    usedFor: 'New campaign of 14 December, how it works and countermeasures',
                },
                {
                    title: 'CERT-AgID — Fake Requests for Confidential Documents via PEC in the Name of the Rome Public Prosecutor’s Office',
                    organization: 'AgID',
                    usedFor: 'Campaign description and guidance',
                },
                {
                    title: 'MintsLoader Malware Alert via PEC',
                    organization: 'CERT-AGID',
                    usedFor: 'Identifying threats and PEC attack vectors',
                },
            ],
            faqs: [
                {
                    q: 'Can a PEC (certified email) be a phishing scam?',
                    a: 'Yes: scammers register lookalike PEC domains closely mimicking public offices. Always check the authority’s official domain (for example `@pec.agenziariscossione.gov.it` or consult agenziaentrate.gov.it) before replying or sending any documents.',
                },
                {
                    q: '“Fake IO App (.apk) and Fake Tax PECs: How to Stay Safe”: what is the most common mistake to avoid?',
                    a: 'Granting Android Accessibility permissions to an app downloaded outside the Play Store.',
                },
                {
                    q: '“Fake IO App (.apk) and Fake Tax PECs: How to Stay Safe”: what is the first step?',
                    a: 'Never download apps or `.apk` files from websites or links sent by message: App IO installs and updates only via Google Play Store or the Apple App Store.',
                },
                {
                    q: 'Is a PEC from a genuine mailbox always safe?',
                    a: 'No: scammers also use genuine but hacked PEC mailboxes, which get past spam filters. In December 2026 CERT-AgID reported fake payment reminders (e.g. “Avviso: fattura ancora in attesa di pagamento”, meaning “invoice still awaiting payment”) with a .zip attachment: inside is a page that, on Windows, downloads a JavaScript file: if you open it, it installs the MintsLoader malware. PEC guarantees sending and delivery, not that the attachment is safe: if in doubt, call the sender on a number you already know.',
                },
            ],
            newcomersNote:
                'PEC (Posta Elettronica Certificata — Italy’s legally binding certified email) proves delivery and timestamp, NOT that the sender is a government ministry. Anyone can buy a misleading PEC domain name—always check the exact address against agenziaentrate.gov.it or @pec.agenziariscossione.gov.it.',
        },
        'phishing-cie-clickfix-infocamere': {
            id: 'phishing-cie-clickfix-infocamere',
            title: 'CIE Phishing, Fake ClickFix CAPTCHAs & InfoCamere Clones',
            seoTitle: 'CIE Login Phishing, ClickFix & InfoCamere Scams in Italy',
            seoDescription:
                'How to verify genuine CIE Level 2 logins, refuse PowerShell ClickFix fake CAPTCHA prompts and spot cloned InfoCamere portals.',
            audience: ['Residents', 'Workers'],
            mainEntity: 'CERT-AgID / Agenzia delle Entrate',
            summary: 'How to protect yourself from fake CIE Level 2 logins impersonating Agenzia delle Entrate, fake Cloudflare CAPTCHAs (ClickFix) running PowerShell commands, and cloned InfoCamere portals.',
            steps: [
                'Always inspect the URL before entering CIE credentials: genuine CIE Level 2 login happens strictly on `entrata.cie.interno.gov.it`, never on pages opened from SMS or tax email links. A fake page can seem “live”: scammers run it in real time (including via Telegram), fake error messages and ask for extra checks by SMS, email or app, so do not enter any code if the domain is not the right one.',
                'If a portal promises an IRPEF tax refund and asks for your payment card number, expiry date and CVV code, close it immediately: genuine tax refunds are paid only to the IBAN saved in your reserved area or 730 return.',
                'Never run commands prompted by bogus Cloudflare CAPTCHA popups (“ClickFix”: press Windows+X, open PowerShell, press CTRL+V): no legitimate bot check ever asks you to open your system terminal, not even on websites that look trustworthy (it happened on a subdomain of an Italian school).',
                'On Chamber of Commerce portals (InfoCamere / Registro Imprese), watch out for pages where SPID, CIE and CNS buttons are broken or disabled, forcing you into username/password entry.',
                'Check PagoPA fines or INPS/SEND official notices only by opening App IO manually or going directly to `notifichedigitali.it`.',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To read Agenzia delle Entrate’s official alert on fake CIE logins',
                    beforeOpening: [],
                },
                {
                    useWhen: 'To learn about the ClickFix fake-CAPTCHA attack flagged by CERT-AgID',
                    beforeOpening: [],
                },
                {
                    useWhen: 'To check the weekly summary of the 129 malicious campaigns active in Italy',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Pasting a clipboard command into PowerShell assuming it is a genuine Cloudflare verification step',
                'Entering your CIE card number and password on compromised domains mimicking the Ministry of the Interior and Agenzia delle Entrate',
            ],
            dontDo: [
                'Never enter payment card numbers or CVV codes to claim alleged tax credits',
                'Never paste instructions copied from web pages into PowerShell, CMD or Terminal',
            ],
            ifYouHaveProblems: [
                'If you entered your card details on a fake IRPEF refund portal, block the card with your bank straight away and report the incident on commissariatodips.it.',
            ],
            checklist: [
                'Verified entrata.cie.interno.gov.it before logging in with CIE',
                'No command copied from a browser pasted into Terminal',
                'No card/CVV details entered for fake IRPEF refunds',
            ],
            sources: [
                {
                    title: 'Agenzia delle Entrate — Alert of 27 November 2026: Fake CIE Login Phishing Campaign',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Spotting fake CIE Level 2 login pages',
                },
                {
                    title: 'CERT-AgID — ClickFix: Fake Cloudflare Check Distributes Olympic 0.1.0 RAT',
                    organization: 'CERT-AgID',
                    usedFor: 'Defending against ClickFix attacks via PowerShell',
                },
                {
                    title: 'CERT-AgID — CIE Digital Identity Targeted by Interactive Phishing',
                    organization: 'CERT-AgID',
                    usedFor: 'Technical analysis of the CIE phishing panel',
                },
            ],
            faqs: [
                {
                    q: 'I entered my CIE number and password on a fake page: what should I do?',
                    a: 'Log in immediately to the official CieID portal/app to change your password and revoke active sessions, then inspect your Cassetto Fiscale, MyINPS and App IO for unauthorised logins or filings and report the incident to the Polizia Postale.',
                },
                {
                    q: '“CIE Phishing, Fake ClickFix CAPTCHAs & InfoCamere Clones”: what is the most common mistake to avoid?',
                    a: 'Pasting a clipboard command into PowerShell thinking it is a genuine Cloudflare check.',
                },
                {
                    q: '“CIE Phishing, Fake ClickFix CAPTCHAs & InfoCamere Clones”: what is the first step?',
                    a: 'Always verify the address before entering CIE details: CIE Level 2 login only takes place on `entrata.cie.interno.gov.it`, never on pages reached via SMS or tax email links.',
                },
            ],
        },
    },
}
