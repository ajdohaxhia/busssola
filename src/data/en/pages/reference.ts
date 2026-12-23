export const EN_FAQ_PAGE = {
    seoTitle: 'Frequently Asked Questions about Busssola',
    seoDescription:
        'Answers to common questions about Busssola: is it free, is it an official government body, how local progress and privacy work, and how to use the civic guides.',
    badge: 'Help Centre',
    title: 'Frequently Asked Questions',
    description: 'Everything you need to know about Busssola, your privacy and how to use our civic guides properly.',
    faqs: [
        {
            q: 'Is Busssola really free?',
            a: 'Yes, completely. There are no charges, no “premium” tiers, we do not sell courses and we show no advertising. It is an independent civic project run by volunteers.',
        },
        {
            q: 'Why does the domain have three “s” letters (busssola.com)?',
            a: 'The triple “s” is neither intentional nor symbolic: the normal Italian spelling was already taken when we registered the domain. The name remains inspired by a “bussola civica” (a civic compass) to help you navigate procedures and rights.',
        },
        {
            q: 'Is Busssola a public authority or government website?',
            a: 'No. Busssola is an independent civic project, with its code public on GitHub, and it is not affiliated with any ministry or public agency. The guides start from official sources (such as INPS, AgID, Polizia Postale and government portals) and link to them, so you can check for yourself.',
        },
        {
            q: 'Are the texts written with artificial intelligence?',
            a: 'Yes, they are written, updated and translated with the help of artificial intelligence, starting from the official sources shown on each page. AI can make mistakes: before you apply or pay, check the source. The “Editorial method” page explains how we work.',
        },
        {
            q: 'Do these guides carry legal force?',
            a: 'No. The information provided is strictly for practical guidance and general information. It does not replace Italian statutory law or official public-authority websites, which always prevail legally. Busssola does not provide legal, medical or tax advice.',
        },
        {
            q: 'How often are the guides updated?',
            a: 'Guides are reviewed periodically following legislative and technical changes. Each page shows the date of its last check. If you spot an inaccuracy, you can report it by email or on GitHub.',
        },
        {
            q: 'How can I report an error or outdated information?',
            a: 'The quickest route is to open an Issue on our GitHub repository or email us. Because this is an open project, reader feedback is vital to keep every guide accurate.',
        },
        {
            q: 'Can I use Busssola at school or in an association?',
            a: 'Yes, certainly. Busssola is designed as a public common good. Teachers, educators and community groups may project guides in class, print them or use them for digital-citizenship workshops without needing prior permission.',
        },
        {
            q: 'Are any of my personal details saved?',
            a: 'Busssola asks for no sign-up and does not profile its visitors. The lessons you complete stay in your browser and are never sent to us. As with any website, some technical data passes through on every visit, such as your IP address: it is used only to show you the pages and protect them from attacks. The Privacy Policy has the details.',
        },
        {
            q: 'What should I do in an emergency?',
            a: 'In any immediate physical danger, always call 112. If the emergency is digital (a hijacked account, blackmail or bank fraud), use our SOS page for step-by-step containment protocols.',
        },
        {
            q: 'Can I contribute to the project?',
            a: 'Yes! We always welcome volunteers who help simplify complex bureaucracy, verify official sources or write new guides. You can contribute directly on GitHub or contact us for editorial collaboration.',
        },
        {
            q: 'Are the guides printable?',
            a: 'Yes. The site is optimised for printing (Ctrl+P / Cmd+P). You get a clean, readable layout ideal for handing to someone less familiar with digital tools or using as classroom handouts.',
        },
        {
            q: 'Why don’t you give personalised advice?',
            a: 'Because we are not licensed practitioners (lawyers, tax accountants or doctors). Busssola explains standard bureaucratic and technical procedures. For complex personal cases needing tailored advice, we always recommend contacting the relevant official authority, a qualified professional or a Patronato (state-recognised welfare advice centre).',
        },
    ],
    footerTitle: 'Still have questions?',
    footerBody: 'If you cannot find the answer you are looking for, write to us.',
    footerContactCta: 'Contact us',
    footerGithubCta: 'GitHub Community',
}

