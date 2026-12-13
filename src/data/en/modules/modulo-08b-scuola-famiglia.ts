import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_08B: EnglishModuleTranslation = {
    id: 'modulo-08b-scuola-famiglia',
    title: 'School and Family (In Depth)',
    subtitle: 'Sharenting risks and the family digital agreement',
    description:
        'A deeper look at sharenting: why publishing children’s photos exposes them to risks, and how a signed family digital agreement sets shared rules.',
    seoTitle: 'Sharenting Risks: Children’s Photos and Family Digital Agreements',
    seoDescription:
        'Why sharenting creates a digital identity for a child without consent, which photos should never go online, and how a family digital pact sets clear rules.',
    mainEntity: 'Garante Privacy',
    lessons: {
        'sharenting-risks': {
            id: 'sharenting-risks',
            title: 'Sharenting: A Digital Identity Without Consent',
            seoTitle: 'Sharenting: The Digital Identity You Build for Your Child',
            seoDescription:
                'What sharenting means, why photos of children feed abuse circuits and fake profiles, and how to audit the photos you already published.',
            audience: ['parents', 'teachers'],
            summary:
                'Why a public feed built on your child’s photos becomes a permanent record they never agreed to.',
            scenario:
                'Your profile has been public since your child was born and holds years of photos: bath time, the first day of school, the swimming pool. Your child is now older and asks you to remove one of them.',
            question: 'What is wrong with sharing the joy of my children?',
            whatIsHappening:
                'Sharenting (share + parenting) builds a digital identity for a child without consent. The photos can be stolen to create fake profiles, feed “non-conventional” child sexual abuse material circuits or expose the child to future bullying. They also stay searchable for years, and the child can later ask for their removal under data protection law.',
            warningSigns: [
                'Unknown accounts follow you and comment on details that only a local would notice.',
                'Pages you do not know have shared your child’s photos.',
                'Your child asks you to delete a photo or says they feel exposed by it.',
            ],
            doNow: [
                'List every place where your child’s photos appear, family group chats included.',
                'Delete the posts where the child is recognisable in an intimate setting.',
                'Change the audience of past posts to “Friends” only.',
                'Explain to the child what you publish about them and why.',
            ],
            steps: [
                'Audit your past posts and remove bath, swimwear, health and school details.',
                'Check which pages or accounts have shared your child’s photos and ask for removal.',
                'Remove the location tag and the metadata before you publish anything new.',
                'Ask the child, as soon as they are old enough, before publishing any photo.',
            ],
            dontDo: [
                'Do not publish a photo your child has asked you to take down: their refusal comes first.',
                'Do not tag the house, the school or the sports club in the caption.',
                'Do not treat the profile as a family album: it is a public archive.',
            ],
            preserveEvidence: [
                'If an unknown profile reuses a photo of your child, take a screenshot of the profile and of the post before reporting it.',
            ],
            askHelpWhen: [
                'If your child’s photos appear on sites, forums or profiles you do not know.',
                'If someone uses those photos to threaten or pressure your family.',
            ],
            whoCanHelp: [
                'Garante Privacy (removal of children’s photos)',
                'Polizia Postale',
                'Child protection organisations (Save the Children)',
            ],
            checklist: ['Past posts audited', 'Intimate images removed', 'Audience limited to friends', 'Child consulted'],
            faqs: [
                {
                    q: '“Sharenting: A Digital Identity Without Consent”: what is the commonest mistake to avoid?',
                    a: 'Do not publish a photo your child has asked you to take down: their refusal comes first.',
                },
                {
                    q: '“Sharenting: A Digital Identity Without Consent”: who can I ask for help?',
                    a: 'You can turn to: the Garante Privacy (removal of children’s photos); the Polizia Postale; child protection organisations (Save the Children) — especially if your child’s photos appear on sites, forums or profiles you do not know.',
                },
                {
                    q: '“Sharenting: A Digital Identity Without Consent”: what is the first step?',
                    a: 'List every place where your child’s photos appear, family group chats included.',
                },
            ],
            sources: [
                {
                    title: 'Sharenting handbook',
                    organization: 'Garante Privacy',
                    usedFor: 'Official recommendations for parents on protecting children’s image',
                },
            ],
        },
        'family-digital-agreement': {
            id: 'family-digital-agreement',
            title: 'Family Digital Agreement',
            seoTitle: 'Family Digital Agreement: Shared Rules for Phones and Screens',
            seoDescription:
                'How to sign a family digital agreement with offline hours, phone-free zones at night, password rules and consequences agreed together instead of imposed from above.',
            audience: ['parents', 'minors'],
            mainEntity: 'Generazioni Connesse',
            summary:
                'Do not just hand over a phone: sign an agreement. A tool for setting rules, times and responsibilities together.',
            scenario:
                'You are about to give your child their first smartphone. You want them to use it responsibly, but you do not want to be seen only as “the one who imposes bans”.',
            question: 'How can I give a smartphone without losing control?',
            whatIsHappening:
                'The “Digital Agreement” is a symbolic (but effective) contract between parents and children. It makes clear that a smartphone is a powerful tool that requires responsibility. Instead of having rules imposed on them, the child knowingly accepts them in exchange for trust.',
            warningSigns: [
                'Excessive smartphone use at night.',
                'The child isolates themselves during meals to stay on the phone.',
                'Aggressive reactions when screen time is limited.',
            ],
            doNow: [
                'Download or write a “Family Agreement” (you can find templates from Save the Children or Internet Matters).',
                'Agree the “offline hours” together (for example no phones at the table, no phones after 21:00).',
                'Define the “white zones” of the home (for example, the bedroom is a phone-free zone at night).',
                'Make clear that the parent has the right and duty to know the passwords until the child shows full maturity.',
                'Agree the consequences of breaking the agreement (for example, reduced screen time).',
            ],
            steps: [
                'Download or write a “Family Agreement” (you can find templates from Save the Children or Internet Matters).',
                'Agree the “offline hours” together (for example no phones at the table, no phones after 21:00).',
                'Define the “white zones” of the home (for example, the bedroom is a phone-free zone at night).',
                'Make clear that the parent has the right and duty to know the passwords until the child shows full maturity.',
                'Agree the consequences of breaking the agreement (for example, reduced screen time).',
            ],
            dontDo: [
                'Do not impose the agreement without discussion: listen to your child’s needs.',
                'Do not break the agreement yourself: parents must set the example first (no phones at the table for adults either!).',
            ],
            preserveEvidence: [
                'Keep the paper agreement hanging in a visible place (for example on the fridge).',
            ],
            askHelpWhen: [
                'If you notice that the child is completely unable to keep the agreement, showing signs of possible technology addiction.',
            ],
            whoCanHelp: [
                'Save the Children Italia',
                'Rete dei Patti Digitali (Digital Pacts Network)',
                'Paediatrician / Child psychologist',
            ],
            checklist: [
                'Agreement template ready',
                'Signed by everyone',
                'Clear offline hours',
                'Parents set the example',
            ],
            sources: [
                {
                    title: 'Digital agreement between parents and children',
                    organization: 'Save the Children',
                    usedFor: 'Educational template and principles of shared responsibility.',
                },
            ],
            faqs: [
                {
                    q: '“Family Digital Agreement”: what is the commonest mistake to avoid?',
                    a: 'Do not impose the agreement without discussion: listen to your child’s needs.',
                },
                {
                    q: '“Family Digital Agreement”: who can I ask for help?',
                    a: 'You can turn to: Save the Children Italia; the Rete dei Patti Digitali (Digital Pacts Network); a paediatrician / child psychologist — especially if you notice that the child is completely unable to keep the agreement, showing signs of possible technology addiction.',
                },
                {
                    q: '“Family Digital Agreement”: what is the first step?',
                    a: 'Download or write a “Family Agreement” (you can find templates from Save the Children or Internet Matters).',
                },
            ],
        },
    },
}
