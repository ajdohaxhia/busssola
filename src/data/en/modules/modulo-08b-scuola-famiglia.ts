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
    italianOnlyLessons: {
        'family-digital-agreement': {
            id: 'family-digital-agreement',
            title: 'Family Digital Agreement',
            summary:
                'Currently available only in Italian while the Save the Children page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'Source https://www.savethechildren.it/blog-11/regole-uso-smartphone-minori-modello-patto-digitale returns HTTP 404.',
        },
    },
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
    },
}
