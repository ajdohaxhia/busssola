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
            title: 'Sharenting: The Risks of Pride',
            seoTitle: 'Sharenting: Why Posting Your Child’s Photos Is Risky',
            seoDescription:
                'How a child’s digital identity is built without consent, which photos expose location and school, and the checks to run before posting.',
            audience: ['parents', 'teachers'],
            summary:
                'Why posting photos of your children on social media can expose them to dangers you did not consider.',
            scenario:
                'You are proud of your child’s achievements and regularly post photos of their daily life, school and sport on social profiles open to everyone.',
            question: 'What is wrong with sharing the joy of my children?',
            whatIsHappening:
                'Sharenting (share + parenting) builds a digital identity for a child without consent. These photos can be stolen to create fake profiles, feed “non-conventional” child sexual abuse material circuits or expose the child to future bullying. Once they are online, you lose control of the image.',
            warningSigns: [
                'You get comments from unknown accounts that seem too interested in the details of the photos.',
                'The photos include details of the school, the park or the house (unintentional location data).',
                'The social profile you post on is “Public” and anyone can download the images.',
            ],
            doNow: [
                'Set your social profiles to “Private” and allow only close friends to see them.',
                'Avoid posting photos where the child’s face is clearly visible (use emoji or shots from behind).',
                'Never post photos of the child in intimate situations (bath, beach, skimpy clothing).',
                'Ask the other parent for permission before posting (it is a legal requirement in Italy).',
            ],
            steps: [
                'Set your social profiles to “Private” and allow only close friends to see them.',
                'Avoid posting photos where the child’s face is clearly visible (use emoji or shots from behind).',
                'Never post photos of the child in intimate situations (bath, beach, skimpy clothing).',
                'Ask the other parent for permission before posting (it is a legal requirement in Italy).',
            ],
            dontDo: [
                'Do not post photos with the school uniform or identifiable sports club logos.',
                'Do not tag the location of the house or the school.',
                'Do not ignore the child’s right to privacy: they have digital dignity too.',
            ],
            preserveEvidence: [
                'If you find a photo of your child on a profile you do not know, take a screenshot and report it to the platform immediately.',
            ],
            askHelpWhen: [
                'If you discover your child’s photos are circulating on external sites or forums.',
                'If you receive threats or extortion attempts linked to those photos.',
            ],
            whoCanHelp: [
                'Garante Privacy (report removal of children’s photos)',
                'Polizia Postale',
                'Child protection organisations (Save the Children)',
            ],
            checklist: ['Private profile', 'Face hidden', 'No school locations', 'Other parent’s consent'],
            faqs: [
                {
                    q: '“Sharenting: The Risks of Pride”: what is the commonest mistake to avoid?',
                    a: 'Do not post photos with the school uniform or identifiable sports club logos.',
                },
                {
                    q: '“Sharenting: The Risks of Pride”: who can I ask for help?',
                    a: 'You can turn to: the Garante Privacy (report removal of children’s photos); the Polizia Postale; child protection organisations (Save the Children) — especially if you discover your child’s photos are circulating on external sites or forums.',
                },
                {
                    q: '“Sharenting: The Risks of Pride”: what is the first step?',
                    a: 'Set your social profiles to “Private” and allow only close friends to see them.',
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
