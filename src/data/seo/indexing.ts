/**
 * Pagine tolte dall’indice di Google (noindex, follow) e dalla sitemap.
 *
 * Audit dei contenuti di dicembre 2026, fase 1. Sono pagine che tra l’8 maggio
 * e l’8 novembre 2026 non hanno avuto ricerche, o quasi, e che ripetono pagine
 * più complete. Restano online e raggiungibili da menu, ricerca e link interni:
 * escono solo dai risultati di Google. La versione inglese segue quella
 * italiana, quindi anche il suo gemello hreflang esce dall’indice.
 *
 * Per rimettere una pagina nell’indice basta toglierla da qui.
 * Usato da src/lib/indexing.ts (metadata e sitemap).
 */
export const NOINDEX_IT_PATHS: ReadonlySet<string> = new Set([
    // Pagine di servizio: elenchi e indici che ripetono menu e categorie
    '/aiuto/',
    '/checklist/',
    '/guide/',
    '/mappa-del-sito/',
    // Percorsi: raccolte di link a lezioni che sono già indicizzate
    '/percorsi/documenti-essenziali/',
    '/percorsi/genitori-famiglie/',
    '/percorsi/inizia-da-qui/',
    '/percorsi/lavoro-e-diritti/',
    '/percorsi/proteggi-account/',
    '/percorsi/relazioni-social/',
    '/percorsi/sos-digitale/',
    '/percorsi/truffe-soldi/',
    // Indici dei moduli con poco testo proprio, che ripetono le lezioni
    '/moduli/modulo-01-primo-soccorso/',
    '/moduli/modulo-01b-primo-soccorso/',
    '/moduli/modulo-02-account-security/',
    '/moduli/modulo-02b-account-security/',
    '/moduli/modulo-03-truffe-phishing/',
    '/moduli/modulo-03b-truffe-phishing/',
    '/moduli/modulo-04-sextortion-ricatti/',
    '/moduli/modulo-04b-sextortion-ricatti/',
    '/moduli/modulo-05-grooming-minori/',
    '/moduli/modulo-05b-grooming-minori/',
    '/moduli/modulo-06b-stalking-doxxing/',
    '/moduli/modulo-07-privacy-smartphone/',
    '/moduli/modulo-07b-privacy-smartphone/',
    '/moduli/modulo-08b-scuola-famiglia/',
    '/moduli/modulo-09-documenti-identita/',
    '/moduli/modulo-12-lavoro-diritti/',
    '/moduli/modulo-14-soldi-banche-truffe/',
    '/moduli/modulo-16-famiglia-minori/',
    '/moduli/modulo-19-mobilita/',
    '/moduli/modulo-21-anziani-caregiver/',
    '/moduli/modulo-22-universita-giovani/',
    '/moduli/modulo-23-bonus-isee/',
    '/moduli/modulo-24-casa-digitale/',
    '/moduli/modulo-30-catasto-imu-successioni/',
    '/moduli/modulo-31-disabilita-legge-104/',
    '/moduli/modulo-33-concorsi-pa/',
    '/moduli/modulo-34-aire-esteri/',
    '/moduli/modulo-35-giustizia-cittadino/',
    '/moduli/modulo-36-animali-affezione/',
    '/moduli/modulo-37-impresa-camerale/',
    '/moduli/modulo-99-kit-checklist/',
    // Fase 2: moduli con una sola lezione, l’indice ripete la lezione
    '/moduli/cie-richiesta/',
    '/moduli/phishing-bancario/',
    '/moduli/telefono-rubato/',
    // Lezioni brevi, senza impressioni in sei mesi
    '/moduli/modulo-10-lavoro-disoccupazione/congedo-maternita-paternita-guida-base/',
    '/moduli/modulo-10-lavoro-disoccupazione/differenza-contratto-determinato-indeterminato/',
    '/moduli/modulo-13-casa-residenza/spese-condominiali-ordinarie-straordinarie/',
    '/moduli/modulo-15-sicurezza-avanzata/privacy-smartphone-impostazioni-essenziali/',
    '/moduli/modulo-17-immigrazione/residenza-per-cittadini-stranieri/',
    '/moduli/modulo-17-immigrazione/titoli-di-soggiorno-dove-verificarli-interno/',
    '/moduli/modulo-18-consumatori/come-salvare-prove-acquisto-scontrini/',
    '/moduli/modulo-18-consumatori/disattivare-abbonamenti-non-richiesti-smartphone/',
    '/moduli/modulo-20-sanita-territoriale/numero-116117-quando-chiamare/',
    '/moduli/modulo-24-casa-digitale/wifi-casa-sicuro/',
    '/moduli/modulo-26-poste-pagamenti/guida-app-io-servizi-pubblici/',
    '/moduli/modulo-37-impresa-camerale/pec-obbligatoria-impresa-e-registro/',
    '/moduli/modulo-99-kit-checklist/kit-documenti-personali/',
    '/moduli/modulo-99-kit-checklist/kit-sicurezza-account/',
    // Trucchi senza ricerche in sei mesi, o già scartati da Google
    '/tips/app-io-avvisi-pagamenti/',
    '/tips/autorizzazioni-app-smartphone/',
    '/tips/cercare-sito-ufficiale-no-ads/',
    '/tips/codici-backup-offline/',
    '/tips/contatto-banca-numero-ufficiale/',
    '/tips/contratto-affitto-pdf/',
    '/tips/controllo-iban-bonifici/',
    '/tips/data-aggiornamento-pagine-pubbliche/',
    '/tips/inventario-fotografico-casa/',
    '/tips/limiti-giornalieri-carta/',
    '/tips/mini-scheda-dati-ricorrenti/',
    '/tips/no-ads-pratiche-pubbliche/',
    '/tips/no-anteprime-notifiche-lockscreen/',
    '/tips/no-documenti-via-chat/',
    '/tips/no-finto-operatore-antifrode/',
    '/tips/no-otp-telefono-banca/',
    '/tips/no-posizione-app-inutili/',
    '/tips/no-urgenza-paura-messaggi/',
    '/tips/non-avvisare-truffatore/',
    '/tips/otp-dato-account-compromesso/',
    '/tips/pagina-sos-busssola/',
    '/tips/pec-raccomandata-prove/',
    '/tips/protocollo-inps-chiave/',
    '/tips/salvare-prove-prima-blocco/',
    '/tips/scaricare-ricevuta-prima-chiudere/',
    '/tips/screenshot-ordini-tracking/',
    '/tips/screenshot-ricevuta-protocollo/',
    '/tips/watermark-documenti/',
    // Kit brevi, con meno di 5 impressioni in sei mesi
    '/modelli/730-1-otto-cinque-due/',
    '/modelli/cedolare-secca/',
    '/modelli/contratto-affitto/',
    // Notizie di prima di ottobre 2026 senza ricerche
    '/novita/decontribuzione-mamme-2026/',
    '/novita/decreto-salva-casa-2026/',
    '/novita/flussi-ingresso-2026-2028/',
    '/novita/fringe-benefit-soglie-2026/',
    '/novita/fse-2-0-profilo-sintetico-2026/',
])

/**
 * Tutta la versione inglese fuori dall'indice, per ora (audit di dicembre 2026).
 *
 * Le pagine inglesi restano online e raggiungibili dal selettore della lingua,
 * ma hanno noindex, follow, escono dalla sitemap e le pagine italiane non le
 * indicano più come traduzione (hreflang), perché un hreflang non deve mai
 * puntare a una pagina con noindex.
 *
 * Per rimettere la versione inglese nell'indice: metti false e ricompila.
 */
export const HOLD_ENGLISH_FROM_INDEX: boolean = true
