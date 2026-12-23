/**
 * Materiali per docenti e genitori (hub /scuole).
 *
 * - TEACHER_PLANS: piani di lezione completi, uno per pagina /scuole/piani/{slug}/
 * - PARENT_AGE_GUIDES, PARENT_SITUATIONS, PARENT_CONTACTS: guida per le famiglie in /scuole/genitori/
 *
 * Le lezioni collegate si indicano con { moduleId, lessonId } e vengono risolte in URL
 * con lessonPath(): se una lezione cambia slug il link resta valido.
 * Ultima revisione redazionale: 6 dicembre 2026.
 */

export const EDUCATION_REVIEWED_AT = '2026-12-06'

export type LessonRef = { moduleId: string; lessonId: string }

export interface PlanPhase {
    name: string
    minutes: number
    description: string
}

export interface TeacherPlan {
    slug: string
    title: string
    duration: number
    target: string
    type: string
    summary: string
    objectives: string[]
    competences: string[]
    materials: string[]
    phases: PlanPhase[]
    activity: { title: string; steps: string[] }
    discussion: string[]
    assessment: string[]
    inclusion: string[]
    safeguarding: string[]
    parentMessage: string
    lessons: LessonRef[]
    moduleLink: string
    extensions: string[]
}

/** Indicazioni comuni a tutti i piani in caso di confidenza o segnalazione da parte di uno studente. */
export const SAFEGUARDING_BASE = [
    'Ascolta senza giudicare e senza fare domande insistenti o suggestive: ringrazia lo studente per averne parlato.',
    'Non promettere di mantenere il segreto: spiega che per proteggerlo devi coinvolgere chi può aiutare.',
    'Informa subito il Dirigente scolastico e il referente per bullismo e cyberbullismo previsto dalla legge 71/2017.',
    'Non chiedere di inoltrare, salvare o mostrarti immagini intime di minori: anche il loro possesso o invio è reato. Annota solo cosa ti viene riferito, con data e ora.',
    'Se c’è un pericolo immediato chiama il 112. Per un sostegno a minori e famiglie è attivo il 114 Emergenza Infanzia, gratuito e attivo 24 ore su 24.',
]

