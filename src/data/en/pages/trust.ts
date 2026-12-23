import type { Locale } from '@/i18n/locales'

export const EN_TRUST_PAGES = {
    about: {
        badge: 'Independent Project',
        title: 'Finding your way around your rights shouldn’t be difficult.',
        subtitle:
            'Busssola is an independent, free guide. We help people understand documents, procedures, benefits and protections in Italy through clear guides based on official sources.',
        createdByPrefix: 'Created with ❤️ by',
        missionTitle: 'Simplify, not replace.',
        missionBody:
            'Busssola does not replace official bodies, but acts as a translator between bureaucracy and people. Each guide sets out what you need, where to go and the real steps to complete a procedure, from obtaining SPID (Italy’s Public Digital Identity System) to claiming NASpI (unemployment benefit).',
        principlesTitle: 'Our principles',
        principlesSubtitle:
            'The foundations on which we build every resource, every article and every interaction on Busssola.',
        values: [
            {
                title: 'Clarity',
                description:
                    'We turn bureaucratic jargon into simple, straightforward and immediately applicable guides, always indicating the relevant official bodies.',
            },
            {
                title: 'Active Citizenship',
                description:
                    'We believe that knowing your rights and the procedures to exercise them is the first step towards informed participation in public life.',
            },
            {
                title: 'Built around people',
                description:
                    'Busssola is designed for citizens, families, students and workers. We use human, clear language free from unnecessary technicalities.',
            },
            {
                title: 'Official Sources',
                description:
                    'Every guide starts from institutional websites, laws and circulars, and links to them, so you can check for yourself.',
            },
            {
                title: 'Open to everyone',
                description:
                    'Access to civic information is a right. Our platform is and will remain free, with no advertising and no profiling.',
            },
            {
                title: 'Independence & Privacy',
                description:
                    'Busssola is an independent, non-profit civic project. It requires no registration and does not profile its visitors.',
            },
        ],
        statsLabels: {
            modules: 'Civic Modules',
            guides: 'Practical Guides',
            access: 'Free Access',
            ads: 'Adverts',
        },
        contributeTitle: 'Want to help improve Busssola?',
        contributeBody:
            'The project is open to technical contributions, source reviews, corrections and reports. Every contribution is assessed according to the project’s editorial principles.',
        contributeCta: 'Contribute on GitHub →',
        domainNoteTitle: 'Note on the name:',
        domainNoteBody:
            'the project uses the busssola.com domain with three “s”s solely for domain availability. The spelling has no symbolic, political or ideological meaning: the public name of the project simply evokes the idea of a compass to navigate guides, procedures and services.',
    },
    contact: {
        title: 'Contact us',
        subtitle:
            'Have questions, suggestions or want to collaborate? We are here to listen. Choose the most suitable email channel below: we reply personally.',
        cards: [
            { title: 'Email', value: 'info@adelajdo.com' },
            { title: 'Response time', value: 'Within 2–3 working days' },
            { title: 'Run by', value: 'Adelajdo Haxhiaj, Milan, Italy' },
            { title: 'Emergencies', value: 'Visit the SOS section' },
        ],
        boxTitle: 'Send us an email',
        boxBody:
            'There is no form to fill in: write to us directly. We use your address only to reply, as explained in the [Privacy Policy](/privacy/).',
        channels: [
            {
                subject: 'Schools%20%26%20Educators%20Enquiry',
                title: 'Educators & Schools',
                tone: 'primary' as const,
            },
            {
                subject: 'Privacy%20%26%20Data%20Enquiry',
                title: 'Privacy & Data',
                tone: 'emerald' as const,
            },
            {
                subject: 'General%20Information%20(English)',
                title: 'General Information',
                tone: 'purple' as const,
            },
        ],
        emergencyPrefix: 'If an emergency is under way, do not use email. Go to the',
        emergencyLinkLabel: 'SOS page',
        emergencySuffix: 'for the numbers to call.',
    },
    accessibility: {
        title: 'Accessibility Statement',
        subtitle: 'What we do to make Busssola usable by everyone, and how to report a barrier.',
        goalHeading: 'Our goal',
        goalBody:
            'We want Busssola to be usable by as many people as possible, whatever their physical or sensory abilities and their device. Our goal is Level AA of the WCAG 2.2 guidelines. This statement is voluntary and the site is not certified: some barriers may still exist.',
        cards: [
            {
                title: 'Readability',
                body: 'Legible fonts, a clear hierarchy and a text contrast of at least 4.5:1, in both the light and dark themes.',
            },
            {
                title: 'Keyboard navigation',
                body: 'The site also works without a mouse: there is a skip-to-content link and a thick, high-contrast focus outline.',
            },
        ],
        featuresHeading: 'Technical features',
        features: [
            {
                title: 'Semantic HTML:',
                text: 'We use proper tags so that screen readers can interpret the structure of the page.',
            },
            {
                title: 'Touch targets:',
                text: 'Buttons and links are suitably sized so they can be easily tapped even on small touchscreens.',
            },
            {
                title: 'Reduced motion:',
                text: 'If the “reduce motion” option is enabled in your system, animations and transitions are disabled.',
            },
            {
                title: 'Light and dark theme:',
                text: 'The site follows your device theme. You can switch it using the sun/moon button at the top: your choice is remembered in this browser, without an account.',
            },
        ],
        reportTitle: 'Report a problem',
        reportBodyBefore:
            'If a page is hard to use, tell us which one and what does not work at',
        reportBodyAfter: '. You help us fix it for everyone.',
    },
    editorialMethod: {
        title: 'Editorial method',
        subtitle: 'How Busssola guides are written, checked, updated and corrected.',
        cards: [
            {
                title: 'Simplicity, not oversimplification',
                body: 'We avoid unnecessary technical jargon. If we need to explain 2FA, we do not talk about “TOTP algorithms” unless that helps the reader protect themselves. We aim for practical clarity.',
            },
            {
                title: 'Emotional safety',
                body: 'Many digital threats rely on fear, such as sextortion and phishing. Our texts are written to lower your heart rate, not raise it. We inform without causing panic.',
            },
        ],
        sourcesHeading: 'Where the guides start',
        sourcesBody:
            'Every guide starts from primary sources: laws on Normattiva and in the Gazzetta Ufficiale, circulars, notices and FAQs from INPS and the Revenue Agency (Agenzia delle Entrate), pages of ministries, regions and municipalities, and notices from authorities such as the Data Protection Authority (Garante Privacy), ARERA and the Postal Police. Newspapers and blogs may point us to news, but they are not enough to state a rule, an amount or a deadline.',
        processHeading: 'How we check',
        processIntro: 'Before publishing, and at every update, each page goes through these checks:',
        steps: [
            {
                title: 'Visible sources.',
                text: 'Guides, kits and news list the official sources used and the date of the last check. A guide, kit or news item without official sources does not go online: an automatic check blocks publication.',
            },
            {
                title: 'Figures from the source.',
                text: 'Amounts, thresholds, percentages and deadlines are taken from the official text, not from other websites. If two official sources say different things, we say so.',
            },
            {
                title: 'One version only.',
                text: 'When a topic appears on several pages (a guide, a kit, a news item), the information must match: if one changes, the others are updated too.',
            },
            {
                title: 'What to do now.',
                text: 'Every guide answers the question “what do I need to do now?” with concrete steps, in language that non-specialists can follow.',
            },
        ],
        aiHeading: 'How we use artificial intelligence',
        aiBody:
            'Busssola’s texts are written, updated and translated with the help of artificial intelligence tools, starting from the official sources shown on each page. AI can make mistakes: before you apply or pay, check the source. Adelajdo Haxhiaj is responsible for what is published. The images, video and voices of the short film IL POSTO VUOTO, on the home page, are also made with generative AI.',
        updatesHeading: 'How often we recheck',
        updatesBody:
            'Guides, kits, tips and news show the date of the last check. Guides on deadlines, amounts and requirements (tax, INPS, bonuses, work) are rechecked when a law, a circular or a deadline changes, and in any case at least once a year. News items keep their date: when a deadline has passed or a measure has ended, we say so at the top of the page.',
        correctionsHeading: 'How we correct mistakes',
        correctionsBody:
            'When we find a mistake, we fix it and say so. In news items we write at the top what changed and when, for example “Correction of 13 December 2026”. If the mistake concerned an important deadline, amount or requirement, we also publish a correction in the news section, as we did for the second 2026 tax advance. In guides and kits we fix the text and update the date of the last check. We never change that date without actually rechecking the page.',
        reportHeading: 'Report a mistake',
        reportBefore: 'If you find a mistake or out-of-date information, write to ',
        reportAfter:
            ' with the page and what is wrong, and if you can a link to the official source. We read every report and, if the mistake is real, we fix the page and add the correction note.',
        limitsHeading: 'What we do not do',
        limitsBody:
            'Busssola is not a public body and does not give personal advice: for your own case, contact the competent office, a CAF, a patronato or a professional. We do not carry advertising and we are not paid to mention products or services.',
        translationHeading: 'Note on English translations',
        translationBody:
            'English pages are courtesy translations of the Italian original. Official Italian sources always prevail, dates and links come from a single shared source of truth.',
    },
    help: {
        title: 'Help Centre',
        subtitle: 'How the Busssola platform works, your privacy, and using the modules at home or in class.',
        sosCta: 'Need the Emergencies Centre? Click here.',
        faqs: [
            {
                q: 'Where does my progress go?',
                a: 'It stays in your browser: Busssola has no accounts and no user database. If you change phone or clear the site’s data, you lose it. The [Privacy Policy](/privacy/) explains which technical data passes through on every visit.',
            },
            {
                q: 'Does Busssola work offline?',
                a: 'No. You need a connection to open pages your browser has not already loaded. To keep one with you, print it or save it as a PDF.',
            },
            {
                q: 'Are you affiliated with the Polizia Postale or state bodies?',
                a: 'No, we are an independent project. We point you to the official websites and numbers for filing a complaint or a report when you need to.',
            },
            {
                q: 'Can I use these materials at school?',
                a: 'Yes. The guides are free and can be projected on a whiteboard or used in workshops. The [Schools](/scuole/) page also has lesson plans.',
            },
            {
                q: 'What happens when I press the red SOS button?',
                a: 'A panel opens with the numbers to call: 112, 1522 and 114. No call starts by itself. If you are in danger, call 112 straight away; for a stolen account, blackmail or a scam, open the [SOS page](/sos/), with no registration.',
            },
        ],
        contactTitle: 'Can’t find what you are looking for?',
        contactBody: 'Write to us from the contact page. We will reply as soon as possible.',
        contactCta: 'Go to Contact',
        courtesyNote: 'This is a courtesy translation. The official Italian sources prevail.',
    },
    transparency: {
        title: 'Transparency',
        subtitle: 'Busssola is an independent project. Here is how we operate in the world.',
        fundingHeading: 'Who funds the project?',
        fundingBody:
            'No company does. Busssola carries no advertising, does not sell its visitors’ data and is not paid to mention products or services. Its creator and its GitHub contributors run it as volunteers.',
        paHeading: 'Relationship with Public Administration',
        paAlertStrong: 'Busssola is NOT a public body, a government office or an official agency.',
        paAlertBodyBefore:
            'The guides are there to inform and to help you find your way. They start from official sources (AgID, INPS, municipalities, ministries), but ',
        paAlertBodyStrong: 'only institutional sources have legal force',
        paAlertBodyAfter: '. Always check the procedure on the competent authority’s website before you go ahead.',
        cards: {
            noLockInTitle: 'No sponsored products',
            noLockInBody:
                'We will never recommend a product (an antivirus, a VPN) because the company behind it pays us. If we mention a tool, it is because we consider it technically sound.',
            codeTitle: 'Code and texts',
            codeBody:
                'The website’s code is public on GitHub. The texts are prepared with the help of artificial intelligence, starting from official sources: the editorial method explains how.',
        },
        commitmentHeading: 'Our commitment',
        commitments: [
            { title: 'Independence:', text: 'No ties to political parties or surveillance companies.' },
            { title: 'Free access:', text: 'Core content will remain accessible to everyone.' },
            { title: 'Data ethics:', text: 'Zero profiling. Never.' },
        ],
        courtesyNote: 'This is a courtesy translation. The official Italian sources prevail.',
    },
    searchPage: {
        badge: 'Search',
        title: 'Search Busssola in English',
        description:
            'Search across published English guides, document kits and emergency pages locally in your browser (matching both English terms and Italian official names).',
        breadcrumbLabel: 'Search',
        exploreTitle: 'Or explore the English guides',
        exploreDescription:
            'English guides currently cover Documents & Identity, Housing & Utilities, Local Healthcare, Work & Workers’ Rights, Scams & Banking Defence, Document Kits, Comparisons, SOS emergency protocols, Help and Transparency.',
        exploreLinks: [
            { routeKey: 'guides' as const, label: 'English Guides Catalogue' },
            { routeKey: 'templates' as const, label: 'Document Preparation Kits' },
            { routeKey: 'comparisons' as const, label: 'Civic Comparisons' },
            { routeKey: 'sos' as const, label: 'SOS Centre (112, 1522 & digital emergencies)' },
            { routeKey: 'help' as const, label: 'Help Centre' },
            { routeKey: 'transparency' as const, label: 'Transparency' },
            { routeKey: 'about' as const, label: 'About Busssola' },
            { routeKey: 'editorialMethod' as const, label: 'Editorial Method' },
            { routeKey: 'privacy' as const, label: 'Privacy Policy' },
            { routeKey: 'terms' as const, label: 'Terms of Use' },
            { routeKey: 'accessibility' as const, label: 'Accessibility Statement' },
            { routeKey: 'contact' as const, label: 'Contact us' },
            { routeKey: 'tools' as const, label: 'Calculators & Tools' },
        ],
    },
}

export function getCourtesyTranslationText(locale: Locale): string {
    return locale === 'en'
        ? 'This is a courtesy translation. The official Italian sources prevail.'
        : ''
}
