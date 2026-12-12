import type { ParentAgeGuide, ParentSituation, PlanPhase } from '@/data/education'

export interface EnLearningPathData {
    title: string
    description: string
    audience: string
    estimatedDuration: string
    level: string
    typeLabel: string
    cta: string
    seoTitle: string
    seoDescription: string
}

export const EN_PATHS_HUB = {
    seoTitle: 'Guided Pathways for Every Situation',
    seoDescription:
        'Ordered sequences of practical civic guides for real-life situations: first digital documents, losing a job, account security, families and newcomers in Italy.',
    badge: 'Step-by-Step Pathways',
    title: 'Find the situation closest to yours',
    description:
        'We have grouped our guides together so you can find the right information faster, based on what you are going through.',
    courtesyNotice:
        'This is a courtesy translation. Pathways marked (IT) link to modules currently available in Italian while our phase-by-phase English translation continues.',
    guidesUnit: 'GUIDES',
    openPath: 'Open pathway',
    ctaTitle: 'Prefer to explore on your own?',
    ctaDescription:
        'All guides are also organised by topic so you can consult them individually or in any order you like.',
    ctaButton: 'Open the full catalogue',
} as const

export const EN_PATH_DETAIL_UI = {
    backToAll: 'Back to all pathways',
    pathwayPrefix: 'Pathway',
    estimatedDuration: 'Estimated duration:',
    audience: 'Audience:',
    contents: 'Contents:',
    modulesUnit: 'Modules',
    stepsHeading: 'The steps in this pathway',
    orderedStagesUnit: 'ordered stages',
    startLabel: 'Start',
    italianOnlyNote: 'Italian guide',
    courtesyNotice: 'This is a courtesy translation. The official Italian sources prevail.',
    relatedHeading: 'You might also find helpful...',
    supportHeading: 'Need tailored support?',
    supportBody:
        'If during this pathway you come across topics that worry you or you are going through a difficult situation, do not hesitate to contact us or consult the SOS Area.',
    contactCta: 'Contact an expert',
    sosCta: 'View SOS Area',
} as const

export const EN_LEARNING_PATHS: Record<string, EnLearningPathData> = {
    'inizia-da-qui': {
        title: 'Start here',
        description:
            'The essential steps to build a solid foundation in digital safety. Ideal if you want to understand how to protect yourself without stress.',
        audience: 'Everyone',
        estimatedDuration: '1 hour',
        level: 'basic',
        typeLabel: 'onboarding',
        cta: 'Start the pathway',
        seoTitle: 'Start Here: Digital Safety Foundations | Guided Pathway',
        seoDescription:
            'The fundamental guides for building solid digital security in Italy: first aid, passwords, scams and smartphone privacy.',
    },
    'proteggi-account': {
        title: 'Protect your accounts',
        description:
            'A practical yet accessible pathway to lock down your social media, email and online accounts and know what to do if something goes wrong.',
        audience: 'Everyone',
        estimatedDuration: '1 hour 30 mins',
        level: 'intermediate',
        typeLabel: 'security',
        cta: 'Secure your data',
        seoTitle: 'Protect Your Accounts & Passwords | Guided Pathway',
        seoDescription:
            'Lock down email, social profiles and smartphone privacy settings with step-by-step checks and security guides.',
    },
    'sos-digitale': {
        title: 'If something has happened to you',
        description:
            'Emergency protocols for critical situations: blackmail, identity theft, stalking or unauthorised access to your profiles.',
        audience: 'Anyone in an emergency',
        estimatedDuration: '1 hour (situational)',
        level: 'advanced',
        typeLabel: 'emergency',
        cta: 'Get help now',
        seoTitle: 'Digital SOS: Emergency Recovery Protocols | Guided Pathway',
        seoDescription:
            'Immediate response protocols for hijacked accounts, sextortion blackmail, cyberstalking, doxxing and SIM-swapping.',
    },
    'relazioni-social': {
        title: 'Relationships and online safety',
        description:
            'Manage social media safely, understand the risks of online relationships and learn how to protect yourself from grooming, stalking and other digital abuse.',
        audience: 'Teenagers and young adults',
        estimatedDuration: '2 hours',
        level: 'basic',
        typeLabel: 'relational',
        cta: 'Browse safely',
        seoTitle: 'Relationships & Online Safety | Guided Pathway',
        seoDescription:
            'Guides on recognising online grooming, handling blackmail, stopping cyberstalking and managing social media safely.',
    },
    'genitori-famiglie': {
        title: 'Parents and school',
        description:
            'How to support children in the digital world and handle school and family risks linked to technology.',
        audience: 'Parents and families',
        estimatedDuration: '1 hour 30 mins',
        level: 'basic',
        typeLabel: 'parent',
        cta: 'Support your family',
        seoTitle: 'Parents & School: Family Digital Guidance | Guided Pathway',
        seoDescription:
            'Practical guides for parents and families covering online grooming prevention, parental controls, sharenting and school rules.',
    },
    'truffe-soldi': {
        title: 'Scams and money',
        description:
            'Protect your savings and learn how to spot the warning signs of phishing, smishing and scams on online marketplaces.',
        audience: 'Everyone',
        estimatedDuration: '1 hour',
        level: 'intermediate',
        typeLabel: 'citizen',
        cta: 'Protect your savings',
        seoTitle: 'Scams & Money: Phishing and Banking Protection | Guided Pathway',
        seoDescription:
            'Learn to recognise phishing emails, fake courier SMS texts, Vinted/Subito scams and bank fraud in Italy.',
    },
    'documenti-essenziali': {
        title: 'Essential documents',
        description:
            'Everything you need to manage your digital identity and core documents in Italy: SPID (Public Digital Identity System), CIE (Electronic Identity Card) and Tessera Sanitaria (health card).',
        audience: 'All citizens and residents',
        estimatedDuration: '30 minutes',
        level: 'basic',
        typeLabel: 'citizen',
        cta: 'Manage your documents',
        seoTitle: 'Essential Documents in Italy: SPID, CIE & Digital ID | Guided Pathway',
        seoDescription:
            'Step-by-step guide to Italian essential documents: SPID digital identity, CIE card, IT-Wallet and pagoPA payments.',
    },
    'lavoro-e-diritti': {
        title: 'Work and rights',
        description:
            'Practical guides for navigating employment in Italy: NASpI (unemployment benefit), online resignations and key INPS (social security) services.',
        audience: 'Workers and jobseekers',
        estimatedDuration: '45 minutes',
        level: 'basic',
        typeLabel: 'worker',
        cta: 'Know your rights',
        seoTitle: 'Work & Rights in Italy: Contracts, Resignations & NASpI | Guided Pathway',
        seoDescription:
            'Understand Italian employment procedures: NASpI unemployment support, mandatory online resignations and INPS services.',
    },
}