export const TEACHER_PLANS: TeacherPlan[] = [
    {
        slug: 'phishing-e-truffe-online',
        title: 'Phishing e truffe online',
        duration: 50,
        target: 'Secondaria di I e II grado',
        type: 'Lezione teorica con esercitazione',
        summary: 'Gli studenti imparano a riconoscere SMS, email e messaggi falsi analizzando esempi reali e costruiscono una regola personale di verifica.',
        objectives: [
            'Riconoscere i segnali tipici di un messaggio di phishing o smishing (urgenza, link, richiesta di codici).',
            'Capire perché un codice OTP o un PIN non vanno mai comunicati.',
            'Sapere cosa fare se si è cliccato o si sono inseriti dati.',
        ],
        competences: [
            'Educazione civica (L. 92/2019) — cittadinanza digitale: sicurezza e tutela dei dati personali.',
            'DigComp 2.2 — area 4 «Sicurezza»: proteggere dispositivi, dati personali e privacy.',
        ],
        materials: [
            'LIM o proiettore con la lezione «Come riconoscere il phishing» aperta.',
            '6–8 esempi di messaggi stampati o proiettati (metà veri, metà falsi), con dati personali oscurati.',
            'Schede «vero o falso» per gruppi da 3–4 studenti.',
        ],
        phases: [
            { name: 'Aggancio', minutes: 5, description: 'Domanda alla classe: «Avete mai ricevuto un messaggio che vi chiedeva di cliccare subito?». Raccogli esempi senza nomi.' },
            { name: 'Spiegazione', minutes: 12, description: 'Presenta i cinque segnali: mittente strano, urgenza o minaccia, link accorciato o sbagliato, richiesta di codici o dati, premi troppo belli.' },
            { name: 'Esercitazione a gruppi', minutes: 18, description: 'Ogni gruppo classifica i messaggi in «vero» o «falso» e sottolinea gli indizi. Hanno a disposizione un minuto per messaggio.' },
            { name: 'Restituzione', minutes: 10, description: 'Ogni gruppo spiega un caso. Correggi insieme e mostra come si verifica: si apre l’app o il sito ufficiale scrivendo l’indirizzo, non dal link.' },
            { name: 'Chiusura', minutes: 5, description: 'Exit ticket: ognuno scrive la sua regola in una frase (es. «Non clicco link che mi mettono fretta»).' },
        ],
        activity: {
            title: 'Il laboratorio «Vero o falso?»',
            steps: [
                'Dividi la classe in gruppi da 3–4 e consegna a ogni gruppo lo stesso set di messaggi.',
                'Chiedi di cerchiare in rosso gli indizi di truffa e in verde gli elementi rassicuranti verificabili.',
                'Ogni gruppo assegna un voto di fiducia da 1 a 5 a ciascun messaggio.',
                'Confronta i voti alla lavagna: dove i gruppi non sono d’accordo nasce la discussione più utile.',
            ],
        },
        discussion: [
            'Perché i truffatori usano l’urgenza e la paura?',
            'Che differenza c’è tra un link e l’indirizzo scritto a mano nel browser?',
            'Se un amico ti chiede un codice arrivato via SMS «per sbaglio», cosa rispondi?',
            'A chi diresti di aver cliccato su un link falso? Perché è importante dirlo subito?',
        ],
        assessment: [
            'Exit ticket con la regola personale di verifica.',
            'Riconoscimento corretto di almeno 5 messaggi su 8 nell’esercitazione.',
            'Domanda finale: «Elenca tre cose da fare se hai inserito la password su un sito falso».',
        ],
        inclusion: [
            'Fornisci i messaggi anche in formato digitale ingrandibile e leggibile con sintesi vocale.',
            'Per studenti con DSA usa una griglia con i cinque segnali da spuntare invece di una risposta scritta lunga.',
            'Ruoli nel gruppo (lettore, verificatore, portavoce) per coinvolgere chi parla meno.',
        ],
        safeguarding: [
            'Se uno studente racconta di aver perso soldi o account, suggerisci di avvisare subito un genitore e di seguire la lezione «Account rubato» o «Ho dato codici OTP».',
            'Non chiedere di mostrare alla classe messaggi reali con dati personali.',
        ],
        parentMessage: 'Oggi in classe abbiamo imparato a riconoscere i messaggi truffa. Chiedete ai vostri figli qual è la loro «regola di verifica» e ripassatela insieme: nessuna banca, corriere o ente chiede codici via SMS o telefono.',
        lessons: [
            { moduleId: 'modulo-03-truffe-phishing', lessonId: 'phishing-basics' },
            { moduleId: 'modulo-03b-truffe-phishing', lessonId: 'smishing-fake-courier' },
            { moduleId: 'modulo-14-soldi-banche-truffe', lessonId: 'riconoscere-finto-corriere' },
        ],
        moduleLink: '/moduli/modulo-03-truffe-phishing/',
        extensions: [
            'Compito: raccogliere a casa un esempio di messaggio sospetto (oscurando i dati) e analizzarlo con la griglia.',
            'Collegamento con italiano: analisi del linguaggio persuasivo nei messaggi truffa.',
        ],
    },
    {
        slug: 'cyberbullismo',
        title: 'Cyberbullismo: riconoscerlo e reagire',
        duration: 50,
        target: 'Secondaria di I e II grado',
        type: 'Discussione guidata',
        summary: 'Una lezione per distinguere scherzo e prepotenza online, capire il ruolo di chi guarda e conoscere gli strumenti di segnalazione previsti dalla legge 71/2017.',
        objectives: [
            'Distinguere tra conflitto, scherzo e cyberbullismo (intenzionalità, ripetizione, squilibrio di potere).',
            'Riconoscere il ruolo degli spettatori e le azioni concrete per aiutare chi è preso di mira.',
            'Conoscere a chi rivolgersi a scuola e come chiedere la rimozione dei contenuti.',
        ],
        competences: [
            'Educazione civica (L. 92/2019) — cittadinanza digitale: comportamenti corretti in rete e rispetto degli altri.',
            'Competenze sociali e civiche: empatia, gestione dei conflitti, responsabilità di gruppo.',
        ],
        materials: [
            'Lezione «Cyberbullismo: cosa fare» proiettata.',
            'Tre brevi scenari scritti (chat di classe, foto modificata, esclusione da un gruppo).',
            'Cartellone o lavagna divisi in «Cosa posso fare io», «Cosa fa la scuola», «Cosa fanno le piattaforme».',
        ],
        phases: [
            { name: 'Aggancio', minutes: 5, description: 'Mostra la frase «Era solo uno scherzo». Chiedi: quando smette di esserlo?' },
            { name: 'Definizione', minutes: 10, description: 'Presenta i tre elementi del bullismo e le forme online: insulti, esclusione, diffusione di foto, profili falsi.' },
            { name: 'Lavoro sugli scenari', minutes: 20, description: 'A gruppi, ogni scenario va letto dal punto di vista di vittima, autore e spettatori: cosa prova ciascuno, cosa potrebbe fare.' },
            { name: 'Strumenti', minutes: 10, description: 'Illustra: referente cyberbullismo della scuola, segnalazione alle piattaforme, richiesta di oscuramento al gestore e, se non risponde entro 48 ore, al Garante Privacy (legge 71/2017).' },
            { name: 'Chiusura', minutes: 5, description: 'Ogni studente scrive in forma anonima una cosa che farà se vede un episodio.' },
        ],
        activity: {
            title: 'Cambio di prospettiva',
            steps: [
                'Assegna a ogni gruppo uno scenario e tre ruoli: vittima, autore, spettatore.',
                'Ogni ruolo scrive un pensiero in prima persona e una possibile azione.',
                'Il gruppo sceglie l’azione dello spettatore che cambia di più la situazione.',
                'Raccogli le azioni sul cartellone «Cosa posso fare io».',
            ],
        },
        discussion: [
            'Mettere un like o inoltrare una foto ti rende parte del problema?',
            'Perché chi subisce spesso non lo racconta agli adulti?',
            'Quali prove conviene salvare prima di segnalare?',
            'Che differenza c’è tra segnalare e fare la spia?',
        ],
        assessment: [
            'Partecipazione al lavoro di gruppo con proposta di almeno un’azione concreta.',
            'Domanda di verifica: «Elenca i tre elementi che distinguono il bullismo da un litigio».',
            'Riflessione scritta breve (5 righe) sul ruolo dello spettatore.',
        ],
        inclusion: [
            'Attenzione a studenti che hanno vissuto episodi simili: avvisa prima la classe del tema e lascia la possibilità di non intervenire.',
            'Scenari letti ad alta voce dal docente per chi ha difficoltà di lettura.',
            'Raccolta anonima delle risposte per abbassare l’esposizione personale.',
        ],
        safeguarding: [
            'Se emerge un caso reale non discuterlo davanti alla classe: parla con lo studente in privato e attiva il protocollo della scuola.',
        ],
        parentMessage: 'Abbiamo parlato di cyberbullismo e del ruolo di chi guarda. Chiedete ai vostri figli cosa farebbero se vedessero un compagno preso di mira in chat: è un buon modo per aprire il dialogo, senza interrogatori.',
        lessons: [
            { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'cyberbullismo-cosa-fare' },
            { moduleId: 'modulo-16-famiglia-minori', lessonId: 'cyberbullismo-24-ore' },
            { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'bullismo-protocollo-scuola' },
            { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'segnalazione-contenuti-online' },
        ],
        moduleLink: '/moduli/modulo-08-scuola-famiglia/',
        extensions: [
            'Progetto di classe: scrivere un «regolamento della chat di classe» condiviso.',
            'Formazione docenti: piattaforma ELISA del Ministero per la prevenzione di bullismo e cyberbullismo.',
        ],
    },
    {
        slug: 'privacy-smartphone',
        title: 'Privacy sullo smartphone',
        duration: 60,
        target: 'Secondaria di I e II grado',
        type: 'Laboratorio pratico',
        summary: 'Laboratorio in cui ogni studente controlla i permessi delle app sul proprio telefono e decide cosa tenere, cosa limitare e cosa revocare.',
        objectives: [
            'Capire cosa sono i permessi delle app (posizione, microfono, fotocamera, contatti).',
            'Saper rivedere e revocare i permessi su Android e iPhone.',
            'Scegliere consapevolmente tra profilo pubblico e privato.',
        ],
        competences: [
            'Educazione civica (L. 92/2019) — tutela della propria identità digitale e dei dati personali.',
            'DigComp 2.2 — area 4 «Sicurezza»: protezione dei dati personali e della privacy.',
        ],
        materials: [
            'Smartphone degli studenti, se il regolamento d’istituto lo consente; in alternativa lavoro a coppie o simulazione con screenshot.',
            'Lezione «Permessi app» proiettata.',
            'Scheda «Il mio controllo permessi» con tabella app / permesso / decisione.',
        ],
        phases: [
            { name: 'Aggancio', minutes: 5, description: 'Domanda: «Secondo voi quante app sanno dove siete in questo momento?». Annota le stime.' },
            { name: 'Spiegazione', minutes: 10, description: 'Cosa sono i permessi, differenza tra «sempre», «solo durante l’uso» e «mai».' },
            { name: 'Controllo guidato', minutes: 25, description: 'Ogni studente apre le impostazioni e compila la scheda per almeno 5 app. Il docente gira tra i banchi.' },
            { name: 'Profilo pubblico o privato', minutes: 12, description: 'Confronto a coppie: cosa vede uno sconosciuto del mio profilo? Cosa voglio cambiare?' },
            { name: 'Chiusura', minutes: 8, description: 'Confronto tra le stime iniziali e i risultati. Ognuno annota una modifica fatta.' },
        ],
        activity: {
            title: 'Il controllo permessi',
            steps: [
                'Apri Impostazioni → Privacy (iPhone) o Impostazioni → App → Autorizzazioni (Android).',
                'Scegli 5 app che usi ogni giorno e annota quali permessi hanno.',
                'Per ogni permesso chiediti: serve davvero a questa app per funzionare?',
                'Modifica almeno un permesso e scrivi perché.',
            ],
        },
        discussion: [
            'Perché un gioco dovrebbe chiedere l’accesso ai contatti?',
            'Che rischi comporta condividere la posizione in tempo reale con molte persone?',
            'Un profilo privato è davvero privato? Cosa possono fare gli amici con i miei contenuti?',
        ],
        assessment: [
            'Scheda compilata con almeno 5 app analizzate.',
            'Almeno una modifica motivata ai permessi.',
        ],
        inclusion: [
            'Chi non ha uno smartphone lavora in coppia o con screenshot predisposti dal docente: nessuno deve sentirsi escluso.',
            'Istruzioni passo passo anche stampate con immagini per chi ha bisogno di supporti visivi.',
        ],
        safeguarding: [
            'Non chiedere agli studenti di mostrare foto, chat o contenuti personali: il controllo riguarda solo le impostazioni.',
            'Se uno studente scopre app sconosciute o sospetta di essere controllato, indirizzalo con discrezione alla lezione su spyware e stalkerware e a un adulto di riferimento.',
        ],
        parentMessage: 'Oggi abbiamo controllato i permessi delle app. Provate a fare lo stesso controllo insieme ai vostri figli sul vostro telefono: è un’ottima occasione per dare l’esempio.',
        lessons: [
            { moduleId: 'modulo-07-privacy-smartphone', lessonId: 'app-permissions-audit' },
            { moduleId: 'modulo-07-privacy-smartphone', lessonId: 'public-private-choice' },
            { moduleId: 'modulo-15-sicurezza-avanzata', lessonId: 'privacy-smartphone-impostazioni' },
        ],
        moduleLink: '/moduli/modulo-07-privacy-smartphone/',
        extensions: [
            'Approfondimento: lettura guidata dell’informativa privacy di un’app molto usata.',
        ],
    },
    {
        slug: 'password-e-autenticazione-a-due-fattori',
        title: 'Password, 2FA e passkey',
        duration: 45,
        target: 'Tutti i gradi (adattabile dalla classe quinta della primaria)',
        type: 'Laboratorio',
        summary: 'Gli studenti costruiscono una password robusta con il metodo della frase, capiscono a cosa serve la verifica in due passaggi e scoprono le passkey.',
        objectives: [
            'Creare una password lunga e memorizzabile con il metodo della frase.',
            'Capire perché non si riusa la stessa password ovunque.',
            'Sapere cos’è la verifica in due passaggi (2FA) e come si attiva.',
        ],
        competences: [
            'DigComp 2.2 — area 4 «Sicurezza»: proteggere i dispositivi e gli account.',
            'Educazione civica — identità digitale e responsabilità personale.',
        ],
        materials: [
            'Lavagna, fogli e penne (le password di esempio NON devono essere quelle reali).',
            'Lezioni «Come creare password sicure» e «Come attivare la 2FA».',
        ],
        phases: [
            { name: 'Aggancio', minutes: 5, description: 'Mostra una lista delle password più usate al mondo (123456, password…) e chiedi perché sono pericolose.' },
            { name: 'Il metodo della frase', minutes: 12, description: 'Dimostra come trasformare una frase lunga e personale in una password robusta.' },
            { name: 'Laboratorio', minutes: 15, description: 'A coppie, ogni studente crea una password di esempio e il compagno valuta lunghezza e prevedibilità.' },
            { name: '2FA e passkey', minutes: 10, description: 'Spiega il secondo fattore (app, SMS, chiave) e le passkey; mostra dove si attiva su un account di esempio.' },
            { name: 'Chiusura', minutes: 3, description: 'Ogni studente annota quale account attiverà con la 2FA a casa, con un genitore.' },
        ],
        activity: {
            title: 'La password-frase',
            steps: [
                'Pensa a una frase che ricordi facilmente ma che nessuno indovinerebbe (almeno 4–5 parole).',
                'Aggiungi un numero e un simbolo in un punto non ovvio.',
                'Verifica che sia lunga almeno 14 caratteri.',
                'Non usarla davvero: è un esercizio. A casa ne creerai una nuova, diversa.',
            ],
        },
        discussion: [
            'Se un sito viene violato e usi la stessa password ovunque, cosa succede?',
            'Perché il codice della 2FA non va mai detto a nessuno, nemmeno a un amico?',
            'Dove è sicuro conservare le password? Perché un quaderno a casa può essere meglio di una nota sul telefono?',
        ],
        assessment: [
            'Password di esempio di almeno 14 caratteri, non prevedibile.',
            'Spiegazione a voce, in una frase, di cosa sia la 2FA.',
        ],
        inclusion: [
            'Per i più piccoli usa parole-immagine (es. «gatto-blu-salta-luna») e lavora sul concetto di segreto.',
            'Consenti l’uso di una tabella guida per costruire la frase.',
        ],
        safeguarding: [
            'Ricorda alla classe di non scrivere mai le password reali sui fogli dell’esercizio.',
            'Se uno studente segnala un account rubato, rimandalo alla lezione «Account rubato: primi 10 minuti» con l’aiuto di un genitore.',
        ],
        parentMessage: 'Abbiamo imparato a creare password robuste e cos’è la verifica in due passaggi. Questa settimana attivate insieme la 2FA su un account usato dai vostri figli (gioco, social o email).',
        lessons: [
            { moduleId: 'modulo-02-account-security', lessonId: 'password-strategy' },
            { moduleId: 'modulo-02-account-security', lessonId: '2fa-activation' },
            { moduleId: 'modulo-02-account-security', lessonId: 'passkey-guide' },
        ],
        moduleLink: '/moduli/modulo-02-account-security/',
        extensions: [
            'Approfondimento per il secondo grado: confronto tra gestori di password.',
        ],
    },
    {
        slug: 'relazioni-online-grooming-e-sextortion',
        title: 'Relazioni online: grooming, sexting e ricatti',
        duration: 50,
        target: 'Secondaria di I grado (classi terze) e II grado',
        type: 'Lezione teorica con discussione',
        summary: 'Una lezione delicata, da preparare con il referente e informando prima le famiglie, per riconoscere le tattiche di adescamento e sapere che dopo un ricatto si può e si deve chiedere aiuto.',
        objectives: [
            'Riconoscere le fasi dell’adescamento online (fiducia, isolamento, segreto, richiesta).',
            'Capire che chi riceve un ricatto non ha colpa e che pagare peggiora la situazione.',
            'Conoscere gli strumenti per bloccare la diffusione delle immagini e a chi chiedere aiuto.',
        ],
        competences: [
            'Educazione civica — rispetto, consenso e tutela della persona anche online.',
            'Educazione all’affettività e al rispetto, in accordo con il PTOF e le famiglie.',
        ],
        materials: [
            'Lezioni «Le fasi dell’adescamento» e «Sextortion: riconoscere il ricatto».',
            'Una storia di finzione (nessun caso reale) divisa in quattro momenti.',
            'Elenco dei contatti di aiuto stampato per ogni studente.',
        ],
        phases: [
            { name: 'Patto d’aula', minutes: 5, description: 'Regole della discussione: nessuno deve raccontare fatti personali, si può uscire dalla discussione, si parla di personaggi.' },
            { name: 'La storia', minutes: 15, description: 'Leggi la storia in quattro momenti. Dopo ognuno: cosa sta succedendo? Quali segnali vedete?' },
            { name: 'Il ricatto', minutes: 12, description: 'Spiega cosa fare: non pagare, non rispondere, salvare le prove, bloccare, parlarne con un adulto, usare gli strumenti di rimozione.' },
            { name: 'Aiuto', minutes: 10, description: 'Presenta i contatti: un adulto di fiducia, il referente scolastico, 114 Emergenza Infanzia, Polizia Postale (Commissariato di P.S. online).' },
            { name: 'Chiusura', minutes: 8, description: 'Domande anonime in una scatola, a cui il docente risponde nella lezione successiva.' },
        ],
        activity: {
            title: 'La storia a tappe',
            steps: [
                'Leggi il primo momento: un nuovo contatto molto gentile in un gioco online.',
                'Secondo momento: la richiesta di spostarsi in una chat privata «perché qui non si può parlare».',
                'Terzo momento: complimenti, regali nel gioco e la richiesta di mantenere il segreto.',
                'Quarto momento: la richiesta di una foto e poi la minaccia. Chiedi: chi può aiutare il protagonista adesso?',
            ],
        },
        discussion: [
            'Perché chi adesca chiede di mantenere il segreto?',
            'Se un amico ti confida di essere ricattato, cosa gli dici per primo?',
            'Che differenza c’è tra un segreto bello (una sorpresa) e un segreto brutto?',
        ],
        assessment: [
            'Riconoscimento dei segnali nella storia (almeno tre).',
            'Ogni studente sa indicare almeno un adulto e un numero a cui rivolgersi.',
        ],
        inclusion: [
            'Avvisa prima le famiglie e la classe del tema: chi ha vissuto esperienze difficili può trovarlo doloroso.',
            'Prevedi la presenza di un secondo adulto (referente o psicologo scolastico, se disponibile).',
            'Usa un linguaggio semplice e la storia di finzione, mai casi reali di cronaca locale.',
        ],
        safeguarding: [
            'Se uno studente si confida, segui le indicazioni comuni e attiva immediatamente il Dirigente: nei casi di adescamento o ricatto sessuale di minori è necessario il coinvolgimento delle autorità.',
            'Per bloccare la diffusione di immagini intime di minori esiste anche lo strumento «Take It Down»; per i maggiorenni StopNCII.org.',
        ],
        parentMessage: 'Abbiamo affrontato in classe il tema delle relazioni online e dei ricatti. Il messaggio più importante da ripetere a casa è: «Qualunque cosa succeda, puoi dirmelo e non ti punirò per averlo fatto». La guida per genitori di Busssola spiega come avviare la conversazione.',
        lessons: [
            { moduleId: 'modulo-05-grooming-minori', lessonId: 'grooming-phases' },
            { moduleId: 'modulo-05b-grooming-minori', lessonId: 'grooming-indicators-kids' },
            { moduleId: 'modulo-04-sextortion-ricatti', lessonId: 'sextortion-what-is' },
            { moduleId: 'modulo-04-sextortion-ricatti', lessonId: 'stopncii-technical' },
            { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'sexting-minori-orientamento' },
        ],
        moduleLink: '/moduli/modulo-16-famiglia-minori/',
        extensions: [
            'Incontro serale con le famiglie sullo stesso tema, con il referente cyberbullismo.',
        ],
    },
    {
        slug: 'cittadinanza-digitale-spid-cie',
        title: 'Cittadinanza digitale: SPID, CIE e App IO',
        duration: 60,
        target: 'Secondaria di II grado (classi quarte e quinte)',
        type: 'Percorso civico',
        summary: 'Gli studenti prossimi ai 18 anni scoprono come funzionano identità digitale, App IO e pagoPA, e simulano una pratica reale dall’inizio alla fine.',
        objectives: [
            'Capire cos’è l’identità digitale e la differenza tra SPID e CIE.',
            'Conoscere i principali servizi pubblici online (App IO, pagoPA, fascicolo sanitario).',
            'Simulare una pratica: dal bisogno al servizio giusto, ai documenti da preparare.',
        ],
        competences: [
            'Educazione civica (L. 92/2019) — cittadinanza digitale e conoscenza delle istituzioni.',
            'Orientamento: autonomia nelle pratiche della vita adulta.',
        ],
        materials: [
            'Lezioni «Come richiedere lo SPID», «Come pagare un avviso pagoPA», «Come usare IT-Wallet su App IO».',
            'Schede-caso: rinnovo carta d’identità, iscrizione all’università, pagamento di una tassa scolastica.',
        ],
        phases: [
            { name: 'Aggancio', minutes: 5, description: 'Domanda: «Fra un anno compirete 18 anni: quali pratiche dovrete fare da soli?».' },
            { name: 'Identità digitale', minutes: 15, description: 'SPID e CIE a confronto: come si ottengono, quanto costano, a cosa servono.' },
            { name: 'Servizi pubblici online', minutes: 10, description: 'Tour di App IO, pagoPA e dei portali più usati (proiettati, senza accedere con account reali).' },
            { name: 'Simulazione', minutes: 22, description: 'A gruppi, ogni scheda-caso va risolta: quale ente, quale servizio, quali documenti, quanto tempo, quali errori evitare.' },
            { name: 'Chiusura', minutes: 8, description: 'Ogni gruppo presenta il proprio percorso in un minuto.' },
        ],
        activity: {
            title: 'Dalla domanda alla pratica',
            steps: [
                'Leggete la scheda-caso e scrivete il bisogno in una frase.',
                'Cercate la guida corrispondente su Busssola usando la ricerca del sito.',
                'Compilate: ente responsabile, canale (online o sportello), documenti, tempi, costi.',
                'Individuate l’errore più comune e come evitarlo.',
            ],
        },
        discussion: [
            'Perché le credenziali SPID valgono come una firma e non vanno mai prestate?',
            'Quali vantaggi e quali rischi ha avere tutti i servizi su un’app?',
            'Come si riconosce un sito ufficiale della Pubblica Amministrazione?',
        ],
        assessment: [
            'Scheda-caso completa e corretta.',
            'Presentazione orale del percorso.',
        ],
        inclusion: [
            'Gruppi eterogenei, con un ruolo di «ricercatore» per chi è più veloce con il digitale e uno di «verificatore» per chi preferisce leggere.',
            'Glossario dei termini (SPID, CIE, pagoPA, IUV) consegnato all’inizio.',
        ],
        safeguarding: [
            'Non far accedere gli studenti con credenziali reali durante la lezione e non proiettare dati personali.',
        ],
        parentMessage: 'Abbiamo simulato le principali pratiche digitali della vita adulta. Se vostro figlio è maggiorenne o lo sarà a breve, è un buon momento per richiedere insieme SPID o CIE.',
        lessons: [
            { moduleId: 'modulo-09-documenti-identita', lessonId: 'spid-request' },
            { moduleId: 'modulo-09-documenti-identita', lessonId: 'pagopa-payment' },
            { moduleId: 'modulo-11-documenti-identita-avanzata', lessonId: 'it-wallet-documenti-digitali-app-io' },
        ],
        moduleLink: '/moduli/modulo-09-documenti-identita/',
        extensions: [
            'Uscita didattica o incontro con l’ufficio anagrafe o l’URP del Comune.',
        ],
    },
    {
        slug: 'truffe-nei-marketplace',
        title: 'Comprare e vendere online senza truffe',
        duration: 45,
        target: 'Secondaria di II grado',
        type: 'Discussione con casi',
        summary: 'Partendo da casi tipici di Vinted, Subito e Marketplace, gli studenti imparano a riconoscere i finti pagamenti e a usare i diritti del consumatore.',
        objectives: [
            'Riconoscere le truffe più diffuse tra privati (link di pagamento falsi, finti corrieri, richieste di spostarsi su WhatsApp).',
            'Sapere quali metodi di pagamento offrono protezione.',
            'Conoscere reso, recesso e garanzia negli acquisti da negozi online.',
        ],
        competences: [
            'Educazione civica — educazione finanziaria e diritti del consumatore.',
            'DigComp 2.2 — area 4 «Sicurezza» e area 2 «Comunicazione e collaborazione».',
        ],
        materials: [
            'Lezioni «Vinted/Subito/Marketplace: truffe» e «Recesso entro 14 giorni».',
            'Quattro casi scritti: venditore truffato, acquirente truffato, pacco mai arrivato, prodotto difettoso.',
        ],
        phases: [
            { name: 'Aggancio', minutes: 5, description: 'Sondaggio veloce: chi ha venduto o comprato qualcosa online? È andato tutto bene?' },
            { name: 'Le truffe tipiche', minutes: 12, description: 'Il link «per ricevere il pagamento», la caparra, il finto servizio di spedizione, il pagamento «amici e familiari».' },
            { name: 'Casi a gruppi', minutes: 18, description: 'Ogni gruppo analizza un caso: cosa è andato storto, cosa fare ora, quale diritto si può usare.' },
            { name: 'Restituzione', minutes: 8, description: 'Sintesi alla lavagna: tre regole per vendere, tre per comprare.' },
            { name: 'Chiusura', minutes: 2, description: 'Exit ticket: una regola che userai la prossima volta.' },
        ],
        activity: {
            title: 'Caso per caso',
            steps: [
                'Leggete il caso e individuate il momento esatto in cui è iniziata la truffa.',
                'Elencate le prove da salvare.',
                'Scegliete a chi rivolgersi: piattaforma, banca, venditore, Polizia Postale.',
                'Scrivete il messaggio di reclamo in cinque righe.',
            ],
        },
        discussion: [
            'Perché i truffatori chiedono di continuare la conversazione fuori dalla piattaforma?',
            'Uno screenshot di un pagamento è una prova sufficiente?',
            'Che differenza c’è tra comprare da un privato e da un negozio online?',
        ],
        assessment: [
            'Messaggio di reclamo completo (chi, cosa, quando, richiesta, prove).',
            'Exit ticket con una regola corretta.',
        ],
        inclusion: [
            'Casi semplificati per chi ha bisogno di testi brevi; lettura condivisa nel gruppo.',
        ],
        safeguarding: [
            'Se uno studente ha perso soldi, invitalo a coinvolgere subito un genitore per bloccare la carta e fare denuncia.',
        ],
        parentMessage: 'Abbiamo parlato di truffe nella compravendita tra privati. Se i vostri figli vendono o comprano online, concordate insieme quali metodi di pagamento usare e quando chiedere un parere prima di procedere.',
        lessons: [
            { moduleId: 'modulo-18-consumatori', lessonId: 'truffa-marketplace' },
            { moduleId: 'modulo-03b-truffe-phishing', lessonId: 'vinted-wallet-scam' },
            { moduleId: 'modulo-18-consumatori', lessonId: 'recesso-14-giorni' },
            { moduleId: 'modulo-14-soldi-banche-truffe', lessonId: 'salvare-prove-truffa-online' },
        ],
        moduleLink: '/moduli/modulo-18-consumatori/',
        extensions: [
            'Collegamento con economia/diritto: il Codice del consumo.',
        ],
    },
    {
        slug: 'intelligenza-artificiale-e-deepfake',
        title: 'Intelligenza artificiale e deepfake',
        duration: 60,
        target: 'Secondaria di II grado',
        type: 'Laboratorio critico',
        summary: 'Gli studenti analizzano immagini, audio e testi generati con l’intelligenza artificiale, discutono rischi e usi corretti e definiscono regole per lo studio.',
        objectives: [
            'Capire cosa può e cosa non può fare l’intelligenza artificiale generativa.',
            'Riconoscere indizi di contenuti manipolati e sapere che non esiste un controllo infallibile.',
            'Conoscere i rischi dei deepfake intimi e le conseguenze legali di creare o diffondere contenuti falsi su altre persone.',
        ],
        competences: [
            'Educazione civica — uso critico e responsabile delle tecnologie.',
            'DigComp 2.2 — area 1 «Alfabetizzazione su informazioni e dati» e area 4 «Sicurezza».',
        ],
        materials: [
            'Selezione di immagini e testi (alcuni generati, alcuni no) preparata dal docente, senza persone reali riconoscibili.',
            'Lezione «Perché non fidarsi di finti rilevatori di truffe IA».',
        ],
        phases: [
            { name: 'Aggancio', minutes: 5, description: 'Mostra due immagini: quale è stata generata? Raccogli le motivazioni.' },
            { name: 'Come funziona', minutes: 12, description: 'Spiegazione semplice: modelli che prevedono testo o immagini a partire da enormi quantità di esempi; possono sbagliare con sicurezza.' },
            { name: 'Laboratorio', minutes: 20, description: 'A gruppi, analisi dei materiali con una griglia: fonte, contesto, dettagli incoerenti, verifica incrociata.' },
            { name: 'Deepfake e persone', minutes: 13, description: 'Discussione sul consenso: creare o diffondere immagini false, soprattutto intime, di una persona reale è una violenza e può essere reato.' },
            { name: 'Regole', minutes: 10, description: 'La classe scrive le sue regole per usare l’IA nello studio (citare, verificare, non consegnare come proprio).' },
        ],
        activity: {
            title: 'Detective delle fonti',
            steps: [
                'Per ogni contenuto chiediti: chi l’ha pubblicato per primo? Quando?',
                'Cerca la stessa notizia o immagine su fonti affidabili.',
                'Cerca dettagli incoerenti, ma ricorda che i contenuti migliori non ne hanno.',
                'Assegna un livello di fiducia e motivalo.',
            ],
        },
        discussion: [
            'Se un video sembra vero ma non lo è, di chi è la responsabilità quando lo condividi?',
            'Usare l’IA per i compiti è sempre sbagliato? Quando è utile e quando no?',
            'Perché le app che promettono di scoprire «al 100%» i contenuti falsi non vanno prese alla lettera?',
        ],
        assessment: [
            'Griglia di analisi compilata con motivazioni.',
            'Regolamento di classe sull’uso dell’IA.',
        ],
        inclusion: [
            'Materiali con descrizioni testuali alternative per studenti con disabilità visiva.',
            'L’IA può essere uno strumento compensativo per alcuni studenti: discutine il valore senza stigmatizzarlo.',
        ],
        safeguarding: [
            'Non usare mai volti di studenti, docenti o persone reali per creare esempi.',
            'Se emerge che circolano immagini manipolate di uno studente, attiva il protocollo bullismo e cyberbullismo e le procedure di rimozione.',
        ],
        parentMessage: 'Abbiamo discusso di intelligenza artificiale e contenuti falsi. Parlatene a casa: quali app usano i vostri figli, per fare cosa, e come verificano quello che leggono.',
        lessons: [
            { moduleId: 'modulo-03-truffe-phishing', lessonId: 'falsi-rilevatori-truffe-ia' },
            { moduleId: 'modulo-04-sextortion-ricatti', lessonId: 'stopncii-technical' },
            { moduleId: 'modulo-16-famiglia-minori', lessonId: 'segnalare-contenuti-dannosi' },
        ],
        moduleLink: '/ai/',
        extensions: [
            'Dibattito strutturato: «L’IA a scuola: alleata o scorciatoia?».',
        ],
    },
    {
        slug: 'fonti-e-fact-checking',
        title: 'Fonti affidabili e fact-checking',
        duration: 45,
        target: 'Secondaria di I e II grado',
        type: 'Discussione guidata',
        summary: 'Gli studenti imparano a verificare una notizia, a riconoscere un sito istituzionale e a distinguere informazione, opinione e pubblicità.',
        objectives: [
            'Applicare una procedura di verifica in quattro passi a una notizia.',
            'Riconoscere i siti ufficiali (domini .gov.it e siti degli enti) e le pagine che li imitano.',
            'Distinguere notizia, opinione, pubblicità e contenuto sponsorizzato.',
        ],
        competences: [
            'Educazione civica — educazione all’informazione e contrasto alla disinformazione.',
            'DigComp 2.2 — area 1 «Alfabetizzazione su informazioni e dati».',
        ],
        materials: [
            'Tre notizie (una vera, una distorta, una falsa) su un tema civico.',
            'Pagina «Fonti e verifica» di Busssola proiettata.',
        ],
        phases: [
            { name: 'Aggancio', minutes: 5, description: 'Un titolo sensazionale: lo condividereste? Perché?' },
            { name: 'I quattro passi', minutes: 10, description: 'Chi lo dice? Quando? Lo confermano altre fonti? Qual è la fonte primaria (legge, ente, studio)?' },
            { name: 'Verifica a gruppi', minutes: 20, description: 'Ogni gruppo verifica una notizia e cerca la fonte primaria.' },
            { name: 'Restituzione', minutes: 8, description: 'Confronto tra gruppi e discussione sulle bolle informative.' },
            { name: 'Chiusura', minutes: 2, description: 'Ognuno scrive il passo che usa meno e che userà di più.' },
        ],
        activity: {
            title: 'Risali alla fonte',
            steps: [
                'Individua chi ha pubblicato la notizia e da quando esiste quel sito.',
                'Cerca la stessa informazione su almeno due fonti indipendenti.',
                'Trova la fonte primaria: il comunicato dell’ente, la legge, il documento originale.',
                'Decidi: vera, imprecisa o falsa? Motiva in tre righe.',
            ],
        },
        discussion: [
            'Perché le notizie false si diffondono più velocemente di quelle vere?',
            'Come fa un algoritmo a decidere cosa vediamo?',
            'Che cosa rende affidabile una fonte?',
        ],
        assessment: [
            'Scheda di verifica con la fonte primaria individuata.',
        ],
        inclusion: [
            'Notizie brevi con lessico semplificato; possibilità di lavorare con testo letto ad alta voce.',
        ],
        safeguarding: [
            'Scegli temi non divisivi per la classe ed evita notizie su fatti di cronaca che coinvolgono minori.',
        ],
        parentMessage: 'Abbiamo imparato a verificare le notizie. Provate a casa il gioco «risali alla fonte» con la prossima notizia che vi arriva sul telefono.',
        lessons: [
            { moduleId: 'modulo-15-sicurezza-avanzata', lessonId: 'verifica-mail-falsa' },
            { moduleId: 'modulo-03-truffe-phishing', lessonId: 'phishing-pagopa' },
        ],
        moduleLink: '/fonti/',
        extensions: [
            'Laboratorio di scrittura: trasformare una notizia falsa in una corretta, citando le fonti.',
        ],
    },
    {
        slug: 'sharenting-e-foto-dei-minori',
        title: 'Foto e immagine dei minori online',
        duration: 45,
        target: 'Secondaria di I grado; incontro con le famiglie',
        type: 'Discussione e incontro scuola-famiglia',
        summary: 'Una lezione sul diritto all’immagine e sul consenso, pensata anche come traccia per un incontro con i genitori sullo «sharenting».',
        objectives: [
            'Capire che ogni persona ha diritto alla propria immagine, anche online.',
            'Sapere cosa si può e cosa non si può pubblicare di compagni e familiari.',
            'Conoscere i passi per chiedere la rimozione di una foto.',
        ],
        competences: [
            'Educazione civica — rispetto della persona e protezione dei dati personali.',
        ],
        materials: [
            'Lezioni «Privacy foto minori» e «Sharenting: i rischi».',
            'Immagini neutre (oggetti, paesaggi) per l’attività sui metadati e sulla geolocalizzazione.',
        ],
        phases: [
            { name: 'Aggancio', minutes: 5, description: 'Domanda: «Vi è mai capitato di trovare online una vostra foto che non volevate?».' },
            { name: 'Diritto all’immagine', minutes: 10, description: 'Consenso, foto di gruppo, foto a scuola e in gita: cosa serve prima di pubblicare.' },
            { name: 'Cosa rivela una foto', minutes: 15, description: 'Uniforme scolastica, luoghi, orari ricorrenti, posizione: cosa può capire uno sconosciuto.' },
            { name: 'Rimozione', minutes: 10, description: 'Come chiedere a chi ha pubblicato, alla piattaforma e, se serve, al Garante Privacy.' },
            { name: 'Chiusura', minutes: 5, description: 'La classe scrive tre regole per le foto di classe e delle gite.' },
        ],
        activity: {
            title: 'Cosa racconta questa foto?',
            steps: [
                'Osserva un’immagine neutra preparata dal docente.',
                'Elenca le informazioni che si possono dedurre (luogo, momento, abitudini).',
                'Proponi come pubblicarla in modo più sicuro (inquadratura, momento, impostazioni).',
            ],
        },
        discussion: [
            'Se un genitore pubblica una foto di un figlio, serve chiedere il permesso al figlio?',
            'Le foto di una gita scolastica si possono pubblicare? Con quali accortezze?',
        ],
        assessment: [
            'Regole di classe sulle foto condivise.',
        ],
        inclusion: [
            'Attenzione a situazioni familiari delicate (affidamenti, separazioni conflittuali, protezione): non chiedere esempi personali.',
        ],
        safeguarding: [
            'Se una foto di uno studente circola senza consenso, attiva il protocollo della scuola e la richiesta di rimozione.',
        ],
        parentMessage: 'Abbiamo parlato di foto e consenso. Prima di pubblicare una foto dei vostri figli, chiedete il loro parere: è un piccolo gesto che insegna il rispetto dell’immagine altrui.',
        lessons: [
            { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'privacy-foto-minori' },
            { moduleId: 'modulo-08b-scuola-famiglia', lessonId: 'sharenting-risks' },
            { moduleId: 'modulo-16-famiglia-minori', lessonId: 'sharenting-rischi' },
        ],
        moduleLink: '/moduli/modulo-08b-scuola-famiglia/',
        extensions: [
            'Incontro con le famiglie usando la guida per genitori di Busssola come traccia.',
        ],
    },
]

