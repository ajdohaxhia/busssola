import type { Locale } from '@/i18n/locales'

export const EN_TRUST_PAGES = {
    about: {
        badge: 'Independent Project',
        title: 'Finding your way around your rights shouldn’t be difficult.',
        subtitle:
            'Busssola is a free public civic guidance resource. We help people understand documents, procedures, benefits and protections in Italy through clear, verified guides.',
        createdByPrefix: 'Created with ❤️ by',
        missionTitle: 'Simplify, not replace.',
        missionBody:
            'Busssola does not replace official bodies, but acts as a translator between bureaucracy and people. Each guide sets out what you need, where to go and the real steps to complete a procedure, from obtaining SPID (Italy’s Public Digital Identity System) to claiming NASpI (unemployment benefit).',
        principlesTitle: 'Our principles',
        principlesSubtitle:
            'The foundations on which we build every resource, every article and every interaction on Busssola.',
        values: [
            {
                title: 'Institutional Clarity',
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
                title: 'Verified Sources',
                description:
                    'Every guide is built by analysing institutional websites, official laws and circulars to guarantee reliable and accurate information.',
            },
            {
                title: 'Total Accessibility',
                description:
                    'Access to civic information is a right. Our platform is and will remain free, with no advertising and no tracking.',
            },
            {
                title: 'Independence & Privacy',
                description:
                    'Busssola is an independent, civic project. It requires no registration, collects no personal data and operates on a non-profit basis.',
            },
        ],
        statsLabels: {
            modules: 'Civic Modules',
            guides: 'Practical Guides',
            access: 'Free Access',
            data: 'Data Collected',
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
            { title: 'Main Office', value: 'Milan, Italy' },
            { title: 'Emergencies', value: 'Visit the SOS section' },
        ],
        boxTitle: 'Send us an email',
        boxBody:
            'We currently do not use an automated contact form in order to ensure maximum privacy and security and avoid storing personal data on servers.',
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
        emergencyPrefix: 'If you are contacting us about an ongoing emergency, do not use email. Visit the',
        emergencyLinkLabel: 'SOS page',
        emergencySuffix: 'to find the direct numbers for law enforcement.',
    },
    privacy: {
        title: 'Privacy Policy',
        subtitle: 'Full transparency on how we handle (and do not handle) your data.',
        approachHeading: '1. Our approach',
        approachBody:
            'Busssola is an independent informational project built with a clear ethic of privacy. We believe that digital education should not cost you the tracking of your life online. For this reason, we have reduced data collection to the strict technical minimum.',
        collectHeading: '2. What data we collect',
        collectNoProfilingStrong: 'No profiling.',
        collectNoProfilingBody:
            'We do not ask you to register, we have no login forms, and we do not use advertising profiling cookies.',
        collectLogsBody:
            'However, like any modern website, the infrastructure provider (Cloudflare Pages) may collect minimal technical logs (IP address, browser type, date and time of access) to ensure the security of the site and prevent cyber attacks. We do not use this data to identify you.',
        progressHeading: '3. Saving your progress',
        progressBeforeStrong: 'Busssola uses your browser’s',
        progressStrong: 'LocalStorage',
        progressAfterStrong:
            'to store which lessons you have read and your progress through the paths. This data remains exclusively on your device and is never sent to our servers. If you clear your browser cache, this data will be removed.',
        externalHeading: '4. External links and Sources',
        externalBody:
            'The site contains links to official websites (Polizia Postale, Garante Privacy, Apple, Google, etc.). Once you leave Busssola, the privacy policy of the destination site applies. We are not responsible for data processing carried out by third parties.',
        rightsHeading: '5. User rights',
        rightsBody:
            'Since we do not collect identifying data or user accounts, we have no way of linking a browsing session to a natural person. However, for any question regarding data protection, you can contact us.',
        lastUpdatedLabel: 'Last updated:',
        questionsTitle: 'Questions about privacy?',
        questionsBody: 'Busssola is an informational project. For enquiries regarding data:',
        note: 'Note: This notice serves as an informational baseline and must be reviewed and adapted if analytics, forms or other data-collection services are added.',
        courtesyNote: 'This is a courtesy translation. The Italian text prevails.',
    },
    terms: {
        title: 'Terms of Use',
        subtitle: 'Clear rules for a safe educational platform.',
        sections: [
            {
                heading: '1. Purpose of the Service',
                body: 'Busssola is an informational and educational platform. The content offered is the result of research and analysis, and is provided purely for educational purposes. It does not replace legal advice from a lawyer or technical intervention from a cybersecurity professional in the event of an ongoing attack.',
            },
            {
                heading: '2. Limitation of Liability',
                body: 'We endeavour to keep the information up to date, but we cannot guarantee that every attack technique described is the only one in existence. Busssola is not liable for damage resulting from improper use of the information provided or from the ineffectiveness of security measures applied independently by the user.',
            },
            {
                heading: '3. Use of Content',
                body: 'You may use Busssola for personal, family or classroom educational purposes. Copying content for commercial purposes or passing it off as your own without citing the source (Busssola.com) is prohibited.',
            },
            {
                heading: '4. Emergencies',
                body: 'In the event of immediate physical danger or serious crimes in progress, always contact 112 (European Emergency Number) or the Polizia Postale. Busssola is a compass, not a police station.',
                isSos: true,
            },
        ],
        officialPrevailHeading: 'Official sources prevail',
        officialPrevailBody:
            'This English page is a courtesy translation designed to help users understand Busssola’s terms. In any case of discrepancy or for official legal interpretation in Italy, the original Italian text and official Italian sources prevail.',
        disclaimersTitle: 'Mandatory domain disclaimers',
        disclaimers: [
            {
                label: 'Health & Psychology',
                text: 'Purely educational and informational content. It does not constitute a medical diagnosis or psychotherapeutic treatment. In the event of acute psychological distress or emergencies, contact 112 or Telefono Amico (02 2327 2327).',
            },
            {
                label: 'Personal Finance',
                text: 'Busssola’s content is formulated for educational and informational purposes and does not in any way constitute personalised financial advice pursuant to Italy’s Consolidated Law on Finance (TUF). Before making investment decisions, assess your risk profile or consult an independent adviser registered with OCF.',
            },
            {
                label: 'Legal & Bureaucracy',
                text: 'Busssola is an independent civic guide and does not replace official Public Administration desks or professional legal assistance.',
            },
        ],
    },
    accessibility: {
        title: 'Accessibility Statement',
        subtitle: 'Our commitment to making digital safety accessible to everyone, without barriers.',
        goalHeading: 'Our goal',
        goalBody:
            'We want Busssola to be usable by as many people as possible, regardless of physical or sensory abilities or the device being used. Accessibility is not an add-on, but part of our editorial and technical method.',
        cards: [
            {
                title: 'Readability',
                body: 'We use highly legible fonts, colour contrasts that comply with WCAG 2.2 Level AA guidelines (at least 4.5:1 for text) in both light and dark themes, and a clear visual hierarchy.',
            },
            {
                title: 'Keyboard navigation',
                body: 'The entire site can be navigated using a keyboard, with a skip-to-content link and a thick, high-contrast focus outline to assist anyone not using a mouse.',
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
                text: 'If the “reduce motion” option is enabled in your system, animations and transitions are disabled across the entire site.',
            },
            {
                title: 'Light and dark theme:',
                text: 'The site follows your device theme. You can switch it using the sun/moon button at the top: your choice is remembered in this browser, without an account.',
            },
        ],
        reportTitle: 'Report a problem',
        reportBodyBefore:
            'If you encounter difficulties accessing any content or have suggestions to improve Busssola’s accessibility, write to us at',
        reportBodyAfter: '. Your experience helps us improve.',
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
                q: 'What does it mean that my data is safe?',
                a: 'Busssola is designed without a user database. It uses your device (Local Storage) to remember where you got to. If you change phones or clear your history, you lose your progress, but you keep 100% absolute anonymity.',
            },
            {
                q: 'Does Busssola work offline?',
                a: 'No. The public version is a fast, lightweight static site, but it requires an internet connection to open pages not already loaded by your browser. We removed the old PWA mode to prioritise reliability, simplicity and security.',
            },
            {
                q: 'Are you affiliated with the Polizia Postale or state bodies?',
                a: 'No, we are an independent educational project. We only provide the correct links so you can file complaints or reports when necessary.',
            },
            {
                q: 'Can I use these materials at school?',
                a: 'Yes. All our modules are free and designed to be projected on interactive whiteboards or used in school workshops. See the Schools page (in Italian) for further details.',
            },
            {
                q: 'What happens when I click the red SOS button?',
                a: 'You are taken to a safe page where, without registration or immediate automatic calls, you receive exact instructions on what to do (and what not to do) to contain a problem before calling emergency services.',
            },
        ],
        contactTitle: 'Can’t find what you are looking for?',
        contactBody: 'Use the contact page to send a direct question to our team. We will reply as soon as possible.',
        contactCta: 'Go to Contact',
        courtesyNote: 'This is a courtesy translation. The official Italian sources prevail.',
    },
    transparency: {
        title: 'Transparency',
        subtitle: 'Busssola is an independent project. Here is how we operate in the world.',
        fundingHeading: 'Who funds the project?',
        fundingBody:
            'Busssola is an independent civic initiative for educational purposes. We do not receive corporate funding, carry advertising or sell user data (simply because we do not collect it). The project is sustained by the voluntary work of its creator and GitHub contributors.',
        paHeading: 'Relationship with Public Administration',
        paAlertStrong: 'Busssola is NOT a public body, a government office or an official agency.',
        paAlertBodyBefore:
            'The information and guides on this site are strictly for informational and civic orientation purposes. Although we do our utmost to keep content up to date and accurate based on official sources (AgID, INPS, Municipalities, Ministries), ',
        paAlertBodyStrong: 'only institutional sources have legal force',
        paAlertBodyAfter: '. We always invite you to verify every procedure on the official websites of the relevant authorities before proceeding.',
        cards: {
            noLockInTitle: 'No Vendor Lock-in',
            noLockInBody:
                'We will never recommend a specific product (such as an antivirus or VPN) because we are paid by the company that makes it. If we mention a tool, it is because we consider it technically sound.',
            codeTitle: 'Code and Content',
            codeBody:
                'Busssola is built with modern technologies (Next.js, Tailwind) aiming for maximum speed and digital sustainability (low data consumption).',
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
