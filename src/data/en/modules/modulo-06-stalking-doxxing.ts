import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_06: EnglishModuleTranslation = {
    id: 'modulo-06-stalking-doxxing',
    title: 'Cyberstalking & Doxxing',
    subtitle: 'Legal protection, personal digital safety reset & Italy’s 1522 anti-violence network',
    description:
        'How to recognise criminal cyberstalking under Italian law, lock down compromised online visibility and access free h24 1522 support, Reddito di Libertà, paid leave and income-waived legal aid.',
    seoTitle: 'Cyberstalking & 1522 Anti-Violence Support in Italy',
    seoDescription:
        'Italian legal protections against cyberstalking (Art. 612-bis Criminal Code), digital safety planning and free access to 1522, anti-violence centres, paid leave and Reddito di Libertà.',
    mainEntity: 'Polizia Postale / Department for Equal Opportunities (1522)',
    topProcedures: [
        'Cyberstalking: recognising criminal digital harassment',
        'Personal digital safety plan to lock down accounts',
        '1522 helpline, anti-violence centres, Reddito di Libertà & workplace leave',
    ],
    lessons: {
        'ex-partner-shared-accounts': {
            id: 'ex-partner-shared-accounts',
            title: 'Ex-Partners and Shared Accounts',
            seoTitle: 'Ex-Partner Safety: Separating Shared Accounts',
            seoDescription: 'After a break-up, leave family groups, change shared passwords and check cloud photos and smart-home apps so an ex cannot monitor you.',
            audience: ['Adults', 'Victims'],
            mainEntity: '1522 anti-violence network',
            summary: 'What to do after a break-up so that an ex-partner can no longer monitor your digital life.',
            scenario: 'You have recently separated. In the past you shared passwords for Netflix and Spotify, but also Amazon accounts, cloud photo access or Apple/Google family groups.',
            question: 'How can I separate my data from my ex’s without losing my content?',
            whatIsHappening: 'Shared accounts are a common tool of technology-facilitated abuse. An ex-partner acting in bad faith can use that access to spy on your photos.',
            warningSigns: [
                'Your ex comments on things you bought online.',
                'You receive alerts that your account is in use on another device.',
                'You find new photos or contacts in your cloud that you did not add.',
            ],
            steps: ['Leave the family groups (Apple/Google).', 'Change the passwords of all shared accounts.'],
            doNow: [
                'Leave the family groups (Apple/Google) if you are not the organiser.',
                'Change the passwords of every account you shared, especially Amazon, Netflix and utility sites.',
                'Check whether your home address is still saved as “Home” on your ex’s navigation app, or the other way round.',
                'Revoke access for third-party apps that may be linked to your ex’s accounts.',
            ],
            dontDo: [
                'Do not underestimate “secondary” accounts (for example the thermostat or home camera app).',
                'Do not keep old passwords “for convenience” if the break-up was not mutual and calm.',
            ],
            preserveEvidence: ['If you find signs of unauthorised access (different IP addresses in the logs), take a screenshot before changing passwords.'],
            askHelpWhen: ['If the break-up involves domestic violence: contact a specialist centre BEFORE changing passwords.'],
            whoCanHelp: ['1522 - Anti-violence helpline', 'Apple Personal Safety guide and Google Account Security Checkup', 'Family lawyer'],
            checklist: ['Leave family groups', 'Change shared passwords', 'Check cloud photos', 'Check smart-home apps'],
            faqs: [
                { q: '“Ex-partners and shared accounts”: what is the most common mistake to avoid?', a: 'Do not underestimate “secondary” accounts (for example the thermostat or home camera app).' },
                { q: '“Ex-partners and shared accounts”: who can I ask for help?', a: 'You can contact: 1522 - Anti-violence helpline; the Apple Personal Safety guide and Google Account Security Checkup; a family lawyer. Ask above all if the break-up involves domestic violence: contact a specialist centre BEFORE changing passwords.' },
                { q: '“Ex-partners and shared accounts”: what is the first step?', a: 'Leave the family groups (Apple/Google) if you are not the organiser.' },
            ],
            sources: [{ title: 'Personal Safety User Guide: stopping sharing and checking access (in Italian)', organization: 'Apple', usedFor: 'Safety strategies for people leaving an abusive relationship.' }],
        },
        'cyberstalking-logic': {
            id: 'cyberstalking-logic',
            title: 'Cyberstalking: Digital Harassment',
            seoTitle: 'Cyberstalking in Italy: When Harassment Becomes a Crime',
            seoDescription:
                'When online messages, fake profiles or monitoring cross into Italy’s stalking offence (Art. 612-bis c.p.) and how to document evidence safely.',
            audience: ['Adults', 'Minors', 'Victims'],
            mainEntity: 'Polizia Postale',
            summary:
                'How to tell when persistent online attention becomes a criminal offence of stalking/persecutory acts (Art. 612-bis c.p.).',
            scenario:
                'An ex-partner, acquaintance or stranger bombards you with messages across platforms, sets up fake accounts to monitor you, contacts your friends or obsessively posts abuse about you.',
            question: 'When does online behaviour amount to criminal stalking under Italian law?',
            whatIsHappening:
                'Cyberstalking is not merely annoying: it is a criminal offence whenever it causes ongoing anxiety, fear for personal safety or forces you to alter your daily routine.',
            warningSigns: [
                'Receiving dozens of messages or calls every day from changing numbers.',
                'Obsessive or threatening comments under every post you share.',
                'Fake accounts copying your profile or tracking you across platforms.',
                'The stalker shows they know where you are or what you are doing in real time.',
            ],
            steps: [
                'Never reply: silence removes the reaction they look for.',
                'Save all evidence and contact the authorities.',
            ],
            doNow: [
                'STOP ALL REPLIES. Even replying “leave me alone” gives a stalker the attention they crave.',
                'Capture full screenshots of every message, comment or profile (with date and timestamp visible).',
                'Block the user only after preserving the evidence.',
                'Alert trusted people around you so nobody reveals details about your whereabouts.',
            ],
            dontDo: [
                'Do not try to “reason” with a stalker: their mindset is obsessive, not rational.',
                'Do not post provocative responses or insults aimed at them.',
                'Do not delete your account before exporting complete chats.',
                'Never underestimate threats.',
            ],
            preserveEvidence: [
                'Full uncropped screenshots of all messages.',
                'Direct profile URLs of the perpetrator’s accounts.',
                'Call logs and message histories.',
                'Copies of any threatening emails received.',
            ],
            askHelpWhen: [
                'If you experience persistent anxiety or fear leaving home.',
                'If the stalker threatens your physical safety or your loved ones.',
                'If the behaviour continues despite technical blocks.',
            ],
            whoCanHelp: [
                'Polizia Postale (commissariatodips.it)',
                '1522 National Anti-Violence and Stalking Helpline',
                'Local Anti-Violence Centres (CAV)',
            ],
            checklist: [
                'Zero replies',
                'Screenshots saved',
                'Profiles blocked',
                'Call 1522',
            ],
            sources: [
                {
                    title: 'Cyberstalking and Persecutory Acts (in Italian)',
                    organization: 'Polizia di Stato',
                    usedFor: 'Criminal definition and practical self-defence advice.',
                },
            ],
            faqs: [
                {
                    q: '“Cyberstalking: Digital Harassment”: what is the commonest mistake to avoid?',
                    a: 'Do not try to “reason” with a stalker: their mindset is obsessive, not rational.',
                },
                {
                    q: '“Cyberstalking: Digital Harassment”: who can I ask for help?',
                    a: 'You can turn to Polizia Postale (commissariatodips.it); 1522 National Anti-Violence and Stalking Helpline; local Anti-Violence Centres—especially if you experience persistent anxiety or fear leaving home.',
                },
                {
                    q: '“Cyberstalking: Digital Harassment”: what is the first step?',
                    a: 'STOP ALL REPLIES. Even replying “leave me alone” gives a stalker the attention they crave.',
                },
            ],
        },
        'stalking-safety-plan': {
            id: 'stalking-safety-plan',
            title: 'Personal Digital Safety Plan',
            seoTitle: 'Personal Digital Safety Plan Against Stalkers',
            seoDescription:
                'How to reset email, iCloud/Google logins, 2FA, social privacy and live-location sharing when targeted by stalking or online surveillance.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'Apple Support',
            summary:
                'A full protocol to lock down your digital identity when someone is targeting or monitoring you.',
            scenario:
                'You are experiencing stalking and suspect the perpetrator may have access to your accounts or know your location. You need a complete reset of your digital footprint for safety.',
            question: 'How can I disappear from a stalker’s radar without giving up technology completely?',
            whatIsHappening:
                'Digital stalking thrives on exposed data. Shrinking your attack surface means shutting every door a stalker could exploit to watch or locate you.',
            warningSigns: [
                'The stalker knows things you only discussed in private chats.',
                'You receive sign-in alerts from unfamiliar devices.',
                'People you spend time with begin getting contacted by the stalker.',
            ],
            steps: [
                'Enable two-factor authentication (2FA) across all accounts.',
                'Revoke location permissions from non-essential apps.',
            ],
            doNow: [
                'Change the passwords for your main email and cloud storage (iCloud / Google) using a safe device.',
                'Turn on 2FA (two-factor authentication) on every account.',
                'Set all social media profiles to private and remove followers you do not personally know.',
                'Disable live location sharing across Google Maps, Apple Find My and WhatsApp.',
                'Inspect connected-device lists inside every account and sign out any suspicious device.',
            ],
            dontDo: [
                'Never post photos in real time while still at a venue (share only after leaving).',
                'Never accept friend or follow requests from blank or brand-new profiles.',
            ],
            preserveEvidence: [
                'Before switching profiles private, confirm you have captured full evidence of past harassment.',
            ],
            askHelpWhen: [
                'If you suspect spyware or “stalkerware” has been installed on your phone.',
                'If the stalker turns up physically at places you visit.',
            ],
            whoCanHelp: [
                '1522 — Anti-Violence Helpline',
                'Digital security specialists',
                'Polizia Postale',
            ],
            checklist: [
                'Cloud passwords reset',
                'Full social privacy applied',
                'Live location turned OFF',
                'Unknown sessions signed out',
                '2FA active everywhere',
            ],
            sources: [
                {
                    title: 'Personal Safety User Guide',
                    organization: 'Apple Support',
                    usedFor: 'Security checklist for locking down accounts and location sharing.',
                },
            ],
            faqs: [
                {
                    q: '“Personal Digital Safety Plan”: what is the commonest mistake to avoid?',
                    a: 'Never post photos in real time while still at a venue (share only after leaving).',
                },
                {
                    q: '“Personal Digital Safety Plan”: who can I ask for help?',
                    a: 'You can turn to 1522 — Anti-Violence Helpline; digital security specialists; Polizia Postale—especially if you suspect spyware or “stalkerware” has been installed on your phone.',
                },
                {
                    q: '“Personal Digital Safety Plan”: what is the first step?',
                    a: 'Change the passwords for your main email and cloud storage (iCloud / Google) using a safe device.',
                },
            ],
        },
        'risorse-1522-rete-antiviolenza-sostegni': {
            id: 'risorse-1522-rete-antiviolenza-sostegni',
            title: '1522 Helpline, Anti-Violence Centres, Reddito di Libertà & Work Protections',
            seoTitle: '1522 Anti-Violence Helpline, Reddito di Libertà & Paid Leave Italy',
            seoDescription:
                'How to contact 1522 for support and guidance by phone or anonymous chat on 1522.eu, locate a Centro Antiviolenza, access Reddito di Libertà, 90 days paid leave and free legal aid.',
            audience: ['Adults', 'Victims', 'Citizens'],
            mainEntity: 'Department for Equal Opportunities / INPS',
            summary:
                'How to reach Italy’s 1522 helpline for support and guidance by phone or anonymous chat on 1522.eu, locate a local Anti-Violence Centre and access Reddito di Libertà, Microcredit, 90 days paid leave and income-waived legal aid.',
            scenario:
                'You are experiencing physical, psychological or economic abuse or stalking (or supporting someone close to you) and need safe help plus clear details on practical financial and workplace protections.',
            question: 'What concrete help does 1522 offer beyond its phone support and guidance line?',
            whatIsHappening:
                'Operated by Italy’s Department for Equal Opportunities, 1522 is the free round-the-clock (h24) public gateway for support and guidance, linked to local Anti-Violence Centres (CAV) and safe shelters (Case Rifugio), economic independence measures through INPS/municipalities (Reddito di Libertà and Microcredito di Libertà), workplace leave and free legal defence.',
            warningSigns: [
                'Routine monitoring of your phone or movements, or blocked access to bank accounts and household money (economic violence)',
                'Threats, stalking, blackmail or isolation from family and workplace colleagues',
                'Fear of losing housing, wages or child custody if you leave an abusive situation',
            ],
            steps: [
                'If you are in immediate danger, call 112. For support and guidance on violence or stalking, call 1522 or use the chat at https://www.1522.eu/.',
                'The service is free and anonymous from landline or mobile (open 24/7 in Italian, English, French, Spanish, Arabic, German and additional languages by appointment); the chat is anonymous and available on the portal, which has a quick-exit button (“ESCI DAL SITO”) at the top. No documents are needed for the first conversation.',
                'Consult the official Anti-Violence Centres map at 1522.eu/centri-antiviolenza/mappa.html or via the D.i.Re network for a confidential consultation, psychological support and safe shelter placement if needed.',
                'Ask the Anti-Violence Centre and municipal social services to help apply for INPS Reddito di Libertà and Microcredito di Libertà (microcredito.gov.it/mdl/) alongside financial-inclusion routes under the DPO-ABI banking protocol. Reddito di Libertà can be received together with the Assegno di Inclusione and NASpI.',
                'If you are employed, request certification of your protection pathway (issued by social services, an Anti-Violence Centre or a safe shelter) to take up to 90 paid working days of leave over 3 years (Art. 24 D.Lgs. 80/2015), and note that for gender-based violence and stalking criminal cases victims qualify for State-funded legal aid regardless of income caps (Art. 76 paragraph 4-ter D.P.R. 115/2002).',
            ],
            doNow: [
                'If you fear your device is monitored, use one the other person cannot access when it is safe to do so. Private browsing does not protect against device monitoring.',
                'Store a local Anti-Violence Centre or 1522 contact under a neutral name if you worry someone checks your device',
                'Check eligibility for an ISEE separated from an abusive household and INPS/Comune dedicated desks (“Sportelli Rosa”) with your CAV',
            ],
            dontDo: [
                'Never hold back from asking for help out of fear you cannot afford lawyers or housing: 1522/CAV support and legal aid for victims of violence are free',
                'Never delete threatening messages, hospital A&E reports or bank statements before securing copies through a CAV or the police',
            ],
            preserveEvidence: [
                'Hospital emergency reports (referti di pronto soccorso), police reports and written support confirmations from your Anti-Violence Centre',
                'Timestamped screenshots of threats, emails or unauthorised banking activity kept inside a safe account',
            ],
            askHelpWhen: [
                'Straight away—even just for an anonymous initial conversation on 1522.eu with no obligation to press charges immediately',
            ],
            whoCanHelp: [
                '1522 — Free round-the-clock (h24) telephone line & anonymous chat (Department for Equal Opportunities)',
                'Local Anti-Violence Centres (1522 Map / D.i.Re Network)',
                'Police and the YouPol app (a Polizia di Stato reporting channel; it does not replace 112 in immediate danger)',
                'Municipal social services and INPS desks (Reddito di Libertà & 90 days paid leave)',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To open the round-the-clock (h24) anonymous chat and 1522 information portal',
                    beforeOpening: ['If you fear your device is monitored, use one the other person cannot access when it is safe to do so. Private browsing does not protect against device monitoring.'],
                },
                {
                    useWhen: 'To locate your nearest accredited Anti-Violence Centre',
                    beforeOpening: [],
                },
                {
                    useWhen: 'To check Reddito di Libertà, Microcredito di Libertà and financial support rules',
                    beforeOpening: [],
                },
                {
                    useWhen: 'To verify free State-funded legal representation regardless of income',
                    beforeOpening: [],
                },
            ],
            checklist: [
                '1522 number / 1522.eu chat saved securely',
                'Local Anti-Violence Centre found on the official map',
                'Checked Reddito di Libertà, Microcredit and leave under Art. 24 D.Lgs. 80/2015',
                'Checked free legal aid and Questore warning-order access',
            ],
            faqs: [
                {
                    q: 'Do I have to have filed a police report before calling 1522 or visiting an Anti-Violence Centre?',
                    a: 'No. Contacting 1522 and local Anti-Violence Centres is free, confidential and creates zero obligation to file a police report: the priority is protecting and informing you.',
                },
                {
                    q: 'Can someone experiencing stalking or domestic violence receive free legal aid even above standard ISEE income thresholds?',
                    a: 'Yes: in criminal proceedings involving abuse, stalking (atti persecutori), sexual violence and related offences, Art. 76 paragraph 4-ter of D.P.R. 115/2002 grants the victim State-funded legal aid (patrocinio a spese dello Stato) exempt from normal income caps.',
                },
                {
                    q: 'Can I ask for a Questore warning order (ammonimento) without pressing charges?',
                    a: 'Yes. For stalking or domestic violence you can request it even without filing a criminal complaint (querela) and without a lawyer. If you have them, bring screenshots, messages, medical reports or police call-out reports: they help, but you do not need them to ask for help.',
                },
            ],
            sources: [
                {
                    title: '1522 — Anti-violence and anti-stalking number: the free round-the-clock (h24) service (in Italian)',
                    organization: 'Department for Equal Opportunities',
                    usedFor: 'Helpline numbers, how to get in touch, chat and supported languages',
                },
                {
                    title: 'Ministry of the Interior — “...this is NOT LOVE” campaign: 112 and the YouPol app (in Italian)',
                    organization: 'Ministry of the Interior / Polizia di Stato',
                    usedFor: 'Difference between 112 (immediate danger) and YouPol (reporting channel)',
                },
                {
                    title: 'DPO — Economic Support for Victims of Gender-Based Violence (in Italian)',
                    organization: 'Presidency of the Council of Ministers — DPO',
                    usedFor: 'Reddito di Libertà and Microcredito di Libertà',
                },
                {
                    title: 'Ministry of Justice — Legal Aid in Criminal Cases (in Italian)',
                    organization: 'Ministry of Justice',
                    usedFor: 'Income-threshold waiver under Art. 76(4-ter) D.P.R. 115/2002',
                },
                {
                    title: 'eSafety Commissioner — Online safety checklist for domestic and family violence',
                    organization: 'eSafety Commissioner (Australia)',
                    usedFor: 'Using a safe device and the limits of private browsing',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: 1522 operates 24/7 with English-speaking operators and supports foreign citizens regardless of immigration or residence status. Under 2026 updates (INPS Circular No. 44/2026), Reddito di Libertà provides up to €530/month for up to 12 months (€6,360 total) to eligible women in protection pathways, including non-EU residents holding a valid residence permit.',
        },
    },
}