export const getTeacherPlan = (slug: string) => TEACHER_PLANS.find((p) => p.slug === slug)

/* ------------------------------------------------------------------ */
/* Guida per i genitori                                                */
/* ------------------------------------------------------------------ */

export interface ParentAgeGuide {
    id: string
    age: string
    title: string
    intro: string
    priorities: string[]
    settings: string[]
    conversations: string[]
    redFlags: string[]
    lessons: LessonRef[]
}

export const PARENT_AGE_GUIDES: ParentAgeGuide[] = [
    {
        id: 'primaria',
        age: '6–10 anni',
        title: 'I primi passi online',
        intro: 'In questa fase il digitale va accompagnato: dispositivi in spazi comuni, tempi concordati e contenuti scelti insieme.',
        priorities: [
            'Usa il dispositivo insieme a tuo figlio o tua figlia e scegliete insieme app e video.',
            'Tieni tablet e console in spazi comuni della casa, non in camera la sera.',
            'Stabilisci regole semplici e costanti (quando, quanto, cosa) e rispettale anche tu.',
            'Insegna la regola del «segreto brutto»: se qualcuno online chiede di non dirlo ai genitori, va detto subito.',
        ],
        settings: [
            'Crea un account per bambini (Family Link di Google o In famiglia di Apple) invece di usare il tuo.',
            'Attiva i filtri per età negli store e su YouTube, e la modalità ristretta.',
            'Disattiva gli acquisti in-app o chiedi l’approvazione per ogni acquisto.',
            'Nei giochi online limita la chat con sconosciuti o disattivala.',
        ],
        conversations: [
            '«Che cosa ti è piaciuto oggi online? C’è qualcosa che ti ha fatto sentire strano?»',
            '«Se qualcuno ti scrive e non lo conosci, vieni a dirmelo: non ti arrabbierai tu e non mi arrabbierò io.»',
        ],
        redFlags: [
            'Nasconde lo schermo quando ti avvicini o si agita se non può usare il dispositivo.',
            'Parla di un nuovo «amico» del gioco che fa regali o chiede segreti.',
            'Incubi, paure o cambiamenti di umore improvvisi dopo l’uso del dispositivo.',
        ],
        lessons: [
            { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'parental-control-setup' },
            { moduleId: 'modulo-05b-grooming-minori', lessonId: 'grooming-indicators-kids' },
            { moduleId: 'modulo-05-grooming-minori', lessonId: 'gaming-grooming-safety' },
        ],
    },
    {
        id: 'secondaria-primo-grado',
        age: '11–13 anni',
        title: 'Il primo smartphone',
        intro: 'È spesso l’età del primo smartphone e delle chat di classe. L’obiettivo è passare dal controllo all’accompagnamento, con regole condivise.',
        priorities: [
            'Prima di consegnare lo smartphone scrivete insieme un patto digitale di famiglia.',
            'Oggi in Italia si può dare da soli il consenso all’uso dei propri dati sui social dai 14 anni; molte piattaforme chiedono almeno 13 anni. Una legge di dicembre 2026 porta a 15 anni l’età per aprire un profilo da soli, ma questa parte non è ancora operativa.',
            'Parla di chat di classe, gruppi e catene: cosa si scrive resta e può essere inoltrato.',
            'Concorda la notte senza telefono: il dispositivo si ricarica fuori dalla camera.',
        ],
        settings: [
            'Profili social privati e messaggi diretti limitati ai contatti.',
            'Posizione condivisa solo con i familiari, mai in tempo reale con amici o gruppi.',
            'Controllo del tempo di utilizzo con il parental control del sistema operativo, spiegato e non nascosto.',
            'Blocco dei servizi a pagamento (VAS) sulla SIM, gratuito su richiesta all’operatore.',
        ],
        conversations: [
            '«Nella chat di classe è mai successo che qualcuno venisse preso in giro? Tu cosa hai fatto?»',
            '«Se ricevi una foto o un video che ti mette a disagio, non inoltrarlo e parliamone.»',
        ],
        redFlags: [
            'Si isola, evita la scuola o un gruppo di amici, cambia improvvisamente umore dopo aver guardato il telefono.',
            'Cancella spesso chat o ha profili secondari che nasconde.',
            'Riceve ricariche, regali o crediti di gioco da persone che non conosci.',
        ],
        lessons: [
            { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'digital-pact-family' },
            { moduleId: 'modulo-07-privacy-smartphone', lessonId: 'public-private-choice' },
            { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'cyberbullismo-cosa-fare' },
            { moduleId: 'modulo-16-famiglia-minori', lessonId: 'gaming-chat-rischi' },
        ],
    },
    {
        id: 'secondaria-secondo-grado',
        age: '14–17 anni',
        title: 'Autonomia e fiducia',
        intro: 'Con gli adolescenti il controllo funziona poco: conta essere la persona a cui rivolgersi quando qualcosa va storto.',
        priorities: [
            'Rendi esplicito che, qualunque cosa succeda online, potrà parlartene senza essere punito per averlo raccontato.',
            'Parla di consenso, sexting e ricatti in modo diretto e senza colpevolizzare.',
            'Accompagna le prime pratiche da «adulto»: SPID o CIE, acquisti online, primo conto o carta prepagata.',
            'Parla di soldi online: trading facile, scommesse, finti lavori e truffe nei marketplace.',
        ],
        settings: [
            'Verifica in due passaggi (2FA) su email, social e account di gioco.',
            'Password diverse per ogni servizio, idealmente con un gestore di password.',
            'Impostazioni di privacy dei social riviste insieme una volta all’anno.',
        ],
        conversations: [
            '«Se un giorno qualcuno ti ricatta con una foto, la prima cosa da fare è dirlo a me: non pagare e non rispondere.»',
            '«Ti è mai capitato di vedere offerte di soldi facili online? Come capiresti se è una truffa?»',
        ],
        redFlags: [
            'Ansia evidente legata al telefono, richieste improvvise di denaro o vendita di oggetti personali.',
            'Ritiro sociale, calo improvviso del rendimento scolastico, disturbi del sonno.',
            'Paura di andare a scuola o di incontrare persone specifiche.',
        ],
        lessons: [
            { moduleId: 'modulo-04-sextortion-ricatti', lessonId: 'sextortion-what-is' },
            { moduleId: 'modulo-16-famiglia-minori', lessonId: 'ricatto-sessuale-minori' },
            { moduleId: 'modulo-02-account-security', lessonId: '2fa-activation' },
            { moduleId: 'modulo-18-consumatori', lessonId: 'truffa-marketplace' },
        ],
    },
]

