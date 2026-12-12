import type { Locale } from '@/i18n/locales'

export const EN_TRUST_PAGES = {
    about: {
        badge: 'Independent Project',
        title: 'Understanding your rights in Italy shouldn’t be this hard.',
        subtitle:
            'Busssola is a free, independent public civic resource. We help people understand Italian documents, public procedures, benefits and digital safety through clear, verified guides.',
        createdByPrefix: 'Created with ❤️ by',
        missionTitle: 'Simplify, never replace.',
        missionBody:
            'Busssola does not replace Italian government offices—it acts as a plain-language bridge between official bureaucracy and everyday life. Every guide explains what you need, where to go and the practical steps to complete a procedure, from getting SPID (Italy’s Public Digital Identity System) to claiming NASpI (unemployment benefit).',
        principlesTitle: 'Our principles',
        principlesSubtitle:
            'The foundations behind every guide, checklist and tool published on Busssola.',
        values: [
            {
                title: 'Institutional Clarity',
                description: 'We turn Italian bureaucratic jargon into clear, step-by-step guidance, always linking directly to the official public bodies.',
            },
            {
                title: 'Active Citizenship',
                description: 'Knowing your rights and how public services work is essential whether you were born in Italy or moved here recently.',
            },
            {
                title: 'Human Scale',
                description: 'Busssola is built for residents, families, students and workers. We write in plain language without unnecessary legalese or hype.',
            },
            {
                title: 'Verified Official Sources',
                description: 'Every guide is checked against primary institutional portals, Italian laws and official circulars so information remains trustworthy.',
            },
            {
                title: 'Open Access',
                description: 'Access to civic information should be a right. Our platform is and will stay free, with no paywalls, ads or invasive tracking.',
            },
            {
                title: 'Independence & Privacy',
                description: 'Busssola is non-commercial and independent. No sign-up is required, and no personal data is collected or sold.',
            },
        ],
        statsLabels: {
            modules: 'Civic Modules (IT)',
            guides: 'Practical Guides (IT)',
            access: 'Free Access',
            data: 'Personal Data Collected',
        },
        contributeTitle: 'Want to help improve Busssola?',
        contributeBody:
            'The project welcomes technical contributions, source checks, translation feedback and corrections in line with our editorial principles.',
        contributeCta: 'Contribute on GitHub →',
        domainNoteTitle: 'Why three "s"s in Busssola?',
        domainNoteBody:
            'The domain busssola.com is spelt with three "s"s simply due to domain availability. In Italian, "bussola" (with one "s") means compass: the project name simply reflects the idea of a civic compass for public paperwork and online safety.',
        englishRolloutNote:
            'Courtesy note: The English section is being rolled out in phases. Guides marked (IT) currently link to the full Italian original while their English editions are being prepared.',
    },
    contact: {
        title: 'Contact us',
        subtitle:
            'Have a question, spotted an outdated link or want to collaborate? Reach us via the email options below—we read every message personally.',
        cards: [
            { title: 'Email', value: 'info@adelajdo.com' },
            { title: 'Response time', value: 'Within 2–3 working days' },
            { title: 'Based in', value: 'Milan, Italy' },
            { title: 'Emergencies', value: 'See the SOS Centre (call 112 in danger)' },
        ],
        boxTitle: 'Send us an email',
        boxBody:
            'We intentionally avoid automated web contact forms so no personal data or messages are stored on third-party form servers.',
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
                subject: 'General%20Enquiry%20(English)',
                title: 'General & Translation Feedback',
                tone: 'purple' as const,
            },
        ],
        emergencyPrefix: 'If you are writing about an active emergency, do not use email. Open the',
        emergencyLinkLabel: 'SOS Centre',
        emergencySuffix: 'for Italian emergency numbers (112, 1522, 114) and immediate steps.',
    },
    privacy: {
        title: 'Privacy Policy',
        subtitle: 'Complete transparency on how we handle—and avoid collecting—your data.',
        sections: [
            {
                heading: '1. Our approach',
                body: 'Busssola is an independent civic information project built on privacy by design. Learning about your rights or online safety should not mean being tracked across the web, so we avoid collecting personal data wherever technically possible.',
            },
            {
                heading: '2. What data is processed',
                body: 'No profiling, no accounts, no advertising trackers. We have no login forms and do not set analytics or advertising cookies. Like any static website, the hosting infrastructure provider (Cloudflare Pages) may log minimal technical request metadata (such as IP address and timestamp) purely for security and DDoS protection.',
            },
            {
                heading: '3. Local progress & preferences',
                body: 'Busssola uses your browser’s localStorage only to save your chosen theme (light/dark), optional seasonal decorations preference, and—on Italian course pages—local reading progress. This data stays strictly on your device and is never sent to any server. Search queries on the search page also run 100% locally in your browser.',
            },
            {
                heading: '4. External official links',
                body: 'Guides link to external official portals (such as INPS, Agenzia delle Entrate, Polizia Postale, Garante Privacy and 1522.eu). Once you leave Busssola, the privacy policy of the destination website applies.',
            },
            {
                heading: '5. Your rights',
                body: 'Because we do not create user accounts or collect personal profiles, we hold no personal records linked to your visit. For any data-protection questions, contact info@adelajdo.com.',
            },
        ],
        lastUpdatedLabel: 'Last updated:',
        questionsTitle: 'Questions about privacy?',
        questionsBody: 'For any privacy-related enquiry, write to',
        note: 'This English notice is a courtesy translation of the Italian Privacy Policy. For official regulatory matters in Italy, the Italian text prevails.',
    },
    terms: {
        title: 'Terms of Use',
        subtitle: 'Plain terms for a free, independent educational civic resource.',
        sections: [
            {
                heading: '1. Purpose of Busssola',
                body: 'Busssola provides educational and practical civic guidance on Italian public procedures and digital safety. Content is researched from primary institutional sources, but it does not constitute legal advice, financial/tax advice, medical/psychological care, or official public-administration representation.',
            },
            {
                heading: '2. Official sources prevail',
                body: 'Italian laws, tax thresholds, deadlines and online procedures change frequently. All English guides are courtesy translations designed to help you navigate Italian bureaucracy—official Italian legislation and institutional portals (.gov.it, INPS, Agenzia delle Entrate, Questura, Comune) always prevail.',
            },
            {
                heading: '3. Permitted use',
                body: 'You are free to use Busssola for personal, family, community or classroom use. Republishing large portions for commercial resale or passing content off as your own without citing Busssola.com is not permitted.',
            },
            {
                heading: '4. Emergencies',
                body: 'In any immediate physical danger or crime in progress in Italy, always call 112 (European emergency number) or contact Polizia / Carabinieri directly. Busssola is a compass, not an emergency service or police station.',
                isSos: true,
            },
        ],
        disclaimersTitle: 'Mandatory domain disclaimers',
        disclaimers: [
            {
                label: 'Health & Psychology',
                text: 'Educational and informational content only. It does not constitute medical diagnosis or psychotherapy. In acute psychological distress or emergency in Italy, contact 112, Telefono Amico (+39 02 2327 2327) or the national helpline 199 284 284.',
            },
            {
                label: 'Personal Finance & Tax',
                text: 'Busssola financial and tax materials are provided strictly for educational and informational purposes and never constitute personalised financial advice under Italy’s Consolidated Law on Finance (TUF). Before making investment decisions, consult an independent adviser registered with OCF.',
            },
            {
                label: 'Legal & Bureaucracy',
                text: 'Busssola is an independent civic guide and does not replace official Italian Public Administration counters, CAF/Patronato offices or qualified legal representation.',
            },
        ],
    },
    accessibility: {
        title: 'Accessibility Statement',
        subtitle: 'Our commitment to making Italian civic guidance and digital safety usable by everyone, without barriers.',
        goalHeading: 'Our goal',
        goalBody:
            'Busssola is designed to conform to WCAG 2.2 Level AA across both light and dark modes, on desktop and mobile devices, with no login barriers or visual clutter.',
        cards: [
            {
                title: 'Readability & Contrast',
                body: 'High-legibility typography and colour contrast ratios meeting WCAG 2.2 AA (at least 4.5:1 for body text and 3:1 for large text and UI controls) in both light and dark themes.',
            },
            {
                title: 'Full Keyboard Navigation',
                body: 'Every navigation link, language switcher, dialog and interactive tool can be operated by keyboard alone, with a "Skip to main content" link and high-contrast focus outlines.',
            },
        ],
        featuresHeading: 'Technical measures in place',
        features: [
            { title: 'Semantic HTML:', text: 'Proper landmarks, headings and ARIA attributes for screen readers in both Italian and English (with static lang attributes per page).' },
            { title: 'Comfortable Touch Targets:', text: 'Buttons, toggles and links are sized for reliable tapping on small screens.' },
            { title: 'Reduced Motion:', text: 'Animations and seasonal snow respect prefers-reduced-motion automatically.' },
            { title: 'Light & Dark Theme:', text: 'Follows your system preference by default, with a persistent sun/moon toggle stored only locally in your browser.' },
        ],
        reportTitle: 'Report an accessibility issue',
        reportBodyBefore: 'If you experience any barrier using Busssola in English or Italian, please write to',
        reportBodyAfter: 'and tell us which page and assistive technology you were using.',
    },
    editorialMethod: {
        title: 'Editorial Method',
        subtitle: 'How we research, verify and translate Busssola content: technical accuracy paired with calm, plain language.',
        cards: [
            {
                title: 'Simplicity without oversimplifying',
                body: 'We avoid unnecessary legal or technical jargon. Every Italian acronym (such as SPID, ISEE, DSU, NASpI or F24) is explained in plain English on first mention alongside the official Italian name.',
            },
            {
                title: 'Calm under pressure',
                body: 'Scams, extortion and legal letters cause panic. Our copy is deliberately structured to lower stress—giving you immediate first steps, clear "what not to do" warnings, and emergency numbers up front.',
            },
        ],
        processHeading: 'Our three-step review process',
        steps: [
            { title: 'Primary Source Verification:', text: 'Every step, threshold, cost and deadline is checked against official Italian government, INPS, Agenzia delle Entrate or police portals.' },
            { title: 'Plain-Language Clarity:', text: 'Instructions are rewritten so someone unfamiliar with Italian bureaucracy can follow what to prepare and where to click.' },
            { title: 'Action Orientation:', text: 'Every guide answers "What do I need, how long does it take, what does it cost, and what do I do right now?"' },
        ],
        translationHeading: 'How English translations are maintained',
        translationBody:
            'Dates, monetary thresholds, legal references and official URLs come from a single shared source of truth. English pages always state clearly that official Italian sources prevail, keep Italian form/template text intact alongside an English courtesy explanation, and flag links to pages not yet translated.',
    },
    searchPage: {
        badge: 'Search',
        title: 'Search Busssola in English',
        description:
            'Search across all published English pages locally in your browser. As further Italian guides, templates and tools are translated in Phases 2–5, they will appear here automatically.',
        breadcrumbLabel: 'Search',
        exploreTitle: 'Or explore sections currently in English (and Italian archive)',
        exploreDescription:
            'Phase 1 includes the English homepage, SOS emergency protocols, search, and core trust pages. Guides, templates and calculators marked (IT) link to the Italian edition for now.',
        exploreLinks: [
            { routeKey: 'sos' as const, label: 'SOS Centre (112, 1522 & digital emergencies)' },
            { routeKey: 'about' as const, label: 'About Busssola' },
            { routeKey: 'editorialMethod' as const, label: 'Editorial Method' },
            { routeKey: 'privacy' as const, label: 'Privacy Policy' },
            { routeKey: 'terms' as const, label: 'Terms of Use' },
            { routeKey: 'accessibility' as const, label: 'Accessibility Statement' },
            { routeKey: 'contact' as const, label: 'Contact us' },
            { routeKey: 'guides' as const, label: 'All Guides Catalogue' },
            { routeKey: 'tools' as const, label: 'Calculators & Tools' },
        ],
    },
}

export function getCourtesyTranslationText(locale: Locale): string {
    return locale === 'en'
        ? 'This is a courtesy translation. The official Italian sources prevail.'
        : ''
}