export const EN_IT_ONLY_MODULE_SUMMARIES: Record<string, { title: string; description: string }> = {
    'modulo-01-primo-soccorso': {
        title: 'Digital First Aid',
        description:
            'Emergency protocols to react immediately to hijacked accounts, blackmail and lost or stolen devices.',
    },
    'modulo-01b-primo-soccorso': {
        title: 'Digital First Aid (Specific Cases)',
        description:
            'Procedures for rarer but severe emergencies: doxxing, SIM swapping and targeted banking scams.',
    },
    'modulo-02-account-security': {
        title: 'Account & Password Security',
        description:
            'Practical procedures to lock down your digital logins and protect your identity online.',
    },
    'modulo-02b-account-security': {
        title: 'Privacy & Security Checkup',
        description:
            'Guided checks to see what Google, Facebook and Instagram know about you, and how to lock down your data.',
    },
    'modulo-04-sextortion-ricatti': {
        title: 'Sextortion & Sexual Blackmail',
        description:
            'Strict protocols for handling extortion with intimate images, blocking technical spread and seeking Italian Data Protection Authority remedies.',
    },
    'modulo-05-grooming-minori': {
        title: 'Grooming & Child Protection',
        description:
            'Recognise the stages of online grooming, warning signs in minors and intervention protocols from Polizia Postale (Cybercrime Police) and Save the Children.',
    },
    'modulo-05b-grooming-minori': {
        title: 'Grooming (Education & Gaming)',
        description:
            'How to explain online grooming to children and protect them during online gaming sessions.',
    },
    'modulo-06-stalking-doxxing': {
        title: 'Cyberstalking & Doxxing',
        description:
            'Defend yourself against online persecution and unlawful disclosure of personal data with Questore warnings and Garante Privacy complaints.',
    },
    'modulo-06b-stalking-doxxing': {
        title: 'Cyberstalking (Legal Protections & Spyware)',
        description:
            'How to stop stalking through a formal Questore (provincial police chief) warning and detect spyware on a phone.',
    },
    'modulo-07-privacy-smartphone': {
        title: 'Smartphone Privacy',
        description:
            'Manage app permissions, protect your data on the move and follow the emergency protocol if your device is lost or stolen.',
    },
    'modulo-07b-privacy-smartphone': {
        title: 'Smartphone Privacy (Advanced)',
        description:
            'Advanced defence techniques: sensitive permission audits and biometric settings management.',
    },
    'modulo-08-scuola-famiglia': {
        title: 'School & Digital Family Life',
        description:
            'Practical guides for parents and educators to manage children’s online life and Italian school admin safely.',
    },
    'modulo-08b-scuola-famiglia': {
        title: 'School & Family (In Depth)',
        description:
            'Detailed analysis of sharenting risks and the legal consequences of sexting among minors in Italy.',
    },
    'modulo-15-sicurezza-avanzata': {
        title: 'Advanced Digital Security',
        description:
            'Focused guides on checking suspicious emails, spoofing protection and smartphone privacy hardening.',
    },
    'modulo-16-famiglia-minori': {
        title: 'Family & Minors Online Safety',
        description:
            'First-24-hour cyberbullying action, helping minors targeted by blackmail, gaming chat risks and sharenting prevention.',
    },
    'modulo-18-consumatori': {
        title: 'Consumer Rights & Protection',
        description:
            'Using the 14-day cooling-off right, blocking unwanted premium mobile subscriptions (VAS) and safe marketplace buying.',
    },
}

export const EN_SCHOOLS_HUB = {
    seoTitle: 'Digital Civic Education: Free Kits for Schools & Teachers',
    seoDescription:
        'Free teaching packs, 45–60 minute lesson plans and printable classroom kits on cyberbullying, online scams and digital citizenship in Italy.',
    badge: 'Hub for Teachers & Educators',
    title: 'Bring digital awareness into the classroom, straight away.',
    description:
        'Busssola provides free, open, ready-to-use teaching materials. Designed for teachers, students and families covering digital civic education.',
    courtesyNotice:
        'This is a courtesy translation of Busssola’s Italian school hub, aligned with Italy’s Law 92/2019 (Civic Education) and Law 71/2017 (Cyberbullying). The official Italian sources prevail.',
    highlights: [
        { value: '100% Free', label: 'Public Resource' },
        { value: 'IWB Ready', label: 'Classroom Projection' },
        { value: 'Zero Login', label: 'Maximum Privacy' },
    ],
    materialsTitle: 'Ready-to-use materials',
    materialsIntro:
        'Ten complete lesson plans: learning objectives, timed stages, classroom activities, discussion questions, assessment, inclusion, what to do if a student confides in you and a message for families. Every plan is printable.',
    minutesUnit: 'min',
    openPlanCta: 'Open full lesson plan',
    protocolsTitle: 'Protocols',
    protocolsIntro: 'Structured resources for handling critical situations and digital dynamics in class.',
    seeResourceCta: 'View resource',
    printTitle: 'Print-optimised',
    printBody:
        'Every guide and checklist is ready to print cleanly in black and white (Ctrl+P / Cmd+P). Ideal for classrooms without an internet connection or handouts for families.',
} as const

export const EN_TEACHER_TOOLS = [
    {
        title: 'Cyberbullying: first 24 hours',
        desc: 'What to do when a report of bullying, cyberbullying or blackmail arrives: evidence preservation, content removal and involving the school.',
        link: '/moduli/modulo-16-famiglia-minori/',
    },
    {
        title: 'Family Digital Pact',
        desc: 'A shared agreement framework to give families for responsible, balanced web use.',
        link: '/moduli/modulo-08-scuola-famiglia',
    },
    {
        title: 'Parent guide',
        desc: 'What to do by age group (ages 6–10, 11–13, 14–17), warning signs and immediate steps if something happens.',
        link: '/scuole/genitori/',
    },
    {
        title: 'Classroom projection guides',
        desc: 'Translated practical guides structured for group reading on an interactive whiteboard (LIM / IWB).',
        link: '/moduli',
    },
] as const

export const EN_SAFEGUARDING_BASE = [
    'Listen without judging and without asking intrusive or leading questions: thank the student for speaking up.',
    'Do not promise to keep a secret: explain that to protect them you must involve adults who can help.',
    'Inform the Headteacher (Dirigente scolastico) and the school’s designated bullying and cyberbullying coordinator (referente cyberbullismo, Law 71/2017) straight away.',
    'Never ask to forward, save or show you intimate images of minors: even possessing or forwarding them is a criminal offence. Record only what you were told, with date and time.',
    'If there is immediate danger, call 112. For support to minors and families in Italy, 114 Emergenza Infanzia (Children’s Emergency Line) is free and operates 24/7.',
]

export interface EnTeacherPlanData {
    title: string
    target: string
    type: string
    summary: string
    objectives: string[]
    competences: string[]
    materials: string[]
    phases: PlanPhase[]
    activity: { title: string; steps: string[] }
    discussion: string[]
    assessment: string[]
    inclusion: string[]
    safeguarding: string[]
    parentMessage: string
    extensions: string[]
}

export const EN_PLAN_DETAIL_UI = {
    backToAll: 'All materials for teachers',
    planPrefix: 'Lesson plan',
    minutesUnit: 'minutes',
    groupWork: 'Group work',
    printLabel: 'Print this lesson plan',
    objectivesHeading: 'Learning objectives',
    competencesHeading: 'Competences & curriculum links',
    materialsHeading: 'Materials',
    phasesHeading: 'Lesson flow',
    phaseMinUnit: 'min',
    activityPrefix: 'Activity:',
    discussionHeading: 'Discussion questions',
    assessmentHeading: 'Checking understanding & assessment',
    inclusionHeading: 'Inclusion, BES (Special Educational Needs) & DSA (Specific Learning Differences)',
    safeguardingHeading: 'If a student confides in you',
    familyMessageHeading: 'Message for families',
    familyMessageHintBefore: 'You can copy this into your school online register (registro elettronico). For more depth, families can read the',
    familyMessageHintLink: 'parent guide',
    familyMessageHintAfter: '.',
    lessonsHeading: 'Busssola lessons to project or assign',
    fullModulePrefix: 'Full module:',
    openModuleCta: 'open the module',
    extensionsHeading: 'Further extensions',
    footerText:
        'Free Busssola teaching resource for classroom use (courtesy translation; the official Italian sources prevail). Last reviewed: 6 December 2026. These notes do not replace your school’s internal regulations, anti-bullying protocol or professional advice.',
} as const