export interface ParentSituation {
    id: string
    title: string
    firstSteps: string[]
    dontDo: string[]
    lessons: LessonRef[]
}

export const PARENT_SITUATIONS: ParentSituation[] = [
    {
        id: 'cyberbullismo',
        title: 'Mio figlio è vittima di cyberbullismo',
        firstSteps: [
            'Ascolta senza minimizzare e ringrazialo per avertelo detto.',
            'Salva le prove: screenshot con data, ora, nome utente e link.',
            'Segnala i contenuti alla piattaforma e chiedi la rimozione.',
            'Informa la scuola per iscritto: il Dirigente e il referente cyberbullismo devono attivarsi.',
            'Se il gestore non rimuove entro 48 ore, il minore dai 14 anni o il genitore può rivolgersi al Garante Privacy (legge 71/2017).',
        ],
        dontDo: [
            'Non togliere il telefono come punizione: insegna che raccontare ha un costo.',
            'Non contattare direttamente il presunto autore o i suoi genitori sui social.',
        ],
        lessons: [
            { moduleId: 'modulo-16-famiglia-minori', lessonId: 'cyberbullismo-24-ore' },
            { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'bullismo-protocollo-scuola' },
        ],
    },
    {
        id: 'ricatto',
        title: 'Mio figlio è ricattato con foto o video',
        firstSteps: [
            'Resta calmo: tuo figlio è una vittima e ha bisogno di sentirsi protetto.',
            'Non pagare e non rispondere al ricattatore; non cancellare la chat.',
            'Annota nome utente, profili e orari senza salvare né inoltrare immagini intime del minore.',
            'Segnala subito alla Polizia Postale (Commissariato di P.S. online) o al 112 se c’è pericolo.',
            'Usa «Take It Down» per bloccare la diffusione delle immagini di minori sulle piattaforme aderenti.',
        ],
        dontDo: [
            'Non colpevolizzare: frasi come «te la sei cercata» spingono al silenzio.',
            'Non inoltrare le immagini a nessuno, nemmeno per chiedere consiglio.',
        ],
        lessons: [
            { moduleId: 'modulo-16-famiglia-minori', lessonId: 'ricatto-sessuale-minori' },
            { moduleId: 'modulo-04-sextortion-ricatti', lessonId: 'paying-blackmail-risks' },
            { moduleId: 'modulo-04b-sextortion-ricatti', lessonId: 'preserving-digital-evidence' },
        ],
    },
    {
        id: 'adescamento',
        title: 'Temo che un adulto stia adescando mio figlio',
        firstSteps: [
            'Non affrontare l’adulto e non avvisarlo: potrebbe cancellare le tracce.',
            'Conserva chat, profili e regali ricevuti.',
            'Segnala alla Polizia Postale; in caso di pericolo immediato chiama il 112.',
            'Cerca supporto per tuo figlio: pediatra, psicologo, 114 Emergenza Infanzia.',
        ],
        dontDo: [
            'Non interrogare il bambino in modo insistente: lascia che racconti con i suoi tempi.',
        ],
        lessons: [
            { moduleId: 'modulo-05-grooming-minori', lessonId: 'grooming-phases' },
            { moduleId: 'modulo-05b-grooming-minori', lessonId: 'child-fear-silent-crisis' },
        ],
    },
    {
        id: 'spese',
        title: 'Spese impreviste in giochi o abbonamenti',
        firstSteps: [
            'Controlla gli addebiti su carta, store e credito telefonico.',
            'Chiedi il rimborso allo store per gli acquisti non autorizzati da minori, seguendo la procedura ufficiale.',
            'Blocca i servizi a sovrapprezzo sulla SIM e attiva l’approvazione degli acquisti.',
        ],
        dontDo: [
            'Non lasciare carte di pagamento salvate su dispositivi usati dai bambini senza protezione.',
        ],
        lessons: [
            { moduleId: 'modulo-18-consumatori', lessonId: 'abbonamenti-non-richiesti' },
            { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'parental-control-setup' },
        ],
    },
]

