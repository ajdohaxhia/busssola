/**
 * Titoli e descrizioni scritti a mano per i risultati di ricerca.
 *
 * Servono quando il titolo della pagina è troppo lungo per un risultato di Google oppure
 * non dice subito la risposta. Il titolo che si legge nella pagina (h1) non cambia.
 *
 * Regole: titolo entro 54 caratteri (il sito aggiunge « | Busssola»), descrizione entro 160,
 * nessuna promessa che la pagina non mantiene. Le pagine senza voce usano titolo e sommario
 * propri. `npm run validate:seo` controlla che nessun titolo esca tagliato.
 */
export type SearchSnippet = { title?: string; description?: string }

export const SEARCH_SNIPPETS: Readonly<Record<string, SearchSnippet>> = {
    // Guide
    '/moduli/modulo-03-truffe-phishing/phishing-pagopa-riconoscere-avvisi-falsi/': {
        title: 'Avviso pagoPA vero o falso: come riconoscerlo',
        description: 'Un avviso pagoPA vero ha un codice avviso di 18 cifre e un ente creditore riconoscibile. Come controllarlo prima di pagare e cosa fare se hai già pagato.',
    },
    '/moduli/modulo-04-sextortion-ricatti/perche-non-pagare-mai-ricatto-sextortion/': {
        title: 'Sextortion: perché non conviene pagare il ricatto',
    },
    '/moduli/modulo-06-stalking-doxxing/1522-centri-antiviolenza-reddito-liberta-tutele/': {
        title: '1522, centri antiviolenza e Reddito di Libertà',
        description: 'Il 1522 è gratuito e attivo 24 ore su 24, anche in chat. Come trovare un centro antiviolenza e chiedere Reddito di Libertà, congedo e avvocato gratis.',
    },
    '/moduli/modulo-08-scuola-famiglia/pagopa-scuola-pagamenti-elettronici/': {
        title: 'Pago In Rete: pagare gite, mensa e contributi a scuola',
    },
    '/moduli/modulo-09-documenti-identita/recuperare-pin-puk-cie/': {
        title: 'PIN e PUK della CIE persi: come recuperarli',
    },
    '/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr/': {
        title: 'Cambio di residenza online su ANPR: come si fa',
    },
    '/moduli/modulo-10-lavoro-disoccupazione/come-controllare-stato-naspi/': {
        title: 'Stato della domanda NASpI: dove vederlo e i tempi',
    },
    '/moduli/modulo-10-lavoro-disoccupazione/come-iscriversi-centro-impiego/': {
        title: 'Iscrizione al Centro per l’Impiego: DID e documenti',
    },
    '/moduli/modulo-10-lavoro-disoccupazione/come-fare-did-online/': {
        title: 'DID online: come farla e quando è confermata',
    },
    '/moduli/modulo-10-lavoro-disoccupazione/somma-non-imponibile-naspi-cig-rinuncia/': {
        title: 'Somma non imponibile su NASpI: quando rinunciare',
    },
    '/moduli/modulo-13-casa-residenza/accensione-riscaldamento-condominio-zone-climatiche/': {
        title: 'Accensione del riscaldamento: date, ore e zone',
    },
    '/moduli/modulo-17-immigrazione/kit-postale-permesso-soggiorno/': {
        title: 'Kit postale per il permesso di soggiorno: come si fa',
    },
    '/moduli/modulo-18-consumatori/garanzia-legale-2-anni/': {
        title: 'Garanzia legale di 2 anni: come farla valere',
    },
    '/moduli/modulo-20-sanita-territoriale/vaccinazione-autunno-fse-prenotazione/': {
        title: 'Vaccino antinfluenzale 2026: come prenotarlo',
        description: 'Chi ha diritto al vaccino antinfluenzale gratuito e come prenotarlo, anche con il richiamo Covid: medico, farmacia, ASL o Fascicolo Sanitario Elettronico.',
    },
    '/moduli/modulo-23-bonus-isee/come-controllare-stato-domanda-inps/': {
        title: 'Stato di una domanda INPS: come controllarlo online',
    },
    '/moduli/modulo-25-fisco-cittadini/controlli-fisco-conti-correnti-autorizzazione-diritti/': {
        title: 'Controlli del Fisco sul conto corrente: le regole',
        description: 'I dati del conto presi dal Fisco senza un’autorizzazione motivata non sono utilizzabili, se lo contesti nel primo ricorso. Che cosa dice la Cassazione.',
    },
    '/moduli/modulo-25-fisco-cittadini/secondo-acconto-imposte-f24-novembre/': {
        title: 'Secondo acconto 2026 non pagato: come rimediare',
    },
    '/moduli/modulo-26-poste-pagamenti/recupero-credenziali-posteid-spid/': {
        title: 'PosteID: recuperare password e codice dell’app',
    },
    '/moduli/modulo-27-pensioni-previdenza/cedolino-pensione-dicembre-tredicesima-bonus-154/': {
        title: 'Cedolino di dicembre: tredicesima e bonus 154,94 €',
        description: 'Perché la pensione di dicembre è più alta: tredicesima, stop alle addizionali IRPEF, quattordicesima e 154,94 euro. A chi spettano e dove controllare.',
    },
    '/moduli/modulo-28-cartelle-riscossione/rottamazione-quater-sesta-rata-tolleranza-versamenti/': {
        title: 'Rottamazione: rata saltata, tolleranza e prossime rate',
    },
    '/moduli/modulo-29-partita-iva-forfettario/concordato-preventivo-biennale-cpb-regole-scadenze/': {
        title: 'Concordato preventivo biennale 2026-2027: le regole',
    },
    '/moduli/modulo-29-partita-iva-forfettario/fatturazione-elettronica-2027-specifiche-1-10-codice-rf21/': {
        title: 'Fattura elettronica 2027: specifiche 1.10 e RF21',
    },
    '/moduli/modulo-34-aire-esteri/come-iscriversi-all-aire-su-fast-it/': {
        title: 'AIRE: come iscriversi online con Fast It',
    },
    '/moduli/cie-richiesta/richiesta-rinnovo-cie/': {
        title: 'Carta d’identità elettronica: richiesta e costo',
    },

    // Scuole
    '/scuole/genitori/': { title: 'Figli e smartphone: guida per genitori, età per età' },
    '/scuole/piani/phishing-e-truffe-online/': { title: 'Phishing e truffe online: piano di lezione' },
    '/scuole/piani/cyberbullismo/': { title: 'Cyberbullismo: piano di lezione per docenti' },
    '/scuole/piani/privacy-smartphone/': { title: 'Privacy sullo smartphone: piano di lezione' },
    '/scuole/piani/password-e-autenticazione-a-due-fattori/': { title: 'Password, 2FA e passkey: piano di lezione' },
    '/scuole/piani/relazioni-online-grooming-e-sextortion/': { title: 'Grooming, sexting e ricatti: piano di lezione' },
    '/scuole/piani/cittadinanza-digitale-spid-cie/': { title: 'SPID, CIE e App IO: piano di lezione' },
    '/scuole/piani/truffe-nei-marketplace/': { title: 'Comprare e vendere online: piano di lezione' },
    '/scuole/piani/intelligenza-artificiale-e-deepfake/': { title: 'Intelligenza artificiale e deepfake: lezione pronta' },
    '/scuole/piani/fonti-e-fact-checking/': { title: 'Fonti e fact-checking: piano di lezione' },
    '/scuole/piani/sharenting-e-foto-dei-minori/': { title: 'Foto dei minori online: piano di lezione' },

    // Kit documenti
    '/modelli/naspi/': {
        title: 'Domanda NASpI: documenti e dati da preparare',
    },
    '/modelli/redditi-pf/': {
        title: 'Modello Redditi PF 2026: come inviarlo in ritardo',
    },
    '/modelli/blocco-telemarketing-registro-opposizioni/': {
        title: 'Registro delle Opposizioni e diffida ai call center',
    },
    '/modelli/reclamo-garante-privacy-deepfake/': {
        title: 'Reclamo al Garante Privacy per un deepfake: il kit',
    },
    '/modelli/bonus-natale-100-euro/': {
        title: 'Bonus Natale 100 €: misura del 2024, non più attiva',
    },

    // Trucchi
    '/tips/difesa-smishing-pacchi-falsi-corrieri/': {
        title: 'Finti SMS di pacchi bloccati: come riconoscerli',
    },
    '/tips/pagare-verificare-bollo-auto-senza-truffe/': {
        title: 'Bollo auto: verificarlo e pagarlo senza truffe',
    },
    '/tips/recupero-protezione-account-whatsapp/': {
        title: 'WhatsApp rubato: recuperare e proteggere l’account',
    },
    '/tips/riconoscere-segnalare-deepfake-ia/': {
        title: 'Deepfake e voci clonate: riconoscerli e segnalarli',
    },

    // Novità
    '/novita/assegno-ordinario-invalidita-lavoro-dipendente-riduzione-trattenuta-te10-v-2026/': {
        title: 'Assegno ordinario di invalidità e lavoro: le riduzioni',
    },
    '/novita/borse-studio-inps-its-academy-fuori-sede-2026-2027-4000-euro/': {
        title: 'ITS Academy fuori sede: 120 borse INPS da 4.000 €',
        description: 'Borse INPS da 4.000 euro per figli e orfani di iscritti alla Gestione unitaria che studiano in un ITS fuori sede. Domande dal 27 gennaio al 24 febbraio 2027.',
    },
    '/novita/carta-cultura-giovani-merito-2026/': {
        title: 'Carta Cultura Giovani e Merito: usarla entro dicembre',
        description: 'I buoni della Carta Cultura Giovani e della Carta del Merito si spendono entro il 31 dicembre 2026. Dove si usano, come crearli e quanto valgono.',
    },
    '/novita/comuni-accensione-riscaldamento-ottobre-2026/': {
        title: 'Riscaldamento nei Comuni: date, ore e temperature',
        description: 'Quando si accende il riscaldamento nei Comuni di zona E, per quante ore al giorno e a quale temperatura: le regole di legge e le ordinanze dei sindaci.',
    },
    '/novita/comuni-bando-affitto-morosita-incolpevole-2026/': {
        title: 'Morosità incolpevole e affitto: i bandi dei Comuni',
        description: 'Fino a 12.000 euro per chi non riesce a pagare l’affitto dopo aver perso il reddito. Requisiti, documenti e come chiedere il fondo al proprio Comune.',
    },
    '/novita/congedo-malattie-gravi-contributi-volontari-inps-circolare-121-2026/': {
        title: 'Congedo per malattie gravi: i contributi volontari',
    },
    '/novita/contributi-figurativi-maternita-fuori-rapporto-lavoro-domanda-online-inps-2026/': {
        title: 'Maternità senza lavoro: i contributi figurativi INPS',
    },
    '/novita/diritti-manifestanti-identificazione-minori-2026/': {
        title: 'Manifestare in piazza: regole e tutele dei minori',
    },
    '/novita/garante-privacy-deepfake-ia-2026/': {
        title: 'Deepfake e IA: le tutele del Garante Privacy',
        description: 'Che cosa fare se qualcuno diffonde un deepfake con la tua immagine: segnalazione urgente al Garante Privacy, prove da salvare e querela.',
    },
    '/novita/garante-tracking-pixel-2026/': {
        title: 'Tracking pixel nelle email: le regole del Garante',
    },
    '/novita/inps-campagna-red-ordinaria-2026-messaggio-3697-scadenza-marzo-2027/': {
        title: 'Campagna RED 2026 INPS: chi deve inviarla e quando',
    },
    '/novita/inps-nuove-sanzioni-omissione-contributiva-120-giorni-2026/': {
        title: 'Contributi INPS non versati: sanzioni e 120 giorni',
        description: 'Chi paga da solo i contributi INPS in ritardo entro 120 giorni ha una sanzione ridotta, senza la maggiorazione di 5,5 punti. Chi riguarda e come fare.',
    },
    '/novita/it-wallet-app-io-2026/': {
        title: 'IT-Wallet su App IO: come si attiva dal 4 dicembre',
    },
    '/novita/negozi-auto-danneggiati-cortei-denunce-risarcimenti-2026/': {
        title: 'Danni durante i cortei: denuncia e rimborsi',
    },
    '/novita/nuovo-codice-strada-2026/': {
        title: 'Codice della Strada: smartphone, monopattini, alcolock',
        description: 'Telefono alla guida, monopattini, neopatentati e alcolock: multe, sospensione della patente e obblighi del Codice della Strada nel 2026.',
    },
    '/novita/precompilata-enti-locali-mensa-scuolabus-730-2026/': {
        title: 'Precompilata: mensa e scuolabus inviati dai Comuni',
        description: 'Comuni ed enti locali inviano al Fisco le spese per mensa e scuolabus, che entrano nel 730 precompilato. Che cosa controllare e quali ricevute tenere.',
    },
    '/novita/prestazione-universale-card-anziani-decreto-inps-salute-2026-2027/': {
        title: 'Prestazione universale per anziani: chi può averla',
    },
    '/novita/rimborsi-irpef-modello-redditi-2026-tempi-accredito-controlli-agenzia-entrate/': {
        title: 'Rimborso IRPEF da Modello Redditi 2026: i tempi',
        description: 'Quando arriva il rimborso IRPEF di chi ha presentato il Modello Redditi 2026 senza sostituto d’imposta, come dare l’IBAN e quando partono i controlli.',
    },
    '/novita/sanita-liste-attesa-report-agenas-pnla-fse-ricetta-elettronica-2026/': {
        title: 'Liste d’attesa: che cosa dice il report Agenas',
        description: 'Nei primi nove mesi del 2026 circa 4 milioni di visite ed esami hanno superato i tempi massimi. I dati Agenas e che cosa puoi chiedere alla tua ASL.',
    },
    '/novita/siisl-obbligo-pubblicazione-vacancy-incentivi-assunzioni-1-dicembre-2026/': {
        title: 'Incentivi alle assunzioni: serve l’annuncio sul SIISL',
        description: 'Dal 1° dicembre 2026 gli sgravi sulle nuove assunzioni spettano solo se l’offerta è stata pubblicata sul SIISL. Che cosa deve fare il datore di lavoro.',
    },
    '/novita/siti-clone-ia-truffe-online-2026/': {
        title: 'Siti clone con l’IA: l’avviso della Polizia Postale',
        description: 'Con l’IA i truffatori copiano i siti di banche ed enti pubblici senza errori visibili. Come riconoscerli e che cosa controllare prima di inserire i dati.',
    },
    '/novita/spid-convenzioni-2027/': {
        title: 'SPID: convenzioni rinnovate fino al 2027',
    },
    '/novita/tregua-fiscale-dicembre-2026-stop-avvisi-bonari-agenzia-entrate/': {
        title: 'Tregua fiscale di dicembre 2026: che cosa si ferma',
        description: 'A dicembre 2026 l’Agenzia delle Entrate non invia avvisi bonari e lettere di compliance, salvo urgenze. Le scadenze di pagamento però restano.',
    },
    '/moduli/modulo-03-truffe-phishing/difendersi-da-file-apk-falsa-app-io-e-false-pec-fiscali/': {
        description: 'Un aggiornamento dell’app IO arrivato con un link è falso. Come riconoscere i file .apk e le PEC truffa, e cosa fare se hai già installato il file.',
    },
    '/moduli/modulo-03-truffe-phishing/quishing-qr-code-truffe-parcometri-multe/': {
        description: 'Come riconoscere un QR code falso su parcometri, colonnine e avvisi di multa, e come pagare senza dare i dati della carta a un sito copia.',
    },
    '/moduli/modulo-11-documenti-identita-avanzata/it-wallet-documenti-digitali-app-io/': {
        description: 'IT-Wallet è per tutti dal 4 dicembre 2026. Come attivarlo sull’app IO con CIE e telefono NFC, e quali documenti contiene, dalla patente ai titoli di studio.',
    },
    '/moduli/modulo-18-consumatori/reclamo-e-conciliazione-arera/': {
        description: 'Prima il reclamo scritto al venditore, poi la conciliazione ARERA: è gratuita e di regola obbligatoria prima della causa. I passi per luce, gas e acqua.',
    },
    '/moduli/modulo-23-bonus-isee/isee-cose-e-quando-serve/': {
        title: 'ISEE: che cos’è, quando serve e come ottenerlo',
        description: 'Che cos’è l’ISEE, per quali bonus conta la versione per prestazioni familiari, come ottenerlo dall’INPS con la DSU precompilata e quando scade.',
    },
    '/moduli/modulo-27-pensioni-previdenza/notifiche-inps-su-send-e-ricongiunzione-casse-private/': {
        description: 'L’INPS invia su SEND anche gli avvisi sulle somme da restituire. Come leggerli, che cosa controllare prima di pagare e le novità sulle ricongiunzioni.',
    },
    '/moduli/modulo-30-catasto-imu-successioni/come-richiedere-visura-catastale-online/': {
        description: 'Per i tuoi immobili visure, mappe e planimetrie sono gratis online. Come scaricarle dal sito dell’Agenzia delle Entrate con SPID, CIE o CNS.',
    },
    '/moduli/modulo-30-catasto-imu-successioni/dichiarazione-successione-telematica-agenzia-entrate/': {
        description: 'La dichiarazione di successione si presenta online entro 12 mesi. Chi deve farla, quali dati servono e come si pagano le imposte.',
    },
    '/moduli/modulo-30-catasto-imu-successioni/voltura-catastale-web-dal-2026/': {
        description: 'Dal 12 gennaio 2026 la voltura si fa con «Voltura catastale Web», che sostituisce Voltura 2.0. Quando serve dopo una successione e come presentarla.',
    },
    '/moduli/modulo-32-famiglia-avanzata/disposizioni-anticipate-di-trattamento-dat/': {
        description: 'Come scrivere le DAT, il testamento biologico, e dove depositarle: notaio, Comune, strutture sanitarie o consolato. Si possono cambiare in ogni momento.',
    },
    '/moduli/modulo-32-famiglia-avanzata/': {
        description: 'Congedo parentale e di paternità, DAT, separazione consensuale, assegno unico e Bonus Mamme: guide con i passi e i link ai siti ufficiali.',
    },
    '/novita/borse-studio-universita-2026-2027/': {
        title: 'Borse di studio 2026/2027: ISEE, importi e pagamenti',
    },
    '/novita/carta-identita-cartacea-validita/': {
        title: 'Carta d’identità cartacea: dove vale e fino a quando',
        description: 'La carta d’identità di carta non vale più per andare all’estero. In Italia si può usare fino al 31 gennaio 2027: dove vale, la proroga approvata e la CIE.',
    },
    '/novita/disability-card-2026/': {
        title: 'Disability Card 2026: domanda, consegna e app IO',
    },
    '/novita/social-eta-minima-15-anni/': {
        description: 'L’età per aprire un profilo da soli sarà 15 anni, e 13 con un account collegato a un genitore. La legge c’è, ma la regola partirà dopo la procedura europea.',
    },
}
