/**
 * Redirect 301 per le pagine tolte dal sito e per i vecchi indirizzi che oggi
 * darebbero 404. scripts/build-site-artifacts.ts li scrive in public/_redirects,
 * con e senza slash finale, dopo quelli delle lezioni.
 */
export interface PageRedirect {
    from: string
    to: string
}

export const RETIRED_PAGE_REDIRECTS: readonly PageRedirect[] = [
    // Audit dicembre 2026, fase 1: notizie di cronaca e politica tolte dal sito.
    { from: '/novita/manifestazioni-milano-italia-in-piazza-ottobre-2026/', to: '/novita/' },
    { from: '/novita/comuni-area-b-area-c-milano-divieti-ottobre-2026/', to: '/novita/' },
    { from: '/novita/lodi-rissa-minorenni-terminal-bus-2026/', to: '/novita/' },
    { from: '/novita/omicidi-2025-gang-giovanili-dati-viminale/', to: '/novita/' },
    { from: '/novita/sciopero-generale-31-ottobre-2026-scuola-servizi-pubblici/', to: '/novita/' },
    { from: '/novita/manifestazioni-ottobre-2026-viminale/', to: '/novita/' },
    { from: '/novita/falsi-allarmi-bomba-scuole-11-novembre-2026-polizia-postale-mim/', to: '/novita/' },
    { from: '/novita/lodi-daspo-willy-rissa-valera-fratta-2026/', to: '/novita/' },
    { from: '/novita/milano-zone-rosse-controlli-locali-2026/', to: '/novita/' },
    { from: '/novita/mobilitazioni-scioperi-fine-ottobre-2026-trasporti-scuola/', to: '/novita/' },
    { from: '/novita/scuola-governo-ritira-tagli-organico-docenti-ata-manovra-2027/', to: '/novita/' },
    { from: '/novita/violenze-milano-ottobre-2026-prefetture-lombarde/', to: '/novita/' },
    { from: '/en/news/milan-demonstrations-17-18-october-2026/', to: '/en/news/' },
    { from: '/en/news/milan-area-b-area-c-restrictions-october-2026/', to: '/en/news/' },
    { from: '/en/news/lodi-minors-fight-bus-terminal-2026/', to: '/en/news/' },
    { from: '/en/news/homicides-2025-youth-gangs-interior-ministry-data/', to: '/en/news/' },
    { from: '/en/news/strike-31-october-2026-schools-public-services/', to: '/en/news/' },
    { from: '/en/news/october-2026-demonstrations-interior-ministry/', to: '/en/news/' },
    { from: '/en/news/false-bomb-threats-schools-11-november-2026/', to: '/en/news/' },
    { from: '/en/news/lodi-daspo-willy-bar-fight-valera-fratta-2026/', to: '/en/news/' },
    { from: '/en/news/milan-red-zones-venue-checks-2026/', to: '/en/news/' },
    { from: '/en/news/strikes-late-october-2026-transport-schools/', to: '/en/news/' },
    { from: '/en/news/schools-government-withdraws-staff-cuts-2027-budget/', to: '/en/news/' },
    { from: '/en/news/milan-violence-october-2026-lombardy-prefectures/', to: '/en/news/' },

    // Vecchi indirizzi con impressioni su Google che oggi danno 404.
    // «Computer, browser e aggiornamenti», modulo tolto a maggio 2026.
    { from: '/moduli/modulo-06-computer/', to: '/moduli/modulo-15-sicurezza-avanzata/' },
    // «SOS Facebook hackerato» e «SOS TikTok hackerato», lezioni tolte a maggio 2026.
    { from: '/moduli/modulo-01-primo-soccorso/lezione/7/', to: '/moduli/modulo-01-primo-soccorso/cosa-fare-primi-10-minuti-account-rubato/' },
    { from: '/moduli/modulo-01-primo-soccorso/lezione/8/', to: '/moduli/modulo-01-primo-soccorso/cosa-fare-primi-10-minuti-account-rubato/' },
    // «Privacy digitale di base», modulo sostituito a marzo 2026.
    { from: '/moduli/modulo-02-privacy-digitale/lezione/11/', to: '/moduli/categoria/privacy/' },
    // Strumento di verifica delle truffe, tolto il 22 ottobre 2026.
    { from: '/verifica-truffe/', to: '/confronti/truffe-come-riconoscerle/' },
    // Audit dicembre 2026, fase 2: pagine sullo stesso argomento unite nella pagina più completa.
    // 1522 e centri antiviolenza
    { from: '/modelli/tutela-violenza-1522-reddito-liberta/', to: '/moduli/modulo-06-stalking-doxxing/1522-centri-antiviolenza-reddito-liberta-tutele/' },
    { from: '/novita/rete-antiviolenza-1522-tutela-economica-sportelli-rosa-protocollo-abi-2026/', to: '/moduli/modulo-06-stalking-doxxing/1522-centri-antiviolenza-reddito-liberta-tutele/' },
    { from: '/tips/contattare-1522-chat-anonima-centri-antiviolenza/', to: '/moduli/modulo-06-stalking-doxxing/1522-centri-antiviolenza-reddito-liberta-tutele/' },
    // 730 precompilato
    { from: '/modelli/730-precompilato/', to: '/moduli/modulo-25-fisco-cittadini/730-precompilato-orientamento-base/' },
    { from: '/novita/730-precompilato-2026/', to: '/moduli/modulo-25-fisco-cittadini/730-precompilato-orientamento-base/' },
    // APE sociale
    { from: '/novita/ape-sociale-2026/', to: '/moduli/modulo-27-pensioni-previdenza/ape-sociale-domanda-verifica-2026/' },
    { from: '/modelli/ape-sociale-2026/', to: '/moduli/modulo-27-pensioni-previdenza/ape-sociale-domanda-verifica-2026/' },
    { from: '/novita/pensioni-ape-sociale-esclusione-contributivi-puri-chiarimento-inps/', to: '/moduli/modulo-27-pensioni-previdenza/ape-sociale-domanda-verifica-2026/' },
    // app e servizi collegati agli account
    { from: '/tips/rimuovere-app-collegate/', to: '/moduli/modulo-15-sicurezza-avanzata/controllo-app-e-servizi-collegati/' },
    // aprire la partita IVA
    { from: '/modelli/aprire-partita-iva/', to: '/moduli/modulo-29-partita-iva-forfettario/come-aprire-partita-iva-agenzia-entrate/' },
    { from: '/novita/partita-iva-online-artisti-professionisti-nuovo-servizio-agenzia-entrate/', to: '/moduli/modulo-29-partita-iva-forfettario/come-aprire-partita-iva-agenzia-entrate/' },
    { from: '/novita/partita-iva-professionisti-servizio-online-agenzia-entrate-aa9-12/', to: '/moduli/modulo-29-partita-iva-forfettario/come-aprire-partita-iva-agenzia-entrate/' },
    // aprire un'impresa individuale
    { from: '/moduli/modulo-29-partita-iva-forfettario/comunicazione-unica-impresa-camera-commercio/', to: '/moduli/modulo-37-impresa-camerale/aprire-impresa-individuale-orientamento/' },
    // Assegno di Inclusione
    { from: '/novita/assegno-inclusione-rinnovo-2026/', to: '/modelli/assegno-inclusione/' },
    // Assegno Unico
    { from: '/novita/assegno-unico-2026/', to: '/modelli/assegno-unico/' },
    // backup 3-2-1
    { from: '/tips/backup-3-2-1/', to: '/moduli/modulo-15-sicurezza-avanzata/backup-3-2-1-spiegato-semplice/' },
    // bonus 2027
    { from: '/novita/manovra-bilancio-2027-novita-novembre-famiglie-lavoro-imprese/', to: '/bonus-2027/' },
    // bonus asilo nido
    { from: '/novita/bonus-asilo-nido-2026/', to: '/moduli/modulo-23-bonus-isee/bonus-asilo-nido/' },
    // Bonus Mamme
    { from: '/novita/bonus-mamme-inps-apertura-domande-2026/', to: '/moduli/modulo-32-famiglia-avanzata/nuovo-bonus-mamme-2026-requisiti-domanda-inps/' },
    // Bonus Natale
    { from: '/novita/bonus-natale-100-euro-guida-modulo-noipa-2026/', to: '/modelli/bonus-natale-100-euro/' },
    { from: '/tips/richiesta-bonus-natale-autocertificazione/', to: '/modelli/bonus-natale-100-euro/' },
    // bonus sociali luce, gas e acqua
    { from: '/modelli/bonus-sociali/', to: '/moduli/modulo-13-casa-residenza/bonus-sociali-energia-gas-acqua/' },
    { from: '/novita/bonus-sociali-2026/', to: '/moduli/modulo-13-casa-residenza/bonus-sociali-energia-gas-acqua/' },
    { from: '/moduli/modulo-23-bonus-isee/bonus-sociali-luce-gas-acqua/', to: '/moduli/modulo-13-casa-residenza/bonus-sociali-energia-gas-acqua/' },
    { from: '/novita/arera-bonus-sociale-teleriscaldamento-tutele-graduali-dicembre-2026/', to: '/moduli/modulo-13-casa-residenza/bonus-sociali-energia-gas-acqua/' },
    // busta paga
    { from: '/moduli/busta-paga/leggere-busta-paga/', to: '/moduli/modulo-10-lavoro-disoccupazione/come-leggere-la-busta-paga/' },
    { from: '/moduli/busta-paga/', to: '/moduli/modulo-10-lavoro-disoccupazione/come-leggere-la-busta-paga/' },
    { from: '/moduli/modulo-12-lavoro-diritti/come-leggere-busta-paga/', to: '/moduli/modulo-10-lavoro-disoccupazione/come-leggere-la-busta-paga/' },
    { from: '/tips/lettura-busta-paga-base/', to: '/moduli/modulo-10-lavoro-disoccupazione/come-leggere-la-busta-paga/' },
    // cambio di residenza
    { from: '/modelli/cambio-residenza/', to: '/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr/' },
    { from: '/tips/cambio-residenza-online-anpr/', to: '/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr/' },
    { from: '/moduli/modulo-11-documenti-identita-avanzata/cambio-residenza-online-avanzata/', to: '/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr/' },
    { from: '/moduli/cambio-residenza/', to: '/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr/' },
    { from: '/moduli/cambio-residenza/come-fare-cambio-residenza/', to: '/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr/' },
    // cambio fornitore luce e gas
    { from: '/modelli/cambio-fornitore-energia/', to: '/moduli/modulo-18-consumatori/come-cambiare-fornitore-luce-o-gas-arera/' },
    { from: '/novita/maggior-tutela-elettricita-2026-q3/', to: '/moduli/modulo-18-consumatori/come-cambiare-fornitore-luce-o-gas-arera/' },
    // Carta Dedicata a te
    { from: '/novita/carta-dedicata-a-te-2026/', to: '/modelli/carta-dedicata-a-te/' },
    { from: '/novita/carta-dedicata-a-te-primo-acquisto-16-dicembre-adi-assegno-unico-date-2026/', to: '/modelli/carta-dedicata-a-te/' },
    { from: '/novita/carta-dedicata-a-te-scadenza-primo-acquisto-dicembre-2026/', to: '/modelli/carta-dedicata-a-te/' },
    { from: '/tips/controllare-carta-dedicata-a-te/', to: '/modelli/carta-dedicata-a-te/' },
    // Carta europea della disabilità
    { from: '/modelli/carta-europea-disabilita/', to: '/moduli/modulo-31-disabilita-legge-104/carta-europea-disabilita-domanda-inps/' },
    // cartella non dovuta
    { from: '/moduli/modulo-28-cartelle-riscossione/cosa-fare-se-non-riconosci-il-debito-della-cartella/', to: '/moduli/modulo-28-cartelle-riscossione/sgravio-autotutela-cartella-non-dovuta/' },
    // cedolino pensione di dicembre
    { from: '/novita/inps-messaggio-3923-pensioni-dicembre-tredicesima-adi-2026/', to: '/moduli/modulo-27-pensioni-previdenza/cedolino-pensione-dicembre-tredicesima-bonus-154/' },
    { from: '/novita/pensioni-dicembre-2026-tredicesima-stop-addizionali-quattordicesima-bonus-154/', to: '/moduli/modulo-27-pensioni-previdenza/cedolino-pensione-dicembre-tredicesima-bonus-154/' },
    // certificati anagrafici
    { from: '/tips/certificati-anagrafici-online-anpr/', to: '/moduli/modulo-11-documenti-identita-avanzata/certificati-anagrafici-online-gratuiti/' },
    // Certificazione Unica
    { from: '/modelli/certificazione-unica/', to: '/moduli/modulo-25-fisco-cittadini/certificazione-unica-cu-dove-si-scarica/' },
    // cittadinanza italiana
    { from: '/modelli/cittadinanza/', to: '/moduli/modulo-17-immigrazione/cittadinanza-italiana-orientamento-base/' },
    // Codice della strada
    { from: '/novita/codice-della-strada-novita-multe-patenti-it-wallet-minicar-2026/', to: '/novita/nuovo-codice-strada-2026/' },
    // codice fiscale per stranieri
    { from: '/moduli/modulo-17-immigrazione/codice-fiscale-per-stranieri/', to: '/moduli/modulo-11-documenti-identita-avanzata/richiesta-codice-fiscale-per-stranieri/' },
    // Concordato Preventivo Biennale
    { from: '/novita/concordato-preventivo-biennale-proroga-2-novembre-2026/', to: '/moduli/modulo-29-partita-iva-forfettario/concordato-preventivo-biennale-cpb-regole-scadenze/' },
    { from: '/novita/concordato-preventivo-biennale-codici-tributo-ravvedimento-fisco-2026/', to: '/moduli/modulo-29-partita-iva-forfettario/concordato-preventivo-biennale-cpb-regole-scadenze/' },
    // concorsi su inPA
    { from: '/modelli/inpa-concorso/', to: '/moduli/modulo-33-concorsi-pa/come-fare-domanda-di-concorso-su-inpa/' },
    // congedo parentale
    { from: '/modelli/congedo-parentale/', to: '/moduli/modulo-32-famiglia-avanzata/come-chiedere-congedo-parentale-inps/' },
    { from: '/novita/congedo-parentale-scheda-2026/', to: '/moduli/modulo-32-famiglia-avanzata/come-chiedere-congedo-parentale-inps/' },
    // contestare le bollette di luce e gas
    { from: '/tips/contestazione-bollette-luce-gas-arera/', to: '/moduli/modulo-18-consumatori/bollette-luce-gas-contestate-cosa-fare/' },
    // controlli del fisco sui conti correnti
    { from: '/novita/cassazione-controlli-fisco-conto-corrente-autorizzazione-obbligatoria-2026/', to: '/moduli/modulo-25-fisco-cittadini/controlli-fisco-conti-correnti-autorizzazione-diritti/' },
    // data breach
    { from: '/tips/data-breach-checker/', to: '/moduli/modulo-15-sicurezza-avanzata/data-breach-come-sapere-se-dati-rubati/' },
    { from: '/moduli/modulo-02b-account-security/data-breach-violazione-dati-cosa-fare/', to: '/moduli/modulo-15-sicurezza-avanzata/data-breach-come-sapere-se-dati-rubati/' },
    // deleghe INPS
    { from: '/modelli/delega-inps/', to: '/moduli/modulo-31-disabilita-legge-104/deleghe-inps-per-caregiver-e-disabilita/' },
    // dichiarazione di successione
    { from: '/modelli/successione-telematica/', to: '/moduli/modulo-30-catasto-imu-successioni/dichiarazione-successione-telematica-agenzia-entrate/' },
    { from: '/novita/successione-12-mesi-telematica/', to: '/moduli/modulo-30-catasto-imu-successioni/dichiarazione-successione-telematica-agenzia-entrate/' },
    // DID online
    { from: '/modelli/did-cpi/', to: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-did-online/' },
    // dimissioni telematiche
    { from: '/modelli/dimissioni-telematiche/', to: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-dimissioni-telematiche/' },
    // disconoscere un'operazione bancaria
    { from: '/modelli/disconoscimento-operazioni-bancarie-frode/', to: '/moduli/modulo-14-soldi-banche-truffe/come-disconoscere-operazione-bancaria-rimborso/' },
    // documenti per l'ISEE
    { from: '/moduli/modulo-23-bonus-isee/documenti-necessari-per-isee/', to: '/moduli/modulo-13-casa-residenza/isee-documenti-necessari-per-domanda/' },
    { from: '/tips/documenti-pre-caf-isee/', to: '/moduli/modulo-13-casa-residenza/isee-documenti-necessari-per-domanda/' },
    { from: '/tips/preparare-documenti-isee-2027-anticipo/', to: '/moduli/modulo-13-casa-residenza/isee-documenti-necessari-per-domanda/' },
    // domanda di invalidità civile
    { from: '/modelli/invalidita-caregiver/', to: '/moduli/modulo-31-disabilita-legge-104/come-fare-domanda-invalidita-civile-inps/' },
    { from: '/novita/valutazione-base-disabilita-2026/', to: '/moduli/modulo-31-disabilita-legge-104/come-fare-domanda-invalidita-civile-inps/' },
    { from: '/moduli/modulo-21-anziani-caregiver/invalidita-civile-domanda-base/', to: '/moduli/modulo-31-disabilita-legge-104/come-fare-domanda-invalidita-civile-inps/' },
    { from: '/novita/invalidita-civile-certificato-domanda-31-dicembre-2026-nuova-procedura-2027/', to: '/moduli/modulo-31-disabilita-legge-104/come-fare-domanda-invalidita-civile-inps/' },
    // domanda NASpI
    { from: '/novita/naspi-2026/', to: '/moduli/modulo-10-lavoro-disoccupazione/come-fare-domanda-naspi/' },
    // esenzione dal canone RAI
    { from: '/modelli/esenzione-canone-rai-non-detenzione/', to: '/moduli/modulo-25-fisco-cittadini/canone-tv-casi-di-esonero-domanda/' },
    { from: '/novita/canone-rai-2027-esenzione-non-detenzione-scadenza-31-gennaio/', to: '/moduli/modulo-25-fisco-cittadini/canone-tv-casi-di-esonero-domanda/' },
    { from: '/tips/disdetta-canone-rai-senza-tv/', to: '/moduli/modulo-25-fisco-cittadini/canone-tv-casi-di-esonero-domanda/' },
    // estratto contributivo
    { from: '/modelli/estratto-contributivo/', to: '/moduli/modulo-27-pensioni-previdenza/come-consultare-estratto-contributivo-inps/' },
    // falsa App IO e false PEC
    { from: '/novita/allerta-black-friday-polizia-postale-false-pec-rimborsi-irap-agenzia-entrate/', to: '/moduli/modulo-03-truffe-phishing/difendersi-da-file-apk-falsa-app-io-e-false-pec-fiscali/' },
    { from: '/novita/allerta-cert-agid-agenzia-entrate-malware-mirax-finto-aggiornamento-app-io/', to: '/moduli/modulo-03-truffe-phishing/difendersi-da-file-apk-falsa-app-io-e-false-pec-fiscali/' },
    { from: '/novita/mintsloader-pec-falsi-solleciti-2026/', to: '/moduli/modulo-03-truffe-phishing/difendersi-da-file-apk-falsa-app-io-e-false-pec-fiscali/' },
    { from: '/tips/difesa-false-fatture-pec-mintsloader/', to: '/moduli/modulo-03-truffe-phishing/difendersi-da-file-apk-falsa-app-io-e-false-pec-fiscali/' },
    // falso login CIE e ClickFix
    { from: '/novita/allerta-cert-agid-clickfix-cloudflare-infocamere-campagne-novembre-2026/', to: '/moduli/modulo-03-truffe-phishing/difendersi-da-finto-login-cie-clickfix-cloudflare-e-phishing-infocamere/' },
    { from: '/novita/allerta-phishing-cie-rimborsi-irpef-agenzia-entrate-cert-agid-novembre-2026/', to: '/moduli/modulo-03-truffe-phishing/difendersi-da-finto-login-cie-clickfix-cloudflare-e-phishing-infocamere/' },
    { from: '/tips/difesa-phishing-cie-e-clickfix-cloudflare/', to: '/moduli/modulo-03-truffe-phishing/difendersi-da-finto-login-cie-clickfix-cloudflare-e-phishing-infocamere/' },
    // fatturazione elettronica 2027
    { from: '/novita/fatturazione-elettronica-2027-specifiche-tecniche-1-10-codice-rf21/', to: '/moduli/modulo-29-partita-iva-forfettario/fatturazione-elettronica-2027-specifiche-1-10-codice-rf21/' },
    // IMU
    { from: '/modelli/saldo-imu-calcolo-f24/', to: '/moduli/modulo-30-catasto-imu-successioni/imu-imposta-municipale-orientamento/' },
    { from: '/novita/saldo-imu-16-dicembre-2026-calcolo-aliquote-f24-esenzioni/', to: '/moduli/modulo-30-catasto-imu-successioni/imu-imposta-municipale-orientamento/' },
    { from: '/tips/calcolo-f24-saldo-imu-senza-errori/', to: '/moduli/modulo-30-catasto-imu-successioni/imu-imposta-municipale-orientamento/' },
    // iscrizione a scuola
    { from: '/novita/iscrizioni-scuola-2026-2027/', to: '/moduli/modulo-08-scuola-famiglia/iscrizione-scuola-online-guida/' },
    { from: '/novita/iscrizioni-scuola-anno-scolastico-piattaforma-unica-mim-guida-2026-2027/', to: '/moduli/modulo-08-scuola-famiglia/iscrizione-scuola-online-guida/' },
    // iscrizione AIRE
    { from: '/novita/aire-legge-11-2026/', to: '/moduli/modulo-34-aire-esteri/come-iscriversi-all-aire-su-fast-it/' },
    { from: '/modelli/iscrizione-aire/', to: '/moduli/modulo-34-aire-esteri/come-iscriversi-all-aire-su-fast-it/' },
    { from: '/novita/cie-aire-cartacea-2026/', to: '/moduli/modulo-34-aire-esteri/come-iscriversi-all-aire-su-fast-it/' },
    // ISEE 2027
    { from: '/novita/rinnovo-isee-2027-dsu-precompilata-documenti-giacenze-medie/', to: '/isee-2027/' },
    // ISEE universitario
    { from: '/moduli/modulo-23-bonus-isee/isee-universitario-come-funziona/', to: '/moduli/modulo-22-universita-giovani/isee-universitario-guida-pratica/' },
    // ISEE: cos'è e quando serve
    { from: '/modelli/isee-dsu-mini/', to: '/moduli/modulo-23-bonus-isee/isee-cose-e-quando-serve/' },
    { from: '/novita/isee-dsu-2026/', to: '/moduli/modulo-23-bonus-isee/isee-cose-e-quando-serve/' },
    // IT-Wallet (guida)
    { from: '/tips/attivazione-it-wallet-app-io-patente-digitale/', to: '/moduli/modulo-11-documenti-identita-avanzata/it-wallet-documenti-digitali-app-io/' },
    { from: '/modelli/it-wallet/', to: '/moduli/modulo-11-documenti-identita-avanzata/it-wallet-documenti-digitali-app-io/' },
    { from: '/moduli/modulo-09-documenti-identita/come-usare-it-wallet-app-io/', to: '/moduli/modulo-11-documenti-identita-avanzata/it-wallet-documenti-digitali-app-io/' },
    { from: '/tips/attivazione-documenti-it-wallet-app-io/', to: '/moduli/modulo-11-documenti-identita-avanzata/it-wallet-documenti-digitali-app-io/' },
    { from: '/tips/attivazione-it-wallet-app-io/', to: '/moduli/modulo-11-documenti-identita-avanzata/it-wallet-documenti-digitali-app-io/' },
    // IT-Wallet (novità)
    { from: '/novita/it-wallet-app-io-estensione-sperimentazione-nazionale-ottobre-2026/', to: '/novita/it-wallet-app-io-2026/' },
    { from: '/novita/it-wallet-fase-pilota-novembre-2026-un-milione-cittadini/', to: '/novita/it-wallet-app-io-2026/' },
    // lavoro nero
    { from: '/moduli/modulo-10-lavoro-disoccupazione/lavoro-nero-cosa-rischiano-aziende-tutele-lavoratori/', to: '/moduli/modulo-12-lavoro-diritti/aiuto-lavoro-nero/' },
    // Legge 104
    { from: '/moduli/modulo-21-anziani-caregiver/legge-104-permessi-e-agevolazioni/', to: '/moduli/modulo-31-disabilita-legge-104/legge-104-permessi-e-tutele-orientamento/' },
    // malattia e certificato medico
    { from: '/moduli/modulo-10-lavoro-disoccupazione/malattia-lavoro-certificato-medico-inps/', to: '/moduli/modulo-12-lavoro-diritti/guida-malattia-lavoro/' },
    // NASpI-Com
    { from: '/modelli/naspi-com/', to: '/moduli/modulo-10-lavoro-disoccupazione/come-comunicare-variazioni-naspi/' },
    // notifiche INPS su SEND
    { from: '/novita/inps-notifiche-digitali-send-indebiti-e-ricongiunzione-casse-private-2026/', to: '/moduli/modulo-27-pensioni-previdenza/notifiche-inps-su-send-e-ricongiunzione-casse-private/' },
    // pagare le cartelle
    { from: '/modelli/cartelle-ader/', to: '/moduli/modulo-28-cartelle-riscossione/come-pagare-cartelle-agenzia-entrate-riscossione/' },
    // pagare un avviso pagoPA
    { from: '/modelli/pagopa/', to: '/moduli/modulo-09-documenti-identita/come-pagare-avviso-pagopa/' },
    // passaporto
    { from: '/modelli/passaporto/', to: '/moduli/modulo-11-documenti-identita-avanzata/richiesta-rinnovo-passaporto/' },
    // passkey
    { from: '/tips/usare-passkey/', to: '/moduli/modulo-02-account-security/come-usare-le-passkey-guida-pratica/' },
    // password manager
    { from: '/tips/usare-password-manager/', to: '/moduli/modulo-15-sicurezza-avanzata/guida-gestore-password/' },
    // patente a crediti
    { from: '/novita/patente-crediti-cantieri-2026/', to: '/modelli/patente-crediti-cantieri/' },
    { from: '/tips/gestire-patente-crediti-inl/', to: '/modelli/patente-crediti-cantieri/' },
    { from: '/novita/patente-crediti-cantieri-controlli-ispettorato-novembre-2026/', to: '/modelli/patente-crediti-cantieri/' },
    { from: '/tips/richiesta-patente-crediti-cantieri-inl/', to: '/modelli/patente-crediti-cantieri/' },
    // patrocinio a spese dello Stato
    { from: '/modelli/patrocinio-a-spese-dello-stato/', to: '/moduli/modulo-35-giustizia-cittadino/patrocinio-a-spese-dello-stato-come-chiederlo/' },
    // patto digitale di famiglia
    { from: '/moduli/modulo-08b-scuola-famiglia/patto-digitale-famiglia-regole-condivise/', to: '/moduli/modulo-08-scuola-famiglia/come-creare-un-patto-digitale-famiglia/' },
    // PEC
    { from: '/modelli/pec/', to: '/moduli/modulo-11-documenti-identita-avanzata/pec-posta-elettronica-certificata-quando-serve/' },
    { from: '/tips/pec-quando-serve-davvero/', to: '/moduli/modulo-11-documenti-identita-avanzata/pec-posta-elettronica-certificata-quando-serve/' },
    // pensione di vecchiaia
    { from: '/novita/pensione-vecchiaia-2026/', to: '/moduli/modulo-27-pensioni-previdenza/pensione-vecchiaia-e-anticipata-differenze/' },
    // pensioni 2027
    { from: '/novita/inps-perequazione-pensioni-conferma-gennaio-2027/', to: '/pensioni-2027/' },
    // permesso di soggiorno
    { from: '/modelli/permesso-soggiorno/', to: '/moduli/modulo-17-immigrazione/kit-postale-permesso-soggiorno/' },
    // PIN e PUK della CIE
    { from: '/tips/recupero-puk-cie/', to: '/moduli/modulo-09-documenti-identita/recuperare-pin-puk-cie/' },
    { from: '/moduli/modulo-11-documenti-identita-avanzata/recupero-pin-puk-cie-smarriti/', to: '/moduli/modulo-09-documenti-identita/recuperare-pin-puk-cie/' },
    { from: '/tips/copia-sicura-pin-puk-cie/', to: '/moduli/modulo-09-documenti-identita/recuperare-pin-puk-cie/' },
    // prestazione universale per anziani
    { from: '/novita/prestazione-universale-anziani-non-autosufficienti-fondo-sanitario-2026-2027/', to: '/novita/prestazione-universale-card-anziani-decreto-inps-salute-2026-2027/' },
    // quishing (finti QR code)
    { from: '/novita/allerta-quishing-qr-code-truffa-multe-parcometri-2026/', to: '/moduli/modulo-03-truffe-phishing/quishing-qr-code-truffe-parcometri-multe/' },
    { from: '/tips/difesa-truffe-qr-code-quishing/', to: '/moduli/modulo-03-truffe-phishing/quishing-qr-code-truffe-parcometri-multe/' },
    { from: '/tips/difesa-truffe-quishing-qr-code/', to: '/moduli/modulo-03-truffe-phishing/quishing-qr-code-truffe-parcometri-multe/' },
    // rateizzazione delle cartelle
    { from: '/modelli/rateizzazione-ader/', to: '/moduli/modulo-28-cartelle-riscossione/come-rateizzare-cartelle-agenzia-entrate-riscossione/' },
    { from: '/guide/rateizzazione-cartelle/', to: '/moduli/modulo-28-cartelle-riscossione/come-rateizzare-cartelle-agenzia-entrate-riscossione/' },
    { from: '/novita/rateizzazione-cartelle-2026/', to: '/moduli/modulo-28-cartelle-riscossione/come-rateizzare-cartelle-agenzia-entrate-riscossione/' },
    { from: '/novita/riforma-riscossione-rate-cartelle-esattoriali-ader-novita-2026-2027/', to: '/moduli/modulo-28-cartelle-riscossione/come-rateizzare-cartelle-agenzia-entrate-riscossione/' },
    // recupero credenziali SPID
    { from: '/moduli/modulo-09-documenti-identita/come-recuperare-credenziali-spid/', to: '/moduli/modulo-11-documenti-identita-avanzata/recupero-credenziali-spid/' },
    // richiesta della CIE
    { from: '/modelli/cie/', to: '/moduli/cie-richiesta/richiesta-rinnovo-cie/' },
    // richiesta SPID
    { from: '/modelli/spid/', to: '/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid/' },
    // riscaldamento (guida)
    { from: '/tips/riscaldamento-zona-d-orari-termostato/', to: '/moduli/modulo-13-casa-residenza/accensione-riscaldamento-condominio-zone-climatiche/' },
    // riscaldamento (novità)
    { from: '/novita/riscaldamento-zona-d-accensione-8-novembre-2026/', to: '/novita/comuni-accensione-riscaldamento-ottobre-2026/' },
    // rottamazione-quater
    { from: '/novita/rottamazione-quater-scadenza-sesta-rata-novembre-2026/', to: '/moduli/modulo-28-cartelle-riscossione/rottamazione-quater-sesta-rata-tolleranza-versamenti/' },
    { from: '/novita/rottamazione-quater-sesta-rata-30-novembre-2026-e-stralcio-tributi-locali/', to: '/moduli/modulo-28-cartelle-riscossione/rottamazione-quater-sesta-rata-tolleranza-versamenti/' },
    { from: '/novita/scadenza-30-novembre-2026-rottamazione-quinquies-quater-riammessi-ader/', to: '/moduli/modulo-28-cartelle-riscossione/rottamazione-quater-sesta-rata-tolleranza-versamenti/' },
    { from: '/novita/scadenze-30-novembre-e-rottamazione-enti-locali-15-dicembre-2026/', to: '/moduli/modulo-28-cartelle-riscossione/rottamazione-quater-sesta-rata-tolleranza-versamenti/' },
    { from: '/tips/rottamazione-quater-recupero-bollettini-tolleranza/', to: '/moduli/modulo-28-cartelle-riscossione/rottamazione-quater-sesta-rata-tolleranza-versamenti/' },
    // rottamazione-quinquies
    { from: '/novita/rottamazione-quinquies-2026/', to: '/moduli/modulo-28-cartelle-riscossione/rottamazione-quinquies-2026-orientamento/' },
    // scadenze
    { from: '/novita/calendario-civico-dicembre-2026-pensioni-adi-imu-rottamazioni/', to: '/scadenze/' },
    { from: '/scadenze/2027/', to: '/scadenze/' },
    // scelta del medico di base
    { from: '/modelli/fse-scelta-medico/', to: '/moduli/modulo-20-sanita-territoriale/scelta-e-revoca-medico-di-base/' },
    // secondo acconto delle imposte
    { from: '/novita/rettifica-secondo-acconto-2026-nessun-rinvio-gennaio-ravvedimento/', to: '/moduli/modulo-25-fisco-cittadini/secondo-acconto-imposte-f24-novembre/' },
    { from: '/novita/scadenze-fiscali-secondo-acconto-imposte-30-novembre-2026-guida-f24/', to: '/moduli/modulo-25-fisco-cittadini/secondo-acconto-imposte-f24-novembre/' },
    { from: '/novita/secondo-acconto-imposte-novembre-2026-istruzioni-ravvedimento-cpb-agenzia-entrate/', to: '/moduli/modulo-25-fisco-cittadini/secondo-acconto-imposte-f24-novembre/' },
    { from: '/novita/secondo-acconto-imposte-novembre-2026/', to: '/moduli/modulo-25-fisco-cittadini/secondo-acconto-imposte-f24-novembre/' },
    { from: '/tips/secondo-acconto-f24-imposte-dilazione/', to: '/moduli/modulo-25-fisco-cittadini/secondo-acconto-imposte-f24-novembre/' },
    // sessioni attive degli account
    { from: '/tips/sessioni-attive-google-meta/', to: '/moduli/modulo-15-sicurezza-avanzata/pulizia-sessioni-google-apple-meta/' },
    // somma non imponibile su NASpI e CIG
    { from: '/novita/inps-messaggio-3649-arretrati-naspi-cassa-integrazione-novembre-2026/', to: '/moduli/modulo-10-lavoro-disoccupazione/somma-non-imponibile-naspi-cig-rinuncia/' },
    { from: '/novita/inps-somma-non-imponibile-naspi-cig-rinuncia-pagamento-dicembre-2026/', to: '/moduli/modulo-10-lavoro-disoccupazione/somma-non-imponibile-naspi-cig-rinuncia/' },
    // stato di una domanda INPS
    { from: '/tips/stato-domanda-inps/', to: '/moduli/modulo-23-bonus-isee/come-controllare-stato-domanda-inps/' },
    // truffe del momento
    { from: '/novita/falso-ssn-malware-streamrat-xworm-2026/', to: '/moduli/modulo-03-truffe-phishing/difendersi-da-file-apk-falsa-app-io-e-false-pec-fiscali/' },
    { from: '/novita/phishing-bollo-auto-aci-2026/', to: '/moduli/modulo-03-truffe-phishing/riconoscere-phishing-basi/' },
    { from: '/novita/whatsapp-furto-account-falsi-concorsi-2026/', to: '/moduli/modulo-01-primo-soccorso/cosa-fare-se-hai-dato-codici-otp/' },
    { from: '/novita/allerta-phishing-falso-fisco-pacchi-black-friday-novembre-2026/', to: '/moduli/modulo-14-soldi-banche-truffe/come-riconoscere-finto-corriere-smishing/' },
    { from: '/novita/falsa-convocazione-polizia-postale-europol-72-ore-email-dicembre-2026/', to: '/moduli/categoria/truffe/' },
    { from: '/novita/falsa-pec-bancoposta-bonifico-in-attesa-di-conferma-phishing-dicembre-2026/', to: '/moduli/modulo-03-truffe-phishing/difendersi-da-file-apk-falsa-app-io-e-false-pec-fiscali/' },
    { from: '/novita/false-multe-pagopa-send-sms-finte-app-banca-dicembre-2026/', to: '/moduli/modulo-03-truffe-phishing/phishing-pagopa-riconoscere-avvisi-falsi/' },
    { from: '/novita/false-pec-procura-roma-polizia-postale-richiesta-documenti-hotel-immobiliari/', to: '/moduli/modulo-03-truffe-phishing/difendersi-da-file-apk-falsa-app-io-e-false-pec-fiscali/' },
    { from: '/novita/falsi-premi-calendari-avvento-coop-conad-sanzioni-tributarie-zip-dicembre-2026/', to: '/moduli/categoria/truffe/' },
    { from: '/novita/falsi-sms-nexi-carta-bloccata-truffe-acquisti-natale-2026/', to: '/moduli/modulo-14-soldi-banche-truffe/come-capire-se-una-chiamata-della-banca-e-falsa/' },
    { from: '/novita/falso-badge-blu-meta-violazione-copyright-phishing-pagine-dicembre-2026/', to: '/moduli/categoria/truffe/' },
    { from: '/novita/polizia-postale-allerta-smishing-falsi-sms-inps-agenzia-entrate-2026/', to: '/moduli/modulo-03-truffe-phishing/riconoscere-phishing-basi/' },
    { from: '/novita/polizia-postale-allerta-smishing-falso-blocco-spid-conto-bancario-novembre-2026/', to: '/moduli/phishing-bancario/riconoscere-phishing-bancario/' },
    // vaccinazione d'autunno
    { from: '/tips/prenotazione-vaccinazione-autunno-fse/', to: '/moduli/modulo-20-sanita-territoriale/vaccinazione-autunno-fse-prenotazione/' },
    { from: '/novita/campagna-vaccinale-autunno-2026-fse-prenotazioni/', to: '/moduli/modulo-20-sanita-territoriale/vaccinazione-autunno-fse-prenotazione/' },
    { from: '/novita/campagna-vaccinazione-influenza-2026-2027-ministero-salute-categorie-gratuite/', to: '/moduli/modulo-20-sanita-territoriale/vaccinazione-autunno-fse-prenotazione/' },
    // verifica in due passaggi (2FA)
    { from: '/tips/attivare-2fa-subito/', to: '/moduli/modulo-15-sicurezza-avanzata/guida-autenticazione-due-fattori-2fa/' },
    // visura camerale
    { from: '/modelli/visura-camerale/', to: '/moduli/modulo-37-impresa-camerale/come-ottenere-la-visura-camerale/' },
    // visura catastale
    { from: '/modelli/visura-catastale/', to: '/moduli/modulo-30-catasto-imu-successioni/come-richiedere-visura-catastale-online/' },
    // voltura catastale
    { from: '/novita/voltura-catastale-web-2026/', to: '/moduli/modulo-30-catasto-imu-successioni/voltura-catastale-web-dal-2026/' },
    // voltura luce e gas
    { from: '/modelli/volture-utenze/', to: '/moduli/modulo-13-casa-residenza/come-fare-voltura-luce-gas/' },
    { from: '/tips/voltura-subentro-canali-ufficiali/', to: '/moduli/modulo-13-casa-residenza/come-fare-voltura-luce-gas/' },
    // Le stesse pagine nella versione inglese.
    { from: '/en/templates/violence-support-1522/', to: '/en/guides/cyberstalking-and-doxxing/1522-helpline-centres-reddito-di-liberta/' },
    { from: '/en/news/1522-anti-violence-network-full-guide/', to: '/en/guides/cyberstalking-and-doxxing/1522-helpline-centres-reddito-di-liberta/' },
    { from: '/en/tips/contact-1522-anonymous-chat/', to: '/en/guides/cyberstalking-and-doxxing/1522-helpline-centres-reddito-di-liberta/' },
    { from: '/en/templates/precompiled-730/', to: '/en/guides/taxes-and-citizens/precompiled-730-tax-return-calendar/' },
    { from: '/en/news/pre-filled-730-return-2026-calendar/', to: '/en/guides/taxes-and-citizens/precompiled-730-tax-return-calendar/' },
    { from: '/en/news/ape-sociale-2026-extension-inps-deadlines/', to: '/en/guides/pensions-and-social-security/ape-sociale-eligibility-check/' },
    { from: '/en/templates/ape-sociale/', to: '/en/guides/pensions-and-social-security/ape-sociale-eligibility-check/' },
    { from: '/en/news/ape-sociale-contribution-only-workers/', to: '/en/guides/pensions-and-social-security/ape-sociale-eligibility-check/' },
    { from: '/en/tips/remove-connected-apps/', to: '/en/guides/advanced-digital-security/connected-apps-audit/' },
    { from: '/en/templates/opening-partita-iva/', to: '/en/guides/self-employment-and-vat/how-to-open-partita-iva/' },
    { from: '/en/news/open-partita-iva-online-artists-professionals/', to: '/en/guides/self-employment-and-vat/how-to-open-partita-iva/' },
    { from: '/en/news/vat-number-professionals-revenue-agency-online-service-aa9-12/', to: '/en/guides/self-employment-and-vat/how-to-open-partita-iva/' },
    { from: '/en/guides/self-employment-and-vat/comunicazione-unica-business-registration/', to: '/en/guides/sole-traders-and-chamber-of-commerce/opening-a-sole-trader/' },
    { from: '/en/news/assegno-di-inclusione-renewal-2026/', to: '/en/templates/assegno-inclusione/' },
    { from: '/en/news/assegno-unico-2026-isee-by-30-june/', to: '/en/templates/assegno-unico/' },
    { from: '/en/tips/backup-3-2-1/', to: '/en/guides/advanced-digital-security/backup-3-2-1-rule/' },
    { from: '/en/news/2027-budget-mid-november-families-work-businesses/', to: '/en/benefits-guide/' },
    { from: '/en/news/nursery-bonus-2026-multi-year-application/', to: '/en/guides/benefits-and-isee/nursery-fee-bonus-asilo-nido/' },
    { from: '/en/news/bonus-mamme-inps-applications-open-2026/', to: '/en/guides/family-leave-living-wills-and-separation/new-working-mothers-bonus/' },
    { from: '/en/news/bonus-natale-100-euros-archive-2024-measure/', to: '/en/templates/christmas-bonus-allowance/' },
    { from: '/en/tips/christmas-bonus-self-certification/', to: '/en/templates/christmas-bonus-allowance/' },
    { from: '/en/templates/social-utility-bonuses/', to: '/en/guides/housing-and-residence/social-utility-bonuses/' },
    { from: '/en/news/social-bonuses-isee-threshold-2026/', to: '/en/guides/housing-and-residence/social-utility-bonuses/' },
    { from: '/en/guides/benefits-and-isee/social-electricity-gas-and-water-bonuses/', to: '/en/guides/housing-and-residence/social-utility-bonuses/' },
    { from: '/en/news/district-heating-bonus-gradual-protection-service/', to: '/en/guides/housing-and-residence/social-utility-bonuses/' },
    { from: '/en/guides/understanding-your-payslip/core-payslip-lines/', to: '/en/guides/work-and-unemployment/how-to-read-an-italian-payslip/' },
    { from: '/en/guides/understanding-your-payslip/', to: '/en/guides/work-and-unemployment/how-to-read-an-italian-payslip/' },
    { from: '/en/guides/workers-rights/how-to-read-a-basic-payslip/', to: '/en/guides/work-and-unemployment/how-to-read-an-italian-payslip/' },
    { from: '/en/tips/read-payslip-basics/', to: '/en/guides/work-and-unemployment/how-to-read-an-italian-payslip/' },
    { from: '/en/templates/change-of-residence/', to: '/en/guides/identity-documents/online-change-of-residence-anpr/' },
    { from: '/en/tips/anpr-change-of-residence/', to: '/en/guides/identity-documents/online-change-of-residence-anpr/' },
    { from: '/en/guides/identity-documents-advanced/online-change-of-residence/', to: '/en/guides/identity-documents/online-change-of-residence-anpr/' },
    { from: '/en/guides/change-of-residence/', to: '/en/guides/identity-documents/online-change-of-residence-anpr/' },
    { from: '/en/guides/change-of-residence/how-to-change-residence/', to: '/en/guides/identity-documents/online-change-of-residence-anpr/' },
    { from: '/en/templates/switching-energy-supplier/', to: '/en/guides/consumer-rights/switching-energy-supplier/' },
    { from: '/en/news/electricity-maggior-tutela-third-quarter-2026/', to: '/en/guides/consumer-rights/switching-energy-supplier/' },
    { from: '/en/news/carta-dedicata-a-te-2026-500-euros-food/', to: '/en/templates/carta-dedicata-a-te/' },
    { from: '/en/news/carta-dedicata-a-te-first-purchase-16-december/', to: '/en/templates/carta-dedicata-a-te/' },
    { from: '/en/news/carta-dedicata-a-te-first-purchase-deadline-december-2026/', to: '/en/templates/carta-dedicata-a-te/' },
    { from: '/en/tips/check-carta-dedicata/', to: '/en/templates/carta-dedicata-a-te/' },
    { from: '/en/templates/disability-card/', to: '/en/guides/disability-and-law-104/european-disability-card/' },
    { from: '/en/guides/tax-bills-and-collections/unrecognised-ader-tax-debt/', to: '/en/guides/tax-bills-and-collections/debt-cancellation-sgravio-autotutela/' },
    { from: '/en/news/inps-message-3923-december-pensions-thirteenth-month-adi/', to: '/en/guides/pensions-and-social-security/december-pension-payslip-bonus/' },
    { from: '/en/news/december-2026-pensions-thirteenth-month-bonus/', to: '/en/guides/pensions-and-social-security/december-pension-payslip-bonus/' },
    { from: '/en/tips/anpr-certificates-online/', to: '/en/guides/identity-documents-advanced/online-registry-certificates/' },
    { from: '/en/templates/certificazione-unica-cu/', to: '/en/guides/taxes-and-citizens/certificazione-unica-cu-where-to-find-it/' },
    { from: '/en/templates/citizenship/', to: '/en/guides/immigration-and-permits/italian-citizenship-overview/' },
    { from: '/en/news/highway-code-reform-proposals-fines-licence-it-wallet-minicars-2026/', to: '/en/news/highway-code-2026-phones-scooters-new-drivers/' },
    { from: '/en/guides/immigration-and-permits/tax-code-for-foreign-nationals/', to: '/en/guides/identity-documents-advanced/tax-code-for-foreign-citizens/' },
    { from: '/en/news/concordato-preventivo-biennale-2-november-2026-deadline/', to: '/en/guides/self-employment-and-vat/two-year-tax-settlement-cpb/' },
    { from: '/en/news/concordato-preventivo-biennale-tax-codes-special-settlement-2026/', to: '/en/guides/self-employment-and-vat/two-year-tax-settlement-cpb/' },
    { from: '/en/templates/inpa-competition/', to: '/en/guides/public-sector-competitions/apply-on-inpa/' },
    { from: '/en/templates/parental-leave/', to: '/en/guides/family-leave-living-wills-and-separation/parental-leave-inps/' },
    { from: '/en/news/parental-leave-inps-page-2026/', to: '/en/guides/family-leave-living-wills-and-separation/parental-leave-inps/' },
    { from: '/en/tips/dispute-energy-bills-arera/', to: '/en/guides/consumer-rights/disputed-energy-bills/' },
    { from: '/en/news/tax-checks-bank-accounts-court-of-cassation/', to: '/en/guides/taxes-and-citizens/bank-account-tax-audits-safeguards/' },
    { from: '/en/tips/data-breach-checker/', to: '/en/guides/advanced-digital-security/data-breach-check/' },
    { from: '/en/guides/privacy-and-security-checkup/data-breach-response/', to: '/en/guides/advanced-digital-security/data-breach-check/' },
    { from: '/en/templates/inps-digital-delegation/', to: '/en/guides/disability-and-law-104/inps-delegations-for-caregivers/' },
    { from: '/en/templates/inheritance-declaration/', to: '/en/guides/property-cadastre-imu-and-inheritance/electronic-inheritance-declaration/' },
    { from: '/en/news/inheritance-declaration-12-months-online/', to: '/en/guides/property-cadastre-imu-and-inheritance/electronic-inheritance-declaration/' },
    { from: '/en/templates/did-cpi/', to: '/en/guides/work-and-unemployment/online-availability-declaration-did/' },
    { from: '/en/templates/online-resignation/', to: '/en/guides/work-and-unemployment/submit-online-resignation/' },
    { from: '/en/templates/bank-fraud-chargeback/', to: '/en/guides/money-banking-and-scams/dispute-an-unauthorised-bank-transaction/' },
    { from: '/en/guides/benefits-and-isee/documents-needed-for-isee/', to: '/en/guides/housing-and-residence/isee-required-documents/' },
    { from: '/en/tips/documents-before-caf-isee/', to: '/en/guides/housing-and-residence/isee-required-documents/' },
    { from: '/en/tips/prepare-isee-documents-early/', to: '/en/guides/housing-and-residence/isee-required-documents/' },
    { from: '/en/templates/civil-disability-caregiver/', to: '/en/guides/disability-and-law-104/civil-disability-application/' },
    { from: '/en/news/disability-reform-basic-assessment-60-provinces/', to: '/en/guides/disability-and-law-104/civil-disability-application/' },
    { from: '/en/guides/older-adults-and-caregivers/civil-disability-claim/', to: '/en/guides/disability-and-law-104/civil-disability-application/' },
    { from: '/en/news/civil-disability-link-certificate-by-31-december-2026/', to: '/en/guides/disability-and-law-104/civil-disability-application/' },
    { from: '/en/news/naspi-2026-requirements-advance-payment/', to: '/en/guides/work-and-unemployment/how-to-apply-for-naspi/' },
    { from: '/en/templates/tv-licence-exemption-declaration/', to: '/en/guides/taxes-and-citizens/canone-tv-licence-exemption/' },
    { from: '/en/news/rai-tv-licence-2027-exemption-31-january/', to: '/en/guides/taxes-and-citizens/canone-tv-licence-exemption/' },
    { from: '/en/tips/cancel-rai-tv-fee-without-tv/', to: '/en/guides/taxes-and-citizens/canone-tv-licence-exemption/' },
    { from: '/en/templates/inps-contribution-statement/', to: '/en/guides/pensions-and-social-security/check-inps-contribution-record/' },
    { from: '/en/news/black-friday-fake-certified-emails-irap-refunds-scam-alert/', to: '/en/guides/scams-and-phishing/fake-io-app-apk-and-fake-tax-pec-emails/' },
    { from: '/en/news/mirax-android-banking-trojan-fake-io-app-update/', to: '/en/guides/scams-and-phishing/fake-io-app-apk-and-fake-tax-pec-emails/' },
    { from: '/en/news/mintsloader-pec-fake-payment-reminders-2026/', to: '/en/guides/scams-and-phishing/fake-io-app-apk-and-fake-tax-pec-emails/' },
    { from: '/en/tips/fake-invoice-pec-malware/', to: '/en/guides/scams-and-phishing/fake-io-app-apk-and-fake-tax-pec-emails/' },
    { from: '/en/news/clickfix-fake-captcha-infocamere-phishing/', to: '/en/guides/scams-and-phishing/fake-cie-login-clickfix-and-infocamere-phishing/' },
    { from: '/en/news/fake-cie-login-irpef-refund-phishing/', to: '/en/guides/scams-and-phishing/fake-cie-login-clickfix-and-infocamere-phishing/' },
    { from: '/en/tips/cie-phishing-clickfix/', to: '/en/guides/scams-and-phishing/fake-cie-login-clickfix-and-infocamere-phishing/' },
    { from: '/en/news/electronic-invoicing-2027-specifications-rf21/', to: '/en/guides/self-employment-and-vat/electronic-invoicing-specifications-v1-10-rf21/' },
    { from: '/en/templates/imu-balance-f24-calculation/', to: '/en/guides/property-cadastre-imu-and-inheritance/imu-property-tax-overview/' },
    { from: '/en/news/imu-balance-16-december-2026-calculation-f24/', to: '/en/guides/property-cadastre-imu-and-inheritance/imu-property-tax-overview/' },
    { from: '/en/tips/imu-balance-f24-calculation/', to: '/en/guides/property-cadastre-imu-and-inheritance/imu-property-tax-overview/' },
    { from: '/en/news/school-enrolment-2026-2027-unica/', to: '/en/guides/school-and-digital-family/online-school-enrolment/' },
    { from: '/en/news/school-enrolment-unica-platform-guide/', to: '/en/guides/school-and-digital-family/online-school-enrolment/' },
    { from: '/en/news/aire-law-11-2026-registration-abroad/', to: '/en/guides/aire-and-italians-abroad/aire-registration/' },
    { from: '/en/templates/aire-registration/', to: '/en/guides/aire-and-italians-abroad/aire-registration/' },
    { from: '/en/news/cie-aire-any-comune-paper-cards-ended/', to: '/en/guides/aire-and-italians-abroad/aire-registration/' },
    { from: '/en/news/isee-renewal-2027-documents-average-balances/', to: '/en/isee-guide/' },
    { from: '/en/guides/benefits-and-isee/university-isee-how-it-works/', to: '/en/guides/university-and-students/university-isee/' },
    { from: '/en/templates/isee-dsu-mini/', to: '/en/guides/benefits-and-isee/what-is-isee-and-when-you-need-it/' },
    { from: '/en/news/isee-dsu-2026-new-forms-family-benefits/', to: '/en/guides/benefits-and-isee/what-is-isee-and-when-you-need-it/' },
    { from: '/en/tips/it-wallet-digital-licence/', to: '/en/guides/identity-documents-advanced/it-wallet-digital-documents-app-io/' },
    { from: '/en/templates/it-wallet/', to: '/en/guides/identity-documents-advanced/it-wallet-digital-documents-app-io/' },
    { from: '/en/guides/identity-documents/how-to-use-it-wallet-app-io/', to: '/en/guides/identity-documents-advanced/it-wallet-digital-documents-app-io/' },
    { from: '/en/tips/it-wallet-documents-activation/', to: '/en/guides/identity-documents-advanced/it-wallet-digital-documents-app-io/' },
    { from: '/en/tips/it-wallet-activation/', to: '/en/guides/identity-documents-advanced/it-wallet-digital-documents-app-io/' },
    { from: '/en/news/it-wallet-october-2026-national-trial-extension/', to: '/en/news/it-wallet-io-app-implementing-decrees-2026/' },
    { from: '/en/news/it-wallet-november-2026-pilot-one-million-users/', to: '/en/news/it-wallet-io-app-implementing-decrees-2026/' },
    { from: '/en/guides/work-and-unemployment/undeclared-work-rights-and-risks/', to: '/en/guides/workers-rights/undeclared-work-guidance/' },
    { from: '/en/guides/older-adults-and-caregivers/law-104-permits/', to: '/en/guides/disability-and-law-104/law-104-permits-and-protections/' },
    { from: '/en/guides/work-and-unemployment/sick-leave-and-electronic-certificate/', to: '/en/guides/workers-rights/sick-leave-and-medical-certificate/' },
    { from: '/en/templates/naspi-com/', to: '/en/guides/work-and-unemployment/report-changes-naspi-com/' },
    { from: '/en/news/inps-send-digital-notices-pension-transfers/', to: '/en/guides/pensions-and-social-security/inps-send-notices-and-fund-aggregations/' },
    { from: '/en/templates/ader-tax-bills/', to: '/en/guides/tax-bills-and-collections/pay-ader-tax-bill/' },
    { from: '/en/templates/pagopa/', to: '/en/guides/identity-documents/how-to-pay-pagopa-notice/' },
    { from: '/en/templates/passport/', to: '/en/guides/identity-documents-advanced/request-renew-passport/' },
    { from: '/en/tips/use-passkeys/', to: '/en/guides/account-security/how-to-use-passkeys/' },
    { from: '/en/tips/use-password-manager/', to: '/en/guides/advanced-digital-security/password-manager/' },
    { from: '/en/news/construction-points-licence-inl-portal/', to: '/en/templates/construction-site-credit-licence/' },
    { from: '/en/tips/manage-licence-credits/', to: '/en/templates/construction-site-credit-licence/' },
    { from: '/en/news/construction-points-licence-inspections-november-2026/', to: '/en/templates/construction-site-credit-licence/' },
    { from: '/en/tips/construction-licence-credits-request/', to: '/en/templates/construction-site-credit-licence/' },
    { from: '/en/templates/legal-aid/', to: '/en/guides/civil-justice-for-citizens/legal-aid/' },
    { from: '/en/guides/school-and-family-deep-dive/family-digital-agreement/', to: '/en/guides/school-and-digital-family/family-digital-pact/' },
    { from: '/en/templates/pec/', to: '/en/guides/identity-documents-advanced/pec-certified-email-guide/' },
    { from: '/en/tips/when-pec-is-really-needed/', to: '/en/guides/identity-documents-advanced/pec-certified-email-guide/' },
    { from: '/en/news/old-age-pension-2026-67-years-20-contributions/', to: '/en/guides/pensions-and-social-security/old-age-vs-early-retirement-pension/' },
    { from: '/en/news/pension-revaluation-confirmed-january-2027/', to: '/en/pensions-guide/' },
    { from: '/en/templates/residence-permit/', to: '/en/guides/immigration-and-permits/postal-kit-residence-permit/' },
    { from: '/en/tips/cie-puk-recovery/', to: '/en/guides/identity-documents/recover-cie-pin-puk/' },
    { from: '/en/guides/identity-documents-advanced/lost-cie-pin-puk/', to: '/en/guides/identity-documents/recover-cie-pin-puk/' },
    { from: '/en/tips/safe-copy-cie-pin-puk/', to: '/en/guides/identity-documents/recover-cie-pin-puk/' },
    { from: '/en/news/universal-benefit-older-people-non-self-sufficient/', to: '/en/news/prestazione-universale-older-people-care-allowance-inps-2026-2027/' },
    { from: '/en/news/quishing-fake-qr-codes-parking-meters-fines/', to: '/en/guides/scams-and-phishing/quishing-fake-qr-codes-parking-and-fines/' },
    { from: '/en/tips/quishing-qr-code-scams/', to: '/en/guides/scams-and-phishing/quishing-fake-qr-codes-parking-and-fines/' },
    { from: '/en/tips/quishing-qr-code-defence/', to: '/en/guides/scams-and-phishing/quishing-fake-qr-codes-parking-and-fines/' },
    { from: '/en/templates/ader-tax-bill-instalments/', to: '/en/guides/tax-bills-and-collections/split-ader-tax-bill-instalments/' },
    { from: '/en/tax-guides/tax-bill-instalments/', to: '/en/guides/tax-bills-and-collections/split-ader-tax-bill-instalments/' },
    { from: '/en/news/tax-debt-instalment-plans-2026/', to: '/en/guides/tax-bills-and-collections/split-ader-tax-bill-instalments/' },
    { from: '/en/news/tax-collection-reform-instalments-84-96/', to: '/en/guides/tax-bills-and-collections/split-ader-tax-bill-instalments/' },
    { from: '/en/guides/identity-documents/recover-spid-credentials/', to: '/en/guides/identity-documents-advanced/recover-spid-credentials/' },
    { from: '/en/templates/cie/', to: '/en/guides/electronic-id-card-cie/request-renew-cie/' },
    { from: '/en/templates/spid/', to: '/en/guides/identity-documents/how-to-get-spid/' },
    { from: '/en/tips/heating-zones-and-thermostat/', to: '/en/guides/housing-and-residence/condominium-heating-climate-zones/' },
    { from: '/en/news/heating-zone-d-from-1-november-2026/', to: '/en/news/municipal-heating-rules-zone-e-october-2026/' },
    { from: '/en/news/rottamazione-quater-instalment-november-2026-payment-until-7-december/', to: '/en/guides/tax-bills-and-collections/rottamazione-november-deadlines-grace-days/' },
    { from: '/en/news/rottamazione-quater-30-november-2026-local-tax-settlements/', to: '/en/guides/tax-bills-and-collections/rottamazione-november-deadlines-grace-days/' },
    { from: '/en/news/tax-debts-30-november-2026-rottamazione-instalments-tolerance-rules/', to: '/en/guides/tax-bills-and-collections/rottamazione-november-deadlines-grace-days/' },
    { from: '/en/news/tax-deadlines-30-november-local-authority-rottamazione-15-december-2026/', to: '/en/guides/tax-bills-and-collections/rottamazione-november-deadlines-grace-days/' },
    { from: '/en/tips/rottamazione-recover-receipts/', to: '/en/guides/tax-bills-and-collections/rottamazione-november-deadlines-grace-days/' },
    { from: '/en/news/rottamazione-quinquies-2026-calendar/', to: '/en/guides/tax-bills-and-collections/rottamazione-quinquies-guide/' },
    { from: '/en/news/civic-calendar-december-2026/', to: '/en/deadlines/' },
    { from: '/en/deadlines/annual-calendar/', to: '/en/deadlines/' },
    { from: '/en/templates/fse-family-doctor/', to: '/en/guides/healthcare-and-ssn/choosing-or-changing-your-gp/' },
    { from: '/en/news/correction-second-tax-advance-2026-no-january-deferral/', to: '/en/guides/taxes-and-citizens/second-tax-instalment-f24/' },
    { from: '/en/news/november-2026-tax-deadline-second-payment-on-account-f24-guide/', to: '/en/guides/taxes-and-citizens/second-tax-instalment-f24/' },
    { from: '/en/news/second-payment-on-account-november-2026-f24-cpb-instructions/', to: '/en/guides/taxes-and-citizens/second-tax-instalment-f24/' },
    { from: '/en/news/second-payment-on-account-2026-irpef-cedolare-secca-single-payment/', to: '/en/guides/taxes-and-citizens/second-tax-instalment-f24/' },
    { from: '/en/tips/second-tax-instalment-f24/', to: '/en/guides/taxes-and-citizens/second-tax-instalment-f24/' },
    { from: '/en/tips/active-sessions-google-meta/', to: '/en/guides/advanced-digital-security/session-cleanup-google-apple-meta/' },
    { from: '/en/news/inps-message-3649-naspi-cig-arrears-november-2026/', to: '/en/guides/work-and-unemployment/tax-free-allowance-naspi-cig-opt-out/' },
    { from: '/en/news/non-taxable-sum-naspi-cig-december-payment-opt-out/', to: '/en/guides/work-and-unemployment/tax-free-allowance-naspi-cig-opt-out/' },
    { from: '/en/tips/inps-application-status/', to: '/en/guides/benefits-and-isee/check-inps-benefit-claim-status/' },
    { from: '/en/news/fake-national-health-service-site-streamrat-xworm-2026/', to: '/en/guides/scams-and-phishing/fake-io-app-apk-and-fake-tax-pec-emails/' },
    { from: '/en/news/car-tax-phishing-fake-aci-portals-2026/', to: '/en/guides/scams-and-phishing/how-to-spot-phishing/' },
    { from: '/en/news/whatsapp-account-theft-fake-contests/', to: '/en/guides/digital-first-aid/shared-otp-codes-what-to-do/' },
    { from: '/en/news/phishing-alert-fake-tax-notices-parcels-november-2026/', to: '/en/guides/money-banking-and-scams/spot-a-fake-courier-message/' },
    { from: '/en/news/fake-summons-polizia-postale-europol-72-hours/', to: '/en/guides/category/scams/' },
    { from: '/en/news/fake-bancoposta-pec-transfer-awaiting-confirmation/', to: '/en/guides/scams-and-phishing/fake-io-app-apk-and-fake-tax-pec-emails/' },
    { from: '/en/news/fake-pagopa-send-fines-bank-apps-december-2026/', to: '/en/guides/scams-and-phishing/how-to-spot-fake-pagopa-notices/' },
    { from: '/en/news/fake-pec-rome-prosecutor-hotels-estate-agents/', to: '/en/guides/scams-and-phishing/fake-io-app-apk-and-fake-tax-pec-emails/' },
    { from: '/en/news/fake-advent-calendars-coop-conad-tax-penalty-zip/', to: '/en/guides/category/scams/' },
    { from: '/en/news/fake-nexi-sms-blocked-card-christmas/', to: '/en/guides/money-banking-and-scams/spot-a-fake-bank-call/' },
    { from: '/en/news/fake-meta-blue-badge-copyright-phishing/', to: '/en/guides/category/scams/' },
    { from: '/en/news/polizia-postale-smishing-alert-fake-inps-revenue-agency-texts-2026/', to: '/en/guides/scams-and-phishing/how-to-spot-phishing/' },
    { from: '/en/news/fake-spid-deactivation-blocked-transfer-sms/', to: '/en/guides/bank-phishing-defence/recognise-bank-phishing/' },
    { from: '/en/tips/book-autumn-vaccination/', to: '/en/guides/healthcare-and-ssn/autumn-flu-covid-vaccination/' },
    { from: '/en/news/autumn-2026-vaccination-campaign-bookings/', to: '/en/guides/healthcare-and-ssn/autumn-flu-covid-vaccination/' },
    { from: '/en/news/flu-vaccination-2026-2027-free-groups/', to: '/en/guides/healthcare-and-ssn/autumn-flu-covid-vaccination/' },
    { from: '/en/tips/turn-on-2fa-now/', to: '/en/guides/advanced-digital-security/two-factor-authentication-2fa/' },
    { from: '/en/templates/company-report/', to: '/en/guides/sole-traders-and-chamber-of-commerce/getting-a-company-report/' },
    { from: '/en/templates/visura-catastale/', to: '/en/guides/property-cadastre-imu-and-inheritance/visura-catastale-online/' },
    { from: '/en/news/online-cadastral-transfer-2026-voltura-web/', to: '/en/guides/property-cadastre-imu-and-inheritance/online-cadastral-transfer-voltura-web/' },
    { from: '/en/templates/utility-transfers/', to: '/en/guides/housing-and-residence/how-to-transfer-electricity-and-gas/' },
    { from: '/en/tips/utility-account-transfer-official/', to: '/en/guides/housing-and-residence/how-to-transfer-electricity-and-gas/' },
]
