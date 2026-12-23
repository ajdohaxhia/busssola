import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_08: EnglishModuleTranslation = {
    id: 'modulo-08-scuola-famiglia',
    title: 'School and Digital Family Life',
    subtitle: 'Family digital pacts, school enrolment, school payments, cyberbullying and learning difficulties',
    description:
        'Practical tools for parents and educators to manage children’s digital life safely: family digital pacts, school enrolment and payments, free books, canteens, cyberbullying, sexting, photo privacy and DSA/BES support.',
    seoTitle: 'School and Digital Family Life: Pacts, Enrolment and Online Safety',
    seoDescription:
        'How to sign a family digital pact, enrol a child through the Unica portal, pay school fees with PagoInRete, request free books, handle cyberbullying and support DSA/BES students.',
    mainEntity: 'Ministero dell’Istruzione e del Merito / Garante Privacy',
    topProcedures: [
        'Creating a family digital pact',
        'Enrolling in school through the Unica portal',
        'Paying school fees with PagoInRete',
        'Reacting to cyberbullying and protecting children’s photos',
    ],
    lessons: {
        'digital-pact-family': {
            id: 'digital-pact-family',
            title: 'How to Create a Family Digital Pact',
            seoTitle: 'Family Digital Pact: Rules for Phones and Social Media',
            seoDescription:
                'A written agreement between parents and children on screen time, allowed apps and shared commitments, with consequences agreed together.',
            audience: ['parents', 'teachers'],
            mainEntity: 'Generazioni Connesse',
            summary:
                'A written agreement between parents and children to set clear, shared rules on smartphone and social media use.',
            prerequisites: ['Children who use or are starting to use digital devices'],
            whatToPrepare: ['A sheet of paper or a digital document', 'Time to talk it through together'],
            estimatedCosts: 'Free',
            timeToComplete: '30-60 minutes for the discussion',
            steps: [
                'Choose a calm moment; do not present it as a punishment',
                'Set the times of use: when it is allowed and when it is not (for example, nothing at the table, nothing after 21). Also choose phone-free areas of the home (for example, the bedroom at night)',
                'State which apps can be installed only with permission',
                'Decide together the consequences of breaking the rules (for example, less screen time)',
                'Include commitments for the parents too (for example, setting a good example)',
                'Sign the pact and hang it somewhere visible',
            ],
            commonErrors: [
                'Imposing the pact from above without listening to the children',
                'Setting only bans and no opportunities',
                'Not updating the pact as the child grows older',
            ],
            dontDo: ['Do not use confiscating the phone as the only answer to every problem'],
            ifYouHaveProblems: [
                'If arguments about the phone become constant or the relationship with digital media becomes an obsession (for example heavy night-time use, withdrawing at mealtimes, aggressive reactions when you limit screen time), talk to your paediatrician or contact a family counselling centre (consultorio familiare) or a child psychologist',
            ],
            checklist: [
                'Written rules on times',
                'Allowed apps defined',
                'Parents’ commitments included',
                'Signed by every family member',
            ],
            sources: [
                {
                    title: 'Handbook for parents',
                    organization: 'Generazioni Connesse',
                    usedFor: 'Digital pact templates',
                },
            ],
        },
        'parental-control-setup': {
            id: 'parental-control-setup',
            title: 'How to Set Up Parental Controls',
            seoTitle: 'Parental Controls on iPhone, Android and Game Consoles',
            seoDescription:
                'How to set daily time limits, explicit-content filters, in-app purchase blocking and bedtime on iPhone, Android and game consoles without turning protection into spying.',
            audience: ['parents'],
            mainEntity: 'Google / Apple / Amazon',
            summary:
                'A technical guide to setting time limits and content filters on iPhone, Android and game consoles.',
            prerequisites: ['Parent’s smartphone', 'Child’s smartphone'],
            whatToPrepare: ['Access to the child’s accounts (Google or Apple)'],
            estimatedCosts: 'Free (using the built-in system features)',
            timeToComplete: '20 minutes',
            steps: [
                'For Android: download and use the “Google Family Link” app',
                'For iPhone: use “Family Sharing” and “Screen Time”',
                'Turn on the explicit-content filter on Google Search and YouTube',
                'Set up automatic blocking of in-app purchases (to avoid runaway spending)',
                'Set the daily time limit and the “bedtime” hour',
                'Explain to your child why you are doing it: it is protection, not spying',
            ],
            officialLinksV2: [
                {
                    useWhen: 'If you suspect that the child is viewing dangerous content despite the filters',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Thinking that parental controls can replace dialogue',
                'Using unlock passwords that are too easy (for example a date of birth)',
                'Not checking location permissions',
            ],
            dontDo: [
                'Do not spy on every single message: respect the child’s privacy if there are no danger signs',
            ],
            ifYouHaveProblems: [
                'Check the official Apple Support or Google Help guides for the technical steps specific to your model',
            ],
            checklist: [
                'Family Link or Screen Time set up',
                'Purchase blocking active',
                'Explicit-content filter active',
                'Switch-off time set',
            ],
            sources: [
                {
                    title: 'Guide to minors’ online safety',
                    organization: 'Polizia Postale',
                    usedFor: 'Technical and educational advice',
                },
            ],
        },
        'iscrizione-scuola-online': {
            id: 'iscrizione-scuola-online',
            title: 'Online School Enrolment',
            seoTitle: 'Online School Enrolment in Italy: The Unica Portal',
            seoDescription:
                'How to enrol a child in the first year of primary, lower or upper secondary school through the Unica portal with SPID or CIE, listing up to three schools.',
            audience: ['parents'],
            mainEntity: 'Ministero dell’Istruzione e del Merito',
            summary:
                'How to enrol children in the first class of primary, lower secondary and upper secondary school through the Unica portal.',
            synthesis:
                'Enrolment in first classes is online only. You sign in through the “Unica” portal (unica.istruzione.gov.it) with SPID, CIE or eIDAS. You can list up to three schools in order of preference.',
            prerequisites: [
                'The parent’s SPID or CIE',
                'The child’s Codice Fiscale',
                'The school’s meccanografico code',
            ],
            whenToDo:
                'During the ministerial window (usually between January and February: for 2026/2027 applications opened on 13 January and, after an extension, closed on 21 February 2026). Only the dates published by the Ministry on Unica count.',
            whereToDo: 'Online on the Unica portal (unica.istruzione.gov.it).',
            timeToComplete: '20 minutes.',
            practicalDisclaimer:
                'Sending earlier gives no priority: waiting lists follow the criteria set by each school (approved by the school council and made public: for example siblings already enrolled or living nearby).',
            doNow: [
                'Sign in to the “Unica” portal of the Ministry of Education.',
                'Fill in the personal details of the parent and the child.',
                'Enter the school’s meccanografico code (you can find it on the school website or on “Scuola in Chiaro”).',
                'State your preferences for the school timetable (for example full time) and your choice about religious education.',
                'Send the application and check the confirmation email.',
            ],
            steps: [
                'Sign in to the “Unica” portal of the Ministry of Education.',
                'Fill in the personal details of the parent and the child.',
                'Enter the school’s meccanografico code (you can find it on the school website or on “Scuola in Chiaro”).',
                'State your preferences for the school timetable (for example full time) and your choice about religious education.',
                'Send the application and check the confirmation email.',
            ],
            dontDo: [
                'Do not wait until the last day: the system may slow down under heavy traffic.',
                'Do not submit several applications for the same child: only the last one counts.',
            ],
            commonErrors: [
                'Getting the meccanografico code wrong (it is essential to identify the exact school).',
                'Not completing the paper forms or payments the school asks for after accepting you online.',
                'Forgetting to enter the second and third choices (if the first school is oversubscribed, you risk an administrative reassignment).',
            ],
            askHelpWhen: [
                'If the system does not recognise the child’s Codice Fiscale.',
                'If you need a late enrolment or a transfer.',
            ],
            whoCanHelp: [
                'The school’s administration office',
                'The Ministry’s public relations office (URP)',
                'Unica portal technical support',
            ],
            checklist: [
                'SPID or CIE working',
                'School meccanografico code ready',
                'Religious education choice made',
                'Second and third choices entered',
                'Confirmation email received',
            ],
            faqs: [
                {
                    q: 'I have neither SPID nor CIE: what can I do?',
                    a: 'You can ask the school to enter the application on the family’s behalf.',
                },
                {
                    q: 'Does it also apply to nursery school (scuola dell’infanzia)?',
                    a: 'No. The application on Unica covers the first year of state primary and secondary schools, IeFP vocational courses and the paritarie schools that take part. For nursery school the application is still on paper, at the school. In Valle d’Aosta and the Provinces of Trento and Bolzano applications do not go through Unica: ask the school.',
                },
            ],
            sources: [
                {
                    title: 'Online enrolment',
                    organization: 'Ministero dell’Istruzione e del Merito',
                    usedFor: 'Official enrolment portal',
                },
                {
                    title: 'Ministry of Education and Merit — Enrolment opens for 2026/2027',
                    organization: 'MIM',
                    usedFor: '2026/2027 dates and applications outside Unica',
                },
            ],
        },
        'pagopa-scuola': {
            id: 'pagopa-scuola',
            title: 'Paying for school with Pago In Rete and pagoPA',
            seoTitle: 'Pago In Rete: Paying for School Trips, Canteen and Fees',
            seoDescription: 'How to pay for school trips, insurance, canteen and contributions with Pago In Rete or Unica, and how to get 19% back in your Italian tax return.',
            audience: ['parents'],
            mainEntity: 'Ministry of Education and Merit',
            summary: 'How to pay for school trips, insurance, canteen and contributions with Pago In Rete or Unica, and how to get 19% back in your tax return.',
            synthesis: 'Pago In Rete is the Ministry of Education and Merit’s service for payments to schools, connected to pagoPA. You can also use it from Unica, the platform for families and students. After payment it issues receipts valid for tax purposes.',
            prerequisites: [
                'The parent’s SPID or CIE',
            ],
            whenToDo:
                'When the school issues a payment notice (school trips, insurance, voluntary contributions).',
            whereToDo: 'Unica, Pago In Rete or the IO app.',
            timeToComplete: '5 minutes.',
            practicalDisclaimer: 'Canteen and school bus are often run by the Comune: in that case the notice is on the Comune’s website.',
            doNow: [
                'Sign in to Unica or Pago In Rete with SPID or CIE. The notice may also arrive in the IO app.',
                'Look for the notices in your children’s names.',
                'Pay online, or download the notice and pay at a bank, post office, tobacconist or another shop that accepts pagoPA.',
                'Download the receipt after payment.',
                'Keep it for your tax return.',
            ],
            steps: [
                'Sign in to Unica or Pago In Rete with SPID or CIE. The notice may also arrive in the IO app.',
                'Look for the notices in your children’s names.',
                'Pay online, or download the notice and pay at a bank, post office, tobacconist or another shop that accepts pagoPA.',
                'Download the receipt after payment.',
                'Keep it for your tax return.',
            ],
            dontDo: [
                'Do not make direct bank transfers to the school account unless it is expressly requested (it complicates the accounting).',
                'Do not lose the receipts if you pay in person: you will need them for your taxes.',
            ],
            commonErrors: [
                'Looking for the notice in the wrong place: some schools use the electronic register or another service connected to pagoPA. The school’s circular tells you which.',
                'Paying in cash for an expense you want to deduct: you need a traceable payment.',
                'Waiting until the last day: after the deadline the school may close the payment.',
            ],
            askHelpWhen: [
                'If the payment notice does not appear even though the deadline is close.',
                'If a payment stays “in progress” for too long.',
            ],
            whoCanHelp: [
                'The school office',
                'Pago In Rete support',
            ],
            checklist: [
                'Signed in to Unica or Pago In Rete',
                'Notice found',
                'Student’s name checked',
                'Payment made',
                'Receipt saved for the deduction',
            ],
            faqs: [
                {
                    q: 'Should I use Unica or Pago In Rete?',
                    a: 'It is the same service: Pago In Rete school payments are also available inside Unica.',
                },
                {
                    q: 'How much do I get back in my tax return?',
                    a: '19% of attendance expenses, up to 1,000 euros a year for each student: at most 190 euros each. You need a traceable payment and the receipt.',
                },
                {
                    q: 'The notice does not appear: what do I do?',
                    a: 'Ask the school office. The school creates the notice and links it to the student.',
                },
            ],
            sources: [
                {
                    title: 'What Pago In Rete is (in Italian)',
                    organization: 'Ministry of Education and Merit',
                    usedFor: 'What you can pay, receipts and link with Unica',
                },
                {
                    title: 'Where to pay with pagoPA (in Italian)',
                    organization: 'PagoPA S.p.A.',
                    usedFor: 'Online and in-person payment channels',
                },
                {
                    title: 'Deductible education expenses (Consolidated Income Tax Act, Article 15, in Italian)',
                    organization: 'Normattiva',
                    usedFor: 'Limit of 1,000 euros per student',
                },
            ],
        },
        'libri-cedole-scuola': {
            id: 'libri-cedole-scuola',
            title: 'Textbooks and Book Vouchers',
            seoTitle: 'Free School Books and Book Vouchers in Italy',
            seoDescription:
                'How primary school book vouchers (cedole librarie) work, when lower and upper secondary students can claim book vouchers or refunds based on ISEE.',
            audience: ['parents'],
            mainEntity: 'Comune',
            summary:
                'How to get free textbooks for primary school and refunds for lower and upper secondary school.',
            synthesis:
                'For primary school, books are free through the book voucher system (cedole librarie). For secondary schools, municipalities and regions offer “Buono Libro” vouchers or ISEE-based refunds.',
            prerequisites: ['ISEE below the regional threshold (for lower and upper secondary)', 'Residence in the municipality'],
            whenToDo: 'Between June and September (book purchase period and publication of calls).',
            whereToDo: 'Bookshop (to collect), municipality website (for refunds).',
            timeToComplete: '15 minutes for the online application.',
            practicalDisclaimer:
                'In many regions, primary school books can only be collected from bookshops accredited with your municipality of residence.',
            doNow: [
                'For primary school: download the voucher from the municipality website or wait for the paper copy from the school.',
                'Order the books at a participating bookshop by handing in the voucher.',
                'For lower and upper secondary: check the “Diritto allo Studio” or “Buono Libri” call on the municipality or region website.',
                'Buy the books and keep receipts or itemised invoices without fail.',
                'Submit the online application with your ISEE and the supporting documents requested.',
            ],
            steps: [
                'For primary school: download the voucher from the municipality website or wait for the paper copy from the school.',
                'Order the books at a participating bookshop by handing in the voucher.',
                'For lower and upper secondary: check the “Diritto allo Studio” or “Buono Libri” call on the municipality or region website.',
                'Buy the books and keep receipts or itemised invoices without fail.',
                'Submit the online application with your ISEE and the supporting documents requested.',
            ],
            dontDo: [
                'Do not throw the receipts away: without an itemised receipt (with your tax code) or an invoice, you will not get the refund.',
                'Do not buy second-hand books from private sellers if you want the public refund (it is often refused for lack of a tax invoice).',
            ],
            commonErrors: [
                'Confusing the voucher (free for everyone in primary school) with the book voucher (only for low ISEE in lower and upper secondary).',
                'Getting the book list wrong (always check the official list on the school website).',
                'Forgetting to confirm receipt of the books to the school.',
            ],
            askHelpWhen: [
                'If the bookshop does not accept the voucher.',
                'If your ISEE is just above the threshold (check whether other municipal benefits apply).',
            ],
            whoCanHelp: [
                'The municipality education office',
                'Participating bookshops',
                'Class representatives',
            ],
            checklist: [
                'Primary school voucher downloaded',
                'Official book list checked',
                'Itemised receipts kept',
                'Refund application sent',
                'IBAN for payment entered',
            ],
            sources: [
                {
                    title: 'Right to education: textbooks',
                    organization: 'Ministero dell’Istruzione',
                    usedFor: 'General information on textbook adoption',
                },
            ],
        },
        'mensa-trasporto-scolastico': {
            id: 'mensa-trasporto-scolastico',
            title: 'School Canteen and Transport',
            seoTitle: 'School Canteen and Bus: Enrolment and ISEE Fees',
            seoDescription:
                'How to apply for the school canteen, school bus and pre/post-school services, upload your ISEE for lower fees and request special diets.',
            audience: ['parents'],
            mainEntity: 'Comune',
            summary:
                'How to request school support services and get reduced fees based on your ISEE.',
            synthesis:
                'The canteen and school bus are services run by municipalities. Enrolment is annual and compulsory if you use full-time schooling. Fees are almost always scaled to ISEE income.',
            prerequisites: ['School enrolment confirmed', 'Up-to-date ordinary ISEE'],
            whenToDo: 'Usually between May and July, before the school year starts.',
            whereToDo: 'The website of your municipality of residence.',
            timeToComplete: '15 minutes.',
            practicalDisclaimer:
                'Part of the school canteen cost is deductible from taxes (at 19%).',
            doNow: [
                'Open your municipality’s school services portal.',
                'Enter the child’s details and select the services you need (canteen, school bus, pre/post-school).',
                'Upload your ISEE so the fee band can be calculated (if you do not, you pay the top rate).',
                'State any special diets (medical or religious reasons), attaching a certificate where needed.',
                'Download the provider’s app (for example SpazioScuola) to top up the meal credit.',
            ],
            steps: [
                'Open your municipality’s school services portal.',
                'Enter the child’s details and select the services you need (canteen, school bus, pre/post-school).',
                'Upload your ISEE so the fee band can be calculated (if you do not, you pay the top rate).',
                'State any special diets (medical or religious reasons), attaching a certificate where needed.',
                'Download the provider’s app (for example SpazioScuola) to top up the meal credit.',
            ],
            dontDo: [
                'Do not forget to report food allergies: this is essential for the child’s safety.',
                'Do not run up canteen debts: the municipality can suspend the service or start debt recovery.',
            ],
            commonErrors: [
                'Thinking that school enrolment automatically includes the canteen (they are separate applications).',
                'Not cancelling the meal when the child is absent (you pay for a meal you do not use).',
                'Entering the wrong school bus stop in the application.',
            ],
            askHelpWhen: [
                'If you have temporary financial difficulties (you can ask social services for an exemption).',
                'If the transport service does not cover your area.',
            ],
            whoCanHelp: [
                'The municipality education office',
                'The catering company',
                'The parents’ canteen committee',
            ],
            checklist: [
                'Canteen application sent',
                'ISEE uploaded to the portal',
                'Special diet certificate sent',
                'Meal top-up app downloaded',
                'School bus enrolment confirmed',
            ],
            sources: [
                {
                    title: 'Municipal school services',
                    organization: 'Anci',
                    usedFor: 'General references on local services',
                },
            ],
        },
        'cyberbullismo-cosa-fare': {
            id: 'cyberbullismo-cosa-fare',
            title: 'Cyberbullying: What to Do',
            seoTitle: 'Cyberbullying: Immediate Steps and Legal Protection in Italy',
            seoDescription:
                'How to save evidence, report the content, involve the school’s cyberbullying officer, ask the Garante Privacy for removal and report to the Polizia Postale.',
            audience: ['parents', 'teachers', 'minors'],
            mainEntity: 'Polizia Postale / Scuola',
            summary:
                'Immediate actions to protect a child who is a victim of online bullying and to activate legal protections.',
            synthesis:
                'Cyberbullying means harassment, insults, blackmail or private content spread online against a minor. It is not an offence of its own, but many of these acts are (threats, defamation, sharing intimate images). Law 71/2017 allows victims to request removal of the content and a Questore warning for minors over 14.',
            prerequisites: ['Evidence of the harassment (screenshots, links)'],
            whenToDo: 'As soon as you realise a child is the target of systematic online attacks.',
            whereToDo: 'Online (Garante and police) and at school.',
            timeToComplete: 'Immediate (emergency phase).',
            practicalDisclaimer:
                'A report to the Garante can be filed directly by the minor if they are over 14.',
            doNow: [
                'Collect the evidence: take screenshots of messages, posts and comments before they are deleted.',
                'Do not reply to the attacks and do not feed the conflict.',
                'Report the content to the social network or website and ask for it to be removed.',
                'Contact the school’s cyberbullying officer (every school must have one).',
                'If the content is not removed within 48 hours, file a report with the Garante Privacy.',
                'Consider a report to the Polizia Postale or a request for a Questore warning.',
            ],
            steps: [
                'Collect the evidence: take screenshots of messages, posts and comments before they are deleted.',
                'Do not reply to the attacks and do not feed the conflict.',
                'Report the content to the social network or website and ask for it to be removed.',
                'Contact the school’s cyberbullying officer (every school must have one).',
                'If the content is not removed within 48 hours, file a report with the Garante Privacy.',
                'Consider a report to the Polizia Postale or a request for a Questore warning.',
            ],
            dontDo: [
                'Do not underrate the problem: online psychological harm is real and persistent.',
                'Do not delete the evidence out of shame: it is essential to stop the bully.',
                'Do not confront the bully’s family on your own: use the official channels.',
            ],
            commonErrors: [
                'Thinking that blocking the user is enough (the bully can create other profiles or continue in closed groups).',
                'Not involving the school because you think it only concerns private life.',
                'Waiting too long in the hope it will pass on its own.',
            ],
            askHelpWhen: [
                'If the child shows signs of serious distress, isolation or self-harm.',
                'If the threats are serious or extortionate.',
            ],
            whoCanHelp: [
                'Polizia Postale (commissariatodips.it)',
                'Garante per la protezione dei dati personali',
                'The school’s cyberbullying officer',
                'Telefono Azzurro (1.96.96)',
            ],
            checklist: [
                'Screenshots saved',
                'Report sent to the social network',
                'School informed',
                'Garante report sent (if needed)',
                'Psychological support activated',
            ],
            sources: [
                {
                    title: 'Law 71/2017 on cyberbullying',
                    organization: 'Garante Privacy',
                    usedFor: 'Rules and reporting forms',
                },
            ],
        },
        'bullismo-protocollo-scuola': {
            id: 'bullismo-protocollo-scuola',
            title: 'Bullying: The School Protocol',
            seoTitle: 'Bullying and Cyberbullying: What the School Must Do',
            seoDescription:
                'How to file a formal report with the headteacher, what the school must activate for the victim and the bully, and how to escalate to the Regional School Office or the GIT.',
            audience: ['parents', 'teachers'],
            mainEntity: 'Ministero dell’Istruzione e del Merito',
            summary:
                'What the school is legally required to do when a case of bullying is reported.',
            synthesis:
                'Every school must have an internal protocol for handling bullying. It requires appointing a designated officer, activating support measures for both the victim and the bully, and mandatory communication with families and, in serious cases, with the authorities.',
            prerequisites: ['A written or verbal report to the headteacher (Dirigente Scolastico)'],
            whenToDo:
                'When you learn of bullying that has taken place inside the school or that affects school life.',
            doNow: [
                'Send a formal report (email or PEC) to the headteacher and the school’s anti-bullying officer.',
                'Request a meeting with the class council (Consiglio di Classe) to review the relational climate.',
                'The school must activate supervision measures and, where necessary, disciplinary sanctions with an educational purpose.',
                'Check whether the school has activated prevention projects or psychological support.',
                'In extreme cases, request intervention from the GIT (Gruppo d’Intervento Territoriale, the local intervention group).',
            ],
            steps: [
                'Send a formal report (email or PEC) to the headteacher and the school’s anti-bullying officer.',
                'Request a meeting with the class council (Consiglio di Classe) to review the relational climate.',
                'The school must activate supervision measures and, where necessary, disciplinary sanctions with an educational purpose.',
                'Check whether the school has activated prevention projects or psychological support.',
                'In extreme cases, request intervention from the GIT (Gruppo d’Intervento Territoriale, the local intervention group).',
            ],
            dontDo: [
                'Do not accept the school minimising it by saying it is “just a joke”.',
                'Do not try to resolve the matter by speaking directly to the bullying student: always go through the institution or the parents.',
            ],
            commonErrors: [
                'Thinking the school is not responsible if the bullying happens just outside the gates or via chat (its educational responsibility remains).',
                'Not putting reports in writing.',
            ],
            askHelpWhen: [
                'If the school does nothing after the report.',
                'If the sanctions make the situation worse for the victim.',
            ],
            whoCanHelp: [
                'The headteacher (Dirigente Scolastico)',
                'The school’s anti-bullying officer',
                'The Regional School Office (USR)',
                'Parents’ associations',
            ],
            whereToDo: 'At the school.',
            timeToComplete: 'Variable, depending on severity.',
            practicalDisclaimer:
                'The school has civil liability for “culpa in vigilando” (failure to supervise) if it does not intervene adequately.',
            sources: [
                {
                    title: 'National bullying guidelines',
                    organization: 'Ministero dell’Istruzione',
                    usedFor: 'National guidelines.',
                },
            ],
            checklist: [
                'Written report sent',
                'Meeting with the headteacher held',
                'Anti-bullying officer contacted',
                'Action plan agreed',
                'Regular monitoring scheduled',
            ],
        },
        'sexting-minori-orientamento': {
            id: 'sexting-minori-orientamento',
            title: 'Sexting Between Minors',
            seoTitle: 'Sexting Between Minors: Legal and Emotional Risks',
            seoDescription:
                'Why intimate images shared between peers can be a criminal offence in Italy, how to explain digital consent and what to do if a photo spreads.',
            audience: ['parents', 'minors'],
            mainEntity: 'Polizia Postale',
            summary:
                'Understanding the legal and relationship risks of sharing intimate images between peers.',
            synthesis:
                'Sexting between minors often starts as a game or a sign of trust, but it carries very serious legal (child sexual abuse material) and psychological risks. The key message is that an image sent leaves the control of the person who made it, for good.',
            prerequisites: ['An open conversation about sexuality and digital life'],
            whenToDo:
                'As prevention before they start using social media, or at once if you discover a photo exchange.',
            whereToDo: 'At home (the conversation) and the courts (if necessary).',
            timeToComplete: 'Ongoing.',
            practicalDisclaimer:
                'In Italy, producing and sharing child sexual abuse material is severely punished even when the material shows the sender.',
            doNow: [
                'Explain “digital consent”: a photo given to one person is not given to everyone.',
                'Warn about the legal risks: sharing intimate photos of minors is a criminal offence, even between peers.',
                'If a photo has already spread, do not punish: protect. The priority is stopping the spread.',
                'Ask the Polizia Postale for help in trying to block the links.',
                'Work on empathy: help them understand the harm done to the person whose privacy is violated.',
            ],
            steps: [
                'Explain “digital consent”: a photo given to one person is not given to everyone.',
                'Warn about the legal risks: sharing intimate photos of minors is a criminal offence, even between peers.',
                'If a photo has already spread, do not punish: protect. The priority is stopping the spread.',
                'Ask the Polizia Postale for help in trying to block the links.',
                'Work on empathy: help them understand the harm done to the person whose privacy is violated.',
            ],
            dontDo: [
                'Do not react with anger or by taking the phone away for months: you risk closing the only channel exactly when they need it most.',
                'Do not wave it away as “kids’ stuff”.',
            ],
            commonErrors: [
                'Thinking that apps with “disappearing” messages (Snapchat, Telegram) are safe (people can take screenshots or photograph the screen with another phone).',
                'Ignoring that possessing intimate photos of peers is an offence in itself.',
            ],
            askHelpWhen: [
                'If the victim is being blackmailed (sextortion).',
                'If the photos are circulating in large group chats.',
            ],
            whoCanHelp: ['Polizia Postale', 'Family counselling centres', 'School psychologists'],
            checklist: [
                'Preventive conversation held',
                'Legal risks explained',
                'Screenshot risk explained',
                'Climate of trust created',
                'Parental controls active',
            ],
            sources: [
                {
                    title: 'Sexting and online risks',
                    organization: 'Generazioni Connesse',
                    usedFor: 'Educational material for families',
                },
            ],
        },
        'grooming-scuola': {
            id: 'grooming-scuola',
            title: 'Grooming: Online Solicitation of Minors',
            seoTitle: 'Grooming: Recognising Online Solicitation of Minors',
            seoDescription:
                'How an adult builds a fake friendship, what signs should alert parents and teachers, and how to save the evidence and report grooming to the Polizia Postale.',
            audience: ['parents', 'minors'],
            mainEntity: 'Polizia Postale',
            summary:
                'Recognising online grooming techniques and protecting children from offenders.',
            synthesis:
                'Grooming is the online solicitation of minors through psychological manipulation. The adult pretends to be a peer or a friend to gain the child’s trust and then obtain intimate material or a real-life meeting.',
            prerequisites: ['A child who uses online games, social media or chat'],
            whenToDo:
                'Always, as prevention, or if the child shows suspicious behaviour (secrecy, gifts from strangers).',
            doNow: [
                'Monitor unusual contacts on social media and in games (for example Roblox, Fortnite, Discord).',
                'Explain to the child that they must never accept “friendships” from people they do not know in person.',
                'Teach them never to turn on the webcam with strangers.',
                'If you suspect grooming, do not confront the offender: go straight to the Polizia Postale.',
                'Save every conversation, user ID and chat timestamp.',
            ],
            steps: [
                'Monitor unusual contacts on social media and in games (for example Roblox, Fortnite, Discord).',
                'Explain to the child that they must never accept “friendships” from people they do not know in person.',
                'Teach them never to turn on the webcam with strangers.',
                'If you suspect grooming, do not confront the offender: go straight to the Polizia Postale.',
                'Save every conversation, user ID and chat timestamp.',
            ],
            dontDo: [
                'Do not leave children alone in chats for hours with no supervision.',
                'Do not think that a “verified profile” or a photo of a young boy guarantees identity.',
            ],
            commonErrors: [
                'Underrating digital “gifts” (game skins, virtual currency) used to groom.',
                'Thinking it only happens to children with public profiles (grooming often happens in private chats).',
                'Deleting the chat in anger: it is essential evidence for an arrest.',
            ],
            askHelpWhen: [
                'If the child has already sent photos or arranged a meeting.',
                'If the adult threatens the child with spreading secrets.',
            ],
            whoCanHelp: [
                'Polizia Postale',
                'Specialised associations (for example Meter)',
                '114 Childhood Emergency number',
            ],
            whereToDo: 'Online, and by filing a report with the authorities.',
            timeToComplete: 'Constant monitoring.',
            practicalDisclaimer:
                'The grooming of minors is an offence even when no physical meeting takes place.',
            sources: [
                {
                    title: 'Online grooming',
                    organization: 'Polizia di Stato',
                    usedFor: 'Security handbook.',
                },
            ],
            checklist: [
                'Privacy settings checked',
                'Webcam covered when not in use',
                'Conversation about strangers held',
                'Game history monitored',
                'Police reporting app downloaded',
            ],
        },
        'privacy-foto-minori': {
            id: 'privacy-foto-minori',
            title: 'Children’s Photo Privacy',
            seoTitle: 'Publishing Photos of Children: Consent and Privacy Rules',
            seoDescription:
                'Why both parents must consent, how to remove location metadata and which images of children should never go online, from school to social media.',
            audience: ['parents', 'teachers'],
            mainEntity: 'Garante Privacy',
            summary:
                'Rules and advice for posting photos of children or pupils without breaking the law or their safety.',
            synthesis:
                'Publishing photos of minors online (sharenting) exposes them to child sexual abuse material and identity theft. The law requires the consent of BOTH parents. Minors have a right to their own image and can ask for removal later.',
            prerequisites: ['Photos of minors you want to publish'],
            whenToDo: 'Before uploading photos to Facebook, Instagram or school websites.',
            whereToDo: 'Social media settings and everyday behaviour.',
            timeToComplete: '5 minutes to set privacy.',
            practicalDisclaimer:
                'Italian case law is increasingly strict: one parent can force the other to remove children’s photos from social media.',
            doNow: [
                'Avoid posting photos where the child is clearly recognisable (use emoji or shots from behind).',
                'Never post photos in swimwear, during bath time or in intimate situations.',
                'Remove location metadata from the photos before uploading.',
                'Always get the other parent’s consent before publishing (it is a legal requirement).',
                'Use private profiles and limit who can see the images.',
            ],
            steps: [
                'Avoid posting photos where the child is clearly recognisable (use emoji or shots from behind).',
                'Never post photos in swimwear, during bath time or in intimate situations.',
                'Remove location metadata from the photos before uploading.',
                'Always get the other parent’s consent before publishing (it is a legal requirement).',
                'Use private profiles and limit who can see the images.',
            ],
            dontDo: [
                'Do not create social profiles “in the child’s name” run by the parents: it breaks the terms of service and harms their future privacy.',
                'Do not post photos of classmates without their parents’ written consent.',
            ],
            commonErrors: [
                'Thinking that deleting the photo from the profile removes it from the web (someone may have saved it already).',
                'Posting photos with the school uniform or in front of the house (it reveals where the child lives and studies).',
                'Ignoring the child’s wishes if they ask not to be posted.',
            ],
            askHelpWhen: [
                'If you discover your child’s photos have been stolen or reused elsewhere.',
                'If the other parent publishes photos without your consent (you can turn to a court).',
            ],
            whoCanHelp: ['Garante Privacy', 'A family lawyer', 'Polizia Postale'],
            checklist: [
                'Other parent’s consent obtained',
                'Face covered or not visible',
                'Location removed',
                'Profile set to private',
                'School informed about photo permissions',
            ],
            sources: [
                {
                    title: 'Sharenting document',
                    organization: 'Garante Privacy',
                    usedFor: 'Guidelines on sharing photos',
                },
            ],
        },
        'segnalazione-contenuti-online': {
            id: 'segnalazione-contenuti-online',
            title: 'Reporting Online Content',
            seoTitle: 'How to Report Harmful Content Online in Italy',
            seoDescription:
                'Use the report button on each platform, choose the right category, protect children’s content and turn to the Polizia Postale when the material is illegal.',
            audience: ['parents', 'minors', 'teachers'],
            mainEntity: 'Garante Privacy / Social Networks',
            summary:
                'A quick guide to reporting dangerous videos, posts or profiles on the main platforms.',
            synthesis:
                'Every digital platform has internal tools to report breaches of its terms (violence, hate, nudity, bullying). If the internal report is not enough, you can turn to the national authorities.',
            prerequisites: ['A link to the content or the profile name'],
            whenToDo:
                'When you come across content that violates someone’s dignity, privacy or safety.',
            whereToDo: 'Inside the social media apps.',
            timeToComplete: '2 minutes.',
            practicalDisclaimer:
                'Reporting is the first digital civic duty to keep the web safe.',
            doNow: [
                'Use the “Report” button on every post or video (usually in the three dots at the top right).',
                'Choose the right category (for example “Harassment”, “Explicit content”).',
                'If the content involves a child, choose the specific child-protection option.',
                'Do not share the content “out of outrage”: you only help the algorithm spread it further.',
                'If the content is illegal (for example child sexual abuse material), use the Polizia Postale portal instead of the report button.',
            ],
            steps: [
                'Use the “Report” button on every post or video (usually in the three dots at the top right).',
                'Choose the right category (for example “Harassment”, “Explicit content”).',
                'If the content involves a child, choose the specific child-protection option.',
                'Do not share the content “out of outrage”: you only help the algorithm spread it further.',
                'If the content is illegal (for example child sexual abuse material), use the Polizia Postale portal instead of the report button.',
            ],
            dontDo: [
                'Do not mass-report content you simply dislike: you weaken the tool.',
                'Do not assume the report is anonymous for the platform (it is anonymous towards the reported user).',
            ],
            commonErrors: [
                'Thinking that a single report leads to immediate removal (it often takes several reports or a human review).',
                'Not saving the link before reporting (the authorities may need it).',
            ],
            askHelpWhen: [
                'If you are the victim of an unfair report that got your profile blocked.',
                'If the dangerous content is not removed despite the reports.',
            ],
            whoCanHelp: ['The platform’s technical support', 'Garante Privacy', 'Polizia Postale'],
            checklist: [
                'Link saved',
                'Internal report sent',
                'Correct category chosen',
                'No sharing done',
                'Report to the authorities (if serious)',
            ],
            sources: [
                {
                    title: 'Report content to the Garante',
                    organization: 'Garante Privacy',
                    usedFor: 'Links to official reporting services',
                },
            ],
        },
        'dsa-bes-orientamento': {
            id: 'dsa-bes-orientamento',
            title: 'DSA and BES: Basic Orientation',
            seoTitle: 'DSA and BES in Italian Schools: First Steps for Families',
            seoDescription:
                'How to request a diagnostic assessment, deliver the certificate to the school and agree a Personalised Teaching Plan with compensatory tools and dispensations.',
            audience: ['parents', 'teachers'],
            mainEntity: 'ASL / Scuola',
            summary: 'First steps to manage learning disorders and special educational needs.',
            synthesis:
                'DSA (dyslexia, dysgraphia and similar) and BES are conditions that need tailored teaching. Law 170/2010 guarantees students with DSA compensatory tools and dispensations through a Personalised Teaching Plan (PDP).',
            prerequisites: ['A suspicion of persistent difficulty in reading, writing or arithmetic'],
            whenToDo:
                'When teachers report difficulties or parents notice excessive fatigue in studying.',
            whereToDo: 'The local health authority (ASL) and the school.',
            timeToComplete: 'A few months for the diagnostic process.',
            practicalDisclaimer:
                'Students with DSA are entitled to the same measures in the final state exam and in university entrance tests.',
            doNow: [
                'Talk to the teachers to see whether the difficulties are widespread.',
                'Request a diagnostic assessment at the ASL or an accredited centre.',
                'Deliver the official certificate to the school office.',
                'Work with the school to draft the PDP (Personalised Teaching Plan).',
                'Check that the PDP includes the tools needed (for example speech synthesis, concept maps, extra time).',
            ],
            steps: [
                'Talk to the teachers to see whether the difficulties are widespread.',
                'Request a diagnostic assessment at the ASL or an accredited centre.',
                'Deliver the official certificate to the school office.',
                'Work with the school to draft the PDP (Personalised Teaching Plan).',
                'Check that the PDP includes the tools needed (for example speech synthesis, concept maps, extra time).',
            ],
            dontDo: [
                'Do not treat DSA as an illness: it is a feature of neurodevelopment.',
                'Do not refuse compensatory tools as an “unfair helper”: they level the playing field.',
            ],
            commonErrors: [
                'Waiting too long for the diagnosis in the hope the child will “bloom”.',
                'Thinking the PDP is the same for everyone: it must be built around each student.',
                'Forgetting that the DSA certificate must be updated at every change of school stage.',
            ],
            askHelpWhen: [
                'If the school does not apply the measures set out in the PDP.',
                'If the student feels frustrated and refuses to study.',
            ],
            whoCanHelp: [
                'AID (Italian Dyslexia Association)',
                'A child neuropsychiatrist',
                'The school’s DSA officer',
                'A speech therapist or educational psychologist',
            ],
            checklist: [
                'Diagnosis obtained',
                'Certificate delivered to the school office',
                'PDP meeting held',
                'PDP signed by the parents',
                'Digital tools ready',
            ],
            sources: [
                {
                    title: 'Law 170/2010 on DSA',
                    organization: 'AID Italia',
                    usedFor: 'Legal information and support',
                },
            ],
        },
    },
}
