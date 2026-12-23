export interface OfficialSource {
  id: string;
  name: string;
  ente: string;
  url: string;
  category: 'identita-digitale' | 'lavoro' | 'casa' | 'soldi' | 'sicurezza' | 'sanita' | 'scuola' | 'famiglia' | 'consumatori' | 'immigrazione' | 'mobilita' | 'privacy' | 'emergenze' | 'altro' | 'bonus' | 'universita' | 'disabilita' | 'casa-digitale' | 'giustizia';
  type: 'servizio ufficiale' | 'assistenza ufficiale' | 'ente istituzionale' | 'supporto tecnico';
}

export const OFFICIAL_SOURCES: Record<string, OfficialSource> = {
  // IDENTITÀ DIGITALE / DOCUMENTI
  spidHome: {
    id: 'spidHome',
    name: "SPID - Sistema Pubblico di Identità Digitale",
    ente: "AgID",
    url: "https://www.spid.gov.it/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  spidHelpdesk: {
    id: 'spidHelpdesk',
    name: "SPID HelpDesk",
    ente: "AgID",
    url: "https://www.spid.gov.it/ottieni-assistenza-dagli-identity-provider/",
    category: "identita-digitale",
    type: "assistenza ufficiale"
  },
  spidAssistenzaIdp: {
    id: 'spidAssistenzaIdp',
    name: "Assistenza Identity Provider SPID",
    ente: "AgID",
    url: "https://www.spid.gov.it/ottieni-assistenza-dagli-identity-provider/",
    category: "identita-digitale",
    type: "assistenza ufficiale"
  },
  anprHome: {
    id: 'anprHome',
    name: "ANPR - Anagrafe Nazionale Popolazione Residente",
    ente: "Ministero dell’Interno",
    url: "https://www.anagrafenazionale.interno.it/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  anprResidenza: {
    id: 'anprResidenza',
    name: "ANPR - Cambio di residenza",
    ente: "Ministero dell’Interno / ANPR",
    url: "https://www.anagrafenazionale.interno.it/area-cittadino/cambio-di-residenza/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  anprCertificati: {
    id: 'anprCertificati',
    name: "ANPR - Certificati",
    ente: "Ministero dell’Interno / ANPR",
    url: "https://www.anagrafenazionale.interno.it/area-cittadino/certificati/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  dl108CartaCartacea2026: {
    id: 'dl108CartaCartacea2026',
    name: "D.L. 26 giugno 2026, n. 108, art. 11 — Validità della carta d’identità cartacea (testo coordinato)",
    ente: "Gazzetta Ufficiale",
    url: "https://www.gazzettaufficiale.it/eli/id/2026/08/07/26A04071/sg",
    category: "identita-digitale",
    type: "ente istituzionale"
  },
  daitCirc58CartaCartacea: {
    id: 'daitCirc58CartaCartacea',
    name: "Circolare DAIT n. 58/2026 — Efficacia della carta d’identità cartacea",
    ente: "Ministero dell'Interno",
    url: "https://dait.interno.gov.it/documenti/circ-dait-058-servdemo-30-06-2026.pdf",
    category: "identita-digitale",
    type: "ente istituzionale"
  },
  daitCirc60CieIllimitata: {
    id: 'daitCirc60CieIllimitata',
    name: "Circolare DAIT n. 60/2026 — CIE senza scadenza dai 70 anni",
    ente: "Ministero dell'Interno",
    url: "https://dait.interno.gov.it/documenti/circ-dait-060-servdemo-24-07-2026.pdf",
    category: "identita-digitale",
    type: "ente istituzionale"
  },
  cieHome: {
    id: 'cieHome',
    name: "CIE - Carta d'Identità Elettronica",
    ente: "Ministero dell'Interno",
    url: "https://www.cartaidentita.interno.gov.it/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  ciePinPuk: {
    id: 'ciePinPuk',
    name: "CIE - Codici PIN/PUK",
    ente: "Ministero dell'Interno",
    url: "https://www.cartaidentita.interno.gov.it/en/useful-info-for-citizens/pin-puk-security-codes/",
    category: "identita-digitale",
    type: "supporto tecnico"
  },
  cieRecuperoPuk: {
    id: 'cieRecuperoPuk',
    name: "Recupero PUK CIE",
    ente: "Ministero dell'Interno",
    url: "https://www.cartaidentita.interno.gov.it/en/useful-info-for-citizens/how-to-retrieve-puk-code-of-your-electronic-identity-card-cie/",
    category: "identita-digitale",
    type: "supporto tecnico"
  },
  cieIdApp: {
    id: 'cieIdApp',
    name: "CieID app",
    ente: "Ministero dell'Interno",
    url: "https://www.cartaidentita.interno.gov.it/en/useful-info-for-citizens/cie-id/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  adeCfTs: {
    id: 'adeCfTs',
    name: "Agenzia Entrate - Codice fiscale e tessera sanitaria",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/codice-fiscale-tessera-sanitaria-partita-iva",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  adeDuplicatoTsCf: {
    id: 'adeDuplicatoTsCf',
    name: "Duplicato Tessera Sanitaria / Codice Fiscale",
    ente: "Agenzia delle Entrate",
    url: "https://telematici.agenziaentrate.gov.it/RichiestaDuplicatoWeb/ScegliModalita.jsp",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  adeHome: {
    id: 'adeHome',
    name: "Agenzia delle Entrate Home",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/",
    category: "soldi",
    type: "servizio ufficiale"
  },
  ade730: {
    id: 'ade730',
    name: "730 Precompilato",
    ente: "Agenzia delle Entrate",
    url: "https://infoprecompilata.agenziaentrate.gov.it/",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adeCassettoFiscale: {
    id: 'adeCassettoFiscale',
    name: "Cassetto Fiscale",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/servizi/servizitrasversali/altri/cassetto-fiscale",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adePrenotazione: {
    id: 'adePrenotazione',
    name: "Prenotazione appuntamenti Agenzia Entrate",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/prenota-un-appuntamento",
    category: "soldi",
    type: "servizio ufficiale"
  },

  // LAVORO / INPS
  inpsHome: {
    id: 'inpsHome',
    name: "INPS Home",
    ente: "INPS",
    url: "https://www.inps.it/",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsIsee: {
    id: 'inpsIsee',
    name: "ISEE Precompilato",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2023.04.online-il-nuovo-portale-unico-isee.html",
    category: "bonus",
    type: "servizio ufficiale"
  },
  inpsAdi: {
    id: 'inpsAdi',
    name: "Assegno di Inclusione (ADI)",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-di-inclusione-adi.html",
    category: "bonus",
    type: "servizio ufficiale"
  },
  inpsSfl: {
    id: 'inpsSfl',
    name: "Supporto per la Formazione e il Lavoro (SFL)",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.supporto-per-la-formazione-e-il-lavoro-sfl-.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  naspiServizio: {
    id: 'naspiServizio',
    name: "NASpI - Indennità mensile di disoccupazione",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50593.naspi-indennit-mensile-di-disoccupazione.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  naspiDomanda: {
    id: 'naspiDomanda',
    name: "NASpI - Come fare domanda",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/dossier/la-naspi/come-fare-domanda.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  naspiCom: {
    id: 'naspiCom',
    name: "Comunicazioni NASpI / NASpI-COM",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.comunicazioni-naspi.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsElencoPatronati: {
    id: 'inpsElencoPatronati',
    name: "INPS - Elenco Patronati convenzionati",
    ente: "INPS",
    url: "https://www.inps.it/it/it/sedi-e-contatti/sedi/patronati.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsCertificatiMalattia: {
    id: 'inpsCertificatiMalattia',
    name: "INPS - Consultazione certificati di malattia",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.consultazione-dei-certificati-di-malattia-telematici.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  cnelArchivioContratti: {
    id: 'cnelArchivioContratti',
    name: "CNEL - Archivio Contratti",
    ente: "CNEL",
    url: "https://www.cnel.it/Archivio-Contratti",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  lavoroTirocini: {
    id: 'lavoroTirocini',
    name: "Ministero del Lavoro - Tirocini",
    ente: "Ministero del Lavoro",
    url: "https://www.lavoro.gov.it/",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inlRichiestaIntervento: {
    id: 'inlRichiestaIntervento',
    name: "Ispettorato Nazionale del Lavoro - Richiesta intervento",
    ente: "Ispettorato Nazionale del Lavoro",
    url: "https://www.ispettorato.gov.it/servizio/richiesta-di-intervento-ispettivo/",
    category: "lavoro",
    type: "servizio ufficiale"
  },

  // PAGAMENTI / APP PUBBLICHE
  pagopaHome: {
    id: 'pagopaHome',
    name: "pagoPA Home",
    ente: "pagoPA S.p.A.",
    url: "https://www.pagopa.gov.it/",
    category: "soldi",
    type: "servizio ufficiale"
  },
  pagopaDovePagare: {
    id: 'pagopaDovePagare',
    name: "Dove pagare con pagoPA",
    ente: "pagoPA S.p.A.",
    url: "https://www.pagopa.gov.it/it/cittadini/dove-pagare/",
    category: "soldi",
    type: "servizio ufficiale"
  },
  pagopaAssistenza: {
    id: 'pagopaAssistenza',
    name: "Assistenza pagoPA",
    ente: "pagoPA S.p.A.",
    url: "https://assistenza.pagopa.gov.it/hc/it",
    category: "soldi",
    type: "assistenza ufficiale"
  },
  pagopaComePagare: {
    id: 'pagopaComePagare',
    name: "Come pagare con pagoPA",
    ente: "pagoPA S.p.A.",
    url: "https://assistenza.pagopa.gov.it/hc/it/articles/31958790454417-Pagare-con-pagoPA",
    category: "soldi",
    type: "supporto tecnico"
  },
  pagopaPhishing: {
    id: 'pagopaPhishing',
    name: "Evitare phishing pagoPA",
    ente: "pagoPA S.p.A.",
    url: "https://assistenza.pagopa.gov.it/hc/it/articles/34467698417297-Come-evitare-tentativi-di-phishing-o-truffa-a-nome-di-pagoPA",
    category: "soldi",
    type: "supporto tecnico"
  },
  appIo: {
    id: 'appIo',
    name: "App IO",
    ente: "pagoPA S.p.A.",
    url: "https://io.italia.it/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  firmaIo: {
    id: 'firmaIo',
    name: "Firma con IO",
    ente: "pagoPA S.p.A.",
    url: "https://firma.io.italia.it/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },

  // SICUREZZA DIGITALE / EMERGENZE
  commissariatoPs: {
    id: 'commissariatoPs',
    name: "Commissariato di PS Online",
    ente: "Polizia di Stato",
    url: "https://www.commissariatodips.it/",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  psSegnalaOnline: {
    id: 'psSegnalaOnline',
    name: "Segnala online - Commissariato di PS Online",
    ente: "Polizia di Stato",
    url: "https://www.commissariatodips.it/segnalazioni/segnala-online/index.html",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  psScrivici: {
    id: 'psScrivici',
    name: "Polizia di Stato - Scrivici",
    ente: "Polizia di Stato",
    url: "https://www.poliziadistato.it/scrivici/message",
    category: "sicurezza",
    type: "assistenza ufficiale"
  },
  psDenunceWeb: {
    id: 'psDenunceWeb',
    name: "Polizia di Stato - Denunce via web",
    ente: "Polizia di Stato",
    url: "https://denunceonline.poliziadistato.it/",
    category: "sicurezza",
    type: "servizio ufficiale"
  },

  // SICUREZZA URBANA / TERRITORIO
  questuraLodiRissa2026: {
    id: 'questuraLodiRissa2026',
    name: "Rissa tra minorenni al Terminal Bus: sei denunciati (12 gennaio 2026)",
    ente: "Polizia di Stato — Questura di Lodi",
    url: "https://questure.poliziadistato.it/it/Lodi/articolo/3139696509c480ed9887262340",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  questuraLodiDacur2026: {
    id: 'questuraLodiDacur2026',
    name: "Rissa in un esercizio pubblico: 12 Daspo Willy emessi dal Questore (14 marzo 2026)",
    ente: "Polizia di Stato — Questura di Lodi",
    url: "https://questure.poliziadistato.it/it/Lodi/articolo/313969b515129f01a527396539",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  prefMilanoCosp2026: {
    id: 'prefMilanoCosp2026',
    name: "Comitato provinciale per l'ordine e la sicurezza pubblica — 21 gennaio 2026",
    ente: "Prefettura — U.T.G. di Milano",
    url: "https://prefettura.interno.gov.it/it/prefetture/milano/comunicazioni/comitato-provinciale-lordine-e-sicurezza-pubblica-21012026",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  prefMilanoRicorsi: {
    id: 'prefMilanoRicorsi',
    name: "Ricorsi avverso i provvedimenti del Questore (Daspo urbano, ammonimenti)",
    ente: "Prefettura — U.T.G. di Milano",
    url: "https://prefettura.interno.gov.it/it/prefetture/milano/ricorsi",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  internoOmicidi2025: {
    id: 'internoOmicidi2025',
    name: "Sicurezza: nel 2025 in diminuzione omicidi e femminicidi",
    ente: "Ministero dell'Interno",
    url: "https://www.interno.gov.it/it/notizie/sicurezza-nel-2025-diminuzione-omicidi-e-femminicidi",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  internoGangGiovanili: {
    id: 'internoGangGiovanili',
    name: "Criminalità minorile e gang giovanili: il report del Servizio analisi criminale (dati 2023)",
    ente: "Ministero dell'Interno — Servizio analisi criminale",
    url: "https://www.interno.gov.it/it/notizie/criminalita-minorile-e-gang-giovanili-online-report-servizio-analisi-criminale-dcpc-2023",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  internoManifestazioni2026: {
    id: 'internoManifestazioni2026',
    name: "Manifestazioni di protesta nel Paese e operato Forze di Polizia. Dichiarazione del ministro Piantedosi (16 ottobre 2026)",
    ente: "Ministero dell'Interno",
    url: "https://www.interno.gov.it/it/stampa-e-comunicazione/comunicati-stampa/manifestazioni-protesta-nel-paese-e-operato-forze-polizia-dichiarazione-ministro-piantedosi",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  psPreavvisoManifestazione: {
    id: 'psPreavvisoManifestazione',
    name: "Preavviso di pubblica manifestazione",
    ente: "Polizia di Stato",
    url: "https://www.poliziadistato.it/articolo/preavviso-di-pubblica-manifestazione",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  prefLeccoCposp2026: {
    id: 'prefLeccoCposp2026',
    name: "C.P.O.S.P. del 19 ottobre 2026 — monitoraggio rafforzato sul territorio lecchese",
    ente: "Prefettura — U.T.G. di Lecco",
    url: "https://prefettura.interno.gov.it/it/prefetture/lecco/notizie/cposp-19-ottobre-2026",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  costituzioneArt17: {
    id: 'costituzioneArt17',
    name: "Articolo 17 della Costituzione — Diritto di riunione pacifica e senz'armi",
    ente: "Senato della Repubblica — Normattiva",
    url: "https://www.senato.it/istituzione/la-costituzione/parte-i/titolo-i/articolo-17",
    category: "giustizia",
    type: "ente istituzionale"
  },
  normattivaTulps: {
    id: 'normattivaTulps',
    name: "Testo Unico delle Leggi di Pubblica Sicurezza (R.D. 773/1931 - artt. 18 e 4)",
    ente: "Normattiva — Presidenza del Consiglio dei Ministri",
    url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1931-06-18;773",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  normattivaIdentificazione: {
    id: 'normattivaIdentificazione',
    name: "Codice di Procedura Penale — art. 349 (Accompagnamento per identificazione)",
    ente: "Normattiva — Ministero della Giustizia",
    url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1988-09-22;447~art349",
    category: "giustizia",
    type: "servizio ufficiale"
  },
  normattivaProcessoMinorile: {
    id: 'normattivaProcessoMinorile',
    name: "Processo penale a carico di minorenni (d.P.R. 448/1988 — garanzie e avviso genitori)",
    ente: "Normattiva — Ministero della Giustizia",
    url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1988-09-22;448",
    category: "giustizia",
    type: "servizio ufficiale"
  },
  poliziaStatoDanneggiamento: {
    id: 'poliziaStatoDanneggiamento',
    name: "Polizia di Stato — Guida alle denunce e querele per danneggiamenti e reati patrimoniali",
    ente: "Polizia di Stato",
    url: "https://denunceonline.poliziadistato.it/",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  cgsCommissioneSciopero: {
    id: 'cgsCommissioneSciopero',
    name: "Commissione di Garanzia Sciopero — Calendario scioperi e fasce garantite L. 146/1990",
    ente: "Commissione di Garanzia Sciopero Servizi Pubblici Essenziali",
    url: "https://www.cgsse.it/",
    category: "lavoro",
    type: "ente istituzionale"
  },
  comuneMilanoRiscaldamento: {
    id: 'comuneMilanoRiscaldamento',
    name: "Comune di Milano — Ordinanza accensione impianti termici, orari e temperature",
    ente: "Comune di Milano — Area Ambiente ed Energia",
    url: "https://www.comune.milano.it/aree-tematiche/ambiente/energia/impianti-termici",
    category: "casa",
    type: "ente istituzionale"
  },
  comuneMilanoAreaB: {
    id: 'comuneMilanoAreaB',
    name: "Comune di Milano — Disciplina Area B e Area C, orari, varchi e deroghe",
    ente: "Comune di Milano — Area Mobilità",
    url: "https://www.comune.milano.it/aree-tematiche/mobilita/area-b",
    category: "mobilita",
    type: "servizio ufficiale"
  },
  mitFondoMorositaIncolpevole: {
    id: 'mitFondoMorositaIncolpevole',
    name: "Ministero Infrastrutture e Trasporti — Fondo nazionale morosità incolpevole e bandi comunali",
    ente: "Ministero delle Infrastrutture e dei Trasporti",
    url: "https://www.mit.gov.it/temi/casa-e-abitare/politiche-abitative/fondo-morosita-incolpevole",
    category: "casa",
    type: "ente istituzionale"
  },
  inpsBonusMamme2026: {
    id: 'inpsBonusMamme2026',
    name: "INPS — Circolare n. 106 del 16 ottobre 2026 e Messaggio n. 3343 del 20 ottobre 2026 (Bonus Mamme 2026)",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2026.10.circolare-numero-106-del-16-10-2026.html",
    category: "famiglia",
    type: "servizio ufficiale"
  },
  adeConcordatoPreventivo2026: {
    id: 'adeConcordatoPreventivo2026',
    name: "Agenzia delle Entrate — Concordato Preventivo Biennale (Circolare n. 8/E del 6 ottobre 2026)",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/concordato-preventivo-biennale",
    category: "soldi",
    type: "ente istituzionale"
  },
  inpsComplianceSanzioni2026: {
    id: 'inpsComplianceSanzioni2026',
    name: "INPS — Circolare n. 90 e n. 92 (Nuovo regime sanzionatorio contributivo e conformità spontanea)",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2024.10.circolare-numero-90-del-04-10-2024.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  garanteModulistica: {
    id: 'garanteModulistica',
    name: "Garante Privacy - Modulistica e servizi online",
    ente: "Garante per la protezione dei dati personali",
    url: "https://www.garanteprivacy.it/home/modulistica-e-servizi-online",
    category: "privacy",
    type: "servizio ufficiale"
  },
  garanteRevengePorn: {
    id: 'garanteRevengePorn',
    name: "Garante Privacy - Revenge Porn",
    ente: "Garante per la protezione dei dati personali",
    url: "https://www.garanteprivacy.it/temi/revengeporn",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  garanteReclamo: {
    id: 'garanteReclamo',
    name: "Garante Privacy - Reclamo",
    ente: "Garante per la protezione dei dati personali",
    url: "https://www.garanteprivacy.it/diritti/come-agire-per-tutelare-i-tuoi-dati-personali/reclamo",
    category: "privacy",
    type: "servizio ufficiale"
  },
  acnHome: {
    id: 'acnHome',
    name: "ACN - Agenzia per la Cybersicurezza Nazionale",
    ente: "ACN",
    url: "https://www.acn.gov.it/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  certAgidHome: {
    id: 'certAgidHome',
    name: "CERT-AGID - Notifiche e Allerte Sicurezza",
    ente: "AgID",
    url: "https://cert-agid.gov.it/",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  psAggiornamentoDispositivi2026: {
    id: 'psAggiornamentoDispositivi2026',
    name: "Polizia Postale - Allerta aggiornamento e sicurezza dispositivi",
    ente: "Polizia di Stato",
    url: "https://www.commissariatodips.it/notizie/articolo/aggiorna-i-tuoi-dispositivi-proteggi-i-tuoi-dati/index.html",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  psTruffaBallerina2026: {
    id: 'psTruffaBallerina2026',
    name: "Polizia Postale - Allerta furto account WhatsApp e falsi concorsi",
    ente: "Polizia di Stato",
    url: "https://www.commissariatodips.it/notizie/articolo/nuova-ondata-di-furti-di-account-whatsapp-attenzione-ai-falsi-concorsi-online/index.html",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  garanteDeepfake2026: {
    id: 'garanteDeepfake2026',
    name: "Garante Privacy - Provvedimenti su Deepfake e IA",
    ente: "Garante per la protezione dei dati personali",
    url: "https://www.gpdp.it/garante/doc.jsp?ID=10306949",
    category: "privacy",
    type: "ente istituzionale"
  },
  psSitiCloneIa2026: {
    id: 'psSitiCloneIa2026',
    name: "Polizia Postale - Allerta siti clone e frodi generate con IA",
    ente: "Polizia di Stato",
    url: "https://www.commissariatodips.it/notizie/articolo/siti-clone-e-intelligenza-artificiale-attenzione-alle-truffe/index.html",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  certAgidMalwareSsn2026: {
    id: 'certAgidMalwareSsn2026',
    name: "CERT-AGID - Allerta malware StreamRAT e XWorm su falso sito SSN",
    ente: "AgID",
    url: "https://cert-agid.gov.it/news/falso-sito-del-servizio-sanitario-nazionale-distribuisce-streamrat-su-android-e-xworm-su-windows/",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  certAgidPhishingAci2026: {
    id: 'certAgidPhishingAci2026',
    name: "CERT-AGID - Allerta phishing e smishing bollo auto ACI",
    ente: "AgID",
    url: "https://cert-agid.gov.it/news/in-corso-un-phishing-a-tema-bollo-auto-ai-danni-di-aci/",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  certAgidFalsoRimborsoInps: {
    id: 'certAgidFalsoRimborsoInps',
    name: "CERT-AGID - Falso rimborso INPS: un operatore guida la vittima in tempo reale (23 dicembre 2026)",
    ente: "AgID",
    url: "https://cert-agid.gov.it/news/falso-rimborso-inps-un-operatore-guida-la-vittima-in-tempo-reale/",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  certAgidFalsaConvocazioneEuropol2026: {
    id: 'certAgidFalsaConvocazioneEuropol2026',
    name: "CERT-AGID - False convocazioni giudiziarie a nome di Polizia Postale ed Europol (16 dicembre 2026)",
    ente: "AgID",
    url: "https://cert-agid.gov.it/news/false-convocazioni-giudiziarie-a-nome-della-polizia-postale-e-di-europol/",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  certAgidMintsloaderPecDicembre2026: {
    id: 'certAgidMintsloaderPecDicembre2026',
    name: "CERT-AGID - Falsi solleciti via PEC con allegati HTML per MintsLoader (15 dicembre 2026)",
    ente: "AgID",
    url: "https://cert-agid.gov.it/news/falsi-solleciti-di-pagamento-via-pec-allegati-html-per-distribuire-il-malware-mintsloader-su-windows/",
    category: "sicurezza",
    type: "servizio ufficiale"
  },
  certAgidMintsloaderPec2026: {
    id: 'certAgidMintsloaderPec2026',
    name: "CERT-AGID - Allerta malware MintsLoader tramite PEC compromesse",
    ente: "AgID",
    url: "https://cert-agid.gov.it/news/mintsloader-via-pec-falsi-solleciti-di-pagamento-per-diffondere-malware/",
    category: "sicurezza",
    type: "servizio ufficiale"
  },

  // BANCHE / FINANZA / TUTELA
  abfHome: {
    id: 'abfHome',
    name: "Arbitro Bancario Finanziario (ABF)",
    ente: "Banca d'Italia",
    url: "https://www.arbitrobancariofinanziario.it/",
    category: "soldi",
    type: "servizio ufficiale"
  },
  bancaItaliaSicurezza: {
    id: 'bancaItaliaSicurezza',
    name: "Banca d'Italia - Sicurezza dei pagamenti",
    ente: "Banca d'Italia",
    url: "https://www.bancaditalia.it/compiti/sispaga-mercati/index.html",
    category: "soldi",
    type: "ente istituzionale"
  },
  consobTruffe: {
    id: 'consobTruffe',
    name: "CONSOB - Occhio alle truffe",
    ente: "CONSOB",
    url: "https://www.consob.it/web/area-pubblica/occhio-alle-truffe",
    category: "soldi",
    type: "servizio ufficiale"
  },
  certfinHome: {
    id: 'certfinHome',
    name: "CERTFin - Sicurezza finanziaria e prevenzione frodi",
    ente: "ABI / Banca d'Italia",
    url: "https://www.certfin.it/",
    category: "sicurezza",
    type: "supporto tecnico"
  },
  paypalRisoluzioni: {
    id: 'paypalRisoluzioni',
    name: "Centro Risoluzioni PayPal",
    ente: "PayPal",
    url: "https://www.paypal.com/it/auth/login?returnUri=%2Fdispute%2F",
    category: "soldi",
    type: "assistenza ufficiale"
  },

  // SUPPORTI IMPORTANTI
  emergenza112: {
    id: 'emergenza112',
    name: "Numero Unico Emergenza",
    ente: "Stato Italiano",
    url: "tel:112",
    category: "emergenze",
    type: "assistenza ufficiale"
  },
  antiviolenza1522: {
    id: 'antiviolenza1522',
    name: "Antiviolenza e stalking",
    ente: "Dipartimento per le Pari Opportunità",
    url: "tel:1522",
    category: "emergenze",
    type: "assistenza ufficiale"
  },
  emergenzaInfanzia114: {
    id: 'emergenzaInfanzia114',
    name: "Emergenza infanzia",
    ente: "Ministero per la famiglia, la natalità e le pari opportunità",
    url: "tel:114",
    category: "emergenze",
    type: "assistenza ufficiale"
  },

  // 2026 CIVIC UPDATES
  lavoroIseeFamiglie: {
    id: 'lavoroIseeFamiglie',
    name: "Nuovo ISEE per specifiche prestazioni familiari e per l’inclusione",
    ente: "Ministero del Lavoro e delle Politiche Sociali",
    url: "https://www.lavoro.gov.it/notizie/pagine/nuovo-isee-specifiche-prestazioni-familiari-e-linclusione",
    category: "bonus",
    type: "ente istituzionale"
  },
  lavoroIseePagina: {
    id: 'lavoroIseePagina',
    name: "ISEE — scheda istituzionale 2026",
    ente: "Ministero del Lavoro e delle Politiche Sociali",
    url: "https://lavoro.gov.it/strumenti-e-servizi/isee/pagine/default",
    category: "bonus",
    type: "ente istituzionale"
  },
  lavoroIseeDsu2026: {
    id: 'lavoroIseeDsu2026',
    name: "ISEE DSU 2026 — modelli e istruzioni",
    ente: "Ministero del Lavoro e delle Politiche Sociali",
    url: "https://www.lavoro.gov.it/strumenti-e-servizi/isee-dsu-2026",
    category: "bonus",
    type: "servizio ufficiale"
  },
  inpsIseeValoreCs: {
    id: 'inpsIseeValoreCs',
    name: "Comunicato INPS: nuovo valore ISEE 2026",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/it/scorporati/comunicati-stampa/2026/01/Allegati/3980_CS_Nuovo_valore_Isee.pdf",
    category: "bonus",
    type: "ente istituzionale"
  },
  inpsIseeModelliCs: {
    id: 'inpsIseeModelliCs',
    name: "Comunicato INPS: nuovi modelli DSU e ISEE 2026 (messaggio 799/2026)",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/it/scorporati/comunicati-stampa/2026/03/Allegati/4030_CS_Nuovi_modelli_ISEE_.pdf",
    category: "bonus",
    type: "ente istituzionale"
  },
  inpsAuuNews2026: {
    id: 'inpsAuuNews2026',
    name: "Assegno unico 2026: domanda in continuità e aggiornamento importi",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.02.assegno-unico-2026-presentazione-domanda-e-aggiornamento-importi.html",
    category: "bonus",
    type: "ente istituzionale"
  },
  inpsAuuScheda: {
    id: 'inpsAuuScheda',
    name: "Assegno unico e universale per i figli a carico",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-unico-e-universale-per-i-figli-a-carico-55984.assegno-unico-e-universale-per-i-figli-a-carico.html",
    category: "bonus",
    type: "servizio ufficiale"
  },
  areraBonusSoglia2026: {
    id: 'areraBonusSoglia2026',
    name: "Bonus sociali: soglia ISEE 9.796 euro dal 1° gennaio 2026",
    ente: "ARERA",
    url: "https://www.arera.it/comunicati-stampa/dettaglio/bonus-sociali-arera-alza-a-9796-euro-la-soglia-isee-per-laccesso-alle-agevolazioni-per-acqua-luce-gas-e-rifiuti",
    category: "bonus",
    type: "ente istituzionale"
  },
  areraBonusCome: {
    id: 'areraBonusCome',
    name: "Come si ottengono i bonus sociali",
    ente: "ARERA",
    url: "https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/come-si-ottengono-i-bonus",
    category: "bonus",
    type: "servizio ufficiale"
  },
  lavoroNaspi: {
    id: 'lavoroNaspi',
    name: "NASpI — scheda Ministero del Lavoro",
    ente: "Ministero del Lavoro e delle Politiche Sociali",
    url: "https://lavoro.gov.it/temi-e-priorita/ammortizzatori-sociali/focus-on/indennita-disoccupazione/naspi/pagine/naspi",
    category: "lavoro",
    type: "ente istituzionale"
  },
  ade730Calendario: {
    id: 'ade730Calendario',
    name: "Calendario dichiarazione precompilata 2026",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/info-assistenza-e-calendario2",
    category: "soldi",
    type: "servizio ufficiale"
  },
  ade730Quando: {
    id: 'ade730Quando',
    name: "Quando e come presentare il 730 2026",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/quando-e-come-presentare-il-730-2026-cittadini",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adePrecompilata2026: {
    id: 'adePrecompilata2026',
    name: "La dichiarazione precompilata 2026",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/la-dichiarazione-precompilata-20261",
    category: "soldi",
    type: "servizio ufficiale"
  },
  passaportoPolizia: {
    id: 'passaportoPolizia',
    name: "Passaporto — Polizia di Stato",
    ente: "Polizia di Stato",
    url: "https://www.poliziadistato.it/articolo/passaporto",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  pecAgid: {
    id: 'pecAgid',
    name: "Posta Elettronica Certificata",
    ente: "AgID",
    url: "https://www.agid.gov.it/it/piattaforme/posta-elettronica-certificata",
    category: "identita-digitale",
    type: "ente istituzionale"
  },
  fseSalute: {
    id: 'fseSalute',
    name: "Fascicolo Sanitario Elettronico",
    ente: "Ministero della Salute",
    url: "https://www.salute.gov.it/portale/fascicoloSanitarioElettronico/homeFascicoloSanitarioElettronico.jsp",
    category: "sanita",
    type: "servizio ufficiale"
  },
  permessoSoggiorno: {
    id: 'permessoSoggiorno',
    name: "Titoli di soggiorno",
    ente: "Ministero dell’Interno",
    url: "https://www.interno.gov.it/it/temi/immigrazione-e-asilo/titoli-soggiorno",
    category: "immigrazione",
    type: "ente istituzionale"
  },
  cittadinanzaInterno: {
    id: 'cittadinanzaInterno',
    name: "Cittadinanza",
    ente: "Ministero dell’Interno",
    url: "https://www.interno.gov.it/it/temi/cittadinanza-e-altri-diritti-civili/cittadinanza",
    category: "immigrazione",
    type: "ente istituzionale"
  },
  siislPortale: {
    id: 'siislPortale',
    name: "SIISL, piattaforma per l’inclusione sociale e lavorativa",
    ente: "Ministero del Lavoro e delle Politiche Sociali",
    url: "https://siisl.lavoro.gov.it/",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  politicheAttiveLavoro: {
    id: 'politicheAttiveLavoro',
    name: "Portale per le politiche attive del lavoro",
    ente: "Ministero del Lavoro e delle Politiche Sociali",
    url: "https://politicheattive.lavoro.gov.it/politicheattive",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  dimissioniLavoro: {
    id: 'dimissioniLavoro',
    name: "Servizi per il lavoro — dimissioni e rapporti di lavoro",
    ente: "Ministero del Lavoro e delle Politiche Sociali",
    url: "https://www.lavoro.gov.it/",
    category: "lavoro",
    type: "ente istituzionale"
  },
  cedolareSeccaAde: {
    id: 'cedolareSeccaAde',
    name: "Cedolare secca sugli affitti",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/cedolare-secca/scheda-informativa-cedolare-secca",
    category: "casa",
    type: "servizio ufficiale"
  },
  delegaInps: {
    id: 'delegaInps',
    name: "Delega identità digitale INPS",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.delega-dell-identit-digitale-per-accedere-ai-servizi-online.html",
    category: "altro",
    type: "servizio ufficiale"
  },
  invaliditaInps: {
    id: 'invaliditaInps',
    name: "Invalidità civile — prestazioni INPS",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.domanda-invalidita-civile-e-accertamento-sanitario-50004.accertamento-sanitario.html",
    category: "disabilita",
    type: "servizio ufficiale"
  },
  inpsPermessi104: {
    id: 'inpsPermessi104',
    name: "INPS — Permessi legge 104/1992",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50098.indennit-per-permessi-fruiti-dai-lavoratori-per-assistere-familiari-disabili-in-situazione-di-gravit-o-fruiti-dai-lavoratori-disabili.html",
    category: "disabilita",
    type: "servizio ufficiale"
  },
  inpsTipiIsee: {
    id: 'inpsTipiIsee',
    name: "INPS — Tipologie di ISEE",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.49936.tipologie-di-isee.html",
    category: "bonus",
    type: "ente istituzionale"
  },
  inpsPortaleIsee: {
    id: 'inpsPortaleIsee',
    name: "INPS — Portale unico ISEE",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.Portale-unico-ISEE.html",
    category: "bonus",
    type: "servizio ufficiale"
  },
  inpsTfr: {
    id: 'inpsTfr',
    name: "INPS — TFS/TFR",
    ente: "INPS",
    url: "https://www.inps.it/it/it/lavoro/tfs-tfr.html",
    category: "lavoro",
    type: "ente istituzionale"
  },
  inpsCirc120MaternitaFigurativi2026: {
    id: 'inpsCirc120MaternitaFigurativi2026',
    name: "INPS — Circolare n. 120 del 9 dicembre 2026: contributi figurativi per maternità fuori dal rapporto di lavoro",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/12/Circolare_16434/Allegati/18094_Circolare-numero-120-del-09-12-2026.pdf",
    category: "lavoro",
    type: "ente istituzionale"
  },
  inpsSchedaMaternitaFuoriLavoro: {
    id: 'inpsSchedaMaternitaFuoriLavoro',
    name: "INPS — Scheda: accredito figurativo per maternità al di fuori di un rapporto di lavoro",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50011.accredito-dei-contributi-figurativi-per-maternit--al-di-fuori-di-un-rapporto-di-lavoro.html",
    category: "lavoro",
    type: "ente istituzionale"
  },
  inpsCirc121CongedoMalattie2026: {
    id: 'inpsCirc121CongedoMalattie2026',
    name: "INPS — Circolare n. 121 dell’11 dicembre 2026: contributi volontari e congedo per malattie gravi",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/12/Circolare_16438/Allegati/18100_Circolare-numero-121-del-11-12-2026.pdf",
    category: "lavoro",
    type: "ente istituzionale"
  },
  inpsMsg4111AssegnoInvalidita2026: {
    id: 'inpsMsg4111AssegnoInvalidita2026',
    name: "INPS — Messaggio n. 4111 del 9 dicembre 2026: assegno ordinario di invalidità e redditi da lavoro",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/12/Circolare_16435/Allegati/18095_Messaggio-numero-4111-del-09-12-2026.pdf",
    category: "disabilita",
    type: "ente istituzionale"
  },
  inpsBandoItsAcademy2027: {
    id: 'inpsBandoItsAcademy2027',
    name: "INPS — Bando borse di studio ITS Academy 2026/2027",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/it/scorporati/welfare-bandi/2026/12/Bando_178/Allegati/1183_bando-borse-di-studio-its-a-a-2026-2027.pdf",
    category: "scuola",
    type: "ente istituzionale"
  },
  inpsMsg4115: {
    id: 'inpsMsg4115',
    name: "INPS — Messaggio n. 4115 del 9 dicembre 2026: riforma della disabilità, istruzioni operative per il 2027",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2026.12.messaggio-numero-4115-del-09-12-2026_16436.html",
    category: "disabilita",
    type: "ente istituzionale"
  },

  inpsPensioneVecchiaia: {
    id: 'inpsPensioneVecchiaia',
    name: "Pensione di vecchiaia",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.pensione-di-vecchiaia.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsPensioneAnticipata: {
    id: 'inpsPensioneAnticipata',
    name: "Pensione anticipata",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.pensione-anticipata-50308.pensione-anticipata.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsRicostituzione: {
    id: 'inpsRicostituzione',
    name: "Ricostituzione della pensione",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.ricostituzione-della-pensione-50309.ricostituzione-della-pensione.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsRiscatti: {
    id: 'inpsRiscatti',
    name: "Ricongiunzioni e riscatti",
    ente: "INPS",
    url: "https://www.inps.it/it/it/previdenza/ricongiunzioni-e-riscatti.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsApeSocialeCs2026: {
    id: 'inpsApeSocialeCs2026',
    name: "APE sociale: proroga 2026 e scadenze",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/it/scorporati/comunicati-stampa/2026/01/Allegati/3984_CS_Ape_Sociale_proroga_termini.pdf",
    category: "lavoro",
    type: "ente istituzionale"
  },
  inpsApeSocialeMsg128: {
    id: 'inpsApeSocialeMsg128',
    name: "Messaggio INPS n. 128/2026 — APE sociale",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/01/Circolare_15135/Allegati/16522_Messaggio-numero-128-del-14-01-2026.pdf",
    category: "lavoro",
    type: "ente istituzionale"
  },
  inpsEstrattoConto: {
    id: 'inpsEstrattoConto',
    name: "Consultazione estratto conto contributivo/previdenziale",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.consultazione-estratto-conto-contributivo-previdenziale-50119.consultazione-estratto-conto-contributivo-previdenziale.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsFascicoloPrevidenziale: {
    id: 'inpsFascicoloPrevidenziale',
    name: "Fascicolo previdenziale del cittadino",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.fascicolo-previdenziale-del-cittadino-50865.fascicolo-previdenziale-del-cittadino.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsCongedoParentale: {
    id: 'inpsCongedoParentale',
    name: "Indennità di congedo parentale per dipendenti",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50583.indennit-di-congedo-parentale-per-lavoratrici-e-lavoratori-dipendenti.html",
    category: "famiglia",
    type: "servizio ufficiale"
  },
  inpsCongedoPaternita: {
    id: 'inpsCongedoPaternita',
    name: "Congedo di paternità obbligatorio",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.congedo-di-paternit-obbligatorio-58988.congedo-di-paternit-obbligatorio.html",
    category: "famiglia",
    type: "servizio ufficiale"
  },
  inpsCartaEuropeaDisabilita: {
    id: 'inpsCartaEuropeaDisabilita',
    name: "Carta europea della disabilità — Disability Card",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.carta-europea-della-disabilit---disability-card-58828.carta-europea-della-disabilit---disability-card.html",
    category: "disabilita",
    type: "servizio ufficiale"
  },
  inpsDisabilitaProgetti: {
    id: 'inpsDisabilitaProgetti',
    name: "INPS — Disabilità e Disability Card",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/inps--inclusione-e-innovazione/i-progetti-per-i-cittadini/disabilit.html",
    category: "disabilita",
    type: "ente istituzionale"
  },
  aderHome: {
    id: 'aderHome',
    name: "Agenzia delle entrate-Riscossione",
    ente: "Agenzia delle entrate-Riscossione",
    url: "https://www.agenziaentrateriscossione.gov.it/",
    category: "soldi",
    type: "servizio ufficiale"
  },
  aderAnnullamento: {
    id: 'aderAnnullamento',
    name: "Annullamento del debito (sgravio e autotutela)",
    ente: "Agenzia delle entrate-Riscossione",
    url: "https://www.agenziaentrateriscossione.gov.it/it/cittadini/AnnullamentoDelDebito/",
    category: "soldi",
    type: "servizio ufficiale"
  },
  aderGuidaCartella: {
    id: 'aderGuidaCartella',
    name: "Guida alla cartella di pagamento",
    ente: "Agenzia delle entrate-Riscossione",
    url: "https://www.agenziaentrateriscossione.gov.it/it/la-guida-alla-cartella-di-pagamento/la-cartella-di-pagamento/le-informazioni-di-ader-seconda-pagina/",
    category: "soldi",
    type: "ente istituzionale"
  },
  adeRateizzazione: {
    id: 'adeRateizzazione',
    name: "Come chiedere la rateizzazione",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/come-chiedere-la-rateizzazione",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adeSitoAder: {
    id: 'adeSitoAder',
    name: "Servizi sul sito di Agenzia delle entrate-Riscossione",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/il-sito-www-agenziaentrate-riscossione-gov-it",
    category: "soldi",
    type: "ente istituzionale"
  },
  adeSituazioneDebitoria: {
    id: 'adeSituazioneDebitoria',
    name: "Richiedere documenti o informazioni su pagamenti e procedure",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/richiedere-documenti-o-informazioni-su-pagamenti-e-procedure",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adeAa9Piva: {
    id: 'adeAa9Piva',
    name: "Partita IVA persone fisiche (modello AA9/12)",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/istanze/aa9_11-apertura-variazione-chiusura-pf/scheda-informativa-aa9_11",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adeAprirePiva: {
    id: 'adeAprirePiva',
    name: "Come aprire una partita IVA",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/istanze/aa9_11-apertura-variazione-chiusura-pf/quando-utilizzare",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adeIvaIscrizione: {
    id: 'adeIvaIscrizione',
    name: "Iscrizione IVA — dichiarazione di inizio attività",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/iva-regole-generali-aliquote-esenzioni-pagamento/infogen-iva-regole-generali-aliquote-esenzioni-pagamento-enti-e-pa",
    category: "soldi",
    type: "ente istituzionale"
  },
  adeForfettario: {
    id: 'adeForfettario',
    name: "Regime forfetario — requisiti",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/regime-agevolato-forfettario/requisiti-nuovo-regime-forfettario-agevolato",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adeF24Versamenti: {
    id: 'adeF24Versamenti',
    name: "F24 — come effettuare i versamenti",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/pagamenti/f24/come-effettuare-versamenti-f24-imprese",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adeVisuraCatastale: {
    id: 'adeVisuraCatastale',
    name: "Visura catastale online",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/visura-catastale/visura-catastale-online",
    category: "casa",
    type: "servizio ufficiale"
  },
  adeConsultazioneImmobili: {
    id: 'adeConsultazioneImmobili',
    name: "Visure, planimetrie e ispezioni ipotecarie dei propri immobili",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/consultazione-personale/consultazione-personale-online",
    category: "casa",
    type: "servizio ufficiale"
  },
  adeVolturaCatastale: {
    id: 'adeVolturaCatastale',
    name: "Voltura catastale — come e dove richiederla",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/voltura-catastale/come-e-dove-richiedere-la-voltura",
    category: "casa",
    type: "servizio ufficiale"
  },
  adeSuccessioneCome: {
    id: 'adeSuccessioneCome',
    name: "Dichiarazione di successione — come e quando",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/dichiarazioni/dichiarazione-di-successione/come-quando-dichsucc",
    category: "casa",
    type: "servizio ufficiale"
  },
  adeSuccessioneImposte: {
    id: 'adeSuccessioneImposte',
    name: "Dichiarazione di successione — come pagare le imposte",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/dichiarazioni/dichiarazione-di-successione/imposte-dichsucc-cittadini",
    category: "casa",
    type: "servizio ufficiale"
  },
  inpaHome: {
    id: 'inpaHome',
    name: "Portale unico del reclutamento inPA",
    ente: "Dipartimento della Funzione Pubblica",
    url: "https://www.inpa.gov.it/",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  giustiziaPatrocinio: {
    id: 'giustiziaPatrocinio',
    name: "Patrocinio a spese dello Stato nei giudizi civili e amministrativi",
    ente: "Ministero della Giustizia",
    url: "https://www.giustizia.it/giustizia/page/it/patrocinio_a_spese_dello_stato_nei_giudizi_civili_e_amministrativi",
    category: "giustizia",
    type: "ente istituzionale"
  },
  giustiziaMediazione: {
    id: 'giustiziaMediazione',
    name: "Organismi di mediazione — registro e iscrizione",
    ente: "Ministero della Giustizia",
    url: "https://www.giustizia.it/giustizia/it/mg_3_4_15.page",
    category: "giustizia",
    type: "ente istituzionale"
  },
  giustiziaMediazionePortale: {
    id: 'giustiziaMediazionePortale',
    name: "Portale mediazione civile",
    ente: "Ministero della Giustizia",
    url: "https://mediazione.giustizia.it/",
    category: "giustizia",
    type: "servizio ufficiale"
  },
  giustiziaHome: {
    id: 'giustiziaHome',
    name: "Ministero della Giustizia",
    ente: "Ministero della Giustizia",
    url: "https://www.giustizia.it/",
    category: "giustizia",
    type: "ente istituzionale"
  },
  esteriAire: {
    id: 'esteriAire',
    name: "Anagrafe Italiani residenti all’estero (AIRE)",
    ente: "Ministero degli Affari Esteri e della Cooperazione Internazionale",
    url: "https://www.esteri.it/it/servizi-opportunita/italiani-all-estero/aire_0/",
    category: "identita-digitale",
    type: "ente istituzionale"
  },
  esteriVoto: {
    id: 'esteriVoto',
    name: "Voto all’estero — elezioni politiche e referendum",
    ente: "Ministero degli Affari Esteri e della Cooperazione Internazionale",
    url: "https://www.esteri.it/it/servizi-opportunita/italiani-all-estero/votoestero/elezionipolitiche/",
    category: "identita-digitale",
    type: "ente istituzionale"
  },
  daitAire: {
    id: 'daitAire',
    name: "Iscrizione AIRE e diritto di voto",
    ente: "Ministero dell’Interno — DAIT",
    url: "https://dait.interno.gov.it/servizi-demografici/documentazione/iscrizione-cancellazione-ed-esercizio-del-diritto-di-voto-dei-cittadini-italiani-residenti-allestero",
    category: "identita-digitale",
    type: "ente istituzionale"
  },
  areraSwitchingElettricita: {
    id: 'areraSwitchingElettricita',
    name: "ARERA — cambiare fornitore di energia elettrica",
    ente: "ARERA",
    url: "https://www.arera.it/single-digital-gateway-elettricita",
    category: "consumatori",
    type: "ente istituzionale"
  },
  areraSwitchingGas: {
    id: 'areraSwitchingGas',
    name: "ARERA — cambiare fornitore di gas",
    ente: "ARERA",
    url: "https://www.arera.it/single-digital-gateway-gas",
    category: "consumatori",
    type: "ente istituzionale"
  },
  areraConciliazione: {
    id: 'areraConciliazione',
    name: "Servizio Conciliazione ARERA",
    ente: "ARERA",
    url: "https://www.arera.it/consumatori/conciliazione/servizio-conciliazione-domande-e-risposte",
    category: "consumatori",
    type: "servizio ufficiale"
  },
  saluteDat: {
    id: 'saluteDat',
    name: "Disposizioni anticipate di trattamento (DAT)",
    ente: "Ministero della Salute",
    url: "https://www.salute.gov.it/new/it/tema/disposizioni-anticipate-di-trattamento-dat/disposizioni-anticipate-di-trattamento/",
    category: "sanita",
    type: "ente istituzionale"
  },
  saluteDatFaq: {
    id: 'saluteDatFaq',
    name: "FAQ — disposizioni anticipate di trattamento",
    ente: "Ministero della Salute",
    url: "https://www.salute.gov.it/new/it/faq/faq-disposizioni-anticipate-di-trattamento/",
    category: "sanita",
    type: "ente istituzionale"
  },
  saluteDatBanca: {
    id: 'saluteDatBanca',
    name: "Banca dati nazionale delle DAT",
    ente: "Ministero della Salute",
    url: "https://www.salute.gov.it/new/it/tema/disposizioni-anticipate-di-trattamento-dat/banca-dati-delle-dat/",
    category: "sanita",
    type: "servizio ufficiale"
  },
  saluteAnimaliIR: {
    id: 'saluteAnimaliIR',
    name: "Sistema di identificazione operatori, stabilimenti e animali (I&R)",
    ente: "Ministero della Salute",
    url: "https://www.salute.gov.it/new/it/tema/prevenzione-e-controllo-malattie-degli-animali/sistema-di-identificazione-degli-operatori/",
    category: "sanita",
    type: "ente istituzionale"
  },
  registroImpreseVisura: {
    id: 'registroImpreseVisura',
    name: "Visura camerale ordinaria e storica",
    ente: "InfoCamere / Registro Imprese",
    url: "https://registroimprese.infocamere.it/visura-camerale-ordinaria-storica-e-certificato",
    category: "soldi",
    type: "servizio ufficiale"
  },
  istruzioneIscrizioni: {
    id: 'istruzioneIscrizioni',
    name: "Iscrizioni online scuola",
    ente: "Ministero dell’Istruzione e del Merito",
    url: "https://www.istruzione.it/iscrizionionline/",
    category: "scuola",
    type: "servizio ufficiale"
  },
  mefImu: {
    id: 'mefImu',
    name: "IMU — Imposta municipale propria",
    ente: "Ministero dell’Economia e delle Finanze",
    url: "https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Imposta-municipale-propria-IMU/",
    category: "casa",
    type: "ente istituzionale"
  },
  inpsDisColl: {
    id: 'inpsDisColl',
    name: "DIS-COLL — indennità di disoccupazione per collaboratori",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.dis-coll-indennit-mensile-di-disoccupazione-50183.dis-coll-indennit-mensile-di-disoccupazione.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },

  adeRottamazioneQuinquies: {
    id: 'adeRottamazioneQuinquies',
    name: "Definizione agevolata — Rottamazione-quinquies",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/aree-tematiche/definizione-agevolata-rottamazione",
    category: "soldi",
    type: "ente istituzionale"
  },
  aderRottamazioneQuinquies: {
    id: 'aderRottamazioneQuinquies',
    name: "Rottamazione-quinquies — informazioni e scadenze",
    ente: "Agenzia delle entrate-Riscossione",
    url: "https://www.agenziaentrateriscossione.gov.it/it/Per-saperne-di-piu/definizione-agevolata-rottamazione-quinquies/",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adeQuandoRateizzare: {
    id: 'adeQuandoRateizzare',
    name: "Quando è possibile rateizzare cartelle e avvisi",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/quando-%C3%A8-possibile-rateizzare",
    category: "soldi",
    type: "ente istituzionale"
  },
  aderRateizzazione: {
    id: 'aderRateizzazione',
    name: "Rateizzazione delle cartelle",
    ente: "Agenzia delle entrate-Riscossione",
    url: "https://www.agenziaentrateriscossione.gov.it/it/cittadini/Rateizzazione/index.html",
    category: "soldi",
    type: "servizio ufficiale"
  },
  gazzettaLegge11_2026: {
    id: 'gazzettaLegge11_2026',
    name: "Legge 19 gennaio 2026, n. 11 — servizi per i cittadini all’estero",
    ente: "Gazzetta Ufficiale",
    url: "https://www.gazzettaufficiale.it/eli/id/2026/02/04/26G00025/sg",
    category: "identita-digitale",
    type: "ente istituzionale"
  },
  daitCieAireCirc54: {
    id: 'daitCieAireCirc54',
    name: "Circolare DAIT n. 54/2026 — CIE per iscritti AIRE e Agenda CIE",
    ente: "Ministero dell’Interno — DAIT",
    url: "https://dait.interno.gov.it/documenti/circ-dait-054-servdemo-29-05-2026.pdf",
    category: "identita-digitale",
    type: "ente istituzionale"
  },
  mimIscrizioni202627: {
    id: 'mimIscrizioni202627',
    name: "Iscrizioni alle prime classi a.s. 2026/2027",
    ente: "Ministero dell’Istruzione e del Merito",
    url: "https://www.mim.gov.it/it/web/guest/-/scuola-aperte-le-iscrizioni-alle-prime-classi-per-l-anno-scolastico-2026-2027",
    category: "scuola",
    type: "ente istituzionale"
  },
  unicaIscrizioni: {
    id: 'unicaIscrizioni',
    name: "UNICA — iscrizioni on line",
    ente: "Ministero dell’Istruzione e del Merito",
    url: "https://unica.istruzione.gov.it/portale/it/orientamento/iscrizioni",
    category: "scuola",
    type: "servizio ufficiale"
  },
  garantePixelCs2026: {
    id: 'garantePixelCs2026',
    name: "Comunicato: linee guida sui tracking pixel nelle email",
    ente: "Garante per la protezione dei dati personali",
    url: "https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10241977",
    category: "privacy",
    type: "ente istituzionale"
  },
  garantePixelLineeGuida: {
    id: 'garantePixelLineeGuida',
    name: "Provvedimento 17 aprile 2026 — Linee guida tracking pixel",
    ente: "Garante per la protezione dei dati personali",
    url: "https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10241943",
    category: "privacy",
    type: "ente istituzionale"
  },
  agidSpidConvenzioni2027: {
    id: 'agidSpidConvenzioni2027',
    name: "SPID: convenzioni con gli Identity Provider fino al 2027",
    ente: "AgID",
    url: "https://www.agid.gov.it/it/notizie/spid-rinnovate-le-convenzioni-con-gli-identity-provider-fino-al-2027",
    category: "identita-digitale",
    type: "ente istituzionale"
  },
  inpsBonusNido: {
    id: 'inpsBonusNido',
    name: "Bonus asilo nido e forme di supporto presso la propria abitazione",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.bonus-asilo-nido-e-forme-di-supporto-presso-la-propria-abitazione-51105.bonus-asilo-nido-e-forme-di-supporto-presso-la-propria-abitazione.html",
    category: "famiglia",
    type: "servizio ufficiale"
  },
  fsePortale: {
    id: 'fsePortale',
    name: "Portale nazionale del Fascicolo Sanitario Elettronico",
    ente: "Ministero della Salute / Dipartimento per la Trasformazione Digitale",
    url: "https://www.fascicolosanitario.gov.it/portale",
    category: "sanita",
    type: "servizio ufficiale"
  },
  fsePssNote2026: {
    id: 'fsePssNote2026',
    name: "Note tecniche sul Profilo Sanitario Sintetico nel FSE 2.0",
    ente: "Fascicolo Sanitario Elettronico",
    url: "https://www.fascicolosanitario.gov.it/portale/w/pubblicate-le-note-tecniche-per-la-gestione-del-profilo-sanitario-sintetico-nel-fascicolo-sanitario-elettronico-2.0",
    category: "sanita",
    type: "ente istituzionale"
  },
  gazzettaDlPa25: {
    id: 'gazzettaDlPa25',
    name: "Decreto-legge 14 marzo 2025, n. 25 — reclutamento PA",
    ente: "Gazzetta Ufficiale",
    url: "https://www.gazzettaufficiale.it/eli/id/2025/03/14/25G00033/sg",
    category: "lavoro",
    type: "ente istituzionale"
  },
  inpsDisabilityCs2026: {
    id: 'inpsDisabilityCs2026',
    name: "Comunicato INPS 23 gennaio 2026 — Disability Card",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/it/scorporati/comunicati-stampa/2026/01/Allegati/3994_Cs_disability_2301.pdf",
    category: "disabilita",
    type: "ente istituzionale"
  },
  inpsRiformaDisabilitaBrochure: {
    id: 'inpsRiformaDisabilitaBrochure',
    name: "INPS per la Disabilità — riforma e valutazione di base",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/pdf/schede-servizio/documents/Brochure_Riforma_Disabilit%C3%A0.pdf",
    category: "disabilita",
    type: "ente istituzionale"
  },
  inpsValutazioneBaseMsg1377: {
    id: 'inpsValutazioneBaseMsg1377',
    name: "Messaggio INPS n. 1377/2026 — province in sperimentazione",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/04/Circolare_15247/Allegati/16739_Messaggio-numero-1377-del-23-04-2026.pdf",
    category: "disabilita",
    type: "ente istituzionale"
  },
  internoFlussiCirc2025: {
    id: 'internoFlussiCirc2025',
    name: "Circolare 16 ottobre 2025 — flussi d’ingresso 2026-2028",
    ente: "Ministero dell’Interno",
    url: "https://www.interno.gov.it/it/amministrazione-trasparente/disposizioni-generali/atti-generali/atti-amministrativi-generali/circolari/circolare-16102025-programmazione-dei-flussi-dingresso-dei-lavoratori-non-comunitari-nel-territorio-stato-triennio-2026-2028",
    category: "immigrazione",
    type: "ente istituzionale"
  },
  areraMaggiorTutelaQ32026: {
    id: 'areraMaggiorTutelaQ32026',
    name: "Maggior Tutela +4,6% nel III trimestre 2026 per i clienti vulnerabili",
    ente: "ARERA",
    url: "https://www.arera.it/comunicati-stampa/dettaglio/elettricita-maggior-tutela-46-nel-iii-trimestre-2026-per-i-clienti-vulnerabili",
    category: "consumatori",
    type: "ente istituzionale"
  },
  innovazioneItWallet: {
    id: 'innovazioneItWallet',
    name: "Dipartimento per la trasformazione digitale — IT-Wallet su IO disponibile per tutti (4 dicembre 2026)",
    ente: "Presidenza del Consiglio dei Ministri",
    url: "https://innovazione.gov.it/notizie/articoli/it-wallet-su-io-il-portafoglio-pubblico-digitale-e-disponibile-per-tutti/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  appIoDocumenti: {
    id: 'appIoDocumenti',
    name: "App IO — Portafoglio e Documenti Digitali",
    ente: "PagoPA S.p.A.",
    url: "https://io.italia.it/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  inlPatenteCrediti: {
    id: 'inlPatenteCrediti',
    name: "INL — Patente a crediti per l'edilizia",
    ente: "Ispettorato Nazionale del Lavoro",
    url: "https://servizi.ispettorato.gov.it/",
    category: "lavoro",
    type: "ente istituzionale"
  },
  inlPortaleServizi: {
    id: 'inlPortaleServizi',
    name: "Portale Servizi INL — Gestione Patente a Crediti",
    ente: "Ispettorato Nazionale del Lavoro",
    url: "https://servizi.ispettorato.gov.it/",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  mitCodiceStrada: {
    id: 'mitCodiceStrada',
    name: "Ministero delle Infrastrutture e dei Trasporti — Norme di circolazione e sicurezza stradale",
    ente: "Ministero delle Infrastrutture e dei Trasporti",
    url: "https://www.mit.gov.it/temi/mobilita-e-sicurezza-stradale",
    category: "mobilita",
    type: "ente istituzionale"
  },
  inpsAdiScheda: {
    id: 'inpsAdiScheda',
    name: "INPS — Assegno di Inclusione (ADI)",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-di-inclusione-adi.html",
    category: "bonus",
    type: "servizio ufficiale"
  },
  inpsAdiRinnovoMsg2437: {
    id: 'inpsAdiRinnovoMsg2437',
    name: "Messaggio INPS n. 2437 del 22 luglio 2026 — Rinnovo Assegno di Inclusione",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2026.07.messaggio-numero-2437-del-22-07-2026.html",
    category: "bonus",
    type: "ente istituzionale"
  },
  inpsAdiCasiSpecialiCirc58: {
    id: 'inpsAdiCasiSpecialiCirc58',
    name: "Circolare INPS n. 58 del 20 maggio 2026 — ADI e permessi di soggiorno per casi speciali",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2026.05.circolare-numero-58-del-20-05-2026.html",
    category: "immigrazione",
    type: "ente istituzionale"
  },
  portaleAutomobilista: {
    id: 'portaleAutomobilista',
    name: "Il Portale dell’Automobilista — Servizi Patente e Veicoli",
    ente: "Ministero delle Infrastrutture e dei Trasporti",
    url: "https://www.ilportaledellautomobilista.it/",
    category: "mobilita",
    type: "servizio ufficiale"
  },
  adeFringeBenefit: {
    id: 'adeFringeBenefit',
    name: "Agenzia delle Entrate — Welfare aziendale e fringe benefit",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/web/guest/area-tematica-fringe-benefit",
    category: "lavoro",
    type: "ente istituzionale"
  },
  inpsBonusMammeCirc82: {
    id: 'inpsBonusMammeCirc82',
    name: "Circolare INPS n. 82 del 29 luglio 2026 — Sostegno madri lavoratrici e decontribuzione",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2026.07.circolare-numero-82-del-29-07-2026.html",
    category: "famiglia",
    type: "ente istituzionale"
  },
  murBorseStudio2026: {
    id: 'murBorseStudio2026',
    name: "MUR — Diritto allo Studio Universitario e limiti ISEE/ISPE",
    ente: "Ministero dell'Università e della Ricerca",
    url: "https://www.mur.gov.it/it/aree-tematiche/universita",
    category: "universita",
    type: "ente istituzionale"
  },
  culturaCarteGiovani: {
    id: 'culturaCarteGiovani',
    name: "Ministero della Cultura — Carta della Cultura Giovani e del Merito",
    ente: "Ministero della Cultura",
    url: "https://cartegiovani.cultura.gov.it/",
    category: "bonus",
    type: "servizio ufficiale"
  },
  mitSalvaCasa: {
    id: 'mitSalvaCasa',
    name: "Ministero delle Infrastrutture e dei Trasporti — Disposizioni urgenti in materia di semplificazione edilizia (Salva Casa)",
    ente: "Ministero delle Infrastrutture e dei Trasporti",
    url: "https://www.mit.gov.it/temi/edilizia-e-casa",
    category: "casa",
    type: "ente istituzionale"
  },
  registroOpposizioni: {
    id: 'registroOpposizioni',
    name: "Registro Pubblico delle Opposizioni — Blocco telemarketing indesiderato",
    ente: "Ministero delle Imprese e del Made in Italy",
    url: "https://registrodelleopposizioni.it/",
    category: "privacy",
    type: "servizio ufficiale"
  },
  areraReclami: {
    id: 'areraReclami',
    name: "Sportello per il Consumatore di Energia e Ambiente — Reclami e conciliazione",
    ente: "ARERA",
    url: "https://www.sportelloperilconsumatore.it/",
    category: "consumatori",
    type: "assistenza ufficiale"
  },
  bancaItaliaArbitroBancario: {
    id: 'bancaItaliaArbitroBancario',
    name: "Arbitro Bancario Finanziario — Risoluzione controversie bancarie e frodi",
    ente: "Banca d'Italia",
    url: "https://www.arbitrobancariofinanziario.it/",
    category: "soldi",
    type: "servizio ufficiale"
  },
  poliziaPostaleQuishing2026: {
    id: 'poliziaPostaleQuishing2026',
    name: "Polizia di Stato - Polizia Postale — Allerte su Quishing e QR Code contraffatti",
    ente: "Polizia Postale",
    url: "https://www.commissariatodips.it/notizie/index.html",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  saluteVaccinazioneAutunno2026: {
    id: 'saluteVaccinazioneAutunno2026',
    name: "Ministero della Salute — Circolare avvio campagna di vaccinazione autunno-inverno 2026/2027",
    ente: "Ministero della Salute",
    url: "https://www.salute.gov.it/portale/influenza/dettaglioContenutiInfluenza.jsp?lingua=italiano&id=686",
    category: "sanita",
    type: "ente istituzionale"
  },
  inlControlliPatenteCreditiNov2026: {
    id: 'inlControlliPatenteCreditiNov2026',
    name: "INL — Circolare n. 5/2026: Controlli nei cantieri edili e revoca patente a crediti",
    ente: "Ispettorato Nazionale del Lavoro",
    url: "https://www.ispettorato.gov.it/normativa/circolari/circolare-numero-5-del-2026-controlli-patente-a-crediti/",
    category: "lavoro",
    type: "ente istituzionale"
  },
  mimScioperoScuola30Ottobre2026: {
    id: 'mimScioperoScuola30Ottobre2026',
    name: "MIM — Azioni di sciopero previste nella scuola per il 30 ottobre 2026",
    ente: "Ministero dell'Istruzione e del Merito",
    url: "https://www.mim.gov.it/web/guest/-/comparto-e-area-istruzione-e-ricerca-settore-scuola-azioni-di-sciopero-previste-per-il-30-ottobre-2026-",
    category: "lavoro",
    type: "ente istituzionale"
  },
  adeSecondoAcconto2026: {
    id: 'adeSecondoAcconto2026',
    name: "Agenzia delle Entrate — Imposte sui redditi (Irpef, Ires): che cos'è",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/pagamenti/imposte-sui-redditi/cosa-imposte-sui-redditi",
    category: "soldi",
    type: "servizio ufficiale"
  },
  maseRiscaldamentoZonaD2026: {
    id: 'maseRiscaldamentoZonaD2026',
    name: "D.P.R. 74/2013 — Regole per l'esercizio degli impianti termici (Gazzetta Ufficiale)",
    ente: "Gazzetta Ufficiale",
    url: "https://www.gazzettaufficiale.it/eli/id/2013/06/21/13G00116/sg",
    category: "casa",
    type: "ente istituzionale"
  },
  eneaEfficienzaEnergetica: {
    id: 'eneaEfficienzaEnergetica',
    name: "ENEA — Guida all'uso efficiente del riscaldamento e manutenzione impianti",
    ente: "ENEA",
    url: "https://www.efficienzaenergetica.enea.it/",
    category: "casa",
    type: "ente istituzionale"
  },
  aderRottamazioneQuaterSestaRata2026: {
    id: 'aderRottamazioneQuaterSestaRata2026',
    name: "Agenzia delle Entrate-Riscossione — Definizione agevolata (Rottamazione-quater): scadenze e 5 giorni di tolleranza",
    ente: "Agenzia delle Entrate-Riscossione",
    url: "https://www.agenziaentrateriscossione.gov.it/it/Per-saperne-di-piu/definizione-agevolata/",
    category: "soldi",
    type: "servizio ufficiale"
  },
  poliziaPostaleTruffeNovembre2026: {
    id: 'poliziaPostaleTruffeNovembre2026',
    name: "Polizia Postale — Allarme campagne phishing falso fisco e smishing pacchi e-commerce",
    ente: "Polizia Postale",
    url: "https://www.commissariatodips.it/notizie/articolo/allerta-falsi-rimborsi-agenzia-entrate-e-truffe-pacchi-novembre/index.html",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  mefBonusNatale2026: {
    id: 'mefBonusNatale2026',
    name: "Normattiva — D.L. 113/2024, art. 2-bis: Bonus Natale 2024 (misura conclusa)",
    ente: "Normattiva",
    url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2024-08-09;113",
    category: "soldi",
    type: "ente istituzionale"
  },
  adeBonusNataleCirc19: {
    id: 'adeBonusNataleCirc19',
    name: "Agenzia delle Entrate — Circolari n. 19/E e 22/E: Bonus Natale 2024, istruzioni applicative (misura conclusa)",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/-/bonus-natale-2024-con-piu-beneficiari-in-una-circolare-i-chiarimenti-sulle-nuove-regole",
    category: "soldi",
    type: "servizio ufficiale"
  },
  noipaBonusNatale2026: {
    id: 'noipaBonusNatale2026',
    name: "NoiPA — FAQ Bonus Natale 2024 per il personale pubblico (misura conclusa)",
    ente: "NoiPA / MEF",
    url: "https://noipa.mef.gov.it/cl/bonus-natale",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  adeCanoneRaiNonDetenzione: {
    id: 'adeCanoneRaiNonDetenzione',
    name: "Agenzia delle Entrate — Dichiarazione sostitutiva canone TV: Quadro A (non detenzione apparecchi)",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/canone-tv/dichiarazione-sostitutiva-canone-tv",
    category: "casa",
    type: "servizio ufficiale"
  },
  raiCanoneUfficiale: {
    id: 'raiCanoneUfficiale',
    name: "RAI — Abbonamenti TV: modulistica ufficiale, esoneri e recapiti PEC e casella postale",
    ente: "RAI Radiotelevisione Italiana",
    url: "https://www.canone.rai.it/",
    category: "casa",
    type: "servizio ufficiale"
  },
  mefFederalismoFiscaleImu2026: {
    id: 'mefFederalismoFiscaleImu2026',
    name: "Ministero dell'Economia e delle Finanze — Portale del Federalismo Fiscale: delibere e aliquote IMU comunali",
    ente: "Dipartimento delle Finanze / MEF",
    url: "https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Imposta-municipale-propria-IMU/Regolamenti-e-aliquote-ricerca/",
    category: "casa",
    type: "servizio ufficiale"
  },
  inpsIseePrecompilato2027: {
    id: 'inpsIseePrecompilato2027',
    name: "INPS — Sistema ISEE Precompilato e acquisizione DSU per il nuovo anno",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.01.nuovi-criteri-isee-per-l-inclusione-sociale-aggiornamento-procedure.html",
    category: "bonus",
    type: "servizio ufficiale"
  },
  mimAllarmeScuole2026: {
    id: 'mimAllarmeScuole2026',
    name: "Ministero dell'Istruzione e del Merito — Chiarimenti e linee guida su falsi allarmi e sicurezza negli istituti scolastici",
    ente: "MIM",
    url: "https://www.mim.gov.it/web/guest/home",
    category: "scuola",
    type: "ente istituzionale"
  },
  poliziaPostaleAllarmeScuole2026: {
    id: 'poliziaPostaleAllarmeScuole2026',
    name: "Polizia di Stato - Polizia Postale — Segnalazioni e indagini su email minatorie e procurato allarme nelle scuole",
    ente: "Polizia Postale",
    url: "https://www.commissariatodips.it/notizie/index.html",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  internoSicurezzaScuole2026: {
    id: 'internoSicurezzaScuole2026',
    name: "Ministero dell'Interno — Vertice operativo Prefetture e Forze dell'Ordine su controlli e bonifiche nelle scuole",
    ente: "Ministero dell'Interno",
    url: "https://www.interno.gov.it/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  inpsPerequazionePensioniGennaio2027: {
    id: 'inpsPerequazionePensioniGennaio2027',
    name: "INPS — Chiarimento ufficiale sulla decorrenza della rivalutazione pensionistica dal 1° gennaio 2027",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/notizie.html",
    category: "lavoro",
    type: "ente istituzionale"
  },
  inpsMessaggio3649Arretrati2026: {
    id: 'inpsMessaggio3649Arretrati2026',
    name: "INPS — Messaggio n. 3649 del 10 novembre 2026: somma non imponibile sulle prestazioni non pensionistiche",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.messaggi.2026.11.messaggio-numero-3649-del-10-11-2026.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsMessaggio3697Red2026: {
    id: 'inpsMessaggio3697Red2026',
    name: "INPS — Messaggio n. 3697 del 12 novembre 2026: Avvio Campagna RED Ordinaria 2026 e dichiarazioni di responsabilità",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.messaggi.2026.11.messaggio-numero-3697-del-12-11-2026.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  adeServizioWebAA912: {
    id: 'adeServizioWebAA912',
    name: "Agenzia delle Entrate — Servizio web per la dichiarazione di inizio attività delle persone fisiche (Modello AA9/12)",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/istanze/aa9_11-apertura-variazione-chiusura-pf/scheda-informativa-aa9_11",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adeRisoluzione50ECpb: {
    id: 'adeRisoluzione50ECpb',
    name: "Agenzia delle Entrate — Normativa e prassi Concordato Preventivo Biennale (CPB) e codici tributo ravvedimento",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/concordato-preventivo-biennale-cpb-contribuenti-isa/normativa-e-prassi",
    category: "soldi",
    type: "servizio ufficiale"
  },
  cameraDossierManovra2027: {
    id: 'cameraDossierManovra2027',
    name: "Camera dei deputati — Dossier n. 543 sulla legge di bilancio 2027 (A.C. 3174-bis)",
    ente: "Camera dei deputati",
    url: "https://documenti.camera.it/leg19/dossier/Pdf/VQ3174_1.pdf",
    category: "soldi",
    type: "ente istituzionale"
  },
  mefManovra2027Ddl: {
    id: 'mefManovra2027Ddl',
    name: "Ministero dell'Economia e delle Finanze — Comunicati e documenti Disegno di Legge di Bilancio 2027",
    ente: "MEF",
    url: "https://www.mef.gov.it/ufficio-stampa/comunicati/",
    category: "soldi",
    type: "ente istituzionale"
  },
  mimOrganiciScuola2026: {
    id: 'mimOrganiciScuola2026',
    name: "Ministero dell'Istruzione e del Merito — Salvaguardia e contingente organici docenti e personale ATA",
    ente: "MIM",
    url: "https://www.mim.gov.it/web/guest/home",
    category: "scuola",
    type: "ente istituzionale"
  },
  adeRimborsiModelloRedditi2026: {
    id: 'adeRimborsiModelloRedditi2026',
    name: "Agenzia delle Entrate — Istruzioni e verifiche per l'erogazione dei rimborsi fiscali Modello Redditi",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/rimborsi",
    category: "soldi",
    type: "servizio ufficiale"
  },
  mitCodiceDellaStrada2026: {
    id: 'mitCodiceDellaStrada2026',
    name: "Ministero delle Infrastrutture e dei Trasporti — Disciplina Codice della Strada, patenti e sicurezza stradale",
    ente: "MIT",
    url: "https://www.mit.gov.it/temi/mobilita-e-sicurezza-stradale",
    category: "mobilita",
    type: "ente istituzionale"
  },
  dl207Bollette2026: {
    id: 'dl207Bollette2026',
    name: "D.L. 13 novembre 2026, n. 207 — Riduzione del costo di elettricità e gas (Decreto Bollette)",
    ente: "Normattiva",
    url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2026-11-13;207",
    category: "consumatori",
    type: "ente istituzionale"
  },
  areraDecretoBollette2026: {
    id: 'areraDecretoBollette2026',
    name: "ARERA — Delibera 333/2026: ispezioni su modifiche di prezzo e rinnovi nel mercato libero",
    ente: "ARERA",
    url: "https://www.arera.it/atti-e-provvedimenti/dettaglio/26/333-26",
    category: "consumatori",
    type: "ente istituzionale"
  },
  agenasPnlaListeAttesa2026: {
    id: 'agenasPnlaListeAttesa2026',
    name: "Agenas — Monitoraggio Piattaforma Nazionale Liste di Attesa (PNLA) e Fascicolo Sanitario Elettronico",
    ente: "Agenas",
    url: "https://www.agenas.gov.it/",
    category: "sanita",
    type: "ente istituzionale"
  },
  poliziaPostaleSmishingNovembre2026: {
    id: 'poliziaPostaleSmishingNovembre2026',
    name: "Polizia Postale — Allerta smishing e furto credenziali tramite falsi SMS INPS e Agenzia delle Entrate",
    ente: "Polizia Postale",
    url: "https://www.commissariatodips.it/notizie/index.html",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  aderRiformaRiscossione2026: {
    id: 'aderRiformaRiscossione2026',
    name: "Agenzia delle Entrate-Riscossione — Riforma del sistema di riscossione e dilazione dei pagamenti (D.Lgs. 110/2024)",
    ente: "Agenzia delle Entrate-Riscossione",
    url: "https://www.agenziaentrateriscossione.gov.it/it/cittadini/Rateizzazione/la-rateizzazione/",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adeIstruzioniSecondoAcconto2026: {
    id: 'adeIstruzioniSecondoAcconto2026',
    name: "Agenzia delle Entrate — Chiarimenti sul secondo acconto imposte, metodo storico/previsionale e CPB",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/come-si-paga-l-irpef",
    category: "soldi",
    type: "servizio ufficiale"
  },
  inpsPrestazioneUniversaleAnziani2026: {
    id: 'inpsPrestazioneUniversaleAnziani2026',
    name: "INPS — Decreto Anziani: Prestazione Universale per la non autosufficienza gravissima (D.Lgs. 29/2024)",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.decreto-anziani-prestazione-universale.html",
    category: "famiglia",
    type: "servizio ufficiale"
  },
  mimSciopero18Dicembre2026: {
    id: 'mimSciopero18Dicembre2026',
    name: "MIM — Sciopero nazionale della scuola del 18 dicembre 2026",
    ente: "MIM",
    url: "https://www.mim.gov.it/web/guest/-/comparto-istruzione-e-ricerca-settore-scuola-sciopero-nazionale-proclamato-per-l-intera-giornata-del-18-dicembre-2026",
    category: "scuola",
    type: "servizio ufficiale"
  },
  mimIscrizioniScuolaOnline2026: {
    id: 'mimIscrizioniScuolaOnline2026',
    name: "Ministero dell'Istruzione e del Merito — Piattaforma Unica: iscrizioni scolastiche",
    ente: "MIM",
    url: "https://unica.istruzione.gov.it/portale/it/orientamento/iscrizioni",
    category: "scuola",
    type: "servizio ufficiale"
  },
  poliziaPostaleSmishingSpid2026: {
    id: 'poliziaPostaleSmishingSpid2026',
    name: "Polizia Postale — Allerta nazionale su smishing e finti allarmi blocco SPID e bonifici",
    ente: "Polizia Postale",
    url: "https://www.commissariatodips.it/notizie/index.html",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  adeFatturaElettronica1102026: {
    id: 'adeFatturaElettronica1102026',
    name: "Agenzia delle Entrate — Specifiche tecniche fatturazione elettronica v. 1.10 (utilizzabili dall'11 gennaio 2027)",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/specifiche-tecniche-versione-1.10-utilizzabili-dall-11-gennaio-2027",
    category: "soldi",
    type: "servizio ufficiale"
  },
  adeFatturaElettronicaArea: {
    id: 'adeFatturaElettronicaArea',
    name: "Agenzia delle Entrate — Area tematica Fatturazione elettronica e Sistema di Interscambio (SdI)",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/aree-tematiche/fatturazione-elettronica",
    category: "soldi",
    type: "servizio ufficiale"
  },
  certAgidMalwareMirax2026: {
    id: 'certAgidMalwareMirax2026',
    name: "CERT-AgID — Malware Android Mirax veicolato tramite falso dominio Agenzia delle Entrate e finto aggiornamento App IO",
    ente: "CERT-AgID",
    url: "https://cert-agid.gov.it/news/malware-mirax-veicolato-in-italia-tramite-falso-domini-di-agenzia-delle-entrate-e-finto-aggiornamento-app-io/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  adeAvvisoPhishingMirax2026: {
    id: 'adeAvvisoPhishingMirax2026',
    name: "Agenzia delle Entrate — Avviso del 19 novembre 2026: campagna di phishing con falso sito dell'Agenzia e APK Mirax",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/avviso-del-19-novembre-2026-nuova-campagna-di-phishing-tramite-falso-sito-dell-agenzia",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  adeAvvisoFalsaPecIrap2026: {
    id: 'adeAvvisoFalsaPecIrap2026',
    name: "Agenzia delle Entrate — Avviso del 23 novembre 2026: falsa campagna di comunicazioni PEC per rimborsi IRAP",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/avviso-del-23-novembre-2026-nuova-campagna-di-false-comunicazioni-di-rimborso",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  aderAvvisoFalsePec2026: {
    id: 'aderAvvisoFalsePec2026',
    name: "Agenzia delle Entrate-Riscossione — Avviso del 10 novembre 2026: attenzione alle false PEC e dominio ufficiale @pec.agenziariscossione.gov.it",
    ente: "Agenzia delle Entrate-Riscossione",
    url: "https://www.agenziaentrateriscossione.gov.it/it/il-gruppo/lagenzia-comunica/phishing/segnalazioni-e-approfondimenti/avviso-del-10-novembre-2026-rilevata-campagna-di-spear-phishing/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  poliziaPostaleBlackFriday2026: {
    id: 'poliziaPostaleBlackFriday2026',
    name: "Polizia Postale — Black Friday e acquisti online sicuri: 3 regole anti-truffa",
    ente: "Polizia Postale",
    url: "https://www.commissariatodips.it/notizie/articolo/black-friday-attenti-alle-truffe-1/index.html",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  inpsCedolinoPensioneProcedura: {
    id: 'inpsCedolinoPensioneProcedura',
    name: "INPS — Servizio online Cedolino della pensione e verifica ratei mensili",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/diritti-e-obblighi-in-materia-di-sicurezza-sociale-nell-unione-e/procedure/procedura-cedolino-della-pensione.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  corteCassazioneHome: {
    id: 'corteCassazioneHome',
    name: "Corte Suprema di Cassazione — Portale istituzionale della giurisprudenza di legittimità",
    ente: "Corte Suprema di Cassazione",
    url: "https://www.cortedicassazione.it/",
    category: "giustizia",
    type: "ente istituzionale"
  },
  giustiziaTributariaPortale: {
    id: 'giustiziaTributariaPortale',
    name: "Portale della Giustizia Tributaria — Corti di Giustizia Tributaria e contenzioso fiscale",
    ente: "MEF — Giustizia Tributaria",
    url: "https://www.giustiziatributaria.gov.it/",
    category: "giustizia",
    type: "ente istituzionale"
  },
  saluteCampagnaInfluenza20262027: {
    id: 'saluteCampagnaInfluenza20262027',
    name: "Ministero della Salute — Campagna di comunicazione 2026-2027 per la vaccinazione contro l'influenza",
    ente: "Ministero della Salute",
    url: "https://www.salute.gov.it/new/it/campagna-di-comunicazione/campagna-di-comunicazione-2026-2027-la-vaccinazione-contro-linfluenza/",
    category: "sanita",
    type: "ente istituzionale"
  },
  antiviolenza1522Portale: {
    id: 'antiviolenza1522Portale',
    name: "1522 — Portale ufficiale e chat anonima h24 antiviolenza e stalking",
    ente: "Dipartimento per le Pari Opportunità",
    url: "https://www.1522.eu/",
    category: "emergenze",
    type: "assistenza ufficiale"
  },
  antiviolenza1522Servizio: {
    id: 'antiviolenza1522Servizio',
    name: "1522 — Il servizio gratuito multilingua, chat e orientamento socio-sanitario",
    ente: "Dipartimento per le Pari Opportunità",
    url: "https://www.1522.eu/1522/il-servizio.html",
    category: "emergenze",
    type: "assistenza ufficiale"
  },
  antiviolenza1522Mappa: {
    id: 'antiviolenza1522Mappa',
    name: "1522 — Mappatura ufficiale dei Centri Antiviolenza e delle Case Rifugio",
    ente: "Dipartimento per le Pari Opportunità",
    url: "https://www.1522.eu/centri-antiviolenza/mappa.html",
    category: "emergenze",
    type: "servizio ufficiale"
  },
  dpoAntiviolenza1522: {
    id: 'dpoAntiviolenza1522',
    name: "Dipartimento per le Pari Opportunità — Scheda istituzionale 1522, cartelli multilingua e relazioni",
    ente: "Presidenza del Consiglio dei Ministri — DPO",
    url: "https://www.pariopportunita.gov.it/it/numeri-utili/1522-numero-antiviolenza-e-antistalking/",
    category: "emergenze",
    type: "ente istituzionale"
  },
  dpoSostegnoEconomicoViolenza: {
    id: 'dpoSostegnoEconomicoViolenza',
    name: "DPO — Il sostegno economico alle vittime di violenza: Reddito di Libertà e Microcredito di Libertà",
    ente: "Presidenza del Consiglio dei Ministri — DPO",
    url: "https://www.pariopportunita.gov.it/it/politiche-e-attivita/violenza-di-genere/il-sostegno-economico-alle-vittime-della-violenza-di-genere/",
    category: "bonus",
    type: "ente istituzionale"
  },
  dpoProtocolloAbiViolenzaEconomica: {
    id: 'dpoProtocolloAbiViolenzaEconomica',
    name: "DPO e ABI — Protocollo d'intesa per il contrasto alla violenza economica e autonomia finanziaria",
    ente: "Dipartimento per le Pari Opportunità / ABI",
    url: "https://www.pariopportunita.gov.it/it/news-e-media/news/2026/protocollo-d-intesa-tra-il-dipartimento-per-le-pari-opportunita-della-presidenza-del-consiglio-dei-ministri-e-l-associazione-bancaria-italiana-per-la-prevenzione-e-il-contrasto-alla-violenza-nei-confronti-delle-donne-anche-economica/",
    category: "soldi",
    type: "ente istituzionale"
  },
  microcreditoDiLiberta: {
    id: 'microcreditoDiLiberta',
    name: "Microcredito di Libertà — Fondo nazionale per autonomia lavorativa e sociale delle donne",
    ente: "Ente Nazionale per il Microcredito / DPO",
    url: "https://microcredito.gov.it/mdl/",
    category: "bonus",
    type: "servizio ufficiale"
  },
  direCentriAntiviolenza: {
    id: 'direCentriAntiviolenza',
    name: "D.i.Re — Donne in Rete Contro la Violenza: elenco Centri Antiviolenza",
    ente: "Associazione D.i.Re",
    url: "https://www.direcontrolaviolenza.it/i-centri-antiviolenza/",
    category: "emergenze",
    type: "assistenza ufficiale"
  },
  internoQuestoNonEAmore2026: {
    id: 'internoQuestoNonEAmore2026',
    name: "Polizia di Stato / Ministero dell'Interno — Campagna «...questo NON è AMORE», opuscolo 2026, ammonimento e YouPol",
    ente: "Ministero dell'Interno / Polizia di Stato",
    url: "https://www.interno.gov.it/it/notizie/violenza-contro-donne-limpegno-polizia-stato-campagna-questo-non-e-amore",
    category: "emergenze",
    type: "ente istituzionale"
  },
  giustiziaPatrocinioPenale: {
    id: 'giustiziaPatrocinioPenale',
    name: "Ministero della Giustizia — Patrocinio a spese dello Stato nei giudizi penali (deroga limiti per vittime)",
    ente: "Ministero della Giustizia",
    url: "https://www.giustizia.it/giustizia/page/it/patrocinio_a_spese_dello_stato_nei_giudizi_penali",
    category: "giustizia",
    type: "servizio ufficiale"
  },
  adeAvvisoPhishingCie2026: {
    id: 'adeAvvisoPhishingCie2026',
    name: "Agenzia delle Entrate — Avviso del 27 novembre 2026: phishing tramite falso accesso CIE livello 2",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/avviso-del-27-novembre",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  adeAvvisoPhishingIrpef2026: {
    id: 'adeAvvisoPhishingIrpef2026',
    name: "Agenzia delle Entrate — Avviso del 26 novembre 2026: false richieste di rimborso IRPEF e furto carte",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/avviso-del-26-novembre-2026",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  adeFocusPhishingElenco: {
    id: 'adeFocusPhishingElenco',
    name: "Agenzia delle Entrate — Focus sul phishing: elenco completo segnalazioni e approfondimenti",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/focus-sul-phishing/segnalazioni-e-approfondimenti",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  certAgidPhishingCie2026: {
    id: 'certAgidPhishingCie2026',
    name: "CERT-AgID — L'identità digitale CIE nel mirino con phishing interattivo e pannello Telegram",
    ente: "CERT-AgID",
    url: "https://cert-agid.gov.it/news/lidentita-digitale-cie-nel-mirino-dei-criminali-con-phishing-interattivo/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  certAgidClickFixOlympic2026: {
    id: 'certAgidClickFixOlympic2026',
    name: "CERT-AgID — Tecnica ClickFix su falsa verifica Cloudflare e nuovo RAT Olympic 0.1.0",
    ente: "CERT-AgID",
    url: "https://cert-agid.gov.it/news/clickfix-falsa-verifica-cloudflare-su-un-portale-scolastico-diffonde-nuovo-rat-olympic-0-1-0/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  certAgidPhishingInfoCamere2026: {
    id: 'certAgidPhishingInfoCamere2026',
    name: "CERT-AgID — Campagna di phishing InfoCamere volta al furto di credenziali camerali",
    ente: "CERT-AgID",
    url: "https://cert-agid.gov.it/news/phishing-infocamere-volto-al-furto-di-credenziali/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  certAgidSintesiNov2127: {
    id: 'certAgidSintesiNov2127',
    name: "CERT-AgID — Sintesi riepilogativa campagne malevole 21-27 novembre 2026 (129 campagne)",
    ente: "CERT-AgID",
    url: "https://cert-agid.gov.it/news/sintesi-riepilogativa-delle-campagne-malevole-nella-settimana-del-21-27-novembre/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  fiscoOggiRottamazioni30Nov2026: {
    id: 'fiscoOggiRottamazioni30Nov2026',
    name: "FiscoOggi / AdE — Rottamazioni: scadenza 30 novembre 2026 per quinquies, quater e riammessi",
    ente: "Agenzia delle Entrate — FiscoOggi",
    url: "https://www.fiscooggi.it/portale/-/rottamazioni-scadenza-al-30-novembre-per-quinquies-quater-e-riammessi",
    category: "soldi",
    type: "ente istituzionale"
  },
  aderProssimeScadenze2026: {
    id: 'aderProssimeScadenze2026',
    name: "Agenzia delle Entrate-Riscossione — Prossime scadenze definizione agevolata 2026",
    ente: "Agenzia delle Entrate-Riscossione",
    url: "https://www.agenziaentrateriscossione.gov.it/it/prossime-scadenze/#y=2026",
    category: "soldi",
    type: "servizio ufficiale"
  },
  inpsMessaggio3900Ricongiunzione2026: {
    id: 'inpsMessaggio3900Ricongiunzione2026',
    name: "INPS — Messaggio n. 3900 del 26 novembre 2026: ricongiunzione Gestione Separata e Casse private",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.messaggi.2026.11.messaggio-numero-3900-del-26-11-2026.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsMessaggio3801Send2026: {
    id: 'inpsMessaggio3801Send2026',
    name: "INPS — Messaggio n. 3801 del 19 novembre 2026: estensione notifiche digitali SEND agli indebiti",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.messaggi.2026.11.messaggio-numero-3801-del-19-11-2026.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsPiattaformaSend: {
    id: 'inpsPiattaformaSend',
    name: "INPS — Notifiche INPS sulla Piattaforma SEND e punti fisici RADD",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/inps--inclusione-e-innovazione/trasformazione-digitale-e-innovazione-tecnologica/notifiche-inps-sulla-piattaforma-send.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  sendNotificheDigitali: {
    id: 'sendNotificheDigitali',
    name: "SEND — Servizio Notifiche Digitali della Pubblica Amministrazione",
    ente: "PagoPA S.p.A. / Dipartimento Trasformazione Digitale",
    url: "https://notifichedigitali.it/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  inpsMessaggio3923Dicembre2026: {
    id: 'inpsMessaggio3923Dicembre2026',
    name: "INPS — Messaggio n. 3923 del 27 novembre 2026: quattordicesima e importo aggiuntivo 154,94 euro su cedolino dicembre",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.messaggi.2026.11.messaggio-numero-3923-del-27-11-2026.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsMessaggio214Adi2026: {
    id: 'inpsMessaggio214Adi2026',
    name: "INPS — Messaggio n. 214 del 22 gennaio 2026: calendario pagamenti Assegno di Inclusione (ADI)",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.messaggi.2026.01.messaggio-numero-214-del-22-01-2026.html",
    category: "bonus",
    type: "servizio ufficiale"
  },
  inpsMessaggio3661Siisl2026: {
    id: 'inpsMessaggio3661Siisl2026',
    name: "INPS — Messaggio n. 3661 del 10 novembre 2026: pubblicazione vacancy SIISL e incentivi contributivi dal 1° dicembre 2026",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.messaggi.2026.11.messaggio-numero-3661-del-10-11-2026.html",
    category: "lavoro",
    type: "ente istituzionale"
  },
  normattivaDlgs1Adempimenti2024: {
    id: 'normattivaDlgs1Adempimenti2024',
    name: "Normattiva — D.Lgs. 1/2024 (decreto Adempimenti), art. 10: sospensione delle comunicazioni ad agosto e dicembre",
    ente: "Normattiva",
    url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2024-01-08;1",
    category: "soldi",
    type: "ente istituzionale"
  },
  certAgidSintesiDic511: {
    id: 'certAgidSintesiDic511',
    name: "CERT-AgID — Sintesi delle campagne malevole, settimana 5 – 11 dicembre 2026",
    ente: "AgID",
    url: "https://cert-agid.gov.it/news/sintesi-riepilogativa-delle-campagne-malevole-nella-settimana-del-5-11-dicembre/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  certAgidPecBancoPosta2026: {
    id: 'certAgidPecBancoPosta2026',
    name: "CERT-AgID — Phishing via PEC a tema BancoPosta (9 dicembre 2026)",
    ente: "AgID",
    url: "https://cert-agid.gov.it/news/campagna-di-phishing-via-pec-a-tema-bancoposta-mirata-a-truffare-clienti-di-poste-italiane/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  certAgidSintesiNov28Dic4: {
    id: 'certAgidSintesiNov28Dic4',
    name: "CERT-AgID — Sintesi delle campagne malevole, settimana 28 novembre – 4 dicembre 2026",
    ente: "AgID",
    url: "https://cert-agid.gov.it/news/sintesi-riepilogativa-delle-campagne-malevole-nella-settimana-del-28-novembre-4-dicembre/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  certAgidPecProcuraRoma2026: {
    id: 'certAgidPecProcuraRoma2026',
    name: "CERT-AgID — False richieste di documenti riservati via PEC a nome della Procura di Roma (3 dicembre 2026)",
    ente: "AgID",
    url: "https://cert-agid.gov.it/news/false-richieste-di-documenti-riservati-via-pec-a-nome-della-procura-di-roma/",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  adeApPartitaIvaOnline2026: {
    id: 'adeApPartitaIvaOnline2026',
    name: "Agenzia delle Entrate — Guida operativa all'apertura della partita IVA online delle persone fisiche",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/documents/d/guest/apertura_partita_iva_persone_fisiche",
    category: "soldi",
    type: "ente istituzionale"
  },
  adeCircolari2024: {
    id: 'adeCircolari2024',
    name: "Agenzia delle Entrate — Circolari 2024 (circolare 9/E del 2 maggio 2024 sul decreto Adempimenti)",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/circolari-2024",
    category: "soldi",
    type: "ente istituzionale"
  },
  aderComunicato26Nov2026: {
    id: 'aderComunicato26Nov2026',
    name: "AdER — Comunicato stampa del 26 novembre 2026: scadenza 30 novembre per quinquies, quater e riammessi",
    ente: "Agenzia delle Entrate-Riscossione",
    url: "https://www.agenziaentrateriscossione.gov.it/export/.files/it/comunicati/Comunicato-stampa-Agenzia-delle-entrate-Riscossione_26112026.pdf",
    category: "soldi",
    type: "ente istituzionale"
  },
  aderComunicatoEntiLocali15Ott2026: {
    id: 'aderComunicatoEntiLocali15Ott2026',
    name: "AdER — Rottamazione-quinquies enti territoriali: prospetto debiti e domande entro il 15 dicembre 2026",
    ente: "Agenzia delle Entrate-Riscossione",
    url: "https://www.agenziaentrateriscossione.gov.it/export/.files/it/comunicati/Comunicato-Agenzia-delle-entrate-Riscossione_15102026.pdf",
    category: "soldi",
    type: "ente istituzionale"
  },
  fiscoOggiPrecompilataMensaScuolabus2026: {
    id: 'fiscoOggiPrecompilataMensaScuolabus2026',
    name: "FiscoOggi / AdE — Precompilata: dagli enti locali nuovi dati su mensa scolastica e scuolabus",
    ente: "Agenzia delle Entrate — FiscoOggi",
    url: "https://www.fiscooggi.it/portale/-/precompilata-dagli-enti-locali-nuovi-dati-su-mensa-e-scuolabus",
    category: "soldi",
    type: "ente istituzionale"
  },
  areraDelibera385Teleriscaldamento2026: {
    id: 'areraDelibera385Teleriscaldamento2026',
    name: "ARERA — Delibera 385/2026/R/tlr: bonus sociale teleriscaldamento in attuazione del D.L. 21/2026",
    ente: "ARERA",
    url: "https://www.arera.it/atti-e-provvedimenti/dettaglio/26/385-26",
    category: "consumatori",
    type: "ente istituzionale"
  },
  areraComunicatoBonusSociali2026: {
    id: 'areraComunicatoBonusSociali2026',
    name: "ARERA — Bonus sociali erogati: oltre 4,3 milioni di agevolazioni e crescita disagio fisico",
    ente: "ARERA",
    url: "https://www.arera.it/comunicati-stampa/dettaglio/energia-nel-2025-erogati-oltre-43-milioni-di-bonus-sociali-aumentano-quelli-per-disagio-fisico",
    category: "consumatori",
    type: "ente istituzionale"
  },
  inpsCartaDedicata2627: {
    id: 'inpsCartaDedicata2627',
    name: "INPS — Carta «Dedicata a te»: modalità operative 2026-2027",
    ente: "INPS",
    url: "https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.09.carta-dedicata-a-te-modalit-operative-per-il-2026-2027.html",
    category: "bonus",
    type: "assistenza ufficiale"
  },
  masafCartaDedicata2627: {
    id: 'masafCartaDedicata2627',
    name: "MASAF — Carta Dedicata a Te, Fondo alimentare 2026 e 2027",
    ente: "MASAF",
    url: "https://www.masaf.gov.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/25162",
    category: "bonus",
    type: "ente istituzionale"
  },
  posteCartaDedicataATe: {
    id: 'posteCartaDedicataATe',
    name: "Poste Italiane — Carta Dedicata a Te: uso, saldo e smarrimento",
    ente: "Poste Italiane",
    url: "https://www.poste.it/carta-dedicata-a-te.html",
    category: "bonus",
    type: "assistenza ufficiale"
  },
  mefInteressiLegali2027: {
    id: 'mefInteressiLegali2027',
    name: "Decreto MEF 14 dicembre 2026 — Interessi legali al 3,40% dal 1° gennaio 2027",
    ente: "Gazzetta Ufficiale",
    url: "https://www.gazzettaufficiale.it/eli/id/2026/12/15/26A06595/sg",
    category: "soldi",
    type: "ente istituzionale"
  },
  dl162Bollo2027: {
    id: 'dl162Bollo2027',
    name: "D.L. 17 settembre 2026, n. 162, art. 2 — Esenzione dal bollo auto per il 2027",
    ente: "Normattiva",
    url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2026;162~art2",
    category: "mobilita",
    type: "ente istituzionale"
  },
  aciGuidaBollo: {
    id: 'aciGuidaBollo',
    name: "ACI — Guida al bollo auto",
    ente: "ACI",
    url: "https://aci.gov.it/approfondimento/guida-al-bollo-auto/",
    category: "mobilita",
    type: "servizio ufficiale"
  },
  legge234Sicurezza2026: {
    id: 'legge234Sicurezza2026',
    name: "Legge 18 dicembre 2026, n. 234 — Sicurezza pubblica, minori e accesso ai social",
    ente: "Gazzetta Ufficiale",
    url: "https://www.gazzettaufficiale.it/eli/id/2026/12/21/26G00252/sg",
    category: "famiglia",
    type: "ente istituzionale"
  },
  adeRavvedimentoRegolarizzare: {
    id: 'adeRavvedimentoRegolarizzare',
    name: "Agenzia delle Entrate — Ravvedimento operoso: come regolarizzare",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/accertamenti/ravvedimento-operoso/come-regolarizzare-versimpo",
    category: "soldi",
    type: "assistenza ufficiale"
  },
  adeRedditiTardivo2026: {
    id: 'adeRedditiTardivo2026',
    name: "Agenzia delle Entrate — Redditi correttivo, integrativo e tardivo",
    ente: "Agenzia delle Entrate",
    url: "https://infoprecompilata.agenziaentrate.gov.it/portale/redditi-aggiuntivo-e-correttivo/integrativo",
    category: "soldi",
    type: "assistenza ufficiale"
  },
  inpsSegnalazioneContributiva: {
    id: 'inpsSegnalazioneContributiva',
    name: "INPS — Segnalazione contributiva: correggere l’estratto conto",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.richiedere-la-rettifica-del-proprio-estratto-conto-contributivo-segnalazione-contributiva--50582.richiedere-la-rettifica-del-proprio-estratto-conto-contributivo-segnalazione-contributiva-.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  inpsRicorsiAmministrativi: {
    id: 'inpsRicorsiAmministrativi',
    name: "INPS — Ricorsi amministrativi",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.ricorsi-amministrativi.html",
    category: "lavoro",
    type: "servizio ufficiale"
  },
  adeTesseraSanitaria: {
    id: 'adeTesseraSanitaria',
    name: "Agenzia delle Entrate — La tessera sanitaria",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/la-tessera-sanitaria1",
    category: "sanita",
    type: "servizio ufficiale"
  },
  sistemaTsDuplicato: {
    id: 'sistemaTsDuplicato',
    name: "Sistema Tessera Sanitaria — Richiedere il duplicato",
    ente: "Ministero dell'Economia e delle Finanze (Sistema TS)",
    url: "https://sistemats1.sanita.finanze.it/portale/it/richiedere-il-duplicato-cittadini-ts",
    category: "sanita",
    type: "servizio ufficiale"
  },
  posteRaccomandata: {
    id: 'posteRaccomandata',
    name: "Poste Italiane — Raccomandata",
    ente: "Poste Italiane",
    url: "https://www.poste.it/posta-raccomandata/raccomandata/",
    category: "altro",
    type: "servizio ufficiale"
  },
  posteCercaSpedizioni: {
    id: 'posteCercaSpedizioni',
    name: "Poste Italiane — Cerca spedizioni",
    ente: "Poste Italiane",
    url: "https://www.poste.it/cerca/index.html",
    category: "altro",
    type: "servizio ufficiale"
  },
  posteReclami: {
    id: 'posteReclami',
    name: "Poste Italiane — Reclami",
    ente: "Poste Italiane",
    url: "https://www.poste.it/reclami/",
    category: "consumatori",
    type: "assistenza ufficiale"
  },
  posteIdFaq: {
    id: 'posteIdFaq',
    name: "Poste Italiane — Domande frequenti su PosteID",
    ente: "Poste Italiane",
    url: "https://www.poste.it/assistenza/faq-poste-id",
    category: "identita-digitale",
    type: "assistenza ufficiale"
  },
  posteSicurezzaOnline: {
    id: 'posteSicurezzaOnline',
    name: "Poste Italiane — Sicurezza online",
    ente: "Poste Italiane",
    url: "https://www.poste.it/sicurezza-online",
    category: "sicurezza",
    type: "assistenza ufficiale"
  },
  paypalProtezioneAcquisti: {
    id: 'paypalProtezioneAcquisti',
    name: "PayPal — Protezione acquisti (condizioni)",
    ente: "PayPal",
    url: "https://www.paypal.com/it/legalhub/paypal/buyer-protection",
    category: "soldi",
    type: "ente istituzionale"
  },
  mitAccessoAbitazione: {
    id: 'mitAccessoAbitazione',
    name: "MIT — Accesso all'abitazione: misure di sostegno",
    ente: "Ministero delle Infrastrutture e dei Trasporti",
    url: "https://www.mit.gov.it/temi/casa/accesso-allabitazione",
    category: "casa",
    type: "ente istituzionale"
  },
  adeRegistrazioneContratto: {
    id: 'adeRegistrazioneContratto',
    name: "Agenzia delle Entrate — Registrazione di un nuovo contratto di locazione",
    ente: "Agenzia delle Entrate",
    url: "https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/registrazione-di-un-nuovo-contratto/schedainfo-regime-ordinario",
    category: "casa",
    type: "servizio ufficiale"
  },
  posteIdAccesso: {
    id: 'posteIdAccesso',
    name: "PosteID — Accesso e recupero delle credenziali",
    ente: "Poste Italiane",
    url: "https://posteid.poste.it/",
    category: "identita-digitale",
    type: "servizio ufficiale"
  },
  ueTeamSoggiorni: {
    id: 'ueTeamSoggiorni',
    name: "Your Europe — Cure durante un soggiorno temporaneo (TEAM)",
    ente: "Unione Europea",
    url: "https://europa.eu/youreurope/citizens/health/unplanned-healthcare/temporary-stays/index_it.htm",
    category: "sanita",
    type: "ente istituzionale"
  },
  agidFirmaQualificata: {
    id: 'agidFirmaQualificata',
    name: "AgID — Firma elettronica qualificata (firma digitale)",
    ente: "AgID",
    url: "https://www.agid.gov.it/it/piattaforme/firma-elettronica-qualificata",
    category: "identita-digitale",
    type: "ente istituzionale"
  },
  areraBonusRifiuti: {
    id: 'areraBonusRifiuti',
    name: "ARERA — Bonus sociale rifiuti (TARI): requisiti e sconto del 25%",
    ente: "ARERA",
    url: "https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/bonus-sociale-rifiuti-2-1",
    category: "bonus",
    type: "ente istituzionale"
  },
  inpsBonusPsicologoScheda: {
    id: 'inpsBonusPsicologoScheda',
    name: "INPS — Bonus psicologo: scheda del servizio",
    ente: "INPS",
    url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.contributo-per-sostenere-le-spese-relative-a-sessioni-di-psicoterapia-bonus-psicologo.html",
    category: "sanita",
    type: "servizio ufficiale"
  },
  poliziaPermessoCosti: {
    id: 'poliziaPermessoCosti',
    name: "Polizia di Stato — Permesso di soggiorno: come, dove e quanto costa",
    ente: "Polizia di Stato",
    url: "https://www.poliziadistato.it/articolo/come-dove-e-quanto-costa",
    category: "immigrazione",
    type: "ente istituzionale"
  },
  appleAnnullaAbbonamento: {
    id: 'appleAnnullaAbbonamento',
    name: "Annullare un abbonamento Apple",
    ente: "Apple",
    url: "https://support.apple.com/it-it/118428",
    category: "soldi",
    type: "assistenza ufficiale"
  },
  appleRimborsi: {
    id: 'appleRimborsi',
    name: "Richiedere un rimborso ad Apple",
    ente: "Apple",
    url: "https://support.apple.com/it-it/118223",
    category: "consumatori",
    type: "assistenza ufficiale"
  },
  googlePlayAbbonamenti: {
    id: 'googlePlayAbbonamenti',
    name: "Annullare un abbonamento su Google Play",
    ente: "Google",
    url: "https://support.google.com/googleplay/answer/7018481?hl=it",
    category: "soldi",
    type: "assistenza ufficiale"
  },
  garantePhishing: {
    id: 'garantePhishing',
    name: "Phishing: come difendersi",
    ente: "Garante per la protezione dei dati personali",
    url: "https://www.garanteprivacy.it/temi/cybersecurity/phishing",
    category: "sicurezza",
    type: "ente istituzionale"
  },
  googleAccountCompromesso: {
    id: 'googleAccountCompromesso',
    name: "Proteggere un Account Google compromesso",
    ente: "Google",
    url: "https://support.google.com/accounts/answer/6294825?hl=it",
    category: "sicurezza",
    type: "assistenza ufficiale"
  },
  microsoftAccountCompromesso: {
    id: 'microsoftAccountCompromesso',
    name: "Recuperare un account Microsoft compromesso",
    ente: "Microsoft",
    url: "https://support.microsoft.com/it-it/accounts-billing/manage/how-to-recover-a-hacked-or-compromised-microsoft-account",
    category: "sicurezza",
    type: "assistenza ufficiale"
  },
  inpsTutorialNaspiRicevuta: {
    id: 'inpsTutorialNaspiRicevuta',
    name: "Tutorial: consultare la domanda NASpI (PDF)",
    ente: "INPS",
    url: "https://www.inps.it/content/dam/inps-site/pdf/allegati/INPS_Template_Tutorial%20del%20servizio_NASpI_Dis-coll_Consultazione_domande.pdf",
    category: "lavoro",
    type: "assistenza ufficiale"
  },
  adeVerificaPiva: {
    id: 'adeVerificaPiva',
    name: "Verifica della partita IVA",
    ente: "Agenzia delle Entrate",
    url: "https://telematici.agenziaentrate.gov.it/VerificaPIVA/Scegli.do",
    category: "consumatori",
    type: "servizio ufficiale"
  },
  bdiGuidaPagamentiOnline: {
    id: 'bdiGuidaPagamentiOnline',
    name: "I pagamenti nel commercio elettronico in parole semplici (PDF)",
    ente: "Banca d'Italia",
    url: "https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-pagamenti-comm-elettronico/guide-BI-i-pagamenti-nel-commercio-elettronico-ITA.pdf",
    category: "soldi",
    type: "ente istituzionale"
  },
  appleSalvaPdf: {
    id: 'appleSalvaPdf',
    name: "Salvare una pagina web in PDF su iPhone",
    ente: "Apple",
    url: "https://support.apple.com/it-it/guide/iphone/iphfd5b616b5/ios",
    category: "altro",
    type: "supporto tecnico"
  },
  googleChromeStampa: {
    id: 'googleChromeStampa',
    name: "Stampare e salvare in PDF da Chrome",
    ente: "Google",
    url: "https://support.google.com/chrome/answer/1069693?hl=it",
    category: "altro",
    type: "supporto tecnico"
  },
  sinacAnagrafeAnimali: {
    id: 'sinacAnagrafeAnimali',
    name: "SINAC — Banca dati nazionale degli animali da compagnia",
    ente: "Ministero della Salute",
    url: "https://sinac.vetinfo.it/",
    category: "sanita",
    type: "servizio ufficiale"
  },
  poliziaControllaPermesso: {
    id: 'poliziaControllaPermesso',
    name: "Polizia di Stato — Controlla online il permesso di soggiorno",
    ente: "Polizia di Stato",
    url: "https://www.poliziadistato.it/articolo/15002",
    category: "immigrazione",
    type: "servizio ufficiale"
  }
};