export const EN_TEACHER_PLANS: Record<string, EnTeacherPlanData> = {
    'phishing-e-truffe-online': {
        title: 'Phishing and online scams',
        target: 'Lower and upper secondary school (ages 11–18)',
        type: 'Theory lesson with group workshop',
        summary:
            'Students learn how to recognise fake SMS texts, emails and messages by analysing real-world examples and writing their own personal verification rule.',
        objectives: [
            'Spot the classic warning signs of a phishing or smishing message (urgency, links, code requests).',
            'Understand why an OTP (one-time passcode) or PIN must never be shared.',
            'Know what to do if you have already clicked a link or entered details.',
        ],
        competences: [
            'Civic Education (Law 92/2019) — digital citizenship: online safety and protection of personal data.',
            'DigComp 2.2 — area 4 “Safety”: protecting devices, personal data and privacy.',
        ],
        materials: [
            'Interactive whiteboard (LIM / IWB) or projector with the lesson “How to Recognise Phishing” open.',
            '6–8 printed or projected message examples (half genuine, half fake), with personal data redacted.',
            '“True or false” cards for groups of 3–4 students.',
        ],
        phases: [
            {
                name: 'Starter',
                minutes: 5,
                description:
                    'Ask the class: “Have you ever received a message telling you to click straight away?”. Collect examples without names.',
            },
            {
                name: 'Explanation',
                minutes: 12,
                description:
                    'Present the five warning signs: strange sender, urgency or threat, shortened or wrong link, request for codes or personal details, and prizes that look too good to be true.',
            },
            {
                name: 'Group exercise',
                minutes: 18,
                description:
                    'Each group sorts the messages into “genuine” or “fake” and underlines the clues. They have one minute per message.',
            },
            {
                name: 'Feedback',
                minutes: 10,
                description:
                    'Each group explains one case. Correct together and demonstrate how to verify safely: open the official app or type the official web address yourself, never via the link.',
            },
            {
                name: 'Wrap-up',
                minutes: 5,
                description:
                    'Exit ticket: each student writes their personal rule in one sentence (e.g. “I never click links that rush me”).',
            },
        ],
        activity: {
            title: 'The “True or false?” lab',
            steps: [
                'Split the class into groups of 3–4 and hand every group the same set of messages.',
                'Ask them to circle scam clues in red and verifiable, reassuring details in green.',
                'Each group gives a trust score from 1 to 5 for each message.',
                'Compare scores on the board: where groups disagree is where the best discussion begins.',
            ],
        },
        discussion: [
            'Why do scammers rely on urgency and fear?',
            'What is the difference between tapping a link and typing the website address into your browser yourself?',
            'If a friend asks you for a code sent by SMS “by mistake”, what do you say?',
            'Who would you tell if you clicked a fake link? Why does telling someone straight away matter?',
        ],
        assessment: [
            'Exit ticket with the student’s personal verification rule.',
            'Accurate identification of at least 5 out of 8 messages in the exercise.',
            'Final question: “List three steps to take if you entered your password on a fake website”.',
        ],
        inclusion: [
            'Provide the example messages in zoomable digital format compatible with screen readers.',
            'For students with DSA (specific learning differences), use a tick-box grid of the five warning signs instead of a long written answer.',
            'Assign group roles (reader, checker, spokesperson) so quieter students stay involved.',
        ],
        safeguarding: [
            'If a student reports losing money or an account, suggest telling a parent straight away and following the guides on hijacked accounts or shared OTP codes.',
            'Do not ask students to display real messages containing personal details to the class.',
        ],
        parentMessage:
            'Today in class we learned how to spot scam messages. Ask your children what their “verification rule” is and review it together: no bank, courier or public body asks for security codes by SMS or phone.',
        extensions: [
            'Homework: collect one suspicious message at home (redacting personal details) and analyse it using the checklist grid.',
            'Cross-curricular link with language studies: analysing persuasive and fear-based wording in scam messages.',
        ],
    },
    cyberbullismo: {
        title: 'Cyberbullying: recognise it and respond',
        target: 'Lower and upper secondary school (ages 11–18)',
        type: 'Guided discussion',
        summary:
            'A lesson to distinguish a joke from online bullying, understand the bystander role and know the reporting tools under Italy’s Law 71/2017.',
        objectives: [
            'Distinguish between conflict, teasing and cyberbullying (intent, repetition, imbalance of power).',
            'Recognise the role of bystanders and practical ways to support someone being targeted.',
            'Know who to contact at school and how to request content removal.',
        ],
        competences: [
            'Civic Education (Law 92/2019) — digital citizenship: responsible behaviour online and respect for others.',
            'Social and civic skills: empathy, conflict management, collective responsibility.',
        ],
        materials: [
            'Projected lesson “Cyberbullying: what to do”.',
            'Three short written scenarios (class group chat, edited photo, group exclusion).',
            'Poster or board divided into “What I can do”, “What the school does”, “What platforms do”.',
        ],
        phases: [
            { name: 'Starter', minutes: 5, description: 'Show the sentence “It was just a joke”. Ask: when does it stop being one?' },
            {
                name: 'Definition',
                minutes: 10,
                description: 'Introduce the three features of bullying and its online forms: insults, exclusion, sharing photos, fake profiles.',
            },
            {
                name: 'Scenario work',
                minutes: 20,
                description:
                    'In groups, read each scenario from the perspectives of the target, the perpetrator and bystanders: how does each feel, and what could each do?',
            },
            {
                name: 'Tools & remedies',
                minutes: 10,
                description:
                    'Explain the school’s cyberbullying coordinator (referente), platform reporting, formal takedown request to the provider and, if unanswered within 48 hours, escalation to the Garante Privacy (Italian Data Protection Authority) under Law 71/2017.',
            },
            { name: 'Wrap-up', minutes: 5, description: 'Each student writes anonymously one action they will take if they witness an incident.' },
        ],
        activity: {
            title: 'Shift of perspective',
            steps: [
                'Give each group one scenario and three roles: target, perpetrator, bystander.',
                'Each role writes one first-person thought and one possible action.',
                'The group selects the bystander action that changes the situation most.',
                'Collect those actions on the “What I can do” board.',
            ],
        },
        discussion: [
            'Does liking or forwarding a photo make you part of the problem?',
            'Why do targets often keep quiet instead of telling adults?',
            'What evidence is worth saving before reporting?',
            'What is the difference between reporting harm and “snitching”?',
        ],
        assessment: [
            'Participation in group work proposing at least one practical action.',
            'Check question: “List the three elements that separate bullying from an ordinary argument”.',
            'Short reflection (5 lines) on the role of bystanders.',
        ],
        inclusion: [
            'Be mindful of students with lived experience: give advance notice of the topic and allow them to opt out of speaking.',
            'Teacher reads scenarios aloud for students who find reading difficult.',
            'Collect responses anonymously to reduce personal exposure.',
        ],
        safeguarding: [
            'If a real case comes up, do not discuss it in front of the class: speak with the student privately and trigger the school’s safeguarding protocol.',
        ],
        parentMessage:
            'Today we talked about cyberbullying and the role of people watching. Ask your children what they would do if they saw a classmate targeted in a chat: it is a good way to open a calm conversation without interrogating them.',
        extensions: [
            'Class project: draft a shared “class group chat charter”.',
            'Teacher CPD (continuing professional development): Ministry of Education ELISA platform for bullying and cyberbullying prevention.',
        ],
    },
    'privacy-smartphone': {
        title: 'Smartphone privacy',
        target: 'Lower and upper secondary school (ages 11–18)',
        type: 'Practical lab',
        summary:
            'A hands-on lab where students audit app permissions on their own phones and decide what to keep, restrict or revoke.',
        objectives: [
            'Understand what app permissions are (location, microphone, camera, contacts).',
            'Know how to review and revoke permissions on Android and iPhone.',
            'Choose consciously between a public and a private profile.',
        ],
        competences: [
            'Civic Education (Law 92/2019) — protecting one’s digital identity and personal data.',
            'DigComp 2.2 — area 4 “Safety”: protecting personal data and privacy.',
        ],
        materials: [
            'Students’ smartphones where school rules allow; otherwise pair work or screenshot-based simulation.',
            'Projected lesson on app permissions.',
            'Worksheet “My permission check” with an app / permission / decision table.',
        ],
        phases: [
            { name: 'Starter', minutes: 5, description: 'Ask: “How many apps do you think know where you are right now?”. Note the guesses.' },
            { name: 'Explanation', minutes: 10, description: 'What permissions do and the difference between “always”, “while using the app” and “never”.' },
            { name: 'Guided audit', minutes: 25, description: 'Students open Settings and complete the table for at least 5 apps while the teacher circulates.' },
            { name: 'Public vs private', minutes: 12, description: 'Pair discussion: what can a stranger see on my profile? What do I want to change?' },
            { name: 'Wrap-up', minutes: 8, description: 'Compare initial guesses with actual numbers. Everyone notes one setting they changed.' },
        ],
        activity: {
            title: 'The permission audit',
            steps: [
                'Open Settings → Privacy (iPhone) or Settings → Apps → Permissions (Android).',
                'Pick 5 apps you use every day and note which permissions they hold.',
                'For each permission ask: does the app truly need this in order to work?',
                'Change at least one permission and write down why.',
            ],
        },
        discussion: [
            'Why would a game ask for access to your contacts?',
            'What risks come with sharing live location with a large group of people?',
            'Is a private account really private? What can friends still do with things you post?',
        ],
        assessment: [
            'Completed worksheet covering at least 5 analysed apps.',
            'At least one reasoned permission change.',
        ],
        inclusion: [
            'Students without a phone work in pairs or with teacher-prepared screenshots so nobody feels left out.',
            'Printed step-by-step instructions with visuals for learners who benefit from visual aids.',
        ],
        safeguarding: [
            'Never ask students to show photos, messages or personal content: the audit covers settings only.',
            'If a student discovers unfamiliar apps or fears being tracked, point them discreetly to guidance on spyware/stalkerware and a trusted adult.',
        ],
        parentMessage:
            'Today we audited app permissions. Try running the same check together on your own phone with your children: leading by example works best.',
        extensions: [
            'Extension: guided reading of the privacy notice for a widely used app.',
        ],
    },
    'password-e-autenticazione-a-due-fattori': {
        title: 'Passwords, 2FA and passkeys',
        target: 'All school levels (adaptable from Year 5 primary, age 10+)',
        type: 'Workshop',
        summary:
            'Students build a strong password using a passphrase method, understand what two-factor authentication (2FA) does and discover passkeys.',
        objectives: [
            'Create a long, memorable password using the passphrase method.',
            'Understand why the same password must never be reused across sites.',
            'Know what two-factor authentication (2FA) is and how to enable it.',
        ],
        competences: [
            'DigComp 2.2 — area 4 “Safety”: protecting devices and accounts.',
            'Civic Education — digital identity and personal responsibility.',
        ],
        materials: [
            'Board, paper and pens (practice passwords must NEVER be students’ real passwords).',
            'Guides “How to create strong passwords” and “How to enable 2FA”.',
        ],
        phases: [
            { name: 'Starter', minutes: 5, description: 'Display a list of the world’s most common passwords (123456, password…) and ask why they are dangerous.' },
            { name: 'The passphrase method', minutes: 12, description: 'Show how to turn a long, personal phrase into a strong password.' },
            { name: 'Workshop', minutes: 15, description: 'In pairs, each student crafts a practice password and their partner tests its length and predictability.' },
            { name: '2FA & passkeys', minutes: 10, description: 'Explain the second factor (authenticator app, SMS, security key) and passkeys, showing where to turn it on in a demo account.' },
            { name: 'Wrap-up', minutes: 3, description: 'Each student writes down one account they will enable 2FA on at home with a parent.' },
        ],
        activity: {
            title: 'The passphrase builder',
            steps: [
                'Think of a phrase you easily remember but no one else could guess (at least 4–5 words).',
                'Add a number and a symbol somewhere non-obvious.',
                'Check that it is at least 14 characters long.',
                'Do not use this one for real: it is an exercise. At home you will create a new, different one.',
            ],
        },
        discussion: [
            'If one website suffers a data breach and you use the same password everywhere, what happens?',
            'Why should a 2FA verification code never be shared with anyone, not even a friend?',
            'Where is it safe to store passwords? Why can a notebook at home beat a note stored on a phone?',
        ],
        assessment: [
            'A practice password of at least 14 characters that is not predictable.',
            'A one-sentence verbal explanation of what 2FA is.',
        ],
        inclusion: [
            'With younger children, use picture-word chains (e.g. “blue-cat-jumps-moon”) and work on the concept of keeping secrets safe.',
            'Allow a prompt sheet to help build the phrase.',
        ],
        safeguarding: [
            'Remind the class never to write real passwords on classroom sheets.',
            'If a student reports a stolen account, point them to the “Hijacked account: first 10 minutes” guide with a parent’s help.',
        ],
        parentMessage:
            'We learned how to create strong passwords and how two-factor authentication works. This week, turn on 2FA together on one account your children use (gaming, social or email).',
        extensions: [
            'Upper-secondary extension: comparing password managers.',
        ],
    },
    'relazioni-online-grooming-e-sextortion': {
        title: 'Online relationships: grooming, sexting and blackmail',
        target: 'Lower secondary (final year, ages 13–14) and upper secondary (14–18)',
        type: 'Theory lesson with discussion',
        summary:
            'A sensitive lesson, prepared alongside the school coordinator and after informing families in advance, helping students spot grooming tactics and know that help is always available after blackmail.',
        objectives: [
            'Recognise the stages of online grooming (trust, isolation, secrecy, request).',
            'Understand that anyone targeted by blackmail is never to blame and that paying only makes things worse.',
            'Know which tools can stop images from spreading and who to turn to for help.',
        ],
        competences: [
            'Civic Education — respect, consent and personal safety offline and online.',
            'Relationships education aligned with the school’s educational plan (PTOF — Piano Triennale dell’Offerta Formativa) and parents.',
        ],
        materials: [
            'Lessons on the stages of grooming and recognising sextortion.',
            'A fictional story (never a real local case) split into four stages.',
            'Printed support-contacts sheet for every student.',
        ],
        phases: [
            {
                name: 'Class agreement',
                minutes: 5,
                description:
                    'Discussion ground rules: nobody shares personal events, anyone may step back from discussion, and the class discusses fictional characters only.',
            },
            { name: 'The story', minutes: 15, description: 'Read the four-stage story. After each stage ask: what is happening here? What warning signs do you see?' },
            {
                name: 'Handling blackmail',
                minutes: 12,
                description:
                    'Explain the response steps: do not pay, do not reply, preserve evidence, block, tell a trusted adult, use takedown tools.',
            },
            {
                name: 'Support options',
                minutes: 10,
                description:
                    'Present support channels: a trusted adult, the school coordinator, 114 Emergenza Infanzia and Polizia Postale (Commissariato di P.S. online).',
            },
            {
                name: 'Wrap-up',
                minutes: 8,
                description: 'Anonymous questions placed in a box for the teacher to answer in the follow-up lesson.',
            },
        ],
        activity: {
            title: 'Story in four stages',
            steps: [
                'Read stage one: a very friendly new contact in an online game.',
                'Stage two: the request to move to a private chat app “because we cannot talk freely here”.',
                'Stage three: compliments, in-game gifts and the demand to keep it a secret.',
                'Stage four: asking for a photo and then making a threat. Ask: who can help the character now?',
            ],
        },
        discussion: [
            'Why do groomers ask their target to keep everything secret?',
            'If a friend confides that they are being blackmailed, what is the first thing you say to them?',
            'What is the difference between a good secret (a surprise) and a bad secret?',
        ],
        assessment: [
            'Spotting warning signs in the fictional story (at least three).',
            'Every student can name at least one trusted adult and one helpline to contact.',
        ],
        inclusion: [
            'Inform families and the class about the topic beforehand: students who have faced distressing experiences may find it sensitive.',
            'Arrange a second adult where possible (school safeguarding lead or school psychologist).',
            'Use plain language and a fictional story only — never real local incidents.',
        ],
        safeguarding: [
            'If a student discloses an incident, follow the safeguarding steps and notify the Headteacher straight away: child grooming or sexual extortion requires notifying the authorities.',
            'To block sharing of intimate images of under-18s, use “Take It Down”; for adults aged 18+, StopNCII.org.',
        ],
        parentMessage:
            'In class today we covered online relationships and blackmail. The single most important message to repeat at home is: “Whatever happens, you can tell me and I will not punish you for speaking up.” Busssola’s parent guide explains how to start that talk.',
        extensions: [
            'Evening workshop for parents on the same topic led with the school cyberbullying coordinator.',
        ],
    },
    'cittadinanza-digitale-spid-cie': {
        title: 'Digital citizenship: SPID, CIE and App IO',
        target: 'Upper secondary school (Years 4 and 5, ages 17–19)',
        type: 'Civic pathway',
        summary:
            'Students approaching age 18 discover how digital identity, App IO and pagoPA work in Italy and simulate a real public-service task from start to finish.',
        objectives: [
            'Understand what digital identity is and the difference between SPID (Public Digital Identity System) and CIE (Electronic Identity Card).',
            'Get to know key Italian online public services (App IO, pagoPA, electronic health record).',
            'Simulate a real-life procedure: matching the need to the right service and preparing documents.',
        ],
        competences: [
            'Civic Education (Law 92/2019) — digital citizenship and knowledge of public institutions.',
            'Guidance: independence in adult administrative tasks.',
        ],
        materials: [
            'Lessons “How to apply for SPID”, “How to pay a pagoPA notice” and “How to use IT-Wallet on App IO”.',
            'Case cards: renewing an identity card, registering for university, paying a school fee.',
        ],
        phases: [
            { name: 'Starter', minutes: 5, description: 'Ask: “In about a year you will turn 18: which official procedures will you need to handle yourselves?”.' },
            { name: 'Digital identity', minutes: 15, description: 'SPID and CIE compared: how to get them, what they cost and what they let you access.' },
            {
                name: 'Online public services',
                minutes: 10,
                description: 'Guided tour of App IO, pagoPA and core portals (projected without signing into real accounts).',
            },
            {
                name: 'Simulation',
                minutes: 22,
                description: 'In groups, solve each case card: which public body, which service, what documents, typical timescales, common mistakes.',
            },
            { name: 'Wrap-up', minutes: 8, description: 'Each group presents its workflow in one minute.' },
        ],
        activity: {
            title: 'From question to procedure',
            steps: [
                'Read the case card and state the practical need in one sentence.',
                'Find the matching guide on Busssola using the site search.',
                'Fill in: responsible authority, channel (online or counter), required documents, timescales and fees.',
                'Identify the most common mistake and how to avoid it.',
            ],
        },
        discussion: [
            'Why do SPID credentials work like a legal signature and why must they never be lent to anyone?',
            'What are the pros and cons of carrying official documents and services inside one app?',
            'How do you verify whether an Italian public-administration website is genuine?',
        ],
        assessment: [
            'Accurate, complete case card.',
            'Short spoken walkthrough of the workflow.',
        ],
        inclusion: [
            'Mixed-ability groups with a “researcher” role for confident digital users and a “checker” role for careful readers.',
            'Hand out a glossary of abbreviations (SPID, CIE, pagoPA, IUV — Unique Payment Identifier) at the start.',
        ],
        safeguarding: [
            'Never let students log in with real personal credentials in class or project personal data.',
        ],
        parentMessage:
            'We practised the main digital public services needed in adulthood. If your child is already 18 or turning 18 soon, now is a great moment to set up SPID or CIE activation together.',
        extensions: [
            'Class visit or Q&A with your local municipality’s Registry Office (anagrafe) or Public Relations Office (URP).',
        ],
    },
    'truffe-nei-marketplace': {
        title: 'Buying and selling online without getting scammed',
        target: 'Upper secondary school (ages 14–18)',
        type: 'Case-based discussion',
        summary:
            'Using classic Vinted, Subito and Marketplace cases, students learn to spot fake payment links and exercise consumer rights.',
        objectives: [
            'Recognise the most common person-to-person scams (fake payment links, fake couriers, requests to move onto WhatsApp).',
            'Know which payment methods offer buyer and seller protection.',
            'Understand returns, the 14-day cooling-off right and warranty rights when buying from online shops.',
        ],
        competences: [
            'Civic Education — financial literacy and consumer rights.',
            'DigComp 2.2 — area 4 “Safety” and area 2 “Communication and collaboration”.',
        ],
        materials: [
            'Guides on Vinted/Subito/Marketplace scams and the 14-day withdrawal right.',
            'Four written cases: scammed seller, scammed buyer, missing parcel and faulty product.',
        ],
        phases: [
            { name: 'Starter', minutes: 5, description: 'Quick show of hands: who has sold or bought something second-hand online? Did everything go smoothly?' },
            {
                name: 'Common scams',
                minutes: 12,
                description: 'The “click here to receive payment” link, advance deposits, fake courier insurance and “friends & family” transfers.',
            },
            { name: 'Group cases', minutes: 18, description: 'Each group examines one case: what went wrong, what to do now and which consumer right applies.' },
            { name: 'Feedback', minutes: 8, description: 'Board summary: three rules for selling safely and three for buying safely.' },
            { name: 'Wrap-up', minutes: 2, description: 'Exit ticket: one rule you will apply next time.' },
        ],
        activity: {
            title: 'Case by case',
            steps: [
                'Read the scenario and pinpoint the exact moment the scam started.',
                'List the evidence worth preserving.',
                'Decide who to contact: marketplace platform, bank, seller or Polizia Postale.',
                'Draft a concise five-line complaint message.',
            ],
        },
        discussion: [
            'Why do scammers push conversations off the marketplace app?',
            'Is a payment screenshot ever proof that money arrived?',
            'What changes legally when buying from a private individual rather than a business shop?',
        ],
        assessment: [
            'Complete complaint draft (who, what, when, request, attached evidence).',
            'Exit ticket stating one accurate rule.',
        ],
        inclusion: [
            'Simplified short-text scenarios and shared reading inside groups for learners who benefit from extra support.',
        ],
        safeguarding: [
            'If a student has lost money, tell them to involve a parent immediately to freeze the card and file a police report.',
        ],
        parentMessage:
            'We discussed peer-to-peer marketplace scams. If your children sell or buy online, agree beforehand which payment methods to use and when to double-check together.',
        extensions: [
            'Economics / law link: the Italian Consumer Code (Codice del consumo).',
        ],
    },
    'intelligenza-artificiale-e-deepfake': {
        title: 'Artificial intelligence and deepfakes',
        target: 'Upper secondary school (ages 14–18)',
        type: 'Critical workshop',
        summary:
            'Students examine AI-generated images, audio and text, debate benefits and risks, and draft shared classroom rules for study use.',
        objectives: [
            'Understand what generative AI can and cannot reliably do.',
            'Recognise clues of manipulated media and know there is no infallible AI detector.',
            'Understand the harms of non-consensual intimate deepfakes and the legal consequences of creating or sharing fake content about real people.',
        ],
        competences: [
            'Civic Education — critical and responsible use of digital technologies.',
            'DigComp 2.2 — area 1 “Information and data literacy” and area 4 “Safety”.',
        ],
        materials: [
            'Curated mix of genuine and AI-generated images/texts prepared by the teacher, featuring no identifiable real individuals.',
            'Lesson “Why Not to Trust Fake AI Scam Checkers”.',
        ],
        phases: [
            { name: 'Starter', minutes: 5, description: 'Display two images and ask: which one was generated by AI? Gather reasons.' },
            {
                name: 'How it works',
                minutes: 12,
                description:
                    'Simple explanation: pattern-predicting models trained on vast datasets can sound or look completely convincing while being wrong.',
            },
            {
                name: 'Workshop',
                minutes: 20,
                description: 'In groups, test examples with a four-point check: source, context, inconsistent details and cross-verification.',
            },
            {
                name: 'Deepfakes & real people',
                minutes: 13,
                description:
                    'Consent discussion: creating or spreading fake images—especially intimate ones—of a real person is abuse and can be a criminal offence.',
            },
            {
                name: 'Class charter',
                minutes: 10,
                description: 'The class agrees its own rules for using AI in schoolwork (crediting, checking facts, never submitting as one’s own work).',
            },
        ],
        activity: {
            title: 'Source detective',
            steps: [
                'Ask for every item: who first published it and when?',
                'Search for the same news item or image across reliable outlets.',
                'Look for inconsistent clues, remembering that polished outputs may show none.',
                'Give a confidence rating and explain why.',
            ],
        },
        discussion: [
            'If a video looks authentic but is fabricated, whose responsibility is it when you repost it?',
            'Is using AI for homework always wrong? When can it help and when does it hinder learning?',
            'Why should apps claiming “100% accurate” AI or scam detection never be trusted blindly?',
        ],
        assessment: [
            'Completed evaluation grid with clear reasoning.',
            'Drafted classroom rules on AI use.',
        ],
        inclusion: [
            'Provide alt-text descriptions for students with visual impairments.',
            'Acknowledge that AI tools can work as assistive support for some learners without stigmatising them.',
        ],
        safeguarding: [
            'Never use faces of students, teachers or identifiable real people as classroom examples.',
            'If manipulated images of a student are circulating, trigger the anti-bullying protocol and takedown steps immediately.',
        ],
        parentMessage:
            'We discussed artificial intelligence and synthetic media in class. Talk about it at home: which apps do your children use, for what purpose, and how do they check whether something they read is accurate?',
        extensions: [
            'Structured debate: “AI at school: study ally or shortcut?”.',
        ],
    },
    'fonti-e-fact-checking': {
        title: 'Reliable sources and fact-checking',
        target: 'Lower and upper secondary school (ages 11–18)',
        type: 'Guided discussion',
        summary:
            'Students learn to verify a news story, tell genuine Italian institutional domains (.gov.it) from lookalike sites, and separate facts from opinion and ads.',
        objectives: [
            'Apply a four-step verification check to a news item.',
            'Identify genuine official websites (.gov.it and public agency portals) versus pages imitating them.',
            'Distinguish reporting, opinion, advertising and sponsored content.',
        ],
        competences: [
            'Civic Education — information literacy and countering disinformation.',
            'DigComp 2.2 — area 1 “Information and data literacy”.',
        ],
        materials: [
            'Three short stories on a civic topic (one accurate, one distorted, one false).',
            'Busssola’s “Verified Official Sources” page displayed on the board.',
        ],
        phases: [
            { name: 'Starter', minutes: 5, description: 'Show a sensational headline: would you forward this? Why or why not?' },
            { name: 'Four steps', minutes: 10, description: 'Who published it? When? Do independent outlets confirm it? Where is the primary source (law, agency, study)?' },
            { name: 'Group verification', minutes: 20, description: 'Each group investigates one story and tracks down the primary source.' },
            { name: 'Feedback', minutes: 8, description: 'Compare findings across groups and discuss filter bubbles.' },
            { name: 'Wrap-up', minutes: 2, description: 'Each student writes the step they skip most often—and plan to use first.' },
        ],
        activity: {
            title: 'Trace the primary source',
            steps: [
                'Identify who published the claim and how long that site has existed.',
                'Check the same information across at least two independent sources.',
                'Find the primary source: official agency press release, legislation or original report.',
                'Decide: accurate, inaccurate or false? Explain in three lines.',
            ],
        },
        discussion: [
            'Why do false claims spread faster than verified news?',
            'How do recommendation algorithms shape what reaches our feeds?',
            'What makes a source trustworthy?',
        ],
        assessment: [
            'Completed verification sheet citing the primary source.',
        ],
        inclusion: [
            'Keep news samples brief with accessible vocabulary; offer read-aloud support.',
        ],
        safeguarding: [
            'Pick non-polarising civic examples and avoid real crime stories involving minors.',
        ],
        parentMessage:
            'Today we practised checking news claims. Try the “trace the primary source” exercise together at home on the next surprising post forwarded on your phone.',
        extensions: [
            'Writing lab: rewrite a misleading claim accurately with proper source links.',
        ],
    },
    'sharenting-e-foto-dei-minori': {
        title: 'Children’s photos and image rights online',
        target: 'Lower secondary school (ages 11–14) & parent workshops',
        type: 'Discussion and school-family session',
        summary:
            'A lesson on image rights and consent, also designed as an outline for a school-family meeting on “sharenting”.',
        objectives: [
            'Understand that every person has rights over their own image, including online.',
            'Know what can and cannot be posted showing classmates or family members.',
            'Know the steps to request removal of a photo.',
        ],
        competences: [
            'Civic Education — respect for individuals and personal data protection.',
        ],
        materials: [
            'Guides on child photo privacy and sharenting risks.',
            'Neutral images (objects, landscapes) to demonstrate metadata and location clues.',
        ],
        phases: [
            { name: 'Starter', minutes: 5, description: 'Ask: “Have you ever found a photo of yourself online that you wished was not there?”.' },
            { name: 'Right to your image', minutes: 10, description: 'Consent, group photos, school events and trips: what permissions are needed before posting.' },
            { name: 'What a photo gives away', minutes: 15, description: 'School uniforms, places, routines and GPS data: what strangers can piece together.' },
            { name: 'Takedown steps', minutes: 10, description: 'Asking the uploader, reporting to the platform and—where necessary—escalating to Italy’s Garante Privacy.' },
            { name: 'Wrap-up', minutes: 5, description: 'The class agrees three rules for class and school-trip photos.' },
        ],
        activity: {
            title: 'What does this picture tell us?',
            steps: [
                'Examine a neutral sample photo prepared by the teacher.',
                'List all details a viewer can deduce (location, time of day, habits).',
                'Suggest how to share it more safely (framing, timing, privacy settings).',
            ],
        },
        discussion: [
            'If a parent posts a photo of their child, should they ask their child first?',
            'Can photos from a school trip be shared online? Under what conditions?',
        ],
        assessment: [
            'Drafted class agreement on sharing group photos.',
        ],
        inclusion: [
            'Be sensitive to delicate family situations (foster care, high-conflict separations, safeguarding orders): never ask for personal examples.',
        ],
        safeguarding: [
            'If a student’s image is circulating without consent, activate the school’s protocol and takedown procedure.',
        ],
        parentMessage:
            'Today we explored photo consent. Before posting a picture of your children, ask how they feel about it: it is a simple habit that models respect for personal boundaries.',
        extensions: [
            'Run a parents’ evening around this topic using Busssola’s Parent Guide as a framework.',
        ],
    },
}

