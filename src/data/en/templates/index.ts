import type { EnglishTemplateTranslation } from '../types'

export const EN_TEMPLATES_MAP: Record<string, EnglishTemplateTranslation> = {
    spid: {
        slug: 'spid',
        title: 'SPID Application Kit',
        shortTitle: 'SPID',
        summary: 'What you need to obtain SPID (Italy’s Public Digital Identity System).',
        whenToUse:
            'You need to log in to INPS (social security), Agenzia delle Entrate (Revenue Agency), your Comune (municipality) or public health portals.',
        officialEntity: 'AgID (Agency for Digital Italy)',
        disclaimer:
            'This kit is not an official application form. It does not replace forms or procedures issued by AgID, INPS, Agenzia delle Entrate or accredited Identity Providers: it helps you prepare your documents and steps using official institutional sources. This is a courtesy translation. The official Italian sources prevail.',
        documents: [
            'Valid identity document',
            'Tessera Sanitaria (Italian Health Card) / Codice Fiscale',
            'Personal mobile phone number and personal email address',
        ],
        steps: [
            'Compare accredited Identity Providers on spid.gov.it',
            'Register on your chosen provider’s website',
            'Complete identity verification',
            'Install the provider’s mobile app',
        ],
        dontForget: [
            'Never use a work email address',
        ],
        sources: [
            {
                title: 'SPID — Official Portal (in Italian)',
                organization: 'AgID (Agency for Digital Italy)',
            },
        ],
        courtesyOfficeNote:
            'All accredited SPID registration portals and identity-verification screens are operated in Italian by private or public Identity Providers listed on spid.gov.it. As stated on spid.gov.it, foreign citizens residing in Italy cannot register for SPID directly with a Permesso di soggiorno alone—you must first obtain an Italian municipal identity card (CIE) or another accepted Italian identity document, and check provider renewal or webcam-verification fees before selecting a provider.',
    },
}

export function getEnglishTemplateTranslation(slug: string): EnglishTemplateTranslation | undefined {
    return EN_TEMPLATES_MAP[slug]
}
