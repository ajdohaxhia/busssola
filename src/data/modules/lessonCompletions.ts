/**
 * Completamenti editoriali delle lezioni: errori comuni, checklist, passi e domande
 * per le lezioni che non li hanno ancora nel file del modulo.
 *
 * Si applicano SOLO dove la lezione è incompleta (vedi `applyLessonCompletions` in index.ts):
 * quello che scrivi direttamente nel modulo ha la precedenza, e la voce qui si può cancellare.
 *
 * FAQ: solo domande che le persone fanno davvero, con una risposta che non è già nella pagina.
 * Mai domande in serie ricavate dai campi della lezione («quanto tempo serve?», «dove si fa?»).
 */
import type { Lesson } from '@/types'

type Completion = Partial<Pick<Lesson, 'faqs' | 'commonErrors' | 'checklist' | 'doNow' | 'steps'>>

export const LESSON_COMPLETIONS: Record<string, Completion> = {
    "malware-apk-falso-app-io-pec-truffa": {
        "faqs": [
            {
                "q": "Una PEC può essere una truffa di phishing?",
                "a": "Sì: i truffatori registrano domini PEC con nomi somiglianti a quelli degli uffici pubblici. Occorre verificare il dominio ufficiale dell’ente (es. `@pec.agenziariscossione.gov.it` o consultare agenziaentrate.gov.it) prima di rispondere o inviare documenti."
            }
        ]
    },
    "phishing-cie-clickfix-infocamere": {
        "faqs": [
            {
                "q": "Ho inserito numero CIE e password su una pagina falsa: cosa devo fare?",
                "a": "Accedi subito al portale/app ufficiale CieID per cambiare la password e revocare eventuali sessioni attive, poi controlla Cassetto Fiscale, MyINPS e App IO per verificare accessi o pratiche non autorizzate e segnala alla Polizia Postale."
            }
        ]
    },
    "patto-servizio-personalizzato": {
        "commonErrors": [
            "Non presentarsi alla convocazione del Centro per l'Impiego senza un giustificato motivo: può portare a decurtazione o perdita di NASpI e ADI.",
            "Firmare il patto senza leggere gli impegni: corsi, colloqui e ricerca attiva diventano obblighi verificabili.",
            "Non comunicare al CPI un nuovo lavoro o un cambio di domicilio, rendendo il patto non aggiornato."
        ]
    },
    "busta-paga-lettura": {
        "commonErrors": [
            "Guardare solo il netto senza confrontare ore, livello e paga base con il CCNL applicato.",
            "Ignorare il saldo di ferie e permessi: le ore non godute si perdono o si accumulano senza controllo.",
            "Buttare le buste paga: servono per contestazioni, TFR, mutui e verifica dei contributi negli anni."
        ]
    },
    "tfr-orientamento": {
        "checklist": [
            "Scelta modulo TFR2 salvata",
            "Quota accantonata controllata in busta paga",
            "Scegli se lasciare il TFR in azienda o destinarlo a un fondo pensione: per i contratti dal 1° luglio 2026 hai 60 giorni dall'assunzione",
            "Verifica ogni anno l'accantonamento nella busta paga di dicembre o nella Certificazione Unica",
            "In caso di necessità (spese sanitarie documentate, acquisto prima casa) e dopo almeno 8 anni presso lo stesso datore, puoi chiedere un anticipo fino al 70% del maturato"
        ]
    },
    "contratti-lavoro-tipologie": {
        "commonErrors": [
            "Firmare senza verificare tipo di contratto, durata, livello e CCNL indicati per iscritto.",
            "Accettare rinnovi a termine oltre i limiti di legge senza chiedere la causale o la trasformazione.",
            "Confondere un tirocinio o una collaborazione con un contratto di lavoro subordinato e le relative tutele."
        ],
        "checklist": [
            "Indeterminato: stabilità, tutele crescenti, senza scadenza",
            "Determinato: ha una data di fine, massimo 24 mesi (salvo deroghe)",
            "Apprendistato: per giovani, include formazione obbligatoria",
            "Somministrazione: assunto da agenzia per lavorare in altra azienda"
        ]
    },
    "maternita-paternita-base": {
        "commonErrors": [
            "Presentare la domanda all'INPS dopo l'inizio del congedo: per alcuni periodi si rischia di perdere l'indennità.",
            "Non comunicare al datore di lavoro le date del congedo con il preavviso previsto dal contratto.",
            "Confondere congedo obbligatorio, congedo parentale e Assegno unico, che hanno regole e domande diverse."
        ],
        "checklist": [
            "Maternità obbligatoria: 5 mesi (solitamente 2 prima e 3 dopo il parto)",
            "Paternità obbligatoria: 10 giorni lavorativi per il padre dipendente",
            "Congedo parentale: mesi facoltativi indennizzati in percentuale",
            "Presenta domanda online all'INPS prima dell'inizio del congedo"
        ]
    },
    "ccnl-contratto-ricerca": {
        "checklist": [
            "CCNL esatto e livello individuati",
            "Tabella retributiva consultata su archivio CNEL",
            "Leggi la prima pagina del tuo contratto di assunzione e individua la sigla o denominazione esatta",
            "Cerca diciture come \"si applica il CCNL Commercio\" o \"Metalmeccanici\" insieme al livello di inquadramento",
            "Se non lo trovi subito nel contratto, controlla l’intestazione della busta paga e la sezione dedicata a livello e paga base"
        ]
    },
    "documento-smarrito-rubato": {
        "commonErrors": [
            "Rimandare la denuncia: in caso di furto d'identità la data della denuncia ti tutela.",
            "Dimenticare di bloccare carte, SIM e accessi digitali che erano nello stesso portafoglio o telefono.",
            "Usare un documento ritrovato dopo averne denunciato lo smarrimento: è stato annullato e va riconsegnato."
        ]
    },
    "codice-fiscale-stranieri": {
        "commonErrors": [
            "Usare un codice fiscale calcolato da siti online: vale solo quello attribuito dall'Agenzia delle Entrate.",
            "Avere due codici fiscali diversi per errori di trascrizione del nome: va chiesta subito l'unificazione.",
            "Non aggiornare i dati anagrafici o la residenza, con problemi per tessera sanitaria, contratti e rimborsi."
        ],
        "checklist": [
            "Se hai un visto per motivi di lavoro o famiglia, il codice fiscale viene spesso attribuito dallo Sportello Unico per l’Immigrazione",
            "Se sei già in Italia regolarmente, vai in un ufficio dell'Agenzia delle Entrate con il passaporto o permesso di soggiorno",
            "Compila il modello AA4/8",
            "Se sei all'estero, richiedilo al Consolato italiano competente per il tuo territorio"
        ]
    },
    "spid-scelta-provider": {
        "commonErrors": [
            "Scegliere un provider con riconoscimento via webcam a pagamento senza verificare le alternative gratuite.",
            "Registrarsi con un numero di telefono o una email che non controlli più: rende difficile il recupero delle credenziali.",
            "Credere che serva un nuovo SPID per ogni servizio: una sola identità vale per tutte le amministrazioni."
        ]
    },
    "condominio-spese": {
        "commonErrors": [
            "Pagare spese straordinarie da inquilino senza verificare contratto e ripartizione di legge.",
            "Non chiedere il rendiconto annuale e i giustificativi all'amministratore prima di pagare i conguagli.",
            "Saltare le rate condominiali: l'amministratore può agire per il recupero con decreto ingiuntivo."
        ]
    },
    "spyware-stalkerware": {
        "commonErrors": [
            "Disinstallare subito l'app spia se sei in una situazione di pericolo: chi ti controlla potrebbe accorgersene. Prima pensa alla tua sicurezza, salva le prove e chiedi aiuto a un centro antiviolenza o al 1522.",
            "Fare un backup completo e ripristinarlo dopo il reset: rischi di reinstallare il software spia.",
            "Dimenticare di cambiare le password di email e cloud da un dispositivo sicuro dopo la bonifica."
        ]
    },
    "doxxing-protezione": {
        "commonErrors": [
            "Rispondere pubblicamente o provocare chi ha diffuso i dati: aumenta l'esposizione.",
            "Cancellare i post o i messaggi prima di aver salvato screenshot con data, ora e link.",
            "Sottovalutare minacce o pedinamenti: se temi per la tua sicurezza chiama il 112."
        ]
    },
    "data-breach-controllo": {
        "commonErrors": [
            "Cambiare solo la password del sito violato e non quella degli altri account dove la riutilizzi.",
            "Non attivare l'autenticazione a due fattori dopo una violazione.",
            "Inserire le password su siti di 'verifica' non affidabili: usa solo servizi noti e controlla l'email, non la password."
        ]
    },
    "privacy-smartphone-impostazioni": {
        "commonErrors": [
            "Concedere a ogni app tutti i permessi richiesti all'installazione senza chiedersi se servono davvero.",
            "Non aggiornare il sistema operativo: molte protezioni della privacy arrivano con gli aggiornamenti.",
            "Lasciare la geolocalizzazione 'sempre attiva' per app che ne hanno bisogno solo durante l'uso."
        ]
    },
    "residenza-stranieri": {
        "commonErrors": [
            "Non essere reperibili all'indirizzo durante l'accertamento della Polizia Locale: la richiesta può essere respinta.",
            "Presentarsi senza titolo di occupazione dell'alloggio (contratto o dichiarazione di ospitalità).",
            "Non rinnovare la dichiarazione di dimora abituale dopo il rinnovo del permesso di soggiorno, quando richiesta dal Comune."
        ]
    },
    "tessera-sanitaria-ssn": {
        "commonErrors": [
            "Non rinnovare l'iscrizione al SSN quando rinnovi il permesso di soggiorno: l'iscrizione segue la validità del permesso.",
            "Andare in pronto soccorso per ogni problema invece di scegliere un medico di base.",
            "Perdere la ricevuta di iscrizione prima dell'arrivo della tessera plastificata."
        ]
    },
    "ricongiungimento-familiare": {
        "commonErrors": [
            "Presentare la domanda senza il certificato di idoneità alloggiativa o con un reddito sotto la soglia richiesta.",
            "Inviare documenti stranieri non tradotti e legalizzati come richiesto dal consolato.",
            "Lasciar scadere il nulla osta senza che il familiare chieda il visto entro i termini."
        ]
    },
    "permesso-ue-lungo-periodo": {
        "commonErrors": [
            "Presentare la domanda senza il test di italiano superato, quando richiesto.",
            "Non dimostrare un reddito sufficiente e continuo negli anni considerati.",
            "Allontanarsi dall'Italia per periodi lunghi senza verificare le conseguenze sulla continuità del soggiorno."
        ]
    },
    "conversione-permesso": {
        "commonErrors": [
            "Aspettare la scadenza del permesso attuale: la conversione va chiesta quando il permesso è ancora valido.",
            "Non verificare se la conversione rientra nelle quote del Decreto Flussi.",
            "Cominciare a lavorare con un permesso per studio oltre i limiti orari consentiti."
        ]
    },
    "cittadinanza-base": {
        "commonErrors": [
            "Presentare la domanda con interruzioni nella residenza anagrafica, che azzerano il conteggio degli anni.",
            "Inviare certificati penali stranieri non legalizzati, non tradotti o scaduti.",
            "Affidarsi a intermediari che promettono tempi rapidi a pagamento: la domanda si presenta online sul portale del Ministero dell'Interno."
        ]
    },
    "pacco-smarrito": {
        "commonErrors": [
            "Aspettare troppo prima di segnalare: i corrieri e i venditori hanno termini brevi per i reclami.",
            "Firmare la consegna 'senza riserva' con un pacco visibilmente danneggiato.",
            "Rivolgersi solo al corriere: per gli acquisti online il responsabile della consegna verso il consumatore è il venditore."
        ]
    },
    "chargeback-pagamento": {
        "commonErrors": [
            "Superare i termini della banca o del circuito per contestare l'addebito.",
            "Non avere prove del tentativo di risolvere con il venditore (email, chat, numero d'ordine).",
            "Usare il chargeback per un ripensamento: per quello esiste il diritto di recesso verso il venditore."
        ]
    },
    "paypal-reclamo": {
        "commonErrors": [
            "Lasciar passare i termini per aprire la contestazione: 180 giorni dal pagamento se l’oggetto non arriva; se è diverso dalla descrizione, 30 giorni dalla consegna (e mai oltre 180 dal pagamento).",
            "Pagare con 'Amici e familiari': quei pagamenti non hanno la Protezione acquisti.",
            "Comunicare con il venditore fuori da PayPal, perdendo traccia delle prove nel Centro risoluzioni."
        ]
    },
    "truffa-marketplace": {
        "commonErrors": [
            "Cliccare link di pagamento o di 'spedizione garantita' ricevuti in chat: sono pagine false che rubano i dati della carta.",
            "Accettare caparre o pagamenti fuori dalla piattaforma.",
            "Spedire l'oggetto prima di aver verificato l'incasso nell'app ufficiale, fidandosi di screenshot o email."
        ]
    },
    "reclamo-telefonico-agcom": {
        "commonErrors": [
            "Andare su ConciliaWeb senza aver prima inviato un reclamo scritto all'operatore.",
            "Smettere di pagare tutte le bollette: rischi la sospensione. Contesta solo gli importi in disputa.",
            "Non conservare copia di reclamo, ricevute e numeri di pratica."
        ]
    },
    "bollette-contestate": {
        "commonErrors": [
            "Non pagare nulla: il fornitore può avviare la morosità. Paga la parte non contestata.",
            "Contestare senza un'autolettura o una foto del contatore con data.",
            "Ignorare i termini per il reclamo e per la conciliazione."
        ]
    },
    "abbonamenti-non-richiesti": {
        "commonErrors": [
            "Toccare banner pubblicitari su app e siti senza attenzione: è così che si attivano molti servizi a sovrapprezzo.",
            "Chiedere solo la disattivazione e non anche il rimborso di quanto già addebitato.",
            "Non attivare il blocco preventivo dei servizi VAS, gratuito su richiesta."
        ]
    },
    "salvare-prove-acquisto": {
        "commonErrors": [
            "Conservare solo lo scontrino termico, che sbiadisce in pochi mesi.",
            "Buttare la scatola e le istruzioni prima della fine del periodo di reso.",
            "Non annotare la data di acquisto: la garanzia legale verso il venditore dura 2 anni dalla consegna."
        ]
    },
    "ricetta-elettronica": {
        "commonErrors": [
            "Perdere il codice NRE quando il farmacista non riesce a recuperarlo dalla tessera sanitaria.",
            "Usare una ricetta scaduta: ogni prescrizione ha una validità limitata.",
            "Condividere foto della ricetta con dati sanitari in chat o social."
        ]
    },
    "esenzioni-ticket": {
        "commonErrors": [
            "Autocertificare un'esenzione per reddito senza averne i requisiti: sono previsti controlli e sanzioni.",
            "Non rinnovare l'esenzione quando scade o cambia la situazione reddituale.",
            "Dimenticare di chiedere al medico di indicare il codice di esenzione sulla ricetta."
        ]
    },
    "prenotare-visite-cup": {
        "commonErrors": [
            "Non disdire una visita a cui non vai: in molte Regioni è prevista una sanzione.",
            "Prenotare senza controllare la priorità indicata sull'impegnativa (U, B, D, P).",
            "Accettare una data oltre i tempi massimi senza chiedere al CUP i percorsi di tutela previsti dalla Regione."
        ]
    },
    "guardia-medica": {
        "commonErrors": [
            "Chiamare la guardia medica per un'emergenza: in caso di pericolo di vita chiama il 112.",
            "Andare in pronto soccorso per disturbi lievi che la continuità assistenziale può gestire.",
            "Non avere a portata di mano farmaci in uso, allergie e tessera sanitaria quando chiami."
        ]
    },
    "numero-116117": {
        "commonErrors": [
            "Usare il 116117 per le emergenze: per quelle c'è il 112.",
            "Dare per scontato che il numero sia attivo nella tua Regione senza verificarlo.",
            "Non segnarsi il numero locale della guardia medica dove il 116117 non è ancora attivo."
        ]
    },
    "tessera-sanitaria-smarrita": {
        "commonErrors": [
            "Pagare siti non ufficiali per un duplicato che è gratuito sul sito dell'Agenzia delle Entrate.",
            "Non denunciare il furto se la tessera era insieme ad altri documenti.",
            "Dimenticare che il codice fiscale resta lo stesso: non serve chiederne uno nuovo."
        ]
    },
    "invalidita-civile-orientamento": {
        "commonErrors": [
            "Fuori dalle province in sperimentazione: non abbinare alla domanda INPS entro il 31 dicembre 2026 il certificato rilasciato con le vecchie regole. Dopo quella data non si può più usare.",
            "Non portare alla visita la documentazione sanitaria aggiornata.",
            "Non presentare ricorso entro i termini se il verbale non ti convince."
        ]
    },
    "scelta-pediatra-ssn": {
        "checklist": [
            "Tessera sanitaria minore",
            "Scelta/revoca effettuata sul canale regionale",
            "Verifica che il minore sia iscritto al SSN (tessera sanitaria).",
            "Usa i servizi online della Regione/ASL per scelta e revoca del pediatra, oppure lo sportello.",
            "Se cambi Comune, aggiorna l’assistenza sanitaria: la residenza ANPR e l’iscrizione ASL vanno allineate."
        ]
    },
    "cedolino-pensione-inps-anziani": {
        "checklist": [
            "Cedolino aperto dal sito/app ufficiale",
            "IBAN verificato",
            "Accedi al Fascicolo previdenziale o all’app INPS Mobile con SPID/CIE, o usa una delega INPS.",
            "Apri il cedolino della pensione e confronta l’importo accreditato con l’IBAN.",
            "Per cambiare le coordinate usa solo il servizio INPS indicato nel Fascicolo, mai un link arrivato via SMS."
        ]
    },
    "carta-acquisti-guida": {
        "commonErrors": [
            "Presentare la domanda con un ISEE scaduto o oltre la soglia prevista.",
            "Usare la carta per acquisti non ammessi: è valida solo per spesa, farmaci e bollette indicati dalla normativa.",
            "Non comunicare il venir meno dei requisiti: le somme non spettanti vanno restituite."
        ],
        "checklist": [
            "Scarica il modulo di domanda dal sito del Ministero o di Poste Italiane",
            "Compila il modulo relativo alla tua categoria (minori 3 anni o over 65)",
            "Recati presso un Ufficio Postale con il modulo e l'ISEE valido",
            "Se la domanda è accolta, riceverai la carta già caricata"
        ]
    },
    "adi-sfl-orientamento": {
        "checklist": [
            "Verifica il tuo ISEE (soglia ADI 10.140€)",
            "Controlla se nel nucleo ci sono minori, persone con disabilità, con almeno 60 anni o in condizione di svantaggio seguite dai servizi pubblici (diritto ADI)",
            "Se puoi lavorare e in famiglia non ci sono queste condizioni, valuta l’SFL: 500€ al mese, ISEE fino a 10.140€, per 12 mesi, prorogabili di altri 12 se stai ancora seguendo un corso",
            "Presenta domanda online sul sito INPS",
            "Iscriviti al portale SIISL e sottoscrivi il PAD (Patto Attivazione Digitale)"
        ]
    },
    "stato-domanda-inps-controllo": {
        "commonErrors": [
            "Presentare una seconda domanda uguale invece di controllare lo stato della prima.",
            "Ignorare le richieste di documenti integrativi visibili nel fascicolo previdenziale.",
            "Fidarsi di email o SMS con link che chiedono credenziali: l'INPS non li invia."
        ]
    },
    "differenze-tipi-isee": {
        "doNow": [
            "Controlla nel bando o nella pagina della prestazione quale ISEE è richiesto (ordinario, minorenni, universitario, socio-sanitario, corrente).",
            "Se la prestazione è per uno studente universitario, chiedi l’ISEE per le prestazioni per il diritto allo studio universitario.",
            "Se riguarda figli con genitori non coniugati e non conviventi, verifica se serve l’ISEE per prestazioni rivolte ai minorenni.",
            "Se hai perso il lavoro o il reddito è calato molto, valuta l’ISEE corrente partendo da un ISEE ordinario valido.",
            "Presenta una sola DSU online sul portale INPS o al CAF: dalla stessa DSU si ottengono le diverse attestazioni."
        ],
        "steps": [
            "Controlla nel bando o nella pagina della prestazione quale ISEE è richiesto (ordinario, minorenni, universitario, socio-sanitario, corrente).",
            "Se la prestazione è per uno studente universitario, chiedi l’ISEE per le prestazioni per il diritto allo studio universitario.",
            "Se riguarda figli con genitori non coniugati e non conviventi, verifica se serve l’ISEE per prestazioni rivolte ai minorenni.",
            "Se hai perso il lavoro o il reddito è calato molto, valuta l’ISEE corrente partendo da un ISEE ordinario valido.",
            "Presenta una sola DSU online sul portale INPS o al CAF: dalla stessa DSU si ottengono le diverse attestazioni."
        ],
        "commonErrors": [
            "Usare l'ISEE ordinario per prestazioni universitarie o socio-sanitarie che richiedono un ISEE specifico.",
            "Non chiedere l'ISEE corrente dopo una perdita di lavoro o un calo forte del reddito.",
            "Lasciar scadere l'ISEE: dal 1° gennaio va rinnovato per non perdere o ridurre le prestazioni."
        ]
    },
    "wifi-sicuro": {
        "commonErrors": [
            "Lasciare attiva la gestione remota da Internet del router o la vecchia cifratura WEP/TKIP",
            "Lasciare password di amministrazione e nome della rete di fabbrica.",
            "Condividere la password principale con ospiti e dispositivi smart invece di usare la rete ospiti."
        ]
    },
    "dispositivi-iot-privacy": {
        "commonErrors": [
            "Collegare videocamere interne o baby monitor con password semplici senza autenticazione a due fattori",
            "Installare dispositivi smart senza leggere dove finiscono registrazioni vocali e video.",
            "Collegare telecamere interne puntate su spazi privati senza informare chi vive o lavora in casa."
        ],
        "checklist": [
            "Rivedi e cancella periodicamente le cronologie vocali nelle impostazioni di Alexa, Google Home o Siri",
            "Usa il pulsante fisico di spegnimento del microfono durante riunioni riservate o momenti privati",
            "Limita le autorizzazioni superflue (posizione continua, rubrica, Bluetooth in background) sulle app IoT",
            "Verifica in fase d’acquisto dove vengono salvati i filmati e i dati (cloud UE conforme al GDPR vs archiviazione locale)"
        ],
        "faqs": [
            {
                "q": "Le videocamere smart che inquadrano spazi comuni sono legali?",
                "a": "Secondo le regole del Garante Privacy, le telecamere private possono riprendere esclusivamente aree di propria pertinenza ed evitare vie pubbliche o spazi condominiali comuni."
            }
        ]
    },
    "sicurezza-domotica": {
        "commonErrors": [
            "Esporre le porte della videocamera direttamente su Internet con port forwarding manuale invece della VPN o app ufficiale",
            "Condividere l'account principale dell'allarme invece di creare utenze separate e revocabili.",
            "Rimandare gli aggiornamenti di centraline, telecamere e serrature smart."
        ],
        "checklist": [
            "Attiva l'autenticazione a due fattori (2FA con app o passkey) su ogni app di allarme, videocamera o serratura smart",
            "Isola i dispositivi domotici sulla rete Wi-Fi Ospiti o in una VLAN separata da PC e smartphone principali",
            "Sostituisci sempre eventuali password di fabbrica predefinite su NVR, videocamere IP e centraline",
            "Controlla periodicamente i log degli accessi e revoca gli account di ex inquilini, tecnici o ospiti"
        ],
        "faqs": [
            {
                "q": "Cosa succede se va via la corrente o salta Internet con una serratura smart?",
                "a": "Scegli sempre modelli certificati dotati di sblocco meccanico di emergenza con chiave fisica o alimentazione esterna di backup."
            }
        ]
    },
    "gestione-tecnologica-abitazione": {
        "commonErrors": [
            "Regalare o rivendere un router, smart speaker o telecamera ancora associata al proprio profilo cloud personale",
            "Vendere o regalare un dispositivo senza ripristino di fabbrica e senza rimuoverlo dal tuo account.",
            "Tenere collegati apparati che non ricevono più aggiornamenti di sicurezza."
        ],
        "faqs": [
            {
                "q": "Come capisco se un dispositivo sconosciuto è connesso al mio Wi-Fi?",
                "a": "Controlla la lista \"Dispositivi connessi\" nel pannello amministrativo del router: se riconosci un MAC address estraneo cambia subito la password Wi-Fi."
            }
        ]
    },
    "cu-dove-trovarla": {
        "commonErrors": [
            "Fare il 730 senza confrontare i dati della CU con quelli della precompilata.",
            "Ignorare una CU mancante: chiedila subito al sostituto d'imposta, che è obbligato a rilasciarla.",
            "Scaricare la CU da link ricevuti via email: usa solo l'area riservata dell'Agenzia o dell'ente."
        ],
        "checklist": [
            "Chiedi al tuo datore di lavoro o ente pensionistico (obbligatorio entro il 16 marzo)",
            "Se non la ricevi, accedi al tuo \"Cassetto Fiscale\" sul sito dell'Agenzia delle Entrate",
            "Vai in \"Dichiarazioni fiscali\" > \"Certificazione Unica\"",
            "Scarica il PDF della tua CU"
        ]
    },
    "cassetto-fiscale-cos-e": {
        "commonErrors": [
            "Dare le proprie credenziali SPID a terzi invece di usare la delega ufficiale a un intermediario.",
            "Non controllare i versamenti F24 registrati prima di pagare un avviso.",
            "Confondere il cassetto fiscale con la posizione debitoria presso l'Agenzia delle Entrate-Riscossione."
        ]
    },
    "canone-tv-esonero": {
        "checklist": [
            "Verifica se rientri nei casi: nessuna TV in casa; almeno 75 anni e reddito fino a 8.000 € l'anno, coniuge compreso, senza conviventi con redditi propri (colf e badanti non contano); diplomatici e militari stranieri",
            "Scarica il modulo giusto dal sito dell'Agenzia delle Entrate: quello per chi non ha la TV è diverso da quello per gli over 75",
            "Invia la dichiarazione: con raccomandata senza busta o con PEC e firma digitale. Chi non ha la TV può farlo anche online dall'area riservata; gli over 75 possono consegnarla in un ufficio dell'Agenzia"
        ],
        "faqs": [
            {
                "q": "Devo ripetere la dichiarazione ogni anno?",
                "a": "Sì, se non hai la TV. No, se hai almeno 75 anni e un reddito basso: vale anche per gli anni successivi, finché restano i requisiti."
            },
            {
                "q": "Compio 75 anni quest'anno: da quando sono esonerato?",
                "a": "Per l'intero anno se li compi entro il 31 gennaio. Per il secondo semestre se li compi dal 1° febbraio al 31 luglio."
            }
        ]
    },
    "codice-fiscale-fiscale-focus": {
        "commonErrors": [
            "Non dare la tessera sanitaria in farmacia: lo scontrino senza codice fiscale non porta la spesa in precompilata.",
            "Non verificare le spese sanitarie nella precompilata prima di inviare il 730.",
            "Opporsi all'invio dei dati senza sapere che quelle spese andranno poi inserite a mano."
        ],
        "checklist": [
            "Presenta sempre la tessera sanitaria in farmacia o alle visite mediche",
            "Verifica che lo scontrino riporti il tuo codice fiscale corretto",
            "Controlla periodicamente sul sito \"Sistema Tessera Sanitaria\" se le spese sono state registrate"
        ]
    },
    "servizi-fiscali-spid-cie": {
        "commonErrors": [
            "Usare SPID o CIE su computer pubblici senza uscire dall'area riservata.",
            "Inserire le credenziali su pagine arrivate tramite link via email o SMS.",
            "Lasciare il PIN della CIE insieme alla carta."
        ],
        "checklist": [
            "Ottieni SPID o usa la tua CIE con l'app CieID",
            "Vai sul sito dell'Agenzia delle Entrate e clicca su \"Area Riservata\"",
            "Scegli il tuo metodo di accesso",
            "Una volta dentro, potrai firmare documenti, inviare dichiarazioni e pagare F24 direttamente dal tuo conto"
        ]
    },
    "controlli-bancari-fisco-diritti": {
        "faqs": [
            {
                "q": "I dati bancari raccolti senza autorizzazione vengono annullati automaticamente dal giudice?",
                "a": "No: secondo le ordinanze nn. 19956 e 19960/2026 della Corte di Cassazione, il vizio rende inutilizzabili i dati ma deve essere eccepito specificamente dal contribuente fin dal ricorso di primo grado."
            }
        ]
    },
    "pagopa-sicuro": {
        "commonErrors": [
            "Pagare avvisi arrivati da mittenti sconosciuti senza verificare codice avviso ed ente creditore.",
            "Pagare due volte lo stesso avviso da canali diversi.",
            "Non conservare la ricevuta di pagamento."
        ]
    },
    "app-io-guida": {
        "commonErrors": [
            "Disattivare le notifiche e perdere scadenze e messaggi delle amministrazioni.",
            "Credere a SMS o email che chiedono di 'aggiornare IO' tramite link: l'app si aggiorna solo dagli store ufficiali.",
            "Condividere il codice di sblocco dell'app con altri."
        ]
    },
    "raccomandata-ar-guida": {
        "commonErrors": [
            "Perdere la ricevuta di spedizione con il codice di tracciamento.",
            "Non conservare la cartolina di ritorno, che prova la consegna.",
            "Usare la raccomandata semplice quando serve la prova della ricezione."
        ]
    },
    "posteid-spid-recupero": {
        "commonErrors": [
            "Comunicare il codice PosteID o gli OTP a chi telefona fingendosi operatore di Poste.",
            "Registrare il recupero su un numero di telefono non tuo.",
            "Creare un nuovo SPID invece di recuperare quello esistente, con due identità da gestire."
        ]
    },
    "bollettini-pagopa-differenze": {
        "commonErrors": [
            "Pagare un avviso pagoPA come bollettino postale ordinario.",
            "Modificare a mano gli importi di un bollettino premarcato.",
            "Non conservare la ricevuta, unica prova del pagamento in caso di contestazioni."
        ]
    },
    "f24-orientamento-base": {
        "commonErrors": [
            "Sbagliare codice tributo, anno di riferimento o codice catastale del Comune.",
            "Pagare oltre la scadenza senza usare il ravvedimento operoso, pagando poi sanzioni piene.",
            "Non conservare la quietanza di pagamento."
        ]
    },
    "deleghe-semplici-guida": {
        "commonErrors": [
            "Dimenticare la copia del documento d'identità di chi delega.",
            "Scrivere deleghe generiche senza indicare cosa ritirare o fare.",
            "Usare una delega semplice per atti che richiedono procura o la delega del servizio online dell'ente."
        ]
    },
    "estratto-contributivo-inps": {
        "checklist": [
            "Estratto scaricato in PDF",
            "Periodi mancanti annotati",
            "Accedi a INPS con SPID, CIE o CNS.",
            "Apri «Consultazione estratto conto contributivo/previdenziale».",
            "Confronta datori, periodi e settimane/mesi con buste paga e CU."
        ]
    },
    "riscatto-laurea-orientamento": {
        "checklist": [
            "Simulazione INPS fatta",
            "Gestione previdenziale individuata",
            "Apri la pagina INPS «Ricongiunzioni e riscatti» e il servizio «Riscatto della laurea ai fini pensionistici».",
            "Usa la «Simulazione del riscatto di laurea» prima di impegnarti: l’onere dipende da gestione, periodo e regole vigenti.",
            "Verifica sul sito ufficiale quali corsi e anni sono riscattabili (corso legale di studi, regole per fuori corso, ecc.)."
        ]
    },
    "fascicolo-previdenziale-inps": {
        "checklist": [
            "Accesso riuscito",
            "Recapiti aggiornati",
            "Accedi al servizio INPS «Fascicolo previdenziale del cittadino».",
            "Verifica anagrafica, recapiti e IBAN collegati alle prestazioni.",
            "Apri la sezione contributi e lo stato delle domande in corso."
        ]
    },
    "cedolino-pensione-tredicesima-dicembre": {
        "checklist": [
            "Cedolino di dicembre scaricato da inps.it",
            "Voci tredicesima ed eventuali bonus verificate",
            "Accedi al sito inps.it con SPID, CIE o CNS e apri il servizio «Cedolino della pensione» nel Fascicolo previdenziale.",
            "Verifica la data di pagamento (dal 1° giorno bancabile del mese per accrediti su conto; a scaglioni per cognome in contanti alle Poste).",
            "Controlla la presenza della tredicesima mensilità (proporzionata ai mesi di pensione maturati nell’anno) e lo stop alle trattenute per addizionali regionali e comunali IRPEF."
        ]
    },
    "notifiche-send-indebiti-ricongiunzione": {
        "checklist": [
            "App IO / notifichedigitali.it controllati",
            "Eventuale indebito verificato dentro MyINPS",
            "Attiva l’App IO con SPID o CIE oppure monitora la tua PEC e il portale ufficiale `notifichedigitali.it` (SEND) per ricevere gli atti INPS a valore legale.",
            "Se non hai recapiti digitali, conserva l’avviso cartaceo ricevuto per posta e ritira l’atto presso un Punto fisico RADD convenzionato.",
            "Prima di versare somme per presunti indebiti su pensioni o invalidità, verifica il provvedimento nella sezione «Visualizzazione indebiti» dentro MyINPS."
        ],
        "faqs": [
            {
                "q": "Le notifiche INPS su SEND hanno pieno valore legale?",
                "a": "Sì: SEND sostituisce o integra la raccomandata tradizionale ai sensi dell’art. 26 D.L. 76/2020. Le tempistiche di perfezionamento decorrono secondo le regole del domicilio digitale."
            }
        ]
    },
    "pagare-cartelle-ader": {
        "checklist": [
            "Importo verificato sulla cartella o sull’estratto AdeR",
            "Ricevuta salvata",
            "Controlla sulla cartella la data di notifica e la tabella delle somme (pagina illustrata nella guida AdeR).",
            "Se paghi entro 60 giorni: somma richiesta dall’ente creditore più diritti di notifica, come indicato nella guida ufficiale.",
            "Dopo il 60° giorno l’AdeR indica che sono dovuti anche gli interessi di mora fino al pagamento."
        ]
    },
    "ader-area-riservata-deleghe": {
        "checklist": [
            "Accesso riuscito",
            "App verificata come ufficiale",
            "Entra da agenziaentrateriscossione.gov.it con identità digitale.",
            "Se ti assiste un commercialista, attiva la delega prevista (Ade descrive la delega a persona di fiducia o intermediario).",
            "Scarica Equiclick dagli store ufficiali e accedi con SPID o CIE, non da QR arrivati via SMS."
        ]
    },
    "regime-forfettario-orientamento": {
        "checklist": [
            "Scheda Ade requisiti letta oggi",
            "Cause di esclusione verificate",
            "Apri la scheda Ade «Regime agevolato forfetario — requisiti».",
            "Controlla ricavi/compensi dell’anno precedente, spese per lavoro accessorio/dipendente/collaboratori e cause ostative (tra cui redditi di lavoro dipendente, se previste).",
            "In apertura P.IVA indica il regime nel modello secondo le istruzioni Ade; se già in attività, verifica come si accede o si esce (di regola dall’anno successivo al venir meno di un requisito, salvo soglie di fuoriuscita immediata descritte dalla prassi Ade)."
        ]
    },
    "chiusura-variazione-piva": {
        "checklist": [
            "Canale corretto scelto (AA9 vs ComUnica)",
            "Ricevuta di cessazione/variazione",
            "Se cambia sede, ATECO o rappresentanza, Ade prevede la dichiarazione di variazione con AA9/12 o ComUnica, secondo il tipo di attività.",
            "Per cessare, usa la chiusura sullo stesso canale. Ade avverte: le imprese usano Infocamere, non il solo AA9/12.",
            "Chiudi anche le posizioni INPS/INAIL collegate, se dovute, seguendo i servizi di quegli enti."
        ]
    },
    "iscrizione-gestione-separata": {
        "checklist": [
            "Cassa vs Gestione separata verificata",
            "Estratto contributivo aperto",
            "Stabilisci se hai già una cassa professionale obbligatoria: in quel caso la Gestione separata può non spettare, salvo i casi descritti dall’INPS.",
            "Cerca sul sito INPS i servizi di iscrizione/variazione alla Gestione separata e il Fascicolo previdenziale.",
            "Per i redditi da lavoro autonomo i contributi si dichiarano e versano secondo le istruzioni INPS (spesso con F24 e quadro della dichiarazione dei redditi): segui la circolare dell’anno."
        ]
    },
    "fatturazione-elettronica-specifiche-1-10": {
        "checklist": [
            "Aggiornamento gestionale verificato entro l’11 gennaio 2027",
            "Codice regime fiscale controllato (RF19 o RF21 per ODV/APS)",
            "Verifica con la tua software house che l’aggiornamento agli schemi XSD 1.2.4 (fattura ordinaria) e 1.0.3 (semplificata) sia pronto entro l’11 gennaio 2027.",
            "Se utilizzi il portale gratuito «Fatture e Corrispettivi» o l’app FatturAE dell’Agenzia delle Entrate, gli aggiornamenti dei tracciati sono applicati automaticamente.",
            "Per Organizzazioni di Volontariato (ODV) e Associazioni di Promozione Sociale (APS) in regime forfetario ex art. 86 D.Lgs. 117/2017, adotta il nuovo codice regime fiscale RF21."
        ]
    },
    "visura-catastale-online": {
        "checklist": [
            "Foglio e particella/subalterno annotati",
            "PDF salvato",
            "Accedi ai servizi telematici Ade con SPID, CIE o CNS.",
            "Apri «Visure, planimetrie e ispezioni ipotecarie dei propri immobili» (consultazione personale).",
            "Scarica visura attuale o storica, visura della mappa, planimetria o ispezione ipotecaria in PDF."
        ]
    },
    "dati-catastali-per-atti": {
        "checklist": [
            "Visura PDF",
            "Dati copiati nel contratto o nella DSU",
            "Scarica la visura attuale dei tuoi immobili.",
            "Trascrivi comune, sezione (se c’è), foglio, particella, subalterno, categoria, classe, consistenza e rendita.",
            "Per l’ISEE, la DSU chiede i dati della casa di abitazione: usa la visura, non l’atto vecchio se nel frattempo c’è stata una variazione."
        ]
    },
    "caregiver-deleghe-inps-disabilita": {
        "checklist": [
            "Delega attiva e limitata",
            "Revoca pianificata",
            "Usa i servizi deleghe INPS (sito o sportello, secondo le istruzioni dell’Istituto).",
            "Indica il delegato, l’ambito (quali servizi) e la durata.",
            "Se la persona non può usare SPID, verifica i canali di registrazione della delega previsti (anche tramite associazioni per la CED)."
        ]
    },
    "agevolazioni-disabilita-orientamento": {
        "checklist": [
            "Ente erogatore individuato",
            "Scheda ufficiale aperta",
            "INPS: invalidità, indennità, 104, CED — schede dell’Istituto.",
            "Agenzia delle Entrate: detrazioni, IVA agevolata, veicoli: cerca le schede Ade aggiornate, senza copiare tetti da siti commerciali.",
            "Regione/ASL: ausili, riabilitazione, esenzioni ticket. Il FSE e il CUP regionale sono i canali."
        ]
    },
    "stato-domanda-invalidita": {
        "checklist": [
            "Protocollo a portata di mano",
            "Recapito PEC/email verificato",
            "Accedi ai servizi INPS con SPID/CIE o con la delega.",
            "Apri lo stato della domanda di invalidità/handicap e il Fascicolo.",
            "Annota eventuali richieste di integrazione documentale e i termini."
        ]
    },
    "congedo-paternita-obbligatorio": {
        "checklist": [
            "Scheda INPS letta",
            "Comunicazione scritta al datore (o domanda se pagamento diretto)",
            "Leggi la scheda INPS «Congedo di paternità obbligatorio».",
            "Se sei dipendente privato con pagamento a conguaglio, comunica per iscritto al datore i giorni, almeno cinque giorni prima dove possibile (o secondo CCNL più favorevole). Non serve la domanda online INPS.",
            "La domanda INPS serve nei casi di pagamento diretto elencati dalla scheda (alcune categorie). I dipendenti pubblici presentano la domanda alla propria amministrazione."
        ]
    },
    "curriculum-format-inpa": {
        "checklist": [
            "Format completo",
            "Date coerenti con i documenti",
            "Compila ogni sezione (titoli di studio, servizio, abilitazioni, preferenze) con date e enti verificabili.",
            "Non lasciare vuoti i campi su titoli di preferenza/riserva: i bandi avvertono che quanto non è nel format non è rilevabile altrimenti.",
            "Allinea i dati a diplomi e contratti: in caso di controllo valgono documenti e DPR 445/2000."
        ]
    },
    "voto-estero-orientamento": {
        "checklist": [
            "Indirizzo AIRE aggiornato su Fast-It",
            "Termini di opzione annotati se vuoi votare in Italia",
            "Verifica di essere iscritto AIRE e nelle liste elettorali (MAECI: 18 anni compiuti).",
            "Per Camera, Senato e referendum costituzionali/abrogativi nazionali, il voto all’estero è per corrispondenza secondo la pagina MAECI.",
            "Se vuoi votare in Italia, invia l’opzione al Consolato entro il 31 dicembre dell’anno precedente la scadenza naturale della legislatura; in caso di elezioni anticipate o referendum, entro il 10° giorno dall’indizione (art. 4 l. 459/2001, come riportato da MAECI)."
        ]
    },
    "servizi-consolari-documenti-estero": {
        "checklist": [
            "Consolato competente identificato",
            "AIRE in corso o completata",
            "Individua l’ufficio consolare della circoscrizione in cui risiedi (sito MAECI).",
            "Prenota i servizi documentali secondo le istruzioni di quel Consolato; molti passaggi partono da Fast-It.",
            "Per la CIE, se sei AIRE, verifica se il rilascio è in Consolato o al Comune: le regole sono del Ministero dell’Interno / portale CIE."
        ]
    },
    "dove-trovare-uffici-giudiziari": {
        "checklist": [
            "URL giustizia.it verificato",
            "PEC ufficio copiata dalla pagina istituzionale",
            "Usa il motore di ricerca del portale giustizia.it per l’ufficio (città + «tribunale» o «giudice di pace»).",
            "Controlla PEC, orari e modulistica sulla pagina dell’ufficio, non su aggregatori.",
            "Per i concorsi del personale di giustizia, il Ministero pubblica anche su inPA."
        ]
    },
    "microchip-e-passaporto-animale": {
        "checklist": [
            "Microchip in anagrafe",
            "Documenti di viaggio verificati in ASL se viaggi",
            "Fai applicare il microchip da un veterinario autorizzato e registralo in anagrafe.",
            "Per viaggi nell’UE chiedi all’ASL/veterinario quali documenti (passaporto, vaccinazioni) servono: le regole sanitarie stanno sul sito del Ministero della Salute, sezione animali / viaggi.",
            "In caso di cessione, l’anagrafe va aggiornata: senza passaggio di proprietà l’animale resta a tuo nome."
        ]
    },
    "smarrimento-animale-anagrafe": {
        "checklist": [
            "ASL/veterinario avvisati",
            "Segnalazione anagrafe fatta",
            "Avvisa subito il servizio veterinario ASL o il veterinario che gestisce la scheda.",
            "Se la Regione ha il portale cittadino SINAC, segnala smarrimento con SPID (esempio descritto da alcune Regioni: furto, smarrimento, ritrovamento, decesso).",
            "Avvisa anche la polizia locale se previsto dal regolamento comunale."
        ]
    },
    "passaggio-proprieta-animale": {
        "checklist": [
            "Anagrafe aggiornata",
            "Nuovo titolare con documento",
            "Acquirente e cedente si presentano dal veterinario/ASL con documenti di identità, secondo le istruzioni locali.",
            "Si aggiornano proprietario e luogo di detenzione nel sistema nazionale/regionale.",
            "Non basta un messaggio WhatsApp o un «contratto» tra privati senza registrazione."
        ]
    },
    "kit-documenti-personali": {
        "commonErrors": [
            "Salvare le scansioni dei documenti in cartelle non protette o condivise.",
            "Non aggiornare il kit quando un documento viene rinnovato.",
            "Inviare copie dei documenti a chi le chiede in chat senza verificare chi è."
        ]
    },
    "kit-sicurezza-account": {
        "commonErrors": [
            "Usare SMS come unico secondo fattore quando sono disponibili app o passkey.",
            "Salvare i codici di backup nello stesso posto della password.",
            "Non controllare periodicamente dispositivi e sessioni collegate agli account."
        ]
    },
    "kit-telefono-rubato": {
        "commonErrors": [
            "Aspettare prima di bloccare SIM e app bancarie.",
            "Non fare denuncia: serve per l'operatore e per eventuali usi illeciti del numero.",
            "Dimenticare di cambiare password di email e account collegati al telefono."
        ]
    },
    "telefono-rubato-primi-passi": {
        "faqs": [
            {
                "q": "Posso ritrovarlo se è spento?",
                "a": "Se è spento, la posizione GPS non è aggiornata, ma la modalità \"Smarrito\" attiva il blocco appena si connetterà."
            }
        ]
    },
    "phishing-bancario-riconoscere": {
        "faqs": [
            {
                "q": "Cosa faccio se ho già cliccato?",
                "a": "Cambia subito la password della banca e chiama l'assistenza per bloccare ogni operazione sospetta."
            }
        ]
    }
}
