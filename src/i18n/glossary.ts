/**
 * Glossario unico dei termini istituzionali e burocratici italiani in British English.
 * Regola editoriale: alla prima occorrenza usare il nome ufficiale italiano seguito dalla
 * spiegazione chiara tra parentesi; poi usare la sigla o il nome breve.
 */

export interface GlossaryEntry {
    id: string
    italianTerm: string
    firstOccurrenceEn: string
    shortEn: string
    notes?: string
}

export const OFFICIAL_GLOSSARY: Record<string, GlossaryEntry> = {
    spid: {
        id: 'spid',
        italianTerm: 'SPID',
        firstOccurrenceEn: 'SPID (Italy’s Public Digital Identity System)',
        shortEn: 'SPID',
    },
    agid: {
        id: 'agid',
        italianTerm: 'AgID',
        firstOccurrenceEn: 'AgID (Agency for Digital Italy)',
        shortEn: 'AgID',
    },
    identityProvider: {
        id: 'identityProvider',
        italianTerm: 'Identity Provider (IdP)',
        firstOccurrenceEn: 'Identity Provider (accredited private or public SPID issuer)',
        shortEn: 'Identity Provider',
    },
    cie: {
        id: 'cie',
        italianTerm: 'CIE',
        firstOccurrenceEn: 'CIE (Electronic Identity Card)',
        shortEn: 'CIE',
    },
    cieId: {
        id: 'cieId',
        italianTerm: 'CieID',
        firstOccurrenceEn: 'CieID (official Ministry of the Interior app for using and managing the CIE)',
        shortEn: 'CieID',
    },
    itWallet: {
        id: 'itWallet',
        italianTerm: 'IT-Wallet / App IO',
        firstOccurrenceEn: 'IT-Wallet on the IO app (Italy’s official digital public services wallet)',
        shortEn: 'IT-Wallet',
    },
    appIo: {
        id: 'appIo',
        italianTerm: 'App IO',
        firstOccurrenceEn: 'App IO (Italy’s official public services mobile app)',
        shortEn: 'App IO',
    },
    codiceFiscale: {
        id: 'codiceFiscale',
        italianTerm: 'Codice Fiscale',
        firstOccurrenceEn: 'Codice Fiscale (Italian tax identification code)',
        shortEn: 'Codice Fiscale',
    },
    tesseraSanitaria: {
        id: 'tesseraSanitaria',
        italianTerm: 'Tessera Sanitaria',
        firstOccurrenceEn: 'Tessera Sanitaria (Italian Health Insurance Card)',
        shortEn: 'Tessera Sanitaria',
    },
    ssn: {
        id: 'ssn',
        italianTerm: 'SSN',
        firstOccurrenceEn: 'SSN (Italy’s National Health Service)',
        shortEn: 'SSN',
    },
    isee: {
        id: 'isee',
        italianTerm: 'ISEE',
        firstOccurrenceEn: 'ISEE (Italy’s household income and assets indicator)',
        shortEn: 'ISEE',
    },
    dsu: {
        id: 'dsu',
        italianTerm: 'DSU',
        firstOccurrenceEn: 'DSU (Single Substitute Declaration)',
        shortEn: 'DSU',
    },
    cns: {
        id: 'cns',
        italianTerm: 'CNS',
        firstOccurrenceEn: 'CNS (National Services Card)',
        shortEn: 'CNS',
    },
    anpr: {
        id: 'anpr',
        italianTerm: 'ANPR',
        firstOccurrenceEn: 'ANPR (National Resident Population Register)',
        shortEn: 'ANPR',
    },
    comune: {
        id: 'comune',
        italianTerm: 'Comune',
        firstOccurrenceEn: 'Comune (local municipality)',
        shortEn: 'Comune',
    },
    anagrafe: {
        id: 'anagrafe',
        italianTerm: 'Anagrafe',
        firstOccurrenceEn: 'Anagrafe (municipal registry office)',
        shortEn: 'Anagrafe',
    },
    catasto: {
        id: 'catasto',
        italianTerm: 'Dati catastali',
        firstOccurrenceEn: 'dati catastali (official land and property registry details: foglio, particella and subalterno)',
        shortEn: 'cadastral details',
    },
    questura: {
        id: 'questura',
        italianTerm: 'Questura',
        firstOccurrenceEn: 'Questura (provincial police headquarters)',
        shortEn: 'Questura',
    },
    prefettura: {
        id: 'prefettura',
        italianTerm: 'Prefettura',
        firstOccurrenceEn: 'Prefettura (provincial government office)',
        shortEn: 'Prefettura',
    },
    permessoSoggiorno: {
        id: 'permessoSoggiorno',
        italianTerm: 'Permesso di soggiorno',
        firstOccurrenceEn: 'Permesso di soggiorno (Italian residence permit)',
        shortEn: 'Permesso di soggiorno',
    },
    pec: {
        id: 'pec',
        italianTerm: 'PEC',
        firstOccurrenceEn: 'PEC (certified email with legal equivalence to registered post)',
        shortEn: 'PEC',
    },
    pagopa: {
        id: 'pagopa',
        italianTerm: 'pagoPA',
        firstOccurrenceEn: 'pagoPA (Italy’s official public administration payment system)',
        shortEn: 'pagoPA',
    },
    codiceAvviso: {
        id: 'codiceAvviso',
        italianTerm: 'Codice Avviso / IUV',
        firstOccurrenceEn: 'Codice Avviso (18-digit payment notice code containing the Unique Payment Identifier, IUV)',
        shortEn: 'Notice code / IUV',
    },
    inps: {
        id: 'inps',
        italianTerm: 'INPS',
        firstOccurrenceEn: 'INPS (Italy’s National Social Security Institute)',
        shortEn: 'INPS',
    },
    agenziaEntrate: {
        id: 'agenziaEntrate',
        italianTerm: 'Agenzia delle Entrate',
        firstOccurrenceEn: 'Agenzia delle Entrate (Italian Revenue Agency)',
        shortEn: 'Agenzia delle Entrate',
    },
    ader: {
        id: 'ader',
        italianTerm: 'Agenzia delle Entrate-Riscossione (AdER)',
        firstOccurrenceEn: 'Agenzia delle Entrate-Riscossione (AdER, Italy’s public tax collection agency)',
        shortEn: 'AdER',
    },
    modello730: {
        id: 'modello730',
        italianTerm: 'Modello 730',
        firstOccurrenceEn: 'Modello 730 (standard employee and pensioner tax return)',
        shortEn: 'Modello 730',
    },
    modelloF24: {
        id: 'modelloF24',
        italianTerm: 'Modello F24',
        firstOccurrenceEn: 'Modello F24 (official tax payment form)',
        shortEn: 'Modello F24',
    },
    naspi: {
        id: 'naspi',
        italianTerm: 'NASpI',
        firstOccurrenceEn: 'NASpI (Italy’s unemployment benefit for employees)',
        shortEn: 'NASpI',
    },
    did: {
        id: 'did',
        italianTerm: 'DID',
        firstOccurrenceEn: 'DID (Declaration of Immediate Availability for work)',
        shortEn: 'DID',
    },
    cpi: {
        id: 'cpi',
        italianTerm: 'Centro per l’Impiego',
        firstOccurrenceEn: 'Centro per l’Impiego (public job centre)',
        shortEn: 'Centro per l’Impiego',
    },
    tfr: {
        id: 'tfr',
        italianTerm: 'TFR',
        firstOccurrenceEn: 'TFR (statutory end-of-service severance pay)',
        shortEn: 'TFR',
    },
    caf: {
        id: 'caf',
        italianTerm: 'CAF',
        firstOccurrenceEn: 'CAF (authorised tax assistance centre)',
        shortEn: 'CAF',
    },
    patronato: {
        id: 'patronato',
        italianTerm: 'Patronato',
        firstOccurrenceEn: 'Patronato (state-recognised welfare and social-security advice centre)',
        shortEn: 'Patronato',
    },
    poliziaPostale: {
        id: 'poliziaPostale',
        italianTerm: 'Polizia Postale',
        firstOccurrenceEn: 'Polizia Postale (Italy’s Cybercrime Police)',
        shortEn: 'Polizia Postale',
    },
    garantePrivacy: {
        id: 'garantePrivacy',
        italianTerm: 'Garante per la protezione dei dati personali',
        firstOccurrenceEn: 'Garante Privacy (Italy’s Data Protection Authority)',
        shortEn: 'Garante Privacy',
    },
    legge104: {
        id: 'legge104',
        italianTerm: 'Legge 104',
        firstOccurrenceEn: 'Law 104 (Italy’s disability rights and carer-leave framework)',
        shortEn: 'Law 104',
    },
    aire: {
        id: 'aire',
        italianTerm: 'AIRE',
        firstOccurrenceEn: 'AIRE (Register of Italians Resident Abroad)',
        shortEn: 'AIRE',
    },
}