export const EN_PARENTS_GUIDE = {
    seoTitle: 'Parent Guide: Children, Smartphones & Online Safety by Age',
    seoDescription:
        'What to do at ages 6–10, 11–13 and 14–17: parental controls, conversation starters, warning signs and urgent action for cyberbullying, blackmail or grooming. Free and printable.',
    backToHub: 'Schools & families hub',
    badge: 'For parents and carers',
    title: 'Children and digital life: a guide for parents',
    intro: 'You do not need to be a tech expert. What matters most is setting a few clear rules, putting sensible settings in place and, above all, being the person your child turns to first when something goes wrong. Below is age-by-age guidance and immediate steps for tougher moments.',
    courtesyNotice:
        'This is a courtesy translation of Busssola’s Italian guide for parents and families. Official Italian laws, age rules and support bodies apply and prevail.',
    quickNav: {
        ifItHappens: 'If something happens',
        schoolAdmin: 'School paperwork',
        contacts: 'Useful contacts',
    },
    printLabel: 'Print this guide',
    cardHeadings: {
        priorities: 'Top priorities',
        settings: 'Settings to configure together',
        conversations: 'Conversation starters',
        redFlags: 'Warning signs to watch for',
        deeperGuides: 'Guides for deeper reading',
    },
    ageGuides: [
        {
            id: 'primaria',
            age: '6–10 years',
            title: 'First steps online',
            intro: 'At this stage digital life works best when shared: screens stay in communal family rooms, screen times are agreed together and content is chosen side by side.',
            priorities: [
                'Use devices together with your child and pick apps and videos as a team.',
                'Keep tablets and consoles in shared living areas, not in bedrooms at night.',
                'Set clear, consistent rules (when, how long, what) and follow them yourself too.',
                'Teach the “bad secret” rule: if anyone online asks them not to tell parents, they must tell you straight away.',
            ],
            settings: [
                'Set up a child account (Google Family Link or Apple Family Sharing) instead of lending your adult account.',
                'Turn on age filters in app stores and Restricted Mode on YouTube.',
                'Disable in-app purchases or require parent approval before every spend.',
                'Restrict or switch off open stranger chat inside online games.',
            ],
            conversations: [
                '“What did you enjoy online today? Was there anything that felt strange or uncomfortable?”',
                '“If anyone you don’t know messages you, come and tell me: neither you nor I will be in trouble.”',
            ],
            redFlags: [
                'Hides the screen when you walk past or gets unusually agitated when screen time ends.',
                'Mentions a new online “friend” from a game who sends gifts or asks for secrets.',
                'Sudden nightmares, fearfulness or sharp mood changes after device use.',
            ],
            lessons: [
                { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'parental-control-setup' },
                { moduleId: 'modulo-05b-grooming-minori', lessonId: 'grooming-indicators-kids' },
                { moduleId: 'modulo-05-grooming-minori', lessonId: 'gaming-grooming-safety' },
            ],
        },
        {
            id: 'secondaria-primo-grado',
            age: '11–13 years',
            title: 'The first smartphone',
            intro: 'This is often when children receive their first smartphone and join class group chats. The aim is to move gradually from strict control to guided trust with shared family rules.',
            priorities: [
                'Before handing over a smartphone, write a simple family digital pact together.',
                'Remember that in Italy independent consent to social media data processing begins at age 14; many platforms state a minimum age of 13.',
                'Talk openly about class WhatsApp groups and forwarded messages: what goes into a chat stays and can be shared outside.',
                'Keep nights phone-free: phones charge outside the bedroom.',
            ],
            settings: [
                'Private social accounts with direct messages restricted to existing contacts.',
                'Location sharing limited to family members only—never live location broadcast to friends or wide groups.',
                'Built-in operating-system screen-time controls discussed openly rather than installed secretly.',
                'Premium SMS/VAS spending blocks enabled on the SIM card, free upon request from your Italian mobile operator.',
            ],
            conversations: [
                '“In your class group chat, has someone ever been picked on? What did people do?”',
                '“If you ever receive a photo or video that makes you uneasy, don’t forward it—let’s talk about it together.”',
            ],
            redFlags: [
                'Withdraws socially, avoids school or friends, or shows sudden mood drops after checking their phone.',
                'Frequently clears chat histories or keeps hidden secondary accounts.',
                'Receives phone top-ups, gifts or in-game currency from people you do not know.',
            ],
            lessons: [
                { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'digital-pact-family' },
                { moduleId: 'modulo-07-privacy-smartphone', lessonId: 'public-private-choice' },
                { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'cyberbullismo-cosa-fare' },
                { moduleId: 'modulo-16-famiglia-minori', lessonId: 'gaming-chat-rischi' },
            ],
        },
        {
            id: 'secondaria-secondo-grado',
            age: '14–17 years',
            title: 'Independence and trust',
            intro: 'With older teenagers, surveillance rarely works: what matters most is staying approachable so they come to you if something goes wrong.',
            priorities: [
                'Make it clear that whatever happens online, they can tell you without being punished for coming forward.',
                'Discuss consent, sexting and blackmail plainly and without blaming victims.',
                'Guide their first “adult” admin tasks together: SPID or CIE digital identity, safe online shopping and a first bank or prepaid account.',
                'Talk about money traps online: “easy” crypto/trading pitches, betting, fake job offers and marketplace scams.',
            ],
            settings: [
                'Two-factor authentication (2FA) turned on for email, social profiles and gaming accounts.',
                'Unique passwords for every account, ideally kept in a password manager.',
                'Annual joint check-up of social privacy settings.',
            ],
            conversations: [
                '“If anyone ever threatens you with a photo, tell me first: never pay and never reply.”',
                '“Have you seen posts promising easy money online? How would you spot if it’s a scam?”',
            ],
            redFlags: [
                'Visible anxiety tied to phone alerts, sudden requests for cash or selling personal belongings.',
                'Social withdrawal, a sudden drop in school grades or disrupted sleep.',
                'Fear of attending school or meeting particular individuals.',
            ],
            lessons: [
                { moduleId: 'modulo-04-sextortion-ricatti', lessonId: 'sextortion-what-is' },
                { moduleId: 'modulo-16-famiglia-minori', lessonId: 'ricatto-sessuale-minori' },
                { moduleId: 'modulo-02-account-security', lessonId: '2fa-activation' },
                { moduleId: 'modulo-18-consumatori', lessonId: 'truffa-marketplace' },
            ],
        },
    ] satisfies ParentAgeGuide[],
    situationsHeading: 'If it happens: what to do straight away',
    emergencyLead: 'In an immediate physical emergency in Italy, call',
    dontDoLabel: 'What to avoid',
    situations: [
        {
            id: 'cyberbullismo',
            title: 'My child is experiencing cyberbullying',
            firstSteps: [
                'Listen without brushing it off and thank them for telling you.',
                'Save evidence: screenshots showing date, time, username and web link.',
                'Report the content to the platform and request removal.',
                'Notify the school in writing: the Headteacher and cyberbullying coordinator must act.',
                'If the platform does not remove the content within 48 hours, a minor aged 14+ or a parent can appeal to Italy’s Garante Privacy (Law 71/2017).',
            ],
            dontDo: [
                'Do not take away their phone as punishment: it teaches that speaking up carries a penalty.',
                'Do not confront the alleged perpetrator or their parents directly on social media.',
            ],
            lessons: [
                { moduleId: 'modulo-16-famiglia-minori', lessonId: 'cyberbullismo-24-ore' },
                { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'bullismo-protocollo-scuola' },
            ],
        },
        {
            id: 'ricatto',
            title: 'My child is being blackmailed with photos or videos',
            firstSteps: [
                'Stay calm: your child is a victim and needs to feel safe and supported.',
                'Do not pay and do not reply to the blackmailer; do not delete the chat thread.',
                'Note usernames, profile links and timestamps without saving or forwarding any intimate images of a minor.',
                'Report straight away to Polizia Postale (Commissariato di P.S. online) or dial 112 if there is immediate danger.',
                'Use “Take It Down” to block intimate images of minors from spreading across participating platforms.',
            ],
            dontDo: [
                'Do not blame them: remarks like “you brought this on yourself” push teenagers into silence.',
                'Do not forward the images to anyone—not even when asking for advice.',
            ],
            lessons: [
                { moduleId: 'modulo-16-famiglia-minori', lessonId: 'ricatto-sessuale-minori' },
                { moduleId: 'modulo-04-sextortion-ricatti', lessonId: 'paying-blackmail-risks' },
                { moduleId: 'modulo-04b-sextortion-ricatti', lessonId: 'preserving-digital-evidence' },
            ],
        },
        {
            id: 'adescamento',
            title: 'I fear an adult is grooming my child',
            firstSteps: [
                'Do not confront or alert the adult: they may destroy digital evidence.',
                'Preserve messages, profiles and records of any gifts sent.',
                'Report to Polizia Postale; in immediate danger call 112.',
                'Arrange support for your child through your paediatrician, a child psychologist or 114 Emergenza Infanzia.',
            ],
            dontDo: [
                'Do not cross-examine your child repeatedly: let them share at their own pace.',
            ],
            lessons: [
                { moduleId: 'modulo-05-grooming-minori', lessonId: 'grooming-phases' },
                { moduleId: 'modulo-05b-grooming-minori', lessonId: 'child-fear-silent-crisis' },
            ],
        },
        {
            id: 'spese',
            title: 'Unexpected charges in games or subscriptions',
            firstSteps: [
                'Check bank card statements, app store purchase history and mobile credit.',
                'Request a refund from the app store for unauthorised minor purchases via its official dispute form.',
                'Enable premium-rate VAS blocks on the SIM and require purchase approval before payments.',
            ],
            dontDo: [
                'Do not leave payment cards saved on shared children’s devices without password or biometric approval.',
            ],
            lessons: [
                { moduleId: 'modulo-18-consumatori', lessonId: 'abbonamenti-non-richiesti' },
                { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'parental-control-setup' },
            ],
        },
    ] satisfies ParentSituation[],
    schoolPracticalHeading: 'School paperwork in Italy',
    schoolPracticalIntro:
        'School enrolments, online fees, free textbooks, canteen/bus passes and support for DSA (Specific Learning Differences) and BES (Special Educational Needs), explained step by step.',
    contactsHeading: 'Useful contacts',
    contacts: [
        { name: '112 — Single European emergency number', detail: 'For any immediate physical danger in Italy.', href: 'tel:112' },
        {
            name: '114 Emergenza Infanzia (Children’s Emergency Line)',
            detail: 'Free, 24/7 support for situations putting children and adolescents at risk.',
            href: 'tel:114',
        },
        {
            name: '1522 — Anti-violence and stalking helpline',
            detail: 'Free, 24/7 phone support and online chat at 1522.eu (multilingual service available).',
            href: 'tel:1522',
        },
        {
            name: 'Polizia Postale — Commissariato di P.S. online',
            detail: 'Official portal for reporting cybercrime and online offences (in Italian).',
            href: 'https://www.commissariatodips.it/',
        },
        {
            name: 'Garante per la protezione dei dati personali (Italian Data Protection Authority)',
            detail: 'Takedown requests for cyberbullying and unlawful sharing of images (in Italian).',
            href: 'https://www.garanteprivacy.it/',
        },
        {
            name: 'Take It Down (NCMEC)',
            detail: 'Free hash-matching tool to help block intimate images of under-18s on participating platforms.',
            href: 'https://takeitdown.ncmec.org/',
        },
    ],
    footerText:
        'Informative and educational content, updated on 6 December 2026 (courtesy translation; the official Italian sources prevail). It does not replace advice from paediatricians, psychologists or law enforcement. In the event of acute psychological distress or emergencies, contact 112, Telefono Amico (02 2327 2327) or the national helpline 199 284 284.',
}