export const PARENT_SCHOOL_PRACTICAL: LessonRef[] = [
    { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'iscrizione-scuola-online' },
    { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'pagopa-scuola' },
    { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'libri-cedole-scuola' },
    { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'mensa-trasporto-scolastico' },
    { moduleId: 'modulo-08-scuola-famiglia', lessonId: 'dsa-bes-orientamento' },
]

export const PARENT_CONTACTS = [
    { name: '112 — Numero unico di emergenza', detail: 'Per ogni pericolo immediato.', href: 'tel:112' },
    { name: '114 Emergenza Infanzia', detail: 'Gratuito, 24 ore su 24, per situazioni di rischio per bambini e adolescenti.', href: 'tel:114' },
    { name: '1522 — Antiviolenza e stalking', detail: 'Gratuito, 24 ore su 24, anche in chat su 1522.eu.', href: 'tel:1522' },
    { name: 'Polizia Postale — Commissariato di P.S. online', detail: 'Segnalazioni e denunce di reati online.', href: 'https://www.commissariatodips.it/' },
    { name: 'Garante per la protezione dei dati personali', detail: 'Richieste di rimozione per cyberbullismo e diffusione illecita di immagini.', href: 'https://www.garanteprivacy.it/' },
    { name: 'Take It Down', detail: 'Strumento per bloccare la diffusione di immagini intime di minori sulle piattaforme aderenti.', href: 'https://takeitdown.ncmec.org/' },
]
