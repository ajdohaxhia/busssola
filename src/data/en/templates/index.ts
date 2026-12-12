import type { EnglishTemplateTranslation } from '../types'

const EN_TEMPLATE_DISCLAIMER =
    'This kit is not an official form. It does not replace forms issued by INPS, Agenzia delle Entrate or other public authorities: it helps you prepare the required documents and steps using institutional sources. This is a courtesy translation. The official Italian sources prevail.'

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
        dontForget: ['Never use a work email address'],
        sources: [
            {
                title: 'SPID — Official Portal (in Italian)',
                organization: 'AgID (Agency for Digital Italy)',
            },
        ],
        courtesyOfficeNote:
            'All accredited SPID registration portals and identity-verification screens are operated in Italian by private or public Identity Providers listed on spid.gov.it. As stated on spid.gov.it, foreign citizens residing in Italy cannot register for SPID directly with a Permesso di soggiorno alone—you must first obtain an Italian municipal identity card (CIE) or another accepted Italian identity document, and check provider renewal or webcam-verification fees before selecting a provider.',
    },
    cie: {
        slug: 'cie',
        title: 'CIE Application & Renewal Kit',
        shortTitle: 'CIE',
        summary: 'Appointment, photograph, fees and delivery times for Italy’s Electronic Identity Card.',
        whenToUse: 'Your CIE has expired, is about to expire or has been lost.',
        officialEntity: 'Ministry of the Interior',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Old ID card or police report',
            'Passport photograph',
            'Tessera Sanitaria (Italian Health Card)',
            'Money for municipal administrative fees',
        ],
        steps: [
            'Book on cartaidentita.interno.gov.it if your Comune uses the portal',
            'Attend your municipal counter appointment',
            'Collect by postal delivery',
        ],
        dontForget: ['Renewal is possible from 180 days before expiry'],
        sources: [
            {
                title: 'CIE Official Portal (in Italian)',
                organization: 'Ministry of the Interior',
            },
        ],
        courtesyOfficeNote:
            'Municipalities issue CIE cards in Italy to residents registered in Anagrafe. Non-EU citizens must present a valid passport and valid Permesso di soggiorno (or renewal receipt). Bring one recent ICAO-compliant passport photo (approx. €22 total municipal fee).',
    },
    passaporto: {
        slug: 'passaporto',
        title: 'Italian Passport Kit',
        shortTitle: 'Passport',
        summary: 'Documents and Questura appointment booking for an Italian passport.',
        whenToUse: 'Non-EU international travel or an expired document.',
        officialEntity: 'Polizia di Stato',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'CIE or valid identity document',
            'Passport photographs',
            'Payment receipts',
            'Previous passport (if any)',
        ],
        steps: [
            'Book an appointment on Agenda Passaporto',
            'Pay the statutory fees',
            'Attend your appointment at the Questura (provincial police headquarters)',
        ],
        dontForget: ['Minors: attendance and parental consent required by statutory rules'],
        sources: [
            {
                title: 'Passport — Polizia di Stato (in Italian)',
                organization: 'Polizia di Stato',
            },
        ],
        courtesyOfficeNote:
            'Check poliziadistato.it/articolo/passaporto for up-to-date fee amounts and payment methods (€42.70 booklet fee via pagoPA plus €73.50 statutory revenue stamp). Since this guide covers Italian passports issued to Italian citizens, foreign citizens should contact their own embassy or consulate in Italy to renew a foreign passport.',
    },
    'cambio-residenza': {
        slug: 'cambio-residenza',
        title: 'ANPR Change of Residence Kit',
        shortTitle: 'Residence',
        summary: 'Change-of-residence declaration filed online or at your local municipal counter.',
        whenToUse: 'You have moved permanently into a new home.',
        officialEntity: 'Ministry of the Interior / ANPR',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID or CIE',
            'Property cadastral details',
            'Occupancy title (tenancy contract or ownership deed)',
            'Household members’ details',
        ],
        steps: [
            'Log in to ANPR Citizen Area',
            'Submit your declaration',
            'Save the protocol number',
            'Verification check within 45 days',
        ],
        dontForget: ['Declaring a fictitious residence is unlawful in Italy'],
        sources: [
            {
                title: 'ANPR Change of Residence (in Italian)',
                organization: 'Ministry of the Interior',
            },
        ],
        courtesyOfficeNote:
            'While Italian forms on ANPR are in Italian, non-EU citizens must also attach their valid Permesso di soggiorno (or renewal receipt). If you are registering municipal residence in Italy for the very first time from abroad, your Comune will normally process the registration at the Anagrafe counter.',
    },
    pagopa: {
        slug: 'pagopa',
        title: 'pagoPA Payment Kit',
        shortTitle: 'pagoPA',
        summary: 'How to pay Italian public-administration notices safely without falling for phishing.',
        whenToUse: 'You have an official notice (fines, municipal taxes, healthcare fees, school fees).',
        officialEntity: 'pagoPA',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Payment notice showing code',
            'Payment card or bank account',
            'App IO (optional)',
        ],
        steps: [
            'Open App IO or an official payment channel',
            'Never click links inside suspicious SMS messages',
            'Keep the official payment receipt',
        ],
        dontForget: ['pagoPA never asks for SPID passwords via SMS'],
        sources: [
            {
                title: 'Paying with pagoPA (in Italian)',
                organization: 'pagoPA',
            },
        ],
        courtesyOfficeNote:
            'You can pay any official pagoPA paper or PDF notice in person at an Italian tobacconist (Sisal/Mooney/Lottomatica), post office, supermarket checkout or through your Italian bank’s home-banking “pagoPA / CBILL” section by scanning the QR code or entering the 18-digit Codice Avviso.',
    },
    pec: {
        slug: 'pec',
        title: 'PEC Certified Email Kit',
        shortTitle: 'PEC',
        summary: 'Opening and using PEC (Posta Elettronica Certificata, certified email).',
        whenToUse: 'You need to serve formal legal notice to a public authority or private company.',
        officialEntity: 'AgID (Agency for Digital Italy)',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Identity document',
            'Email address and mobile number',
            'Payment method for annual provider fee if paid plan',
        ],
        steps: [
            'Choose an accredited PEC provider',
            'Activate your mailbox',
            'Send strictly from PEC to PEC for full legal force',
        ],
        dontForget: ['Keep both acceptance and delivery receipts'],
        sources: [
            {
                title: 'PEC — AgID (in Italian)',
                organization: 'AgID',
            },
        ],
        courtesyOfficeNote:
            'A PEC-to-PEC email carries the legal equivalent of registered mail with return receipt in Italy and is commonly needed for lease cancellations, telecom disputes or public-sector applications. Note that a message sent from an ordinary Gmail/Outlook address to a PEC address is usually rejected or lacks certified legal value.',
    },
    'fse-scelta-medico': {
        slug: 'fse-scelta-medico',
        title: 'FSE Electronic Health Record & Family Doctor Kit',
        shortTitle: 'FSE',
        summary: 'Accessing Italy’s Electronic Health Record (FSE) and choosing or changing a family GP (MMG).',
        whenToUse: 'You want medical reports online or need to select or change your general practitioner.',
        officialEntity: 'Ministry of Health / Region',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID or CIE',
            'Tessera Sanitaria (Italian Health Card)',
            'Municipality of healthcare registration',
        ],
        steps: [
            'Log in to your regional or national FSE portal',
            'To choose or change your doctor, use your ASL or Regional health service',
        ],
        dontForget: ['Medical records are sensitive personal data: avoid public Wi-Fi'],
        sources: [
            {
                title: 'Electronic Health Record — FSE (in Italian)',
                organization: 'Ministry of Health',
            },
        ],
        courtesyOfficeNote:
            'Italy runs healthcare regionally: after obtaining a Codice Fiscale and registering with the SSN at your local ASL, log in to your Region’s FSE portal (such as Fascicolo Sanitario Elettronico Lombardia, Lazio, Emilia-Romagna, etc.) with SPID or CIE to download prescriptions, lab results and choose your GP online.',
    },
    'permesso-soggiorno': {
        slug: 'permesso-soggiorno',
        title: 'Residence Permit (Permesso di soggiorno) Kit',
        shortTitle: 'Residence Permit',
        summary: 'Guide to residence permits: a preparation checklist, not a substitute for the Questura.',
        whenToUse: 'You need to apply for or renew an Italian residence permit.',
        officialEntity: 'Ministry of the Interior',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Passport',
            'Poste Italiane kit where required',
            'Marca da bollo (revenue stamp)',
            'Passport photographs',
            'Documents proving your reason for stay (work, family or study)',
        ],
        steps: [
            'Check your permit category on the Ministry of the Interior website',
            'Prepare the Poste Italiane kit or the designated portal channel',
            'Attend your Questura fingerprinting appointment',
            'Collect your physical permit card',
        ],
        dontForget: ['Renewal deadlines: never wait until the final day'],
        sources: [
            {
                title: 'Residence permits — Ministry of the Interior (in Italian)',
                organization: 'Ministry of the Interior',
            },
        ],
        courtesyOfficeNote:
            'Postal kit forms (Moduli 1 & 2) submitted via Poste Italiane Sportello Amico must be filled in in Italian using black ink and capital letters. Statutory note: under D.Lgs. No. 83/2026 (implementing EU Directive 2024/1233), permit renewals should now be filed at least 90 days before expiry. Free form-checking help is available from Patronati.',
    },
    cittadinanza: {
        slug: 'cittadinanza',
        title: 'Italian Citizenship Application Kit',
        shortTitle: 'Citizenship',
        summary: 'Core documents for Italian citizenship applications under the statutory routes (marriage, residence, iure sanguinis).',
        whenToUse: 'You are assessing whether to apply for Italian citizenship.',
        officialEntity: 'Ministry of the Interior',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Passport',
            'Permesso di soggiorno',
            'Civil-registry certificates',
            'Income statements',
            'Proof of statutory contribution payment where required',
        ],
        steps: [
            'Identify the correct authority (Ministry of the Interior, Comune or Italian Consulate)',
            'Use SPID for online submission where applicable',
            'Keep your application protocol reference safely',
        ],
        dontForget: ['Eligibility rules and timelines depend on your route: read the official guidance sheet'],
        sources: [
            {
                title: 'Citizenship — Ministry of the Interior (in Italian)',
                organization: 'Ministry of the Interior',
            },
        ],
        courtesyOfficeNote:
            'Foreign birth and criminal-record certificates must be officially translated into Italian and legalised or apostilled. Check the Ministry of the Interior portal for up-to-date statutory fees and rules: ordinary naturalisation/marriage applications carry a €250 fee via pagoPA (plus €16 stamp duty), while Law No. 74/2025 tightened iure sanguinis eligibility and adult municipal/consular fees stand at €600.',
    },
    'contratto-affitto': {
        slug: 'contratto-affitto',
        title: 'Rental Contract Registration Kit',
        shortTitle: 'Rent Contract',
        summary: 'What is needed to register a residential lease with Agenzia delle Entrate.',
        whenToUse: 'You have signed a residential tenancy agreement.',
        officialEntity: 'Agenzia delle Entrate (Italian Revenue Agency)',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Signed tenancy contract',
            'Landlord and tenant personal details',
            'Cadastral property details (dati catastali)',
            'Tax payment proof where due',
        ],
        steps: [
            'Register online via Agenzia delle Entrate (RLI Web) or through an accredited intermediary',
            'Keep the registration model receipt and payment receipts safely',
        ],
        dontForget: ['Unregistered leases do not provide full statutory protection'],
        sources: [
            {
                title: 'Agenzia delle Entrate (in Italian)',
                organization: 'Agenzia delle Entrate',
            },
        ],
        courtesyOfficeNote:
            'Residential tenancy contracts must normally be registered within 30 days using Agenzia delle Entrate’s RLI Web portal. Registration tax (2% split equally) and revenue stamps apply unless the landlord elects the flat-rate cedolare secca regime.',
    },
    'volture-utenze': {
        slug: 'volture-utenze',
        title: 'Electricity, Gas & Water Transfers Kit',
        shortTitle: 'Utilities',
        summary: 'Documents required to transfer domestic energy and water accounts into your name when moving home.',
        whenToUse: 'You are moving into or out of a property.',
        officialEntity: 'ARERA / Energy & Water Suppliers',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'Identity document',
            'POD (electricity) / PDR (gas) meter code',
            'Self-read meter reading',
            'Codice Fiscale',
            'Registered lease agreement or ownership deed',
        ],
        steps: [
            'Contact the outgoing or incoming utility supplier',
            'Ask for a voltura (account transfer) rather than a brand-new connection if meters are already installed',
            'Keep your new customer code safely',
        ],
        dontForget: ['Social utility bonuses apply automatically through your ISEE; you do not apply separately to the energy supplier'],
        sources: [
            {
                title: 'ARERA Social Bonuses Guide (in Italian)',
                organization: 'ARERA',
            },
        ],
        courtesyOfficeNote:
            'Photograph all meter numbers and readings on move-in day. When taking over a live meter left by an unrelated tenant, request a “voltura senza accollo” so you are not asked to cover the previous tenant’s unpaid bills.',
    },
    'naspi-com': {
        slug: 'naspi-com',
        title: 'NASpI-COM Notification Kit',
        shortTitle: 'NASpI-COM',
        summary: 'Reporting new employment, self-employment income or status changes while receiving NASpI.',
        whenToUse: 'You receive NASpI unemployment benefit and your work or earnings situation changes.',
        officialEntity: 'INPS (National Social Security Institute)',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID credentials',
            'New contract or projected income details',
            'Original NASpI application protocol number',
        ],
        steps: [
            'Open the INPS NASpI communications online service',
            'Submit your status update within statutory deadlines',
            'Keep your confirmation receipt',
        ],
        dontForget: ['Failure to report changes leads to suspension or forfeiture of benefit'],
        sources: [
            {
                title: 'NASpI Communications (in Italian)',
                organization: 'INPS',
            },
        ],
        courtesyOfficeNote:
            'NASpI-COM notices must generally be filed online within 30 days of starting a new job, casual/on-call work or self-employment (even if zero revenue is expected initially). Free submission assistance is available at any Patronato.',
    },
    'dimissioni-telematiche': {
        slug: 'dimissioni-telematiche',
        title: 'Online Resignation Kit (Dimissioni telematiche)',
        shortTitle: 'Resignation',
        summary: 'Resigning from private-sector subordinate employment in Italy must be submitted online, barring narrow statutory exemptions.',
        whenToUse: 'You wish to resign from a private-sector employment contract.',
        officialEntity: 'Ministry of Labour and Social Policies',
        disclaimer: EN_TEMPLATE_DISCLAIMER,
        documents: [
            'SPID or CIE',
            'Employer and employment contract details',
            'IBAN bank details for final TFR payout if due',
        ],
        steps: [
            'Log in to the Ministry of Labour’s online employment services portal',
            'Complete and submit the form',
            'Keep your submission receipt',
            'Serve the notice period set in your CCNL',
        ],
        dontForget: ['Sending an informal email to your manager is not legally sufficient'],
        sources: [
            {
                title: 'Ministry of Labour (in Italian)',
                organization: 'Ministry of Labour and Social Policies',
            },
        ],
        courtesyOfficeNote:
            'Enter the day AFTER your final working day as the effective date (data di decorrenza). Pregnant employees or parents of children under age 3 cannot resign solely online: their resignation must be validated in person at the Territorial Labour Inspectorate (ITL). Note also that under Law 203/2024, unjustified absence beyond your CCNL threshold or 15 calendar days can constitute constructive resignation without NASpI rights.',
    },
}

export function getEnglishTemplateTranslation(slug: string): EnglishTemplateTranslation | undefined {
    return EN_TEMPLATES_MAP[slug]
}