export const EN_IT_ONLY_LESSON_SUMMARIES: Record<string, { title: string; summary: string }> = {
    'modulo-02-account-security/password-strategy': {
        title: 'How to create strong passwords',
        summary: 'Old rules like changing passwords every 3 months are outdated. Here is the modern approach built on length and uniqueness.',
    },
    'modulo-02-account-security/2fa-activation': {
        title: 'How to turn on 2FA',
        summary: 'Two-factor authentication (2FA) is the strongest everyday protection: even if your password is stolen, intruders stay locked out.',
    },
    'modulo-02-account-security/passkey-guide': {
        title: 'How to use passkeys',
        summary: 'Passkeys replace passwords with your phone’s fingerprint or face unlock, cutting out phishing risk.',
    },
    'modulo-04-sextortion-ricatti/sextortion-what-is': {
        title: 'Sextortion: recognising blackmail',
        summary: 'How online sexual extortion works and why silence is the blackmailer’s only leverage.',
    },
    'modulo-04-sextortion-ricatti/stopncii-technical': {
        title: 'StopNCII: blocking image spread technically',
        summary: 'A free, privacy-preserving tool to help prevent intimate images from being uploaded to major platforms.',
    },
    'modulo-04-sextortion-ricatti/paying-blackmail-risks': {
        title: 'Why paying blackmail almost always makes things worse',
        summary: 'Paying feels like a quick fix, but here is why giving in almost always invites further demands.',
    },
    'modulo-04b-sextortion-ricatti/preserving-digital-evidence': {
        title: 'Saving digital evidence that holds up legally',
        summary: 'Plain screenshots are not always enough: how to record URLs, headers and context properly for police reports.',
    },
    'modulo-05-grooming-minori/grooming-phases': {
        title: 'The stages of online grooming',
        summary: 'Grooming is rarely sudden; it unfolds step by step. Learn to recognise the warning patterns early.',
    },
    'modulo-05-grooming-minori/gaming-grooming-safety': {
        title: 'Gaming dangers: more than a game',
        summary: 'Online games double as public social spaces where offenders can misuse voice chats and in-game gifts.',
    },
    'modulo-05b-grooming-minori/grooming-indicators-kids': {
        title: 'The “Bad Secret” rule',
        summary: 'A simple educational rule helping younger children recognise when an adult online crosses safe boundaries.',
    },
    'modulo-05b-grooming-minori/child-fear-silent-crisis': {
        title: 'When a child is scared and stays silent',
        summary: 'Spotting signs of silent distress and opening a calm conversation without frightening your child further.',
    },
    'modulo-07-privacy-smartphone/app-permissions-audit': {
        title: 'App permissions: who is listening?',
        summary: 'Many apps request more data than needed. Audit camera, microphone, location and contacts permissions.',
    },
    'modulo-07-privacy-smartphone/public-private-choice': {
        title: 'Public or private profile: what changes',
        summary: 'The single biggest decision when joining a social app: who can view your posts and message you.',
    },
    'modulo-08-scuola-famiglia/cyberbullismo-cosa-fare': {
        title: 'Cyberbullying: what to do',
        summary: 'Immediate steps to protect a targeted child and activate legal safeguards.',
    },
    'modulo-08-scuola-famiglia/bullismo-protocollo-scuola': {
        title: 'Bullying: the Italian school protocol',
        summary: 'What an Italian school is legally required to do once bullying or cyberbullying is reported.',
    },
    'modulo-08-scuola-famiglia/segnalazione-contenuti-online': {
        title: 'Reporting harmful online content',
        summary: 'Quick steps to report dangerous videos, posts or accounts on major platforms.',
    },
    'modulo-08-scuola-famiglia/sexting-minori-orientamento': {
        title: 'Sexting among minors',
        summary: 'Understanding the legal and relationship risks of sharing intimate images among under-18 peers in Italy.',
    },
    'modulo-08-scuola-famiglia/privacy-foto-minori': {
        title: 'Children’s photo privacy',
        summary: 'Rules and good practice for posting photos of pupils or children without breaching consent or safety.',
    },
    'modulo-08-scuola-famiglia/parental-control-setup': {
        title: 'How to set up parental controls',
        summary: 'Technical walkthrough for time limits and content filters on iPhone, Android and gaming consoles.',
    },
    'modulo-08-scuola-famiglia/digital-pact-family': {
        title: 'Creating a family digital pact',
        summary: 'A shared written agreement between parents and children setting clear smartphone and social rules.',
    },
    'modulo-08-scuola-famiglia/iscrizione-scuola-online': {
        title: 'Online Italian school enrolment',
        summary: 'Enrolling children into Year 1 of primary, middle or upper secondary state school via the Unica portal.',
    },
    'modulo-08-scuola-famiglia/pagopa-scuola': {
        title: 'School pagoPA payments (PagoInRete)',
        summary: 'Paying school trips, canteen fees and school contributions through PagoInRete and pagoPA.',
    },
    'modulo-08-scuola-famiglia/libri-cedole-scuola': {
        title: 'School textbooks and vouchers (cedole)',
        summary: 'Getting free primary school textbooks (cedole librarie) and means-tested book grants in secondary school.',
    },
    'modulo-08-scuola-famiglia/mensa-trasporto-scolastico': {
        title: 'School meals and school bus services',
        summary: 'Applying for municipal school catering and transport, with ISEE-based fee reductions.',
    },
    'modulo-08-scuola-famiglia/dsa-bes-orientamento': {
        title: 'DSA and BES in Italian schools: first steps',
        summary: 'Initial orientation on Specific Learning Differences (DSA) and Special Educational Needs (BES) support plans.',
    },
    'modulo-08b-scuola-famiglia/sharenting-risks': {
        title: 'Sharenting: the hidden risks',
        summary: 'Why posting children’s photos openly on social media can expose them to avoidable privacy risks.',
    },
    'modulo-09-documenti-identita/spid-request': {
        title: 'How to apply for SPID',
        summary: 'SPID is Italy’s Public Digital Identity System for logging into government websites (Italian guide under verification).',
    },
    'modulo-09-documenti-identita/it-wallet-documenti-digitali': {
        title: 'How to use IT-Wallet on App IO',
        summary: 'Adding your driving licence and Tessera Sanitaria in App IO as digital documents (Italian guide under verification).',
    },
    'modulo-14-soldi-banche-truffe/salvare-prove-truffa-online': {
        title: 'How to save evidence of an online scam',
        summary: 'Collecting valid digital records to support a police complaint or bank reimbursement claim.',
    },
    'modulo-15-sicurezza-avanzata/privacy-smartphone-impostazioni': {
        title: 'Smartphone privacy: essential settings',
        summary: 'Take back control by limiting what mobile apps can track, see and access in the background.',
    },
    'modulo-15-sicurezza-avanzata/verifica-mail-falsa': {
        title: 'Checking if an email is fake',
        summary: 'Fast techniques to inspect sender headers and links before clicking a suspicious message.',
    },
    'modulo-16-famiglia-minori/cyberbullismo-24-ore': {
        title: 'Cyberbullying: the first 24 hours',
        summary: 'Immediate practical actions if you discover a child is facing online bullying.',
    },
    'modulo-16-famiglia-minori/segnalare-contenuti-dannosi': {
        title: 'Reporting harmful content',
        summary: 'Emergency numbers and official portals for reporting violence, child abuse material or cyberbullying.',
    },
    'modulo-16-famiglia-minori/sharenting-rischi': {
        title: 'Sharenting and children’s photos online',
        summary: 'Risks linked to sharing children’s images publicly on social platforms.',
    },
    'modulo-16-famiglia-minori/gaming-chat-rischi': {
        title: 'Gaming and voice chats: real risks',
        summary: 'Understanding how chats inside Roblox, Fortnite or Discord work and how to protect minors.',
    },
    'modulo-16-famiglia-minori/ricatto-sessuale-minori': {
        title: 'Talking to a child targeted by blackmail',
        summary: 'Handling communication and emergency steps when a minor faces sextortion.',
    },
    'modulo-18-consumatori/truffa-marketplace': {
        title: 'Vinted, Subito & Marketplace scams',
        summary: 'Recognising and avoiding person-to-person scams on second-hand buying sites.',
    },
    'modulo-18-consumatori/recesso-14-giorni': {
        title: '14-day cooling-off right (right of withdrawal)',
        summary: 'How Italian law lets consumers cancel most online purchases within 14 days without penalties.',
    },
    'modulo-18-consumatori/abbonamenti-non-richiesti': {
        title: 'Unwanted mobile subscriptions (VAS blocking)',
        summary: 'Stopping unexpected premium mobile services that drain phone credit.',
    },
}