export const EN_GLOSSARY_PAGE = {
    seoTitle: 'Civic Glossary: Italian Bureaucracy Terms in Plain English',
    seoDescription:
        'Practical English-Italian civic dictionary: SPID, CIE, ISEE, NASpI, PEC, codice fiscale and digital-security terms explained plainly with real examples.',
    badge: 'Civic Dictionary',
    title: 'Glossary of Terms',
    description:
        'Italian administrative and technical jargon explained in plain English. Everything you need so you never get lost among acronyms and official terms.',
    categories: [
        { id: 'all', label: 'All' },
        { id: 'burocrazia', label: 'Bureaucracy' },
        { id: 'identita-digitale', label: 'Digital Identity' },
        { id: 'lavoro', label: 'Work' },
        { id: 'casa', label: 'Housing' },
        { id: 'soldi', label: 'Money' },
        { id: 'sicurezza-digitale', label: 'Safety' },
        { id: 'privacy', label: 'Privacy' },
        { id: 'scuola', label: 'Schools' },
        { id: 'famiglia', label: 'Family' },
        { id: 'consumatori', label: 'Consumers' },
        { id: 'immigrazione', label: 'Immigration' },
        { id: 'sanita', label: 'Healthcare' },
        { id: 'mobilita', label: 'Mobility' },
    ],
    terms: [
        { term: '2FA (Two-Factor Authentication)', def: 'Two-factor authentication adds a second security step on top of your password (such as an SMS code or authenticator app).', example: 'When logging in to Instagram, you are asked for a code sent to your phone.', action: 'Turn it on for every important account.', module: 'modulo-02-account-security', category: 'sicurezza-digitale' },
        { term: 'Backup Codes', def: 'Single-use recovery codes to print and store safely so you can access an account if you lose your phone or cannot receive SMS.', example: 'Google and Meta give you a list of 8–10 backup codes to save.', action: 'Store them in a safe place (never on the phone itself).', module: 'modulo-02-account-security', category: 'sicurezza-digitale' },
        { term: 'Phishing', def: 'An email or message scam trying to steal passwords or banking details by impersonating a trusted service.', example: 'A fake bank email telling you to click a link to “unlock your account”.', action: 'Never click. Check the real sender address.', module: 'modulo-03-truffe-phishing', category: 'sicurezza-digitale' },
        { term: 'Smishing', def: 'Phishing carried out over SMS text messages instead of email.', example: 'An SMS claiming “Your parcel is held, pay €2 to release it”.', action: 'Ignore and block the number. Never tap the link.', module: 'modulo-03-truffe-phishing', category: 'sicurezza-digitale' },
        { term: 'Vishing', def: 'Voice phishing scams over phone calls where a fraudster pretends to be a bank officer or IT support.', example: 'Someone rings claiming to be from your bank and asks for the OTP SMS code you just received.', action: 'Hang up and call your bank’s official number yourself.', module: 'modulo-03-truffe-phishing', category: 'sicurezza-digitale' },
        { term: 'Passkey', def: 'Modern technology replacing typed passwords with your fingerprint or face unlock (biometrics), far harder to phish.', example: 'Signing in to Google using only your phone screen unlock.', action: 'Start using passkeys wherever supported.', module: 'modulo-02-account-security', category: 'sicurezza-digitale' },
        { term: 'Password Manager', def: 'An app that generates and stores strong, unique passwords for every site so you only have to remember one master password.', example: 'Bitwarden, 1Password or Apple iCloud Keychain.', action: 'Use one. Never reuse the same password.', module: 'modulo-02-account-security', category: 'sicurezza-digitale' },
        { term: 'Malware', def: 'Malicious software (viruses, trojans, spyware) designed to infect your device or steal private data.', example: 'A downloaded file that slows your PC down and steals saved logins.', action: 'Keep your OS updated and download only from official stores.', module: 'modulo-07-privacy-smartphone', category: 'sicurezza-digitale' },
        { term: 'SIM Swap', def: 'An attack where criminals convince your mobile network to transfer your phone number to their SIM card so they intercept your 2FA SMS codes.', example: 'Your phone suddenly loses mobile signal and cannot place calls.', action: 'Set a custom PIN on your physical SIM card.', module: 'modulo-01b-primo-soccorso', category: 'sicurezza-digitale' },
        { term: 'Data Breach', def: 'A security breach where confidential records are stolen from a company database and leaked online.', example: 'Hackers steal millions of passwords from an online shopping site.', action: 'Check whether your email appeared on Have I Been Pwned.', module: 'modulo-02-account-security', category: 'sicurezza-digitale' },
        { term: 'Doxxing', def: 'Publishing someone’s private details online (home address, phone number) to intimidate or harm them.', example: 'Someone posts your home address after an argument on social media.', action: 'Report the post and switch your profiles to private.', module: 'modulo-06-stalking-doxxing', category: 'sicurezza-digitale' },
        { term: 'SPID (Sistema Pubblico di Identità Digitale)', def: 'Italy’s single public digital-identity login system for online public-administration services.', example: 'Using SPID to sign in to the INPS or Agenzia delle Entrate portal.', action: 'Keep your SPID email and phone number up to date.', module: 'modulo-09-documenti-identita', category: 'burocrazia' },
        { term: 'CIE (Carta di Identità Elettronica)', def: 'Italy’s physical electronic identity card containing an NFC microchip for digital authentication.', example: 'Tapping your CIE on the back of your smartphone to sign in to App IO.', action: 'Keep the PIN and PUK paper codes delivered with your card.', module: 'modulo-09-documenti-identita', category: 'burocrazia' },
        { term: 'PEC (Posta Elettronica Certificata)', def: 'Certified Italian email carrying the same legal proof of delivery as a registered letter with return receipt.', example: 'Sending a contract cancellation or formal notice to a company or your Comune.', action: 'Check your PEC inbox regularly: notices delivered there have legal effect.', module: 'modulo-09-documenti-identita', category: 'burocrazia' },
        { term: 'ANPR (Anagrafe Nazionale Popolazione Residente)', def: 'Italy’s unified national civil-registry database letting residents download registry certificates online for free.', example: 'Downloading a household certificate (stato di famiglia) on ANPR without queuing at your Comune.', action: 'Use the ANPR portal for free stamp-duty-exempt digital certificates.', module: 'modulo-09-documenti-identita', category: 'burocrazia' },
        { term: 'ISEE (Indicatore Situazione Economica Equivalente)', def: 'Official household income and wealth indicator used in Italy to qualify for public discounts, bonuses and allowances.', example: 'Presenting your ISEE to lower university tuition fees or claim energy bill discounts.', action: 'You can compile the pre-filled ISEE directly on the INPS website.', module: 'modulo-09-documenti-identita', category: 'burocrazia' },
        { term: 'NASpI', def: 'Italy’s monthly unemployment benefit for employees who lose their job involuntarily.', example: 'Receiving monthly income support after a fixed-term employment contract ends.', action: 'Apply within 68 days of your employment ending.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
        { term: 'Dimissioni Telematiche (Online Resignation)', def: 'Mandatory online procedure to resign from an Italian employment contract; handwritten paper resignations are legally invalid.', example: 'Logging in to the Ministry of Labour portal to file your resignation notice.', action: 'You need SPID or CIE to complete the filing.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
        { term: 'DID (Dichiarazione Immediata Disponibilità)', def: 'Formal declaration of immediate availability for work or training, required for unemployment status.', example: 'Making the DID before your interview at the Centro per l’Impiego.', action: 'Made online on the Ministry of Labour’s active-labour portal or at the Centro per l’Impiego. An application for NASpI already counts as a DID.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
        { term: 'TFR (Trattamento di Fine Rapporto)', def: 'Statutory severance sum accrued each year by your employer and paid out when employment ends.', example: 'Receiving your “liquidazione” (severance lump sum) after leaving a job.', action: 'You can keep it with your employer or direct it into a pension fund.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
        { term: 'Busta Paga (Cedolino — Monthly Payslip)', def: 'Monthly pay statement showing gross pay, tax withholdings, social-security contributions and net salary.', example: 'Checking your accrued holiday balance or net take-home pay.', action: 'Keep all payslips safely stored digitally or on paper.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
        { term: 'Cyberbullismo (Cyberbullying)', def: 'Repeated online attacks, insults or humiliation targeting someone via digital platforms or messaging apps.', example: 'Continuous abusive messages in a class WhatsApp group aimed at a classmate.', action: 'Save evidence, do not retaliate and report to parents or teachers.', module: 'modulo-06-stalking-doxxing', category: 'famiglia' },
        { term: 'Sharenting', def: 'The habit of parents excessively sharing photos and videos of their children on social media.', example: 'Posting daily photos of a young child on a public social-media profile.', action: 'Avoid sharing photos where a minor’s face is identifiable.', module: 'modulo-08-scuola-famiglia', category: 'famiglia' },
        { term: 'Parental Control', def: 'Software or built-in device controls allowing parents to restrict apps, screen time or web content for children.', example: 'Using Google Family Link or Apple Screen Time to lock apps at bedtime.', action: 'Use it as a practical aid alongside open conversation.', module: 'modulo-08-scuola-famiglia', category: 'famiglia' },
        { term: 'Firma Elettronica Avanzata (FEA)', def: 'Advanced electronic signature verified via tools under the signatory’s exclusive control (such as OTP SMS or stylus signature pad).', example: 'Signing bank paperwork on a tablet using a digital stylus.', action: 'Carries full legal force for most private contracts.', module: '#', category: 'burocrazia' },
        { term: 'Protocollo (Official Reference Number)', def: 'Unique registration code assigned to a document or filing proving formal receipt by an Italian public body.', example: 'Saving the protocol number after submitting an INPS application.', action: 'It is your legal proof of submission—always save it.', module: '#', category: 'burocrazia' },
        { term: 'Ricevuta Telematica (Electronic Receipt)', def: 'Digital confirmation proving that an online filing or public payment succeeded.', example: 'The PDF receipt downloaded straight after completing a pagoPA payment.', action: 'Save it straight away inside a dedicated folder.', module: '#', category: 'burocrazia' },
        { term: 'Alias Email', def: 'A secondary email address that forwards messages to your main inbox without revealing your real address.', example: 'Using an alias when signing up on an unfamiliar shopping website.', action: 'Helpful for blocking spam and shielding your main email.', module: '#', category: 'privacy' },
        { term: 'Watermark Documenti (Document Watermark)', def: 'Text overlaid across a photo or scan of your ID document to prevent fraudulent reuse by third parties.', example: 'Writing “Only valid for Rossi tenancy contract 2024” across a photo of your ID card.', action: 'Always add a watermark before sending ID copies over chat or email.', module: '#', category: 'privacy' },
        { term: 'Screenshot Probatorio (Evidential Screenshot)', def: 'A screen capture preserved in a way that maintains evidentiary value (showing date, time and full conversation context).', example: 'Capturing a threatening message in chat before the sender deletes it.', action: 'Include the website URL or full sender profile details.', module: '#', category: 'sicurezza-digitale' },
        { term: 'IMEI', def: '15-digit unique serial code identifying your mobile phone hardware.', example: 'Giving your IMEI to the Polizia when reporting a stolen smartphone.', action: 'Dial *#06# on your keypad and write it down somewhere safe.', module: '#', category: 'sicurezza-digitale' },
        { term: 'PIN SIM', def: '4-digit code locking access to your SIM card whenever the phone restarts.', example: 'Setting a personal PIN so a thief cannot move your SIM into another phone.', action: 'Change the default SIM PIN (often 0000 or 1111) to a custom one.', module: '#', category: 'sicurezza-digitale' },
        { term: 'POD / PDR', def: 'Unique meter identification codes for Italian electricity (POD) and natural gas (PDR) supplies.', example: 'Giving the POD code to your new energy provider when requesting a voltura (contract transfer).', action: 'Look for them on page 1 or 2 of any utility bill.', module: '#', category: 'casa' },
        { term: 'DSU (Dichiarazione Sostitutiva Unica)', def: 'The household income, asset and personal declaration submitted to calculate your ISEE certificate.', example: 'Filing the pre-filled DSU on the INPS website to generate your ISEE.', action: 'Use the pre-filled DSU (precompilata) to save time and avoid typos.', module: 'modulo-23-bonus-isee', category: 'burocrazia' },
        { term: 'ISEE Corrente', def: 'An updated “current ISEE” recalculating your household indicator after a major drop in income or job loss.', example: 'Applying for ISEE Corrente after losing employment so benefits reflect present income.', action: 'Carries limited validity (typically 6 months).', module: 'modulo-23-bonus-isee', category: 'burocrazia' },
        { term: 'ISEE Minorenni', def: 'Specific ISEE calculation for benefits aimed at minors whose parents are unmarried and live apart.', example: 'Submitting ISEE Minorenni when claiming the Assegno Unico child allowance.', action: 'Check whether the non-cohabiting parent counts as an included component.', module: 'modulo-23-bonus-isee', category: 'famiglia' },
        { term: 'CNS (Carta Nazionale dei Servizi)', def: 'A smart card or USB token carrying a digital certificate used to log in to Italian public portals (including the activated Tessera Sanitaria).', example: 'Using your chip-activated Tessera Sanitaria with a card reader to enter Agenzia delle Entrate.', action: 'Requires a smart-card reader and PIN activation at your local ASL.', module: 'modulo-09-documenti-identita', category: 'identita-digitale' },
        { term: 'FSE (Fascicolo Sanitario Elettronico)', def: 'Your regional online Electronic Health Record collecting lab results, prescriptions, hospital discharges and vaccinations.', example: 'Downloading blood-test results from your FSE portal without going back to the clinic.', action: 'Log in via SPID or CIE to inspect reports in real time.', module: 'modulo-20-sanita-territoriale', category: 'sanita' },
        { term: 'CUP (Centro Unico di Prenotazione)', def: 'Centralised regional booking desk and system for medical appointments and tests within Italy’s public health service (SSN).', example: 'Calling the regional CUP helpline or opening the regional app to book an ultrasound.', action: 'Keep your doctor’s electronic prescription code (NRE) ready.', module: 'modulo-20-sanita-territoriale', category: 'sanita' },
        { term: 'ADI (Assegno di Inclusione)', def: 'Monthly financial-support and social-inclusion benefit for low-ISEE households with minors, over-60s, disabled or disadvantaged members.', example: 'Applying for ADI if your household meets ISEE limits and has eligible family members.', action: 'Requires signing a Digital Activation Pact (PAD) on SIISL.', module: 'modulo-23-bonus-isee', category: 'famiglia' },
        { term: 'SFL (Supporto Formazione e Lavoro)', def: 'Monthly €500 allowance for employable adults aged 18–59 taking part in approved job training who do not qualify for ADI, with household ISEE up to €10,140.', example: 'Receiving €500 a month while attending an accredited vocational course.', action: 'Aimed at 18–59-year-olds ineligible for ADI.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
        { term: 'NASpI-COM', def: 'Online INPS form used to report changes affecting unemployment benefit (starting a new job, self-employment or moving abroad).', example: 'Sending NASpI-COM within 30 days of starting freelance work while receiving NASpI.', action: 'Mandatory to avoid benefit suspension or penalties.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
        { term: 'CPI (Centro per l’Impiego)', def: 'Public local job centre helping residents find work and handling statutory unemployment registration interviews.', example: 'Attending a CPI appointment after submitting your DID.', action: 'Many procedures are now completed online through regional employment portals.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
        { term: 'CU (Certificazione Unica)', def: 'Annual tax certificate issued by employers or INPS summarising prior-year earnings and tax withheld.', example: 'Downloading your CU from INPS or receiving it from your employer before filing your tax return.', action: 'Make sure every prior-year employer sent you a CU.', module: 'modulo-12-lavoro-diritti', category: 'lavoro' },
        { term: 'Modello 730', def: 'Simplified Italian annual income-tax return for employees and pensioners.', example: 'Filing Modello 730 to claim tax deductions on medical bills or mortgage interest.', action: 'Use the Pre-filled 730 (730 Precompilato) on Agenzia delle Entrate.', module: 'modulo-23-bonus-isee', category: 'soldi' },
        { term: 'Cassetto Fiscale', def: 'Agenzia delle Entrate’s personal online tax dossier showing past returns, F24 tax payments and registered contracts.', example: 'Opening your Cassetto Fiscale to download an old registered tenancy agreement.', action: 'Accessible online using SPID, CIE or CNS.', module: 'modulo-11-documenti-identita-avanzata', category: 'burocrazia' },
        { term: 'Modello F24', def: 'Standard Italian payment form used for nearly all taxes, property dues (IMU, TARI) and social-security contributions.', example: 'Paying IMU property tax via F24 using codes supplied by your Comune or accountant.', action: 'Payable directly inside Italian online banking or the Agenzia delle Entrate portal.', module: 'modulo-23-bonus-isee', category: 'soldi' },
        { term: 'APE (Attestato di Prestazione Energetica)', def: 'Official building energy-performance certificate rating a property from A4 (most efficient) to G.', example: 'Obtaining an APE from a qualified surveyor before renting out or selling a flat.', action: 'Legally mandatory for property sales and residential leases.', module: 'modulo-13-casa-residenza', category: 'casa' },
        { term: 'Cedolare Secca', def: 'Optional flat-rate rental tax regime replacing IRPEF, stamp duty and registration tax on residential leases.', example: 'Opting for the 21% flat-rate tax rather than adding rent to your standard income bracket.', action: 'Often advantageous on medium/high incomes, though it forfeits deductions on that income.', module: 'modulo-13-casa-residenza', category: 'casa' },
        { term: 'TARI', def: 'Local municipal household waste-collection tax calculated on floor area and number of occupants.', example: 'Paying your annual TARI bill sent by the Comune.', action: 'Remember to file a TARI start declaration at your Comune when moving in.', module: 'modulo-13-casa-residenza', category: 'casa' },
        { term: 'Voltura', def: 'Transferring an active electricity or gas contract into your name with no interruption to supply.', example: 'Requesting a voltura when moving into a flat whose previous tenant never disconnected the meter.', action: 'Have the POD (electricity) or PDR (gas) code and previous holder’s details ready.', module: 'modulo-13-casa-residenza', category: 'casa' },
        { term: 'Subentro', def: 'Reactivating an electricity or gas meter that was previously shut off or disconnected by the former occupant.', example: 'Requesting a subentro to restore power in an apartment that has been empty for months.', action: 'Electricity activation typically completes within 7 working days.', module: 'modulo-13-casa-residenza', category: 'casa' },
        { term: 'Raccomandata A/R (Registered Letter)', def: 'Registered post with signed return receipt (Avviso di Ricevimento), providing legal proof of notice delivery.', example: 'Sending a formal contract cancellation letter to a utility or landlord.', action: 'Always keep both the posting receipt and the signed green return card.', module: 'modulo-11-documenti-identita-avanzata', category: 'burocrazia' },
        { term: 'Chargeback', def: 'Bank card-dispute mechanism to recover card payments in cases of fraud or non-delivery.', example: 'Requesting a chargeback if an online order never arrived and the seller disappeared.', action: 'Contact your card issuer promptly with proof of your failed attempt to contact the merchant.', module: 'modulo-14-soldi-banche-truffe', category: 'consumatori' },
        { term: 'Conciliazione (ConciliaWeb)', def: 'Free online AGCOM dispute-resolution process between consumers and telecoms, internet or pay-TV providers.', example: 'Opening a ConciliaWeb case if an operator billed unwarranted charges and ignored your complaint.', action: 'Legally mandatory before taking a telecoms dispute to court.', module: 'modulo-18-consumatori', category: 'consumatori' },
        { term: 'AGCOM', def: 'Italy’s Communications Regulatory Authority overseeing telecoms, broadcasting, publishing and postal services.', example: 'Escalating an unfair billing practice by a mobile carrier via AGCOM tools.', action: 'Runs the free ConciliaWeb dispute portal.', module: 'modulo-18-consumatori', category: 'consumatori' },
        { term: 'ARERA', def: 'Italy’s Regulatory Authority for Energy, Networks and Environment safeguarding electricity, gas, water and waste users.', example: 'Checking ARERA rules to understand your rights before a threatened power disconnection.', action: 'Provides the free Sportello per il Consumatore helpdesk.', module: 'modulo-18-consumatori', category: 'consumatori' },
        { term: 'Questura', def: 'Provincial police headquarters under the Ministry of the Interior handling public security, passports and non-EU residence permits.', example: 'Attending your Questura fingerprinting appointment after submitting a permesso di soggiorno application.', action: 'Passport and immigration desks usually require online booking.', module: 'modulo-17-immigrazione', category: 'immigrazione' },
        { term: 'Prefettura', def: 'Central government representative office in each Italian province, handling citizenship, apostilles/legalisations and driving-licence suspensions.', example: 'Tracking an Italian citizenship application processed via your local Prefettura.', action: 'Also the administrative body for certain traffic-fine appeals.', module: 'modulo-11-documenti-identita-avanzata', category: 'burocrazia' },
        { term: 'Permesso UE per soggiornanti di lungo periodo', def: 'Long-term EU residence permit (formerly Carta di Soggiorno) for non-EU nationals legally resident in Italy for at least 5 years.', example: 'Applying so you no longer have to renew your residence permit every 2 years.', action: 'Requires passing an A2 Italian language test and meeting minimum income criteria.', module: 'modulo-17-immigrazione', category: 'immigrazione' },
        { term: 'SSN (Servizio Sanitario Nazionale)', def: 'Italy’s public National Health Service providing universal healthcare to citizens and registered residents.', example: 'Registering with the SSN to choose a family doctor (GP) and receive public specialist care.', action: 'Your Tessera Sanitaria proves SSN enrolment.', module: 'modulo-20-sanita-territoriale', category: 'sanita' },
        { term: 'Esenzione Ticket (Co-pay Exemption)', def: 'Right to public medical tests and visits free of the standard co-payment (ticket) due to low income, age or medical condition.', example: 'Holding exemption code E01 if you are over 65 and under the household income limit.', action: 'Check renewal dates on your regional health portal.', module: 'modulo-20-sanita-territoriale', category: 'sanita' },
        { term: 'Amministratore di Sostegno (Court-Appointed Support Administrator)', def: 'Person appointed by the Guardianship Judge (Giudice Tutelare) to assist someone unable to manage their own affairs.', example: 'Appointing an administrator to manage bank accounts for a relative with dementia.', action: 'Designed to restrict the person’s legal autonomy as little as possible.', module: 'modulo-21-anziani-caregiver', category: 'famiglia' },
    ],
}

export const EN_SOURCES_PAGE = {
    seoTitle: 'Official Italian Sources Used by Busssola (.gov.it & Agencies)',
    seoDescription:
        'Directory of the Italian government portals (.gov.it), public bodies and official help centres that Busssola guides are based on.',
    badge: 'Transparency & Reliability',
    title: 'Official Sources Archive',
    description:
        'The public bodies and official portals our guides are based on. If a guide and its source differ, the source is right.',
    gateHeading: 'How we choose sources',
    gateSubtitle: 'Before you apply, pay or miss a deadline, always check the official page linked in the guide. This is a courtesy translation: the linked portals are in Italian and they prevail.',
    gateItems: [
        {
            title: 'Official first',
            desc: 'We start from .gov.it portals, the websites of the competent bodies, the text of the law and the official help pages of the main platforms.',
        },
        {
            title: 'Independence',
            desc: 'Busssola receives no private sponsorship. Software tools are only mentioned when they are open-source or industry standards.',
        },
        {
            title: 'Link checks',
            desc: 'External links are checked periodically, because public bodies often move their pages.',
        },
        {
            title: 'No personal advice',
            desc: 'We do not give legal opinions. We describe the steps as the competent authorities describe them.',
        },
    ],
}

export const EN_CHECKLISTS_PAGE = {
    seoTitle: 'Operational Checklists for Italian Procedures & Online Safety',
    seoDescription:
        'Copyable, mobile-friendly checklists from translated Busssola guides: SPID, CIE, ANPR residence, Permesso di soggiorno, healthcare, work and scam defence.',
    badge: 'Actionable Tools',
    title: 'Operational & Safety Checklists',
    description:
        'Quick step-by-step checklists from our translated English guides—mobile-first, copyable and printable to handle Italian paperwork and digital emergencies cleanly.',
    categories: [
        { id: 'all', label: 'All' },
        { id: 'emergenze', label: 'Emergencies' },
        { id: 'sicurezza', label: 'Account Security' },
        { id: 'soldi', label: 'Money & Banking' },
        { id: 'documenti', label: 'Documents' },
        { id: 'lavoro', label: 'Work' },
        { id: 'scuola', label: 'Schools' },
        { id: 'famiglia', label: 'Family' },
        { id: 'casa', label: 'Housing' },
        { id: 'bonus', label: 'Benefits / ISEE' },
        { id: 'giustizia', label: 'Justice' },
        { id: 'disabilita', label: 'Disability' },
    ],
    whyTitle: 'Why use these checklists?',
    whyBody:
        'Under stress or bureaucratic deadlines, memory is the first thing to fail. We distil complex Italian procedures into clear tick-box lists so you never miss critical steps.',
    whyCards: [
        {
            title: 'Mobile Optimised',
            desc: 'Built to read comfortably on your phone while queuing at an office counter or handling an urgent call.',
        },
        {
            title: 'Drawn from the guides',
            desc: 'Every list comes from a Busssola guide, which links the official sources it is based on.',
        },
        {
            title: 'Concrete Actions',
            desc: 'Every bullet represents one clear action you can prepare and tick off straight away.',
        },
    ],
}

export const EN_CREATOR_PAGE = {
    seoTitle: 'Adelajdo Haxhiaj, creator of Busssola',
    seoDescription:
        'Adelajdo Haxhiaj created Busssola, a free and independent guide to Italian procedures, rights and online safety. How the work is done and how to report a mistake.',
    badge: 'Project Creator',
    name: 'Adelajdo Haxhiaj',
    intro:
        'Adelajdo Haxhiaj is the creator of Busssola, a free and independent platform that helps residents, families and schools find their way through procedures and rights in Italy (tax, work, documents, bonuses) and online safety (privacy, scams, cyberbullying).',
    visitCta: 'Visit Busssola',
    methodCta: 'Read our editorial method',
    highlights: [
        {
            title: 'Accountable for the content',
            text: 'Adelajdo Haxhiaj created Busssola and is accountable for it: every guide, kit and news item is published under that responsibility, following the editorial method.',
        },
        {
            title: 'Practical, free guides',
            text: 'The site brings together step-by-step guides, kits for procedures, tips and news on tax, INPS, work, documents, privacy, scams and online safety. Everything is free and needs no sign-up.',
        },
        {
            title: 'Independent project',
            text: 'Busssola is not a public body, carries no advertising and receives no corporate funding. It runs on the volunteer work of its creator and of contributors on GitHub.',
        },
    ],
    howHeading: 'How the work is done',
    howBody:
        'Guides start from official sources: laws, circulars and FAQs from the Revenue Agency (Agenzia delle Entrate) and INPS, pages of ministries, regions and municipalities, and notices from authorities such as the Data Protection Authority (Garante Privacy) and the Postal Police. Guides, kits and news list the sources used and the date of the last check. The full rules on checks, updates and corrections are in the editorial method.',
    correctionsHeading: 'Corrections and reports',
    correctionsBefore:
        'When information is wrong, Busssola fixes it and says so, with the date: this happened, for example, with the correction of 13 December 2026 on the second tax advance. To report a mistake, write to ',
    correctionsAfter: '.',
    whyHeading: 'Why this page exists',
    whyP1: 'To trust a guide, you need to know who is behind it. This page says who created Busssola, how the work is done and how to get in touch.',
    whyP2:
        'The website stays focused on its core mission: offering free, readable, alarm-free tools so people understand rules, procedures and digital risks and act more calmly.',
    courtesyNotice: 'This is a courtesy translation. The official Italian sources prevail.',
}

export const EN_SITEMAP_PAGE = {
    seoTitle: 'English Sitemap: All Translated Guides, Kits and Sections',
    seoDescription:
        'Complete index of published English pages on Busssola: guides by category, printable document kits, comparisons, learning paths and support sections.',
    breadcrumb: 'Sitemap',
    badge: 'Index',
    title: 'Sitemap',
    subtitlePrefix: 'All English pages published on Busssola in one index:',
    navAriaLabel: 'Section index',
    navPrompt: 'Jump to section',
    navItems: [
        { id: 'guide', label: 'Guides' },
        { id: 'modelli', label: 'Document Kits' },
        { id: 'news', label: 'News' },
        { id: 'sezioni', label: 'Site Sections' },
    ],
    guidesHeading: 'Translated Guides & Procedures by Category',
    kitsHeading: 'Translated Document Kits (Templates)',
    newsHeading: 'Verified Updates in English',
    sectionsHeading: 'English Site Sections',
    courtesyNotice: 'This is a courtesy translation. Official Italian sources prevail.',
    contactLineBefore: 'links listed in this English index. Something missing or unclear? Let us know via our',
    contactLineLink: 'Contact page',
    contactLineAfter: '.',
}

export const EN_AI_PAGE = {
    seoTitle: 'Free AI Tools, ChatGPT, Gemini & Claude: Independent Guide & Privacy',
    seoDescription:
        'Independent guide to AI assistants for study and work (ChatGPT, Gemini, Claude, Copilot and local open-source models): free tiers, privacy settings, fact-checking and hallucinations.',
    badge: 'Digital AI Compass',
    title: 'Artificial Intelligence for Study and Work',
    description:
        'An independent, jargon-free guide to choosing between ChatGPT, Gemini, Claude, Copilot and local open-source models: what each offers for free, how to protect your privacy, verify sources and avoid hallucinations.',
    principleTitle: 'The golden rule: AI is an accelerator, not a substitute for thinking',
    principleBody:
        'A language model does not understand what it writes: it calculates the statistically most likely next word. Use it to structure notes, compare options and generate ideas, while keeping final responsibility for checking primary sources.',
    principleCta: 'Digital Privacy Guide',
    comparisonHeading: 'Main AI assistants compared',
    comparisonUpdated: 'Data reviewed November 2026',
    developedByPrefix: 'Developed by',
    bestForPrefix: 'Best for:',
    freeLabel: 'What the free tier includes:',
    paidLabel: 'Paid tiers and limits:',
    privacyLabel: 'Privacy and training settings:',
    docsLabelPrefix: 'Official documentation & privacy policy',
    assistants: [
        {
            name: 'ChatGPT',
            company: 'OpenAI',
            freeFeatures: 'GPT-4o mini and partial access to GPT-4o, live web search, data analysis and limited image generation.',
            paidFeatures: 'ChatGPT Plus / Pro: priority access to GPT-4o with higher limits, advanced reasoning models (o1) and custom GPTs.',
            privacyPolicy: 'Inside account settings (“Data Controls”), you can switch off “Improve the model for everyone” so your chats are not used for model training.',
            bestFor: 'Creative brainstorming, first drafts, general explanations and starter coding.',
            docsSuffix: '',
        },
        {
            name: 'Google Gemini',
            company: 'Google',
            freeFeatures: 'Gemini 1.5 Flash / Pro models, large context window, Google ecosystem integration (Docs, Drive, Gmail, Maps, YouTube) and Google web search.',
            paidFeatures: 'Gemini Advanced (Google One AI Premium): access to top-tier models, native Workspace integration inside work docs and 2 TB of cloud storage.',
            privacyPolicy: 'Inside Gemini Activity settings, you can turn off activity storage so conversations are not reviewed by human annotators.',
            bestFor: 'Analysing long documents or videos, Google Workspace integration and summarising recent web pages.',
            docsSuffix: '',
        },
        {
            name: 'Claude',
            company: 'Anthropic',
            freeFeatures: 'Access to Claude 3.5 Sonnet with daily message quotas, document and code analysis, and natural, nuanced prose.',
            paidFeatures: 'Claude Pro: roughly 5x higher usage volume, priority access at peak hours and Projects workspace tools.',
            privacyPolicy: 'Anthropic does not train its commercial models on ordinary user chats unless explicitly opted in or flagged for safety review.',
            bestFor: 'Complex writing, argumentative synthesis, tone editing and clean software code.',
            docsSuffix: '',
        },
        {
            name: 'Microsoft Copilot',
            company: 'Microsoft',
            freeFeatures: 'Free via a Microsoft account with integrated Bing search, DALL-E image generation and clickable source links.',
            paidFeatures: 'Copilot Pro: built straight into Word, Excel, PowerPoint and Outlook with faster model access.',
            privacyPolicy: 'With an enterprise Microsoft account (Commercial Data Protection), chat inputs are neither retained nor used for training.',
            bestFor: 'Source-cited web queries and tight integration across Windows and Microsoft 365.',
            docsSuffix: '(in Italian)',
        },
        {
            name: 'Local Open-Source Models (Ollama / Llama / Mistral)',
            company: 'Open-Source Community',
            freeFeatures: 'Completely free to download and run offline on your own computer without an internet connection.',
            paidFeatures: 'Zero subscription fees. Requires suitable hardware (at least 16 GB RAM and a dedicated GPU or Apple Silicon processor).',
            privacyPolicy: 'Total privacy by design: no text, prompt or document ever leaves your computer. Zero third-party server logging.',
            bestFor: 'Sensitive records, company trade secrets, legal or medical files and independence from cloud platforms.',
            docsSuffix: '',
        },
    ],
    useCasesHeading: 'Using AI in everyday life: practical examples',
    useCasesSubtitle: 'What genuinely works—and the most common pitfalls across study, jobs and security.',
    goodLabel: 'Recommended use:',
    badLabel: 'What to avoid:',
    useCases: [
        {
            title: 'AI for Studying: Learn without outsourcing your thinking',
            summary: 'The biggest trap in education is the illusion of mastery: skimming an AI summary is not the same as understanding the topic.',
            goodPractice: 'Use AI as a Socratic tutor: ask “Test me with 5 open-ended questions on the chapter I paste below, and point out where my answers fall short”.',
            badPractice: 'Letting AI write essays or homework outright: apart from hallucinations and plagiarism checks, you lose the ability to structure arguments yourself.',
        },
        {
            title: 'AI for CVs and Cover Letters: Polish, don’t fabricate',
            summary: 'Recruiting software (ATS) and human hiring managers immediately spot CVs written in inflated, generic AI phrasing.',
            goodPractice: 'Paste your genuine draft with concrete numbers and ask: “Make this bullet more concise while highlighting measurable outcomes”.',
            badPractice: 'Prompting “Write me a project-manager CV from scratch”: it will invent skills you cannot back up in an interview.',
        },
        {
            title: 'Privacy & Personal Data: What NEVER to paste',
            summary: 'Prompts typed into free cloud AI accounts may be retained and sampled by human quality reviewers.',
            goodPractice: 'Always anonymise inputs first: replace real names, employers, street addresses and ID numbers with generic placeholders before pasting.',
            badPractice: 'Uploading bank statements, medical records, passwords, ID card photos or NDA-covered client contracts.',
        },
        {
            title: 'Fact-Checking & Hallucinations: The golden rule',
            summary: 'Large Language Models (LLMs) are probabilistic generators of plausible-sounding text, not verified legal databases—they can invent non-existent statutes with complete confidence.',
            goodPractice: 'Always check every cited law, date, threshold or figure directly on Gazzetta Ufficiale, Normattiva or the ministry portal.',
            badPractice: 'Trusting a court ruling, tax rule or figure quoted by an AI without opening the primary official source URL.',
        },
    ],
    literacyHeading: 'The 4 AI literacy principles',
    literacyItems: [
        {
            title: '1. No private secrets',
            body: 'Treat a cloud AI chat window like a public noticeboard: never type passwords, IBANs, medical details or client names.',
        },
        {
            title: '2. Ask for the reasoning',
            body: 'Do not stop at the final answer: ask the model to spell out every intermediate step so you can verify each assumption.',
        },
        {
            title: '3. Verify the sources',
            body: 'Whenever AI cites an Act, news article or academic study, look up the original primary source independently to make sure it exists.',
        },
        {
            title: '4. Keep your own voice',
            body: 'AI defaults to stiff clichés and inflated adjectives. Always rewrite drafts in your own clear, natural tone before sending.',
        },
    ],
    safetyBannerText: 'To protect your devices from AI-assisted scams (deepfakes and voice cloning):',
    safetyBannerCta: 'Read the digital self-defence matrix ↗',
}
