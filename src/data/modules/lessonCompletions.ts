/**
 * Completamenti editoriali delle lezioni (controllo qualità del 6 dicembre 2026).
 *
 * Per ogni lezione a cui mancavano sezioni richieste da AGENTS.md (FAQ, errori comuni,
 * checklist finale, passi operativi) qui ci sono i contenuti aggiuntivi:
 * - FAQ costruite dai campi già verificati della lezione (quando serve, dove, tempi, costi,
 *   cosa preparare, primo passo, errore più comune, a chi chiedere aiuto);
 * - errori comuni scritti dalla redazione;
 * - checklist finale ricavata dai passi della lezione.
 *
 * Si applicano SOLO se la lezione è ancora incompleta (vedi `applyLessonCompletions` in index.ts):
 * quando scrivi FAQ, errori o checklist direttamente nel file del modulo, quelli hanno la precedenza
 * e la voce corrispondente qui può essere cancellata. Controllo: `npx tsx scripts/audit-quality.ts`.
 */
import type { Lesson } from '@/types'

type Completion = Partial<Pick<Lesson, 'faqs' | 'commonErrors' | 'checklist' | 'doNow' | 'steps'>>

export const LESSON_COMPLETIONS: Record<string, Completion> = {
    "account-hacked-10min": {
        "faqs": [
            {
                "q": "«Account rubato: primi 10 minuti»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti per le prime azioni."
            },
            {
                "q": "«Account rubato: primi 10 minuti»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Account rubato: primi 10 minuti»: qual è l’errore più comune da evitare?",
                "a": "Contattare finti \"hacker di recupero\" su Instagram o Telegram: sono altre truffe."
            },
            {
                "q": "«Account rubato: primi 10 minuti»: cosa devo avere a portata di mano?",
                "a": "Accesso alla mail di recupero; documento d'identità (per eventuale video-selfie); sospetto o certezza di account hackerato."
            }
        ]
    },
    "otp-shared-sos": {
        "faqs": [
            {
                "q": "«Ho dato codici OTP a qualcuno»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti."
            },
            {
                "q": "«Ho dato codici OTP a qualcuno»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Ho dato codici OTP a qualcuno»: qual è l’errore più comune da evitare?",
                "a": "Pensare che sia \"solo un codice\": l'OTP è la tua firma digitale."
            },
            {
                "q": "«Ho dato codici OTP a qualcuno»: cosa devo avere a portata di mano?",
                "a": "Numeri di emergenza banca; documento d'identità; aver condiviso un codice segreto (OTP)."
            }
        ]
    },
    "doxxing-sos": {
        "faqs": [
            {
                "q": "«Doxxing: Rimuovere indirizzo e telefono online»: qual è l’errore più comune da evitare?",
                "a": "Non rispondere agli aggressori: il doxxing si alimenta dell'attenzione e della tua reazione."
            },
            {
                "q": "«Doxxing: Rimuovere indirizzo e telefono online»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale (commissariatodips.it); garante Privacy (Reclamo per violazione GDPR); google Support (Modulo rimozione dati personali). Chiedilo soprattutto se gli aggressori iniziano a presentarsi fisicamente presso il tuo domicilio o lavoro."
            },
            {
                "q": "«Doxxing: Rimuovere indirizzo e telefono online»: qual è il primo passo?",
                "a": "Usa lo strumento \"Risultati che ti riguardano\" di Google per chiedere la rimozione dei tuoi dati dai risultati di ricerca."
            }
        ]
    },
    "sim-swap-sos": {
        "faqs": [
            {
                "q": "«SIM Swapping: Se il telefono \"muore\" all'improvviso»: qual è l’errore più comune da evitare?",
                "a": "Non aspettare: se il telefono perde rete in modo inspiegabile, agisci come se fossi sotto attacco."
            },
            {
                "q": "«SIM Swapping: Se il telefono \"muore\" all'improvviso»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: operatore Telefonico (TIM, Vodafone, WINDTRE, Iliad, etc.); polizia Postale; servizio Clienti della tua Banca. Chiedilo soprattutto sempre. Il SIM Swapping è l'inizio di una frode finanziaria."
            },
            {
                "q": "«SIM Swapping: Se il telefono \"muore\" all'improvviso»: qual è il primo passo?",
                "a": "Chiama subito il tuo operatore (da un altro telefono) e chiedi il blocco immediato della SIM."
            }
        ]
    },
    "email-hacked-sos": {
        "faqs": [
            {
                "q": "«Email compromessa: Primi 30 minuti»: qual è l’errore più comune da evitare?",
                "a": "Non cambiare solo la password: se l'hacker ha impostato un inoltro automatico, continuerà a ricevere le tue mail anche con la nuova password."
            },
            {
                "q": "«Email compromessa: Primi 30 minuti»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: google Account Support / Microsoft Security Team; polizia Postale; amministratore IT (se mail di lavoro). Chiedilo soprattutto se sei completamente bloccato fuori e non riesci a usare le opzioni di recupero."
            },
            {
                "q": "«Email compromessa: Primi 30 minuti»: qual è il primo passo?",
                "a": "Cambia la password dell'email usando un dispositivo pulito (es. uno smartphone sicuro, non il PC che potrebbe essere infetto)."
            }
        ]
    },
    "password-strategy": {
        "faqs": [
            {
                "q": "«Come creare password sicure»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti."
            },
            {
                "q": "«Come creare password sicure»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Come creare password sicure»: qual è l’errore più comune da evitare?",
                "a": "Usare la stessa password ovunque."
            },
            {
                "q": "«Come creare password sicure»: cosa devo avere a portata di mano?",
                "a": "Un foglio di carta (solo per appuntare la password master temporaneamente); un account da proteggere."
            }
        ]
    },
    "2fa-activation": {
        "faqs": [
            {
                "q": "«Come attivare la 2FA»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti."
            },
            {
                "q": "«Come attivare la 2FA»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Come attivare la 2FA»: qual è l’errore più comune da evitare?",
                "a": "Disinstallare l'app di autenticazione senza aver prima salvato i codici di backup."
            },
            {
                "q": "«Come attivare la 2FA»: cosa devo avere a portata di mano?",
                "a": "App di autenticazione (es. Google Authenticator, Bitwarden, Authy); smartphone."
            }
        ]
    },
    "passkey-guide": {
        "faqs": [
            {
                "q": "«Come usare le Passkey»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti."
            },
            {
                "q": "«Come usare le Passkey»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Come usare le Passkey»: qual è l’errore più comune da evitare?",
                "a": "Pensare che se perdi il telefono perdi l'account (le passkey si sincronizzano nel tuo cloud Google o Apple)."
            },
            {
                "q": "«Come usare le Passkey»: cosa devo avere a portata di mano?",
                "a": "Smartphone connesso all'account; smartphone moderno con sblocco biometrico; account compatibile (Google, Apple, Microsoft, Amazon)."
            }
        ]
    },
    "google-privacy-audit": {
        "faqs": [
            {
                "q": "«Checkup Google: Pulizia totale dei dati»: qual è l’errore più comune da evitare?",
                "a": "Non lasciare attiva la \"Geolocalizzazione\" perenne se non ti serve per il navigatore."
            },
            {
                "q": "«Checkup Google: Pulizia totale dei dati»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: google Safety Center; garante Privacy (Vademecum Tracciamento); esperti di Privacy Digitale. Chiedilo soprattutto se trovi attività nella tua cronologia che sei sicuro di non aver fatto (segno di accesso non autorizzato)."
            },
            {
                "q": "«Checkup Google: Pulizia totale dei dati»: qual è il primo passo?",
                "a": "Accedi a \"Dati e privacy\" nel tuo Account Google."
            }
        ]
    },
    "data-breach-response": {
        "faqs": [
            {
                "q": "«Data Breach: Se i tuoi dati sono stati rubati»: qual è l’errore più comune da evitare?",
                "a": "Non ignorare la notifica pensando che \"tanto non ho nulla da nascondere\"."
            },
            {
                "q": "«Data Breach: Se i tuoi dati sono stati rubati»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: garante per la protezione dei dati personali (garanteprivacy.it); polizia Postale; la tua banca (se coinvolti dati finanziari). Chiedilo soprattutto se noti transazioni bancarie non autorizzate."
            },
            {
                "q": "«Data Breach: Se i tuoi dati sono stati rubati»: qual è il primo passo?",
                "a": "Cambia immediatamente la password del sito coinvolto."
            }
        ]
    },
    "digital-inheritance-setup": {
        "faqs": [
            {
                "q": "«Eredità Digitale: Prepara il tuo lascito»: qual è l’errore più comune da evitare?",
                "a": "Non scrivere le tue password su un foglio di carta insicuro: usa questi strumenti ufficiali che sono più sicuri e legali."
            },
            {
                "q": "«Eredità Digitale: Prepara il tuo lascito»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: supporto Apple / Google; notai specializzati in Digital Heritage. Chiedilo soprattutto se vuoi gestire l'eredità di criptovalute o asset finanziari digitali: in quel caso serve un notaio specializzato."
            },
            {
                "q": "«Eredità Digitale: Prepara il tuo lascito»: qual è il primo passo?",
                "a": "Su iPhone: Vai in Impostazioni > [Nome] > Accesso e sicurezza > Contatto erede e aggiungi una persona di fiducia."
            }
        ]
    },
    "phishing-basics": {
        "faqs": [
            {
                "q": "«Come riconoscere il Phishing»: quanto tempo serve?",
                "a": "Tempi indicativi: 2 minuti per la verifica."
            },
            {
                "q": "«Come riconoscere il Phishing»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Come riconoscere il Phishing»: qual è l’errore più comune da evitare?",
                "a": "Fidarsi perché il messaggio ha i loghi giusti."
            },
            {
                "q": "«Come riconoscere il Phishing»: cosa devo avere a portata di mano?",
                "a": "Nessun documento; ricezione di email o SMS."
            }
        ]
    },
    "phishing-pagopa": {
        "faqs": [
            {
                "q": "«Come capire se un avviso pagoPA è vero»: quanto tempo serve?",
                "a": "Tempi indicativi: 2 minuti."
            },
            {
                "q": "«Come capire se un avviso pagoPA è vero»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Come capire se un avviso pagoPA è vero»: qual è l’errore più comune da evitare?",
                "a": "Pagare subito per paura di sanzioni senza verificare l'ente."
            },
            {
                "q": "«Come capire se un avviso pagoPA è vero»: cosa devo avere a portata di mano?",
                "a": "L'avviso cartaceo o digitale ricevuto; ricezione di un avviso di pagamento."
            }
        ]
    },
    "falsi-rilevatori-truffe-ia": {
        "faqs": [
            {
                "q": "«Perché non fidarsi di finti \"Rilevatori di truffe IA\"»: quanto tempo serve?",
                "a": "Tempi indicativi: 1 minuto."
            },
            {
                "q": "«Perché non fidarsi di finti \"Rilevatori di truffe IA\"»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Perché non fidarsi di finti \"Rilevatori di truffe IA\"»: qual è l’errore più comune da evitare?",
                "a": "Credere che un algoritmo o un finto prompt IA possa certificare al 100% che un link sia sicuro."
            },
            {
                "q": "«Perché non fidarsi di finti \"Rilevatori di truffe IA\"»: cosa devo avere a portata di mano?",
                "a": "Indirizzo web (URL) o mittente del messaggio da esaminare; ricezione di un messaggio, email o SMS sospetto."
            }
        ]
    },
    "quishing-qr-code-truffe": {
        "faqs": [
            {
                "q": "«Quishing: riconoscere finti QR code su parcometri e multe»: in quali casi serve?",
                "a": "Quando paghi la sosta alle strisce blu, usi colonnine di ricarica o trovi un avviso cartaceo con QR code."
            },
            {
                "q": "«Quishing: riconoscere finti QR code su parcometri e multe»: qual è l’errore più comune da evitare?",
                "a": "Dare per scontato che un QR code stampato su un cartello pubblico sia autentico."
            },
            {
                "q": "«Quishing: riconoscere finti QR code su parcometri e multe»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Locale del Comune di riferimento (per segnalare la manomissione); polizia Postale e delle Comunicazioni (tramite commissariatodips.it); servizio antifrode della tua banca (per blocco preventivo della carta). Chiedilo soprattutto se noti parcometri o cartelli palesemente manomessi con adesivi sovrapposti."
            },
            {
                "q": "«Quishing: riconoscere finti QR code su parcometri e multe»: cosa devo avere a portata di mano?",
                "a": "App ufficiale del gestore sosta o mobilità (es. EasyPark, MooneyGo, app comunale); numero della targa del veicolo e codice identificativo della zona."
            }
        ]
    },
    "malware-apk-falso-app-io-pec-truffa": {
        "faqs": [
            {
                "q": "Una PEC può essere una truffa di phishing?",
                "a": "Sì: i truffatori registrano domini PEC con nomi somiglianti a quelli degli uffici pubblici. Occorre verificare il dominio ufficiale dell’ente (es. `@pec.agenziariscossione.gov.it` o consultare agenziaentrate.gov.it) prima di rispondere o inviare documenti."
            },
            {
                "q": "«Falsa App IO (.apk) e false PEC fiscali: come proteggersi»: qual è l’errore più comune da evitare?",
                "a": "Concedere i permessi di Accessibilità Android a un’app scaricata fuori dal Play Store."
            },
            {
                "q": "«Falsa App IO (.apk) e false PEC fiscali: come proteggersi»: qual è il primo passo?",
                "a": "Non scaricare mai applicazioni o file `.apk` da siti web o link ricevuti via messaggio: App IO si installa e si aggiorna solo da Google Play Store o Apple App Store."
            }
        ]
    },
    "phishing-cie-clickfix-infocamere": {
        "faqs": [
            {
                "q": "Ho inserito numero CIE e password su una pagina falsa: cosa devo fare?",
                "a": "Accedi subito al portale/app ufficiale CieID per cambiare la password e revocare eventuali sessioni attive, poi controlla Cassetto Fiscale, MyINPS e App IO per verificare accessi o pratiche non autorizzate e segnala alla Polizia Postale."
            },
            {
                "q": "«Phishing CIE, falsi CAPTCHA ClickFix e portali InfoCamere»: qual è l’errore più comune da evitare?",
                "a": "Incollare un comando dalla clipboard in PowerShell credendo sia una verifica Cloudflare legittima."
            },
            {
                "q": "«Phishing CIE, falsi CAPTCHA ClickFix e portali InfoCamere»: qual è il primo passo?",
                "a": "Verifica sempre l’indirizzo prima di inserire le credenziali CIE: il login CIE livello 2 avviene solo su `entrata.cie.interno.gov.it`, mai su pagine raggiunte da link SMS o email fiscali."
            }
        ]
    },
    "vinted-wallet-scam": {
        "faqs": [
            {
                "q": "«Vinted: La truffa del \"Finto Supporto\"»: qual è l’errore più comune da evitare?",
                "a": "Non fornire mai la tua mail o il tuo numero di telefono nelle chat di Vinted."
            },
            {
                "q": "«Vinted: La truffa del \"Finto Supporto\"»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: assistenza Ufficiale Vinted (in-app); la tua Banca; polizia Postale. Chiedilo soprattutto se hai fornito i dati della carta o codici OTP."
            },
            {
                "q": "«Vinted: La truffa del \"Finto Supporto\"»: qual è il primo passo?",
                "a": "Chiudi immediatamente il link e non inserire alcun dato."
            }
        ]
    },
    "smishing-fake-courier": {
        "faqs": [
            {
                "q": "«Finto Corriere: SMS e pacchi in giacenza»: qual è l’errore più comune da evitare?",
                "a": "Non scaricare mai app proposte dal link dell'SMS: contengono virus che leggono i tuoi messaggi e rubano codici bancari."
            },
            {
                "q": "«Finto Corriere: SMS e pacchi in giacenza»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale; supporto Clienti Poste/Corriere ufficiale; tecnico informatico (se hai scaricato app sospette). Chiedilo soprattutto se dopo aver cliccato il tuo telefono inizia a comportarsi in modo strano (batteria che scende subito, app che si aprono da sole)."
            },
            {
                "q": "«Finto Corriere: SMS e pacchi in giacenza»: qual è il primo passo?",
                "a": "Non cliccare sul link."
            }
        ]
    },
    "marketplace-buyer-protection": {
        "faqs": [
            {
                "q": "«Truffa Marketplace: Lato Acquirente»: qual è l’errore più comune da evitare?",
                "a": "Non continuare a inviare soldi se il truffatore ti contatta chiedendo \"spese di spedizione extra\" o \"tasse doganali\": è parte della truffa."
            },
            {
                "q": "«Truffa Marketplace: Lato Acquirente»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: centro Assistenza Vinted / eBay / Subito; polizia Postale; tua Banca (per blocco carte o segnalazione IBAN). Chiedilo soprattutto appena ti rendi conto che il venditore è sparito o non fornisce un codice di tracciamento valido."
            },
            {
                "q": "«Truffa Marketplace: Lato Acquirente»: qual è il primo passo?",
                "a": "Contatta subito l'assistenza della piattaforma (Vinted, eBay, ecc.) per segnalare il profilo."
            }
        ]
    },
    "sextortion-what-is": {
        "faqs": [
            {
                "q": "«Sextortion: Riconoscere il ricatto»: qual è l’errore più comune da evitare?",
                "a": "NON PAGARE. Pagare non ferma il ricatto, lo alimenta. Chi paga viene inserito in liste di \"vittime redditizie\" e riceverà nuove richieste."
            },
            {
                "q": "«Sextortion: Riconoscere il ricatto»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale (commissariatodips.it); garante Privacy (per il blocco della diffusione); StopNCII.org (strumento tecnico di prevenzione). Chiedilo soprattutto sempre. La sextortion è un reato penale grave."
            },
            {
                "q": "«Sextortion: Riconoscere il ricatto»: qual è il primo passo?",
                "a": "Mantieni la calma. Il panico ti spinge a pagare, che è l'errore più grave."
            }
        ]
    },
    "revenge-porn-legal": {
        "faqs": [
            {
                "q": "«Revenge Porn: I tuoi diritti legali»: qual è l’errore più comune da evitare?",
                "a": "Non cercare di contattare l'amministratore del sito se è un sito illegale o amatoriale (potrebbe chiederti soldi)."
            },
            {
                "q": "«Revenge Porn: I tuoi diritti legali»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: garante Privacy (Canale segnalazione Revenge Porn); polizia Postale; legale esperto in diritto digitale. Chiedilo soprattutto immediatamente. Ogni minuto conta per limitare la viralità."
            },
            {
                "q": "«Revenge Porn: I tuoi diritti legali»: qual è il primo passo?",
                "a": "Segnala il contenuto al Garante Privacy tramite il modulo online dedicato."
            }
        ]
    },
    "stopncii-technical": {
        "faqs": [
            {
                "q": "«StopNCII: Bloccare la diffusione tecnica»: qual è l’errore più comune da evitare?",
                "a": "Non cancellare il file originale dal tuo telefono finché non hai generato l'Hash su StopNCII."
            },
            {
                "q": "«StopNCII: Bloccare la diffusione tecnica»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: StopNCII.org Support; revenge Porn Helpline; garante Privacy. Chiedilo soprattutto se hai difficoltà tecniche a generare l'impronta del file."
            },
            {
                "q": "«StopNCII: Bloccare la diffusione tecnica»: qual è il primo passo?",
                "a": "Vai su StopNCII.org dal tuo browser privato."
            }
        ]
    },
    "paying-blackmail-risks": {
        "faqs": [
            {
                "q": "«Perché pagare un ricatto quasi sempre peggiora la situazione»: qual è l’errore più comune da evitare?",
                "a": "Non credere alle promesse dell'estorsore: non hanno alcun onore, il loro unico scopo è il profitto."
            },
            {
                "q": "«Perché pagare un ricatto quasi sempre peggiora la situazione»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale; garante Privacy; associazioni di supporto vittime online. Chiedilo soprattutto immediatamente. La sextortion è un crimine grave e non devi affrontarlo da solo."
            },
            {
                "q": "«Perché pagare un ricatto quasi sempre peggiora la situazione»: qual è il primo passo?",
                "a": "Interrompi immediatamente ogni comunicazione. Non rispondere più a nessun messaggio."
            }
        ]
    },
    "catfishing-indicators": {
        "faqs": [
            {
                "q": "«Catfishing: Riconoscere le \"Esche\"»: qual è l’errore più comune da evitare?",
                "a": "Non fidarti solo perché ha degli \"amici in comune\": i catfish spesso aggiungono persone a caso per sembrare veri."
            },
            {
                "q": "«Catfishing: Riconoscere le \"Esche\"»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale; esperti di OSINT (Open Source Intelligence); amici o familiari di fiducia. Chiedilo soprattutto appena ricevi la prima minaccia dopo aver inviato del materiale."
            },
            {
                "q": "«Catfishing: Riconoscere le \"Esche\"»: qual è il primo passo?",
                "a": "Esegui una \"Ricerca inversa delle immagini\" su Google con la sua foto profilo."
            }
        ]
    },
    "preserving-digital-evidence": {
        "faqs": [
            {
                "q": "«Come salvare prove con valore legale»: qual è l’errore più comune da evitare?",
                "a": "Non modificare i file salvati (non rinominarli, non cambiare le date)."
            },
            {
                "q": "«Come salvare prove con valore legale»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: consulenti Tecnici di Parte (CTP) informatici; polizia Postale (Ufficio Analisi Forense); avvocati specializzati in reati informatici. Chiedilo soprattutto se il reato è molto grave (abusi, grandi truffe finanziarie) e serve una perizia informatica forense professionale."
            },
            {
                "q": "«Come salvare prove con valore legale»: qual è il primo passo?",
                "a": "Usa la funzione \"Esporta Chat\" di WhatsApp (senza allegati o con allegati a seconda della dimensione) e inviatela via mail."
            }
        ]
    },
    "grooming-phases": {
        "faqs": [
            {
                "q": "«Le fasi dell'adescamento online»: qual è l’errore più comune da evitare?",
                "a": "Non rispondere al posto del minore per \"scovare\" l'adulto: è pericoloso e inutile legalmente."
            },
            {
                "q": "«Le fasi dell'adescamento online»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale (commissariatodips.it); save the Children Italia; telefono Azzurro (Servizio 114 Emergenza Infanzia). Chiedilo soprattutto appena hai il minimo sospetto che un adulto stia parlando in modo inappropriato con un minore."
            },
            {
                "q": "«Le fasi dell'adescamento online»: qual è il primo passo?",
                "a": "Se sospetti un adescamento, non affrontare l'adescatore: potrebbe sparire e cancellare le prove."
            }
        ]
    },
    "gaming-grooming-safety": {
        "faqs": [
            {
                "q": "«Pericolo Gaming: Più che un gioco»: qual è l’errore più comune da evitare?",
                "a": "Non colpevolizzare il minore se ha accettato regali: il predatore conta proprio sul suo senso di colpa per farlo tacere."
            },
            {
                "q": "«Pericolo Gaming: Più che un gioco»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: telefono Azzurro (19696); generazioni Connesse; polizia Postale. Chiedilo soprattutto se scopri che il minore ha inviato foto reali o ha fornito l'indirizzo di casa."
            },
            {
                "q": "«Pericolo Gaming: Più che un gioco»: qual è il primo passo?",
                "a": "Disabilita la chat vocale con estranei nelle impostazioni del gioco (Parental Control)."
            }
        ]
    },
    "grooming-indicators-kids": {
        "faqs": [
            {
                "q": "«La regola del \"Segreto Brutto\"»: qual è l’errore più comune da evitare?",
                "a": "Non demonizzare la tecnologia: il bambino smetterebbe di confidarsi per paura che gli venga tolto il gioco."
            },
            {
                "q": "«La regola del \"Segreto Brutto\"»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale; save the Children (Linee guida); telefono Azzurro (1.96.96). Chiedilo soprattutto se scopri che tuo figlio ha già inviato foto o video."
            },
            {
                "q": "«La regola del \"Segreto Brutto\"»: qual è il primo passo?",
                "a": "Insegna la regola: \"Se qualcuno ti chiede un segreto che ti fa sentire strano, dimmelo subito: non sarai mai sgridato\"."
            }
        ]
    },
    "child-fear-silent-crisis": {
        "faqs": [
            {
                "q": "«Se il minore ha paura e tace»: qual è l’errore più comune da evitare?",
                "a": "Non reagire con rabbia o shock se scopri foto o messaggi espliciti: il minore si chiuderebbe istantaneamente."
            },
            {
                "q": "«Se il minore ha paura e tace»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: 114 Emergenza Infanzia; telefono Azzurro; servizi Sociali / Psicologo scolastico. Chiedilo soprattutto sempre. In questi casi il supporto professionale di psicologi ed esperti di sicurezza è fondamentale."
            },
            {
                "q": "«Se il minore ha paura e tace»: qual è il primo passo?",
                "a": "Non sequestrare il telefono: per il minore è l'unico legame col problema e toglierlo aumenterebbe il panico."
            }
        ]
    },
    "cyberstalking-logic": {
        "faqs": [
            {
                "q": "«Cyberstalking: L'assedio digitale»: qual è l’errore più comune da evitare?",
                "a": "Non cercare di \"ragionare\" con lo stalker: la sua logica è ossessiva, non razionale."
            },
            {
                "q": "«Cyberstalking: L'assedio digitale»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale (commissariatodips.it); numero Nazionale Antiviolenza e Stalking 1522; centri Antiviolenza locali. Chiedilo soprattutto se senti ansia costante o hai paura di uscire di casa."
            },
            {
                "q": "«Cyberstalking: L'assedio digitale»: qual è il primo passo?",
                "a": "INTERROMPI OGNI RISPOSTA. Anche rispondere \"lasciami in pace\" dà allo stalker l'attenzione che cerca."
            }
        ]
    },
    "stalking-safety-plan": {
        "faqs": [
            {
                "q": "«Piano di sicurezza digitale personale»: qual è l’errore più comune da evitare?",
                "a": "Non postare mai foto in tempo reale (fallo quando te ne sei già andato dal luogo)."
            },
            {
                "q": "«Piano di sicurezza digitale personale»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: 1522 - Numero Antiviolenza; esperti di sicurezza digitale; polizia Postale. Chiedilo soprattutto se sospetti che il tuo telefono sia stato infettato da uno \"Stalkerware\"."
            },
            {
                "q": "«Piano di sicurezza digitale personale»: qual è il primo passo?",
                "a": "Cambia la password della tua Email e del Cloud (iCloud/Google) usando un dispositivo sicuro."
            }
        ]
    },
    "ex-partner-shared-accounts": {
        "faqs": [
            {
                "q": "«Ex partner e account condivisi»: qual è l’errore più comune da evitare?",
                "a": "Non sottovalutare gli account \"secondari\" (es: l'app del termostato o delle telecamere di casa)."
            },
            {
                "q": "«Ex partner e account condivisi»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: 1522 - Numero Antiviolenza; guida alla sicurezza personale di Apple e Controllo sicurezza dell’account Google; avvocato familiarista. Chiedilo soprattutto se la rottura è legata a violenza domestica: contatta centri specializzati PRIMA di cambiare password."
            },
            {
                "q": "«Ex partner e account condivisi»: qual è il primo passo?",
                "a": "Esci dai gruppi \"In famiglia\" (Apple/Google) se non sei tu l'organizzatore."
            }
        ]
    },
    "cyberstalking-legal-steps": {
        "faqs": [
            {
                "q": "«L'ammonimento del Questore»: qual è l’errore più comune da evitare?",
                "a": "Non cancellare i messaggi: sono la tua prova principale."
            },
            {
                "q": "«L'ammonimento del Questore»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: questore (Polizia di Stato) — anche tramite app YouPol o opuscolo «...questo NON è AMORE»; 1522 e Centri Antiviolenza (telefono o chat 1522.eu); forze dell'ordine (112 / Carabinieri). Chiedilo soprattutto sempre. Prima intervieni, più è efficace l'ammonimento."
            },
            {
                "q": "«L'ammonimento del Questore»: qual è il primo passo?",
                "a": "Raccogli tutte le prove (screenshot, registrazioni, email) in ordine cronologico."
            }
        ]
    },
    "unwanted-tracker-detection": {
        "faqs": [
            {
                "q": "«AirTag e tracker sconosciuti»: qual è l’errore più comune da evitare?",
                "a": "Non andare a casa tua o in luoghi privati se hai scoperto il tracker e non lo hai ancora disattivato: lo stalker vedrebbe l'indirizzo sulla mappa."
            },
            {
                "q": "«AirTag e tracker sconosciuti»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale / Carabinieri; supporto Apple (per AirTag); supporto Google (per avvisi Android). Chiedilo soprattutto sempre, se il tracker è stato trovato in un luogo nascosto (auto, fodera borsa): indica un intento persecutorio chiaro."
            },
            {
                "q": "«AirTag e tracker sconosciuti»: qual è il primo passo?",
                "a": "Usa l'app \"Dov'è\" (iPhone) o le impostazioni di sistema (Android) per far suonare il tracker e individuarlo fisicamente."
            }
        ]
    },
    "spyware-check-guide": {
        "faqs": [
            {
                "q": "«Come capire se hai uno Spyware»: qual è l’errore più comune da evitare?",
                "a": "Non cambiare le password principali dallo stesso telefono se sospetti ci sia un virus spia: l'hacker vedrebbe le nuove password mentre le digiti."
            },
            {
                "q": "«Come capire se hai uno Spyware»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: coalition Against Stalkerware; polizia Postale; centri Antiviolenza. Chiedilo soprattutto sempre. La rimozione di uno spyware può allertare lo stalker che ha perso l'accesso, provocando una reazione violenta offline."
            },
            {
                "q": "«Come capire se hai uno Spyware»: qual è il primo passo?",
                "a": "Controlla la lista delle app con \"Accesso speciale / Amministratori del dispositivo\" nelle impostazioni."
            }
        ]
    },
    "app-permissions-audit": {
        "faqs": [
            {
                "q": "«Permessi App: Chi sta spiando?»: qual è l’errore più comune da evitare?",
                "a": "Non installare app (file .APK su Android) al di fuori degli store ufficiali."
            },
            {
                "q": "«Permessi App: Chi sta spiando?»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: garante Privacy (Vademecum Smartphone); supporto ufficiale Apple/Google; esperto di sicurezza digitale. Chiedilo soprattutto se noti che i permessi che hai revocato si riattivano da soli (possibile segno di compromissione)."
            },
            {
                "q": "«Permessi App: Chi sta spiando?»: qual è il primo passo?",
                "a": "Vai nelle Impostazioni -> Privacy -> Gestione Permessi."
            }
        ]
    },
    "public-private-choice": {
        "faqs": [
            {
                "q": "«Profilo pubblico o privato: Cosa cambia»: qual è l’errore più comune da evitare?",
                "a": "Non accettare richieste di amicizia solo per far salire il numero di follower."
            },
            {
                "q": "«Profilo pubblico o privato: Cosa cambia»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: supporto ufficiale Meta / TikTok; genitori o insegnanti (se sei un minore); garante Privacy. Chiedilo soprattutto se, nonostante il profilo privato, continui a ricevere molestie o richieste insistenti."
            },
            {
                "q": "«Profilo pubblico o privato: Cosa cambia»: qual è il primo passo?",
                "a": "Imposta il profilo su \"Privato\" nelle impostazioni di Privacy del social."
            }
        ]
    },
    "app-permission-audit": {
        "faqs": [
            {
                "q": "«Audit dei Permessi: Chi ti spia?»: qual è l’errore più comune da evitare?",
                "a": "Non scaricare app \"Torcia\" o \"Calcolatrice\" che chiedono l'accesso ai contatti o alla posizione."
            },
            {
                "q": "«Audit dei Permessi: Chi ti spia?»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale; supporto ufficiale Android/Apple; esperti di Cybersecurity. Chiedilo soprattutto se noti che i permessi che hai revocato si riattivano da soli."
            },
            {
                "q": "«Audit dei Permessi: Chi ti spia?»: qual è il primo passo?",
                "a": "Vai in \"Impostazioni > Privacy > Gestione autorizzazioni\" (Android) o \"Impostazioni > Privacy e sicurezza\" (iOS)."
            }
        ]
    },
    "iphone-lost-protocol": {
        "faqs": [
            {
                "q": "«iPhone rubato: Protocollo emergenza»: qual è l’errore più comune da evitare?",
                "a": "NON rimuovere il dispositivo dal tuo account iCloud."
            },
            {
                "q": "«iPhone rubato: Protocollo emergenza»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: supporto Apple; polizia Postale; tuo operatore telefonico. Chiedilo soprattutto immediatamente."
            },
            {
                "q": "«iPhone rubato: Protocollo emergenza»: qual è il primo passo?",
                "a": "Accedi subito a iCloud.com/find da un qualunque browser."
            }
        ]
    },
    "android-lost-protocol": {
        "faqs": [
            {
                "q": "«Android perso: Blocco e localizzazione»: qual è l’errore più comune da evitare?",
                "a": "Non dimenticare di denunciare il furto portando con te il codice IMEI."
            },
            {
                "q": "«Android perso: Blocco e localizzazione»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: google Help Center; polizia Postale; operatore telefonico. Chiedilo soprattutto immediatamente."
            },
            {
                "q": "«Android perso: Blocco e localizzazione»: qual è il primo passo?",
                "a": "Vai su google.com/android/find."
            }
        ]
    },
    "digital-pact-family": {
        "faqs": [
            {
                "q": "«Come creare un patto digitale di famiglia»: quanto tempo serve?",
                "a": "Tempi indicativi: 30-60 minuti per la discussione."
            },
            {
                "q": "«Come creare un patto digitale di famiglia»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Come creare un patto digitale di famiglia»: qual è l’errore più comune da evitare?",
                "a": "Imporre il patto dall'alto senza ascoltare i figli."
            },
            {
                "q": "«Come creare un patto digitale di famiglia»: cosa devo avere a portata di mano?",
                "a": "Un foglio di carta o un documento digitale; tempo per parlarne insieme; figli che usano o iniziano a usare dispositivi digitali."
            }
        ]
    },
    "parental-control-setup": {
        "faqs": [
            {
                "q": "«Come impostare il Parental Control»: quanto tempo serve?",
                "a": "Tempi indicativi: 20 minuti."
            },
            {
                "q": "«Come impostare il Parental Control»: quanto costa?",
                "a": "Gratis (usando le funzioni integrate di sistema)."
            },
            {
                "q": "«Come impostare il Parental Control»: qual è l’errore più comune da evitare?",
                "a": "Pensare che il parental control sostituisca il dialogo."
            },
            {
                "q": "«Come impostare il Parental Control»: cosa devo avere a portata di mano?",
                "a": "Accesso agli account (Google o Apple) del figlio; smartphone del genitore; smartphone del figlio."
            }
        ]
    },
    "iscrizione-scuola-online": {
        "faqs": [
            {
                "q": "«Iscrizione scuola online»: in quali casi serve?",
                "a": "Durante la finestra temporale ministeriale (solitamente tra gennaio e febbraio)."
            },
            {
                "q": "«Iscrizione scuola online»: dove si fa?",
                "a": "Online sul portale Unica (unica.istruzione.gov.it)."
            },
            {
                "q": "«Iscrizione scuola online»: quanto tempo serve?",
                "a": "Tempi indicativi: 20 minuti."
            },
            {
                "q": "«Iscrizione scuola online»: qual è l’errore più comune da evitare?",
                "a": "Sbagliare il codice meccanografico (fondamentale per identificare la scuola esatta)."
            }
        ]
    },
    "pagopa-scuola": {
        "faqs": [
            {
                "q": "«PagoPA scuola»: in quali casi serve?",
                "a": "Quando la scuola emette un avviso di pagamento (gite, assicurazione, contributi volontari)."
            },
            {
                "q": "«PagoPA scuola»: dove si fa?",
                "a": "Portale PagoInRete o App IO."
            },
            {
                "q": "«PagoPA scuola»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti."
            },
            {
                "q": "«PagoPA scuola»: qual è l’errore più comune da evitare?",
                "a": "Cercare i pagamenti sul sito della scuola invece che sul portale ministeriale."
            }
        ]
    },
    "libri-cedole-scuola": {
        "faqs": [
            {
                "q": "«Libri e cedole»: in quali casi serve?",
                "a": "Tra giugno e settembre (periodo di acquisto libri e pubblicazione bandi)."
            },
            {
                "q": "«Libri e cedole»: dove si fa?",
                "a": "Libreria (per ritiro), Sito del Comune (per rimborsi)."
            },
            {
                "q": "«Libri e cedole»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti per la domanda online."
            },
            {
                "q": "«Libri e cedole»: qual è l’errore più comune da evitare?",
                "a": "Confondere la cedola (gratis per tutti alle elementari) con il buono libri (solo per ISEE basso alle medie/superiori)."
            }
        ]
    },
    "mensa-trasporto-scolastico": {
        "faqs": [
            {
                "q": "«Mensa e trasporto scolastico»: in quali casi serve?",
                "a": "Solitamente tra maggio e luglio, prima dell'inizio dell'anno scolastico."
            },
            {
                "q": "«Mensa e trasporto scolastico»: dove si fa?",
                "a": "Portale web del Comune di residenza."
            },
            {
                "q": "«Mensa e trasporto scolastico»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti."
            },
            {
                "q": "«Mensa e trasporto scolastico»: qual è l’errore più comune da evitare?",
                "a": "Pensare che l'iscrizione a scuola includa automaticamente la mensa (sono pratiche diverse)."
            }
        ]
    },
    "cyberbullismo-cosa-fare": {
        "faqs": [
            {
                "q": "«Cyberbullismo: cosa fare»: in quali casi serve?",
                "a": "Appena ti accorgi che un minore è bersaglio di attacchi sistematici online."
            },
            {
                "q": "«Cyberbullismo: cosa fare»: dove si fa?",
                "a": "Online (Garante/Polizia) e a Scuola."
            },
            {
                "q": "«Cyberbullismo: cosa fare»: quanto tempo serve?",
                "a": "Tempi indicativi: immediato (fase di emergenza)."
            },
            {
                "q": "«Cyberbullismo: cosa fare»: qual è l’errore più comune da evitare?",
                "a": "Pensare che basti bloccare l'utente (il bullo può creare altri profili o continuare in gruppi chiusi)."
            }
        ]
    },
    "sexting-minori-orientamento": {
        "faqs": [
            {
                "q": "«Sexting tra minori»: in quali casi serve?",
                "a": "Come prevenzione prima che inizino a usare i social, o subito se scopri uno scambio di foto."
            },
            {
                "q": "«Sexting tra minori»: dove si fa?",
                "a": "A casa (dialogo) e uffici giudiziari (se necessario)."
            },
            {
                "q": "«Sexting tra minori»: quanto tempo serve?",
                "a": "Tempi indicativi: continuativo."
            },
            {
                "q": "«Sexting tra minori»: qual è l’errore più comune da evitare?",
                "a": "Pensare che le app con messaggi che \"spariscono\" (Snapchat, Telegram) siano sicure (si possono fare screenshot o foto con un altro cellulare)."
            }
        ]
    },
    "grooming-scuola": {
        "faqs": [
            {
                "q": "«Grooming»: in quali casi serve?",
                "a": "Sempre come prevenzione, o se il minore mostra comportamenti sospetti (segretezza, regali da sconosciuti)."
            },
            {
                "q": "«Grooming»: dove si fa?",
                "a": "Online e Denuncia presso le autorità."
            },
            {
                "q": "«Grooming»: quanto tempo serve?",
                "a": "Tempi indicativi: monitoraggio costante."
            },
            {
                "q": "«Grooming»: qual è l’errore più comune da evitare?",
                "a": "Sottovalutare i \"regali\" digitali (skin dei giochi, valuta virtuale) usati per adescare."
            }
        ]
    },
    "privacy-foto-minori": {
        "faqs": [
            {
                "q": "«Privacy foto minori»: in quali casi serve?",
                "a": "Prima di caricare foto su Facebook, Instagram o siti scolastici."
            },
            {
                "q": "«Privacy foto minori»: dove si fa?",
                "a": "Impostazioni social e comportamento quotidiano."
            },
            {
                "q": "«Privacy foto minori»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti per impostare la privacy."
            },
            {
                "q": "«Privacy foto minori»: qual è l’errore più comune da evitare?",
                "a": "Pensare che cancellando la foto dal profilo questa sparisca dal web (qualcuno potrebbe averla già salvata)."
            }
        ]
    },
    "segnalazione-contenuti-online": {
        "faqs": [
            {
                "q": "«Segnalazione contenuti online»: in quali casi serve?",
                "a": "Quando ti imbatti in contenuti che violano la dignità, la privacy o la sicurezza di qualcuno."
            },
            {
                "q": "«Segnalazione contenuti online»: dove si fa?",
                "a": "All'interno delle App social."
            },
            {
                "q": "«Segnalazione contenuti online»: quanto tempo serve?",
                "a": "Tempi indicativi: 2 minuti."
            },
            {
                "q": "«Segnalazione contenuti online»: qual è l’errore più comune da evitare?",
                "a": "Pensare che una sola segnalazione porti alla rimozione immediata (spesso servono più segnalazioni o una revisione umana)."
            }
        ]
    },
    "bullismo-protocollo-scuola": {
        "faqs": [
            {
                "q": "«Bullismo: protocollo scuola»: in quali casi serve?",
                "a": "Quando si ha notizia di atti di bullismo avvenuti all'interno della scuola o che ne influenzano la vita scolastica."
            },
            {
                "q": "«Bullismo: protocollo scuola»: dove si fa?",
                "a": "Presso la sede scolastica."
            },
            {
                "q": "«Bullismo: protocollo scuola»: quanto tempo serve?",
                "a": "Tempi indicativi: variabile in base alla gravità."
            },
            {
                "q": "«Bullismo: protocollo scuola»: qual è l’errore più comune da evitare?",
                "a": "Pensare che la scuola non sia responsabile se il bullismo avviene appena fuori dai cancelli o via chat (la responsabilità educativa permane)."
            }
        ]
    },
    "dsa-bes-orientamento": {
        "faqs": [
            {
                "q": "«DSA/BES orientamento base»: in quali casi serve?",
                "a": "Quando gli insegnanti segnalano difficoltà o i genitori notano un affaticamento eccessivo nello studio."
            },
            {
                "q": "«DSA/BES orientamento base»: dove si fa?",
                "a": "ASL e Scuola."
            },
            {
                "q": "«DSA/BES orientamento base»: quanto tempo serve?",
                "a": "Tempi indicativi: alcuni mesi per l'iter diagnostico."
            },
            {
                "q": "«DSA/BES orientamento base»: qual è l’errore più comune da evitare?",
                "a": "Aspettare troppo tempo per la diagnosi sperando che il bambino \"sbocci\"."
            }
        ]
    },
    "sharenting-risks": {
        "faqs": [
            {
                "q": "«Sharenting: I rischi dell'orgoglio»: qual è l’errore più comune da evitare?",
                "a": "Non pubblicare foto con la divisa scolastica o loghi di associazioni sportive identificabili."
            },
            {
                "q": "«Sharenting: I rischi dell'orgoglio»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: garante Privacy (Segnalazione rimozione foto minori); polizia Postale; associazioni per la tutela dei minori (Save the Children). Chiedilo soprattutto se scopri che le foto di tuo figlio circolano su siti esterni o forum."
            },
            {
                "q": "«Sharenting: I rischi dell'orgoglio»: qual è il primo passo?",
                "a": "Imposta i tuoi profili social su \"Privato\" e consenti la vista solo ad amici stretti."
            }
        ]
    },
    "family-digital-agreement": {
        "faqs": [
            {
                "q": "«Patto digitale di famiglia»: qual è l’errore più comune da evitare?",
                "a": "Non imporre il patto senza discussione: ascolta le esigenze di tuo figlio."
            },
            {
                "q": "«Patto digitale di famiglia»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: save the Children Italia; rete dei Patti Digitali; pediatra / Psicologo infantile. Chiedilo soprattutto se noti che il minore non riesce assolutamente a rispettare i patti, manifestando una possibile dipendenza tecnologica."
            },
            {
                "q": "«Patto digitale di famiglia»: qual è il primo passo?",
                "a": "Scarica o scrivi un \"Patto di Famiglia\" (trovi modelli su Save the Children o Internet Matters)."
            }
        ]
    },
    "spid-recovery": {
        "faqs": [
            {
                "q": "«Come recuperare lo SPID»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti."
            },
            {
                "q": "«Come recuperare lo SPID»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Come recuperare lo SPID»: qual è l’errore più comune da evitare?",
                "a": "Cercare di recuperare la password su un provider diverso."
            },
            {
                "q": "«Come recuperare lo SPID»: cosa devo avere a portata di mano?",
                "a": "Codice Fiscale; nome del tuo provider SPID; accesso alla mail usata per la registrazione; cellulare associato allo SPID."
            }
        ]
    },
    "anpr-residenza": {
        "faqs": [
            {
                "q": "«Come fare il cambio di residenza online»: quanto tempo serve?",
                "a": "Tempi indicativi: 20-30 minuti per l'invio, circa 45 giorni per la chiusura pratica."
            },
            {
                "q": "«Come fare il cambio di residenza online»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Come fare il cambio di residenza online»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di inserire i dati catastali."
            },
            {
                "q": "«Come fare il cambio di residenza online»: cosa devo avere a portata di mano?",
                "a": "Dati catastali dell'immobile (o estremi contratto affitto); dati di tutti i componenti della famiglia che si trasferiscono; documento d'identità; SPID, CIE o CNS attivo."
            }
        ]
    },
    "cie-puk-recovery": {
        "faqs": [
            {
                "q": "«Come recuperare PIN/PUK della CIE»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti (online) o tempo di attesa allo sportello."
            },
            {
                "q": "«Come recuperare PIN/PUK della CIE»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Come recuperare PIN/PUK della CIE»: qual è l’errore più comune da evitare?",
                "a": "Confondere il PIN con il PUK."
            },
            {
                "q": "«Come recuperare PIN/PUK della CIE»: cosa devo avere a portata di mano?",
                "a": "Numero della CIE; email o numero di cellulare forniti al momento della richiesta; CIE fisica; accesso all'app CieID o portale CIE."
            }
        ]
    },
    "pagopa-payment": {
        "faqs": [
            {
                "q": "«Come pagare un avviso pagoPA»: quanto tempo serve?",
                "a": "Tempi indicativi: 2 minuti."
            },
            {
                "q": "«Come pagare un avviso pagoPA»: quanto costa?",
                "a": "Costo commissione variabile (da 0€ a circa 2€)."
            },
            {
                "q": "«Come pagare un avviso pagoPA»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di scaricare la ricevuta."
            },
            {
                "q": "«Come pagare un avviso pagoPA»: cosa devo avere a portata di mano?",
                "a": "Codice IUV (Codice Avviso) di 18 cifre; codice fiscale dell'ente creditore; avviso di pagamento (cartaceo o digitale); strumento di pagamento (carta, conto, app)."
            }
        ]
    },
    "it-wallet-documenti-digitali": {
        "faqs": [
            {
                "q": "«Come usare IT-Wallet su App IO»: quanto tempo serve?",
                "a": "Tempi indicativi: 3-5 minuti."
            },
            {
                "q": "«Come usare IT-Wallet su App IO»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come usare IT-Wallet su App IO»: qual è l’errore più comune da evitare?",
                "a": "Pensare che basti una foto o screenshot del documento fisico."
            },
            {
                "q": "«Come usare IT-Wallet su App IO»: cosa devo avere a portata di mano?",
                "a": "Credenziali SPID o PIN CIE; smartphone connesso a internet; SPID o CIE attiva; smartphone con App IO aggiornata."
            }
        ]
    },
    "naspi-stato-controllo": {
        "faqs": [
            {
                "q": "«Come controllare lo stato della NASpI»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti."
            },
            {
                "q": "«Come controllare lo stato della NASpI»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come controllare lo stato della NASpI»: qual è l’errore più comune da evitare?",
                "a": "Cercare il pagamento il giorno dopo la domanda (servono solitamente 30-45 giorni)."
            },
            {
                "q": "«Come controllare lo stato della NASpI»: cosa devo avere a portata di mano?",
                "a": "Credenziali di accesso; numero di protocollo della domanda (opzionale); domanda NASpI già inviata; credenziali SPID, CIE o CNS."
            }
        ]
    },
    "naspi-com-variazioni": {
        "faqs": [
            {
                "q": "«Come comunicare variazioni NASpI (NASpI-COM)»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti."
            },
            {
                "q": "«Come comunicare variazioni NASpI (NASpI-COM)»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come comunicare variazioni NASpI (NASpI-COM)»: qual è l’errore più comune da evitare?",
                "a": "Non comunicare l'inizio di un lavoro a chiamata anche se di un solo giorno."
            },
            {
                "q": "«Come comunicare variazioni NASpI (NASpI-COM)»: cosa devo avere a portata di mano?",
                "a": "Dati del nuovo datore di lavoro; data inizio attività; reddito lordo previsto per l'anno in corso; essere percettore di NASpI."
            }
        ]
    },
    "dimissioni-telematiche-guida": {
        "faqs": [
            {
                "q": "«Come fare le dimissioni telematiche»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti."
            },
            {
                "q": "«Come fare le dimissioni telematiche»: quanto costa?",
                "a": "Gratuito (online autonomamente)."
            },
            {
                "q": "«Come fare le dimissioni telematiche»: qual è l’errore più comune da evitare?",
                "a": "Sbagliare la data di decorrenza (va inserito il primo giorno in cui NON sei più al lavoro)."
            },
            {
                "q": "«Come fare le dimissioni telematiche»: cosa devo avere a portata di mano?",
                "a": "Codice Fiscale del datore di lavoro; email o PEC dell'azienda; data di decorrenza (il giorno DOPO l'ultimo giorno di lavoro); rapporto di lavoro subordinato attivo."
            }
        ]
    },
    "cpi-iscrizione-guida": {
        "faqs": [
            {
                "q": "«Come iscriversi al Centro per l’Impiego»: quanto tempo serve?",
                "a": "Tempi indicativi: 20 minuti (online) + colloquio."
            },
            {
                "q": "«Come iscriversi al Centro per l’Impiego»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come iscriversi al Centro per l’Impiego»: qual è l’errore più comune da evitare?",
                "a": "Pensare che l'iscrizione sia automatica con la NASpI (va completata col colloquio)."
            },
            {
                "q": "«Come iscriversi al Centro per l’Impiego»: cosa devo avere a portata di mano?",
                "a": "Documento di identità valido; codice Fiscale; curriculum Vitae aggiornato; titoli di studio (diplomi, lauree, certificati)."
            }
        ]
    },
    "did-procedura-online": {
        "faqs": [
            {
                "q": "«Come fare DID (Dichiarazione Immediata Disponibilità)»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti."
            },
            {
                "q": "«Come fare DID (Dichiarazione Immediata Disponibilità)»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come fare DID (Dichiarazione Immediata Disponibilità)»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di confermare la DID presso il CPI entro i termini."
            },
            {
                "q": "«Come fare DID (Dichiarazione Immediata Disponibilità)»: cosa devo avere a portata di mano?",
                "a": "Dati dell'ultimo rapporto di lavoro; titolo di studio; credenziali di accesso; essere privi di impiego."
            }
        ]
    },
    "patto-servizio-personalizzato": {
        "commonErrors": [
            "Non presentarsi alla convocazione del Centro per l'Impiego senza un giustificato motivo: può portare a decurtazione o perdita di NASpI e ADI.",
            "Firmare il patto senza leggere gli impegni: corsi, colloqui e ricerca attiva diventano obblighi verificabili.",
            "Non comunicare al CPI un nuovo lavoro o un cambio di domicilio, rendendo il patto non aggiornato."
        ],
        "faqs": [
            {
                "q": "«Patto di servizio»: qual è l’errore più comune da evitare?",
                "a": "Non presentarsi alla convocazione del Centro per l'Impiego senza un giustificato motivo: può portare a decurtazione o perdita di NASpI e ADI."
            },
            {
                "q": "«Patto di servizio»: qual è il primo passo?",
                "a": "Vieni convocato dal CPI dopo aver rilasciato la DID."
            }
        ]
    },
    "busta-paga-lettura": {
        "commonErrors": [
            "Guardare solo il netto senza confrontare ore, livello e paga base con il CCNL applicato.",
            "Ignorare il saldo di ferie e permessi: le ore non godute si perdono o si accumulano senza controllo.",
            "Buttare le buste paga: servono per contestazioni, TFR, mutui e verifica dei contributi negli anni."
        ],
        "faqs": [
            {
                "q": "«Busta paga: come leggerla»: qual è l’errore più comune da evitare?",
                "a": "Guardare solo il netto senza confrontare ore, livello e paga base con il CCNL applicato."
            },
            {
                "q": "«Busta paga: come leggerla»: qual è il primo passo?",
                "a": "Controlla la parte alta: dati anagrafici, inquadramento e CCNL."
            }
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
        ],
        "faqs": [
            {
                "q": "«Contratto determinato/indeterminato»: qual è l’errore più comune da evitare?",
                "a": "Firmare senza verificare tipo di contratto, durata, livello e CCNL indicati per iscritto."
            },
            {
                "q": "«Contratto determinato/indeterminato»: qual è il primo passo?",
                "a": "Indeterminato: stabilità, tutele crescenti, senza scadenza."
            }
        ]
    },
    "malattia-certificato-telematico": {
        "checklist": [
            "Vai dal medico di base (o pronto soccorso in caso di ricovero) già dal primo giorno di malattia",
            "Il medico trasmette il certificato telematico all’INPS rilasciandoti il numero di protocollo (PUC)",
            "Comunica tempestivamente l’assenza e il PUC al datore di lavoro secondo le modalità aziendali o del tuo CCNL",
            "Rispetta le fasce di reperibilità per le visite fiscali (per privati e pubblici verificate sulle circolari INPS vigenti)"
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
        ],
        "faqs": [
            {
                "q": "«Maternità/paternità base»: qual è l’errore più comune da evitare?",
                "a": "Presentare la domanda all'INPS dopo l'inizio del congedo: per alcuni periodi si rischia di perdere l'indennità."
            },
            {
                "q": "«Maternità/paternità base»: qual è il primo passo?",
                "a": "Maternità obbligatoria: 5 mesi (solitamente 2 prima e 3 dopo il parto)."
            }
        ]
    },
    "lavoro-nero-tutele": {
        "commonErrors": [
            "Non conservare prove del lavoro svolto (messaggi, turni, pagamenti, testimoni): senza prove è difficile far valere i diritti.",
            "Aspettare anni prima di agire: i crediti di lavoro hanno termini di prescrizione.",
            "Pensare che senza contratto non si abbia alcun diritto: retribuzione e contributi spettano comunque per il lavoro effettivamente prestato."
        ],
        "checklist": [
            "Il lavoro nero non ti dà contributi pensione, assicurazione INAIL e tutele in caso di licenziamento",
            "Se lavori in nero, puoi richiedere la regolarizzazione tramite i sindacati",
            "Puoi inviare una segnalazione (esposto) all'Ispettorato Nazionale del Lavoro (INL)",
            "Conserva prove del lavoro svolto (messaggi, testimoni, foto)"
        ],
        "faqs": [
            {
                "q": "«Lavoro nero: orientamento e tutele»: qual è l’errore più comune da evitare?",
                "a": "Non conservare prove del lavoro svolto (messaggi, turni, pagamenti, testimoni): senza prove è difficile far valere i diritti."
            },
            {
                "q": "«Lavoro nero: orientamento e tutele»: qual è il primo passo?",
                "a": "Il lavoro nero non ti dà contributi pensione, assicurazione INAIL e tutele in caso di licenziamento."
            }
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
    "passaporto-richiesta": {
        "faqs": [
            {
                "q": "«Passaporto: richiesta e rinnovo»: in quali casi serve?",
                "a": "Quando devi recarti fuori dall'Unione Europea o il tuo passaporto è scaduto/in scadenza."
            },
            {
                "q": "«Passaporto: richiesta e rinnovo»: qual è l’errore più comune da evitare?",
                "a": "Sottovalutare i tempi di attesa for l'appuntamento."
            },
            {
                "q": "«Passaporto: richiesta e rinnovo»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: ufficio Passaporti della Questura; commissariato di Pubblica Sicurezza. Chiedilo soprattutto se hai urgenza documentata (salute, lavoro, studio)."
            },
            {
                "q": "«Passaporto: richiesta e rinnovo»: cosa devo avere a portata di mano?",
                "a": "Modulo stampato della richiesta; documento di identità valido e fotocopia; 2 foto tessera identiche e recenti; ricevuta del pagamento pagoPA di 42,70€."
            }
        ]
    },
    "cambio-residenza-online": {
        "faqs": [
            {
                "q": "«Cambio residenza online (ANPR)»: in quali casi serve?",
                "a": "Quando ti trasferisci stabilmente in una nuova abitazione."
            },
            {
                "q": "«Cambio residenza online (ANPR)»: qual è l’errore più comune da evitare?",
                "a": "Sbagliare l'indicazione del titolo di occupazione dell'immobile."
            },
            {
                "q": "«Cambio residenza online (ANPR)»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: ufficio Anagrafe del Comune; supporto tecnico ANPR. Chiedilo soprattutto se il sistema restituisce errori sui dati anagrafici esistenti."
            },
            {
                "q": "«Cambio residenza online (ANPR)»: cosa devo avere a portata di mano?",
                "a": "Credenziali SPID/CIE/CNS; dati catastali dell'immobile o estremi registrazione contratto affitto; documenti di identità di tutti i componenti che si trasferiscono."
            }
        ]
    },
    "certificati-anagrafici-online": {
        "faqs": [
            {
                "q": "«Certificati anagrafici online»: in quali casi serve?",
                "a": "Quando una banca, un datore di lavoro o un ufficio pubblico ti chiede un certificato ufficiale."
            },
            {
                "q": "«Certificati anagrafici online»: qual è l’errore più comune da evitare?",
                "a": "Sbagliare il motivo dell'esenzione dal bollo."
            },
            {
                "q": "«Certificati anagrafici online»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: ufficio Anagrafe; assistenza portale ANPR. Chiedilo soprattutto se i dati nel certificato risultano errati."
            },
            {
                "q": "«Certificati anagrafici online»: cosa devo avere a portata di mano?",
                "a": "Credenziali di accesso digitali (SPID o CIE); conoscenza dell'uso del certificato (es. mutuo, sport, successione)."
            }
        ]
    },
    "codice-fiscale-richiesta": {
        "faqs": [
            {
                "q": "«Codice fiscale: richiesta e duplicato»: in quali casi serve?",
                "a": "In caso di smarrimento della tessera o necessità di certificato ufficiale di attribuzione."
            },
            {
                "q": "«Codice fiscale: richiesta e duplicato»: qual è l’errore più comune da evitare?",
                "a": "Confondere il codice fiscale con la tessera sanitaria (la tessera lo contiene)."
            },
            {
                "q": "«Codice fiscale: richiesta e duplicato»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: agenzia delle Entrate (Uffici territoriali); contact center Agenzia delle Entrate. Chiedilo soprattutto in caso di omocodia (due persone con dati che generano lo stesso codice)."
            },
            {
                "q": "«Codice fiscale: richiesta e duplicato»: cosa devo avere a portata di mano?",
                "a": "SPID, CIE o CNS per l'accesso; dati anagrafici esatti."
            }
        ]
    },
    "tessera-sanitaria-europea": {
        "faqs": [
            {
                "q": "«Tessera sanitaria europea (TEAM)»: in quali casi serve?",
                "a": "Prima di mettersi in viaggio per un paese dell'Unione Europea, Svizzera, Norvegia, Islanda o Liechtenstein."
            },
            {
                "q": "«Tessera sanitaria europea (TEAM)»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare la tessera a casa pensando che basti la foto sul telefono."
            },
            {
                "q": "«Tessera sanitaria europea (TEAM)»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: ASL di appartenenza; ministero della Salute. Chiedilo soprattutto se perdi la tessera mentre sei all'estero (richiedi certificato sostitutivo alla ASL)."
            },
            {
                "q": "«Tessera sanitaria europea (TEAM)»: cosa devo avere a portata di mano?",
                "a": "Tessera Sanitaria valida; documento di identità."
            }
        ]
    },
    "cie-pin-puk-smarriti": {
        "faqs": [
            {
                "q": "«CIE: PIN/PUK smarriti»: in quali casi serve?",
                "a": "Quando hai perso i fogli ricevuti durante la richiesta o la consegna della CIE."
            },
            {
                "q": "«CIE: PIN/PUK smarriti»: qual è l’errore più comune da evitare?",
                "a": "Confondere PIN (per accesso) e PUK (per sbloccare il PIN)."
            },
            {
                "q": "«CIE: PIN/PUK smarriti»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: ufficio Anagrafe del Comune; supporto portale CIE. Chiedilo soprattutto se non riesci a recuperare i codici tramite app."
            },
            {
                "q": "«CIE: PIN/PUK smarriti»: cosa devo avere a portata di mano?",
                "a": "La Carta di Identità Elettronica fisica; smartphone con NFC; email o numero di cellulare forniti al momento della richiesta."
            }
        ]
    },
    "spid-recupero-credenziali": {
        "faqs": [
            {
                "q": "«SPID: recupero credenziali»: in quali casi serve?",
                "a": "Quando non ricordi più i dati di accesso o l'app del provider non ti riconosce."
            },
            {
                "q": "«SPID: recupero credenziali»: qual è l’errore più comune da evitare?",
                "a": "Non avere più accesso alla vecchia email usata per lo SPID."
            },
            {
                "q": "«SPID: recupero credenziali»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: assistenza clienti del Provider SPID (es. Poste, Aruba, Lepida). Chiedilo soprattutto se non hai più accesso né a email né a cellulare (serve contattare l'assistenza clienti del provider)."
            },
            {
                "q": "«SPID: recupero credenziali»: cosa devo avere a portata di mano?",
                "a": "Codice Fiscale; accesso all'email usata per la registrazione; cellulare associato allo SPID per ricevere SMS/OTP."
            }
        ]
    },
    "pec-guida-pratica": {
        "faqs": [
            {
                "q": "«PEC: quando serve davvero»: in quali casi serve?",
                "a": "Per disdire contratti, inviare comunicazioni formali alla PA, partecipare a concorsi pubblici o gestire controversie."
            },
            {
                "q": "«PEC: quando serve davvero»: qual è l’errore più comune da evitare?",
                "a": "Lasciare che la PEC si riempia (se è piena, i messaggi non vengono consegnati)."
            },
            {
                "q": "«PEC: quando serve davvero»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: gestore del servizio PEC; AgID (per regole generali). Chiedilo soprattutto se non ricevi la ricevuta di consegna."
            },
            {
                "q": "«PEC: quando serve davvero»: cosa devo avere a portata di mano?",
                "a": "Documento di identità per l'attivazione; codice Fiscale; carta di credito o PayPal per il pagamento."
            }
        ]
    },
    "firma-digitale-guida": {
        "faqs": [
            {
                "q": "«Firma digitale: cos'è e quando usarla»: in quali casi serve?",
                "a": "Per firmare contratti, bilanci, dichiarazioni ufficiali o atti notarili digitali."
            },
            {
                "q": "«Firma digitale: cos'è e quando usarla»: qual è l’errore più comune da evitare?",
                "a": "Far scadere i certificati di firma (vanno rinnovati ogni 3 anni)."
            },
            {
                "q": "«Firma digitale: cos'è e quando usarla»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: gestore della firma digitale; AgID (per elenco certificatori). Chiedilo soprattutto in caso di errore \"Certificato non valido\"."
            },
            {
                "q": "«Firma digitale: cos'è e quando usarla»: cosa devo avere a portata di mano?",
                "a": "Documento di identità per il riconoscimento; smartphone per la firma remota o computer per Smart Card; connessione internet."
            }
        ]
    },
    "passaporto-minori": {
        "faqs": [
            {
                "q": "«Passaporto per minori»: qual è l’errore più comune da evitare?",
                "a": "Non pensare che basti l'iscrizione sul passaporto dei genitori (non è più valida)."
            },
            {
                "q": "«Passaporto per minori»: cosa devo avere a portata di mano?",
                "a": "Assenso di entrambi i genitori (firmato davanti al pubblico ufficiale o con copia documento)."
            },
            {
                "q": "«Passaporto per minori»: qual è il primo passo?",
                "a": "Prenota l'appuntamento online a nome del minore."
            }
        ]
    },
    "documento-smarrito-rubato": {
        "commonErrors": [
            "Rimandare la denuncia: in caso di furto d'identità la data della denuncia ti tutela.",
            "Dimenticare di bloccare carte, SIM e accessi digitali che erano nello stesso portafoglio o telefono.",
            "Usare un documento ritrovato dopo averne denunciato lo smarrimento: è stato annullato e va riconsegnato."
        ],
        "faqs": [
            {
                "q": "«Documento smarrito o rubato»: qual è l’errore più comune da evitare?",
                "a": "Rimandare la denuncia: in caso di furto d'identità la data della denuncia ti tutela."
            },
            {
                "q": "«Documento smarrito o rubato»: qual è il primo passo?",
                "a": "Fai subito denuncia presso il comando di Polizia o Carabinieri più vicino."
            }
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
        ],
        "faqs": [
            {
                "q": "«Codice fiscale per stranieri»: qual è l’errore più comune da evitare?",
                "a": "Usare un codice fiscale calcolato da siti online: vale solo quello attribuito dall'Agenzia delle Entrate."
            },
            {
                "q": "«Codice fiscale per stranieri»: cosa devo avere a portata di mano?",
                "a": "Passaporto valido con eventuale visto; permesso di soggiorno o ricevuta della richiesta; modello AA4/8 compilato."
            },
            {
                "q": "«Codice fiscale per stranieri»: qual è il primo passo?",
                "a": "Se hai un visto per motivi di lavoro o famiglia, il codice fiscale viene spesso attribuito dallo Sportello Unico per l’Immigrazione."
            }
        ]
    },
    "spid-scelta-provider": {
        "commonErrors": [
            "Scegliere un provider con riconoscimento via webcam a pagamento senza verificare le alternative gratuite.",
            "Registrarsi con un numero di telefono o una email che non controlli più: rende difficile il recupero delle credenziali.",
            "Credere che serva un nuovo SPID per ogni servizio: una sola identità vale per tutte le amministrazioni."
        ],
        "faqs": [
            {
                "q": "«SPID: scelta del provider»: qual è l’errore più comune da evitare?",
                "a": "Scegliere un provider con riconoscimento via webcam a pagamento senza verificare le alternative gratuite."
            },
            {
                "q": "«SPID: scelta del provider»: qual è il primo passo?",
                "a": "Vai sul sito ufficiale spid.gov.it e confronta i \"Identity Provider\"."
            }
        ]
    },
    "it-wallet-documenti-digitali-app-io": {
        "faqs": [
            {
                "q": "«IT-Wallet su App IO: patente e tessera sanitaria digitale»: in quali casi serve?",
                "a": "Quando vuoi avere i tuoi documenti sempre disponibili sullo smartphone con valore legale o durante i controlli delle forze di polizia."
            },
            {
                "q": "«IT-Wallet su App IO: patente e tessera sanitaria digitale»: qual è l’errore più comune da evitare?",
                "a": "Credere che basti salvare una foto della patente nella galleria del telefono."
            },
            {
                "q": "«IT-Wallet su App IO: patente e tessera sanitaria digitale»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: assistenza in-app di App IO (PagoPA S.p.A.); motorizzazione Civile (per incongruenze sulla patente); agenzia delle Entrate / Sogei (per anomalie sulla tessera sanitaria). Chiedilo soprattutto se i dati del documento risultano disallineati rispetto alla patente fisica."
            },
            {
                "q": "«IT-Wallet su App IO: patente e tessera sanitaria digitale»: cosa devo avere a portata di mano?",
                "a": "Identità digitale SPID o carta d'identità elettronica CIE con PIN/PUK; smartphone con sistema operativo aggiornato e fotocamera/biometria attiva; numero della patente o codice fiscale."
            }
        ]
    },
    "busta-paga-lettura-guida": {
        "faqs": [
            {
                "q": "«Come leggere una busta paga base»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti."
            },
            {
                "q": "«Come leggere una busta paga base»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come leggere una busta paga base»: qual è l’errore più comune da evitare?",
                "a": "Confondere il \"Lordo\" con il \"Netto\"."
            },
            {
                "q": "«Come leggere una busta paga base»: cosa devo avere a portata di mano?",
                "a": "L'ultima busta paga ricevuta; il contratto di assunzione per verificare il livello; avere un contratto di lavoro subordinato; ricevere regolarmente il cedolino (cartaceo o digitale)."
            }
        ]
    },
    "tfr-controllo-guida": {
        "faqs": [
            {
                "q": "«Come controllare il TFR»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti."
            },
            {
                "q": "«Come controllare il TFR»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come controllare il TFR»: qual è l’errore più comune da evitare?",
                "a": "Pensare che il TFR in busta paga sia già al netto delle tasse (verrà tassato alla fine)."
            },
            {
                "q": "«Come controllare il TFR»: cosa devo avere a portata di mano?",
                "a": "Ultime buste paga dell'anno; certificazione Unica (CU) dell'anno precedente; almeno 6 mesi di anzianità lavorativa; credenziali SPID o CIE."
            }
        ]
    },
    "documenti-colloquio-preparazione": {
        "faqs": [
            {
                "q": "«Come preparare documenti per un colloquio»: quanto tempo serve?",
                "a": "Tempi indicativi: 30 minuti di preparazione."
            },
            {
                "q": "«Come preparare documenti per un colloquio»: quanto costa?",
                "a": "Pochi euro per le stampe."
            },
            {
                "q": "«Come preparare documenti per un colloquio»: qual è l’errore più comune da evitare?",
                "a": "Portare un CV vecchio o con errori di battitura."
            },
            {
                "q": "«Come preparare documenti per un colloquio»: cosa devo avere a portata di mano?",
                "a": "Copie cartacee del CV aggiornato; documento di identità e Codice Fiscale; eventuali certificati o diplomi originali/copie; portfolio lavori (se applicabile)."
            }
        ]
    },
    "scelta-caf-patronato-sindacato": {
        "faqs": [
            {
                "q": "«Come capire se serve CAF, patronato o sindacato»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti di lettura."
            },
            {
                "q": "«Come capire se serve CAF, patronato o sindacato»: quanto costa?",
                "a": "Variabile (spesso gratuito per gli iscritti o con tariffe agevolate)."
            },
            {
                "q": "«Come capire se serve CAF, patronato o sindacato»: qual è l’errore più comune da evitare?",
                "a": "Andare al CAF per chiedere la pensione (serve il Patronato)."
            },
            {
                "q": "«Come capire se serve CAF, patronato o sindacato»: cosa devo avere a portata di mano?",
                "a": "Descrizione chiara del problema o della pratica da svolgere; necessità di assistenza fiscale, previdenziale o lavorativa."
            }
        ]
    },
    "contratto-lavoro-controllo-guida": {
        "faqs": [
            {
                "q": "«Contratto di lavoro: cosa controllare»: quanto tempo serve?",
                "a": "Tempi indicativi: 20 minuti."
            },
            {
                "q": "«Contratto di lavoro: cosa controllare»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Contratto di lavoro: cosa controllare»: qual è l’errore più comune da evitare?",
                "a": "Firmare senza sapere quanto sarà il netto mensile."
            },
            {
                "q": "«Contratto di lavoro: cosa controllare»: cosa devo avere a portata di mano?",
                "a": "Documento di identità; codice Fiscale; calcolatrice per il calcolo lordo/netto; bozza di contratto ricevuta."
            }
        ]
    },
    "malattia-certificato-medico-guida": {
        "faqs": [
            {
                "q": "«Malattia e certificato medico»: quanto tempo serve?",
                "a": "Tempi indicativi: 1 ora (per la visita)."
            },
            {
                "q": "«Malattia e certificato medico»: quanto costa?",
                "a": "Gratuito (visita medica di base)."
            },
            {
                "q": "«Malattia e certificato medico»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di avvisare il datore via mail o telefono."
            },
            {
                "q": "«Malattia e certificato medico»: cosa devo avere a portata di mano?",
                "a": "Tessera Sanitaria; indirizzo completo di reperibilità; stato di malattia."
            }
        ]
    },
    "stage-tirocinio-diritti-guida": {
        "faqs": [
            {
                "q": "«Stage/tirocinio: diritti minimi»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti."
            },
            {
                "q": "«Stage/tirocinio: diritti minimi»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Stage/tirocinio: diritti minimi»: qual è l’errore più comune da evitare?",
                "a": "Confondere lo stage con un lavoro dipendente (non c'è obbligo di ferie o malattia pagata)."
            },
            {
                "q": "«Stage/tirocinio: diritti minimi»: cosa devo avere a portata di mano?",
                "a": "Progetto Formativo Individuale (PFI); convenzione di tirocinio; inizio di un tirocinio extra-curriculare."
            }
        ]
    },
    "lavoro-nero-orientamento-guida": {
        "faqs": [
            {
                "q": "«Lavoro nero: orientamento e aiuto»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti."
            },
            {
                "q": "«Lavoro nero: orientamento e aiuto»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Lavoro nero: orientamento e aiuto»: qual è l’errore più comune da evitare?",
                "a": "Pensare che senza contratto non si abbiano diritti (i diritti esistono anche nel lavoro di fatto)."
            },
            {
                "q": "«Lavoro nero: orientamento e aiuto»: cosa devo avere a portata di mano?",
                "a": "Prove del rapporto di lavoro (foto, messaggi, testimoni); diario dei giorni e delle ore lavorate; situazione di lavoro irregolare (totale o parziale)."
            }
        ]
    },
    "registrazione-locazione": {
        "faqs": [
            {
                "q": "«Come registrare un contratto di locazione»: in quali casi serve?",
                "a": "Entro 30 giorni dalla data di stipula o dalla data di decorrenza (se anteriore)."
            },
            {
                "q": "«Come registrare un contratto di locazione»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di registrare le proroghe o le risoluzioni anticipate."
            },
            {
                "q": "«Come registrare un contratto di locazione»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: agenzia delle Entrate; centri di Assistenza Fiscale (CAF); sindacati Inquilini. Chiedilo soprattutto se il proprietario non ti consegna la ricevuta di registrazione."
            },
            {
                "q": "«Come registrare un contratto di locazione»: cosa devo avere a portata di mano?",
                "a": "Contratto firmato in PDF; dati catastali (Foglio, Particella, Subalterno); IBAN per il pagamento delle imposte."
            }
        ]
    },
    "voltura-luce-gas": {
        "faqs": [
            {
                "q": "«Come fare voltura luce/gas»: in quali casi serve?",
                "a": "Immediatamente dopo essere entrati nella nuova casa se i contatori sono ancora accesi."
            },
            {
                "q": "«Come fare voltura luce/gas»: qual è l’errore più comune da evitare?",
                "a": "Confondere voltura e subentro."
            },
            {
                "q": "«Come fare voltura luce/gas»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: ARERA (Autorità di Regolazione); sportello per il consumatore energia; associazioni consumatori. Chiedilo soprattutto se il fornitore ti chiede di pagare bollette non tue."
            },
            {
                "q": "«Come fare voltura luce/gas»: cosa devo avere a portata di mano?",
                "a": "Codice POD e PDR; lettura del contatore; documento di identità e codice fiscale; IBAN per la domiciliazione."
            }
        ]
    },
    "subentro-utenze": {
        "faqs": [
            {
                "q": "«Come fare subentro utenze»: in quali casi serve?",
                "a": "Almeno una settimana prima del trasloco per avere i servizi pronti."
            },
            {
                "q": "«Come fare subentro utenze»: qual è l’errore più comune da evitare?",
                "a": "Non essere in casa quando passa il tecnico per il gas."
            },
            {
                "q": "«Come fare subentro utenze»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: sportello per il consumatore Energia; ARERA; fornitore scelto. Chiedilo soprattutto se il contatore è piombato per morosità e il fornitore rifiuta il subentro."
            },
            {
                "q": "«Come fare subentro utenze»: cosa devo avere a portata di mano?",
                "a": "Codice POD/PDR; documento di identità; titolo di possesso (data contratto affitto); dati catastali."
            }
        ]
    },
    "gestione-cauzione-non-restituita": {
        "faqs": [
            {
                "q": "«Come gestire cauzione non restituita»: in quali casi serve?",
                "a": "Al momento della riconsegna delle chiavi o subito dopo."
            },
            {
                "q": "«Come gestire cauzione non restituita»: qual è l’errore più comune da evitare?",
                "a": "Andarsene senza un verbale scritto e firmato."
            },
            {
                "q": "«Come gestire cauzione non restituita»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: sindacati Inquilini; avvocati civilisti; organismi di Mediazione. Chiedilo soprattutto se il proprietario trattiene l'intera somma per \"usura normale\" (non può farlo)."
            },
            {
                "q": "«Come gestire cauzione non restituita»: cosa devo avere a portata di mano?",
                "a": "Copia del contratto con ricevuta versamento cauzione; verbale di riconsegna firmato; foto dello stato dell'immobile a fine locazione."
            }
        ]
    },
    "condominio-spese": {
        "commonErrors": [
            "Pagare spese straordinarie da inquilino senza verificare contratto e ripartizione di legge.",
            "Non chiedere il rendiconto annuale e i giustificativi all'amministratore prima di pagare i conguagli.",
            "Saltare le rate condominiali: l'amministratore può agire per il recupero con decreto ingiuntivo."
        ],
        "faqs": [
            {
                "q": "«Condominio: spese ordinarie/straordinarie»: qual è l’errore più comune da evitare?",
                "a": "Pagare spese straordinarie da inquilino senza verificare contratto e ripartizione di legge."
            },
            {
                "q": "«Condominio: spese ordinarie/straordinarie»: qual è il primo passo?",
                "a": "Controlla la tabella di ripartizione spese allegata al contratto."
            }
        ]
    },
    "orientamento-sfratto": {
        "faqs": [
            {
                "q": "«Come capire cosa fare dopo uno sfratto (orientamento base)»: in quali casi serve?",
                "a": "Non appena ricevi l'atto di citazione per sfratto o la notifica del precetto."
            },
            {
                "q": "«Come capire cosa fare dopo uno sfratto (orientamento base)»: qual è l’errore più comune da evitare?",
                "a": "Pensare che la presenza di bambini blocchi automaticamente lo sfratto (lo rallenta soltanto)."
            },
            {
                "q": "«Come capire cosa fare dopo uno sfratto (orientamento base)»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: sindacati Inquilini (SUNIA, SICET, ecc.); servizi Sociali Comunali; agenzia Sociale per la Casa; avvocato di Strada. Chiedilo soprattutto se ricevi il \"Preccetto\" o il \"Preavviso di rilascio\"."
            },
            {
                "q": "«Come capire cosa fare dopo uno sfratto (orientamento base)»: cosa devo avere a portata di mano?",
                "a": "Atto di convalida dello sfratto; attestazione ISEE aggiornata; certificati medici se presenti persone fragili nel nucleo."
            }
        ]
    },
    "bonus-affitto-comunali": {
        "faqs": [
            {
                "q": "«Come cercare bonus affitto comunali»: in quali casi serve?",
                "a": "Periodicamente, verificando i bandi solitamente pubblicati tra autunno e primavera."
            },
            {
                "q": "«Come cercare bonus affitto comunali»: qual è l’errore più comune da evitare?",
                "a": "Mancato aggiornamento dell'ISEE."
            },
            {
                "q": "«Come cercare bonus affitto comunali»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: ufficio Relazioni con il Pubblico (URP) del Comune; CAF; sindacati Inquilini. Chiedilo soprattutto se il sito del Comune è poco chiaro."
            },
            {
                "q": "«Come cercare bonus affitto comunali»: cosa devo avere a portata di mano?",
                "a": "Attestazione ISEE; contratto di locazione registrato; ricevute di pagamento dell'affitto dell'anno corrente; copia documento identità."
            }
        ]
    },
    "tari-cambio-casa": {
        "faqs": [
            {
                "q": "«Come fare TARI dopo cambio casa»: in quali casi serve?",
                "a": "Entro 90 giorni dal trasloco (o secondo il termine previsto dal regolamento comunale)."
            },
            {
                "q": "«Come fare TARI dopo cambio casa»: qual è l’errore più comune da evitare?",
                "a": "Dichiarare meno metri quadri del reale (rischio accertamento)."
            },
            {
                "q": "«Come fare TARI dopo cambio casa»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: ufficio Tributi del Comune; sportello Tari gestore locale; CAF. Chiedilo soprattutto se l'immobile è vuoto e privo di utenze (potresti avere diritto all'esenzione)."
            },
            {
                "q": "«Come fare TARI dopo cambio casa»: cosa devo avere a portata di mano?",
                "a": "Dati catastali (Foglio, Particella, Subalterno); metri quadri calpestabili; numero componenti del nucleo familiare; data di inizio occupazione (es. data trasloco)."
            }
        ]
    },
    "isee-documenti-necessari": {
        "faqs": [
            {
                "q": "«ISEE: documenti necessari»: in quali casi serve?",
                "a": "Ogni anno, solitamente a gennaio, per rinnovare le prestazioni sociali (es. Assegno Unico, Bonus Sociali)."
            },
            {
                "q": "«ISEE: documenti necessari»: qual è l’errore più comune da evitare?",
                "a": "Usare i dati dell'anno scorso invece di quelli di due anni fa."
            },
            {
                "q": "«ISEE: documenti necessari»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: CAF (Centri Assistenza Fiscale); patronati; sito web INPS (ISEE Precompilato). Chiedilo soprattutto se hai una situazione familiare complessa (es. genitori non conviventi)."
            },
            {
                "q": "«ISEE: documenti necessari»: cosa devo avere a portata di mano?",
                "a": "Stato di famiglia e codici fiscali; saldo e giacenza media conti al 31/12 (di 2 anni fa); dati patrimoniali immobiliari e mobiliari; certificato di invalidità (se presente)."
            }
        ]
    },
    "bonus-sociali-energia": {
        "faqs": [
            {
                "q": "«Bonus sociali energia/gas/acqua»: in quali casi serve?",
                "a": "Automaticamente dopo aver ottenuto l'attestazione ISEE valida."
            },
            {
                "q": "«Bonus sociali energia/gas/acqua»: qual è l’errore più comune da evitare?",
                "a": "Pensare che serva una domanda specifica per i bonus per disagio economico."
            },
            {
                "q": "«Bonus sociali energia/gas/acqua»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: ARERA; sportello per il consumatore; comune (solo per disagio fisico); SGAE. Chiedilo soprattutto se nonostante l'ISEE sotto soglia il bonus non compare dopo qualche mese."
            },
            {
                "q": "«Bonus sociali energia/gas/acqua»: cosa devo avere a portata di mano?",
                "a": "Attestazione ISEE valida; bolletta per verifica dati intestatario."
            }
        ]
    },
    "residenza-senza-dimora": {
        "faqs": [
            {
                "q": "«Residenza senza dimora»: in quali casi serve?",
                "a": "Quando si vive in strada, in centri di accoglienza o in situazioni di precarietà abitativa estrema."
            },
            {
                "q": "«Residenza senza dimora»: qual è l’errore più comune da evitare?",
                "a": "Pensare che la residenza fittizia comporti la perdita di altri sussidi."
            },
            {
                "q": "«Residenza senza dimora»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: servizi Sociali del Comune; associazioni di tutela dei senzatetto (es. avvocato di strada); garante dei diritti delle persone private della libertà. Chiedilo soprattutto se l'ufficio anagrafe rifiuta l'iscrizione nonostante la dichiarazione."
            },
            {
                "q": "«Residenza senza dimora»: cosa devo avere a portata di mano?",
                "a": "Documento di identità (se posseduto); eventuale verbale di perdita dell'alloggio; recapito telefonico o email."
            }
        ]
    },
    "riscaldamento-zone-climatiche": {
        "faqs": [
            {
                "q": "«Riscaldamento: regole di accensione, zone e controlli caldaia»: in quali casi serve?",
                "a": "All’inizio della stagione autunno/inverno e prima di accendere l’impianto autonomo o centralizzato."
            },
            {
                "q": "«Riscaldamento: regole di accensione, zone e controlli caldaia»: qual è l’errore più comune da evitare?",
                "a": "Confondere la data della propria zona climatica (es. Zona E dal 15 ottobre, Zona D dal 1° novembre)."
            },
            {
                "q": "«Riscaldamento: regole di accensione, zone e controlli caldaia»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: tecnico abilitato manutentore impianti termici; amministratore di condominio; sportello energia del Comune o della Regione. Chiedilo soprattutto se la caldaia va in blocco o la pressione scende sotto 1 bar."
            },
            {
                "q": "«Riscaldamento: regole di accensione, zone e controlli caldaia»: cosa devo avere a portata di mano?",
                "a": "Libretto di impianto termico; recapito del manutentore abilitato della caldaia; chiavetta per la valvola di sfiato dei termosifoni."
            }
        ]
    },
    "bloccare-carta-clonata": {
        "faqs": [
            {
                "q": "«Come bloccare una carta clonata»: in quali casi serve?",
                "a": "Appena ricevi un SMS di pagamento sospetto o non trovi più la carta."
            },
            {
                "q": "«Come bloccare una carta clonata»: quanto tempo serve?",
                "a": "Tempi indicativi: 2 minuti."
            },
            {
                "q": "«Come bloccare una carta clonata»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come bloccare una carta clonata»: qual è l’errore più comune da evitare?",
                "a": "Pensare che bloccare l'account della banca blocchi anche la carta fisica."
            }
        ]
    },
    "disconoscere-operazione-bancaria": {
        "faqs": [
            {
                "q": "«Come disconoscere un’operazione bancaria»: in quali casi serve?",
                "a": "Subito, appena scopri un addebito che non hai autorizzato. Il termine massimo di legge è di 13 mesi dalla data dell'addebito."
            },
            {
                "q": "«Come disconoscere un’operazione bancaria»: quanto tempo serve?",
                "a": "Tempi indicativi: 30 minuti per la pratica, fino a 30 giorni per il rimborso."
            },
            {
                "q": "«Come disconoscere un’operazione bancaria»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come disconoscere un’operazione bancaria»: qual è l’errore più comune da evitare?",
                "a": "Non allegare la denuncia (obbligatoria per il rimborso)."
            }
        ]
    },
    "reagire-bonifico-truffa": {
        "faqs": [
            {
                "q": "«Come reagire a un bonifico truffa (Primi 10 min)»: in quali casi serve?",
                "a": "Immediatamente dopo aver realizzato che il destinatario è un truffatore."
            },
            {
                "q": "«Come reagire a un bonifico truffa (Primi 10 min)»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti."
            },
            {
                "q": "«Come reagire a un bonifico truffa (Primi 10 min)»: quanto costa?",
                "a": "Costo commissionale del richiamo bonifico (variabile)."
            },
            {
                "q": "«Come reagire a un bonifico truffa (Primi 10 min)»: qual è l’errore più comune da evitare?",
                "a": "Pensare che la banca possa annullare un bonifico istantaneo con un click."
            }
        ]
    },
    "capire-chiamata-banca-falsa": {
        "faqs": [
            {
                "q": "«Come capire se una chiamata della banca è falsa»: in quali casi serve?",
                "a": "Ogni volta che ricevi una chiamata inaspettata dalla \"banca\", anche se il numero sembra quello vero."
            },
            {
                "q": "«Come capire se una chiamata della banca è falsa»: quanto tempo serve?",
                "a": "Tempi indicativi: 2 minuti."
            },
            {
                "q": "«Come capire se una chiamata della banca è falsa»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come capire se una chiamata della banca è falsa»: qual è l’errore più comune da evitare?",
                "a": "Fidarsi perché il numero sul display è quello vero della banca (tecnica dello spoofing)."
            }
        ]
    },
    "contestare-pagamento-paypal": {
        "faqs": [
            {
                "q": "«Come contestare un pagamento PayPal»: in quali casi serve?",
                "a": "Quando l'oggetto non arriva, è rotto o è diverso dalla descrizione."
            },
            {
                "q": "«Come contestare un pagamento PayPal»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti per l'apertura, fino a 20 giorni per la risoluzione."
            },
            {
                "q": "«Come contestare un pagamento PayPal»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come contestare un pagamento PayPal»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di convertire la contestazione in reclamo (se non lo fai, la pratica si chiude da sola)."
            }
        ]
    },
    "reagire-truffa-marketplace": {
        "faqs": [
            {
                "q": "«Come reagire a truffa marketplace (Vinted/eBay/Subito)»: in quali casi serve?",
                "a": "Appena ti accorgi che l'oggetto ricevuto è falso, danneggiato o che il venditore è sparito."
            },
            {
                "q": "«Come reagire a truffa marketplace (Vinted/eBay/Subito)»: quanto tempo serve?",
                "a": "Tempi indicativi: 20 minuti."
            },
            {
                "q": "«Come reagire a truffa marketplace (Vinted/eBay/Subito)»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come reagire a truffa marketplace (Vinted/eBay/Subito)»: qual è l’errore più comune da evitare?",
                "a": "Aver pagato fuori piattaforma (es. ricarica Postepay): in questo caso la protezione del sito è nulla."
            }
        ]
    },
    "riconoscere-finto-corriere": {
        "faqs": [
            {
                "q": "«Come riconoscere finto corriere»: in quali casi serve?",
                "a": "Ogni volta che ricevi un messaggio relativo a una spedizione, specialmente se contiene un link."
            },
            {
                "q": "«Come riconoscere finto corriere»: quanto tempo serve?",
                "a": "Tempi indicativi: 1 minuto."
            },
            {
                "q": "«Come riconoscere finto corriere»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come riconoscere finto corriere»: qual è l’errore più comune da evitare?",
                "a": "Fidarsi perché si sta effettivamente aspettando un pacco (i truffatori mandano milioni di SMS a caso)."
            }
        ]
    },
    "salvare-prove-truffa-online": {
        "faqs": [
            {
                "q": "«Come salvare prove di una truffa online»: in quali casi serve?",
                "a": "Appena sospetti di essere vittima di una truffa, prima che il truffatore sparisca."
            },
            {
                "q": "«Come salvare prove di una truffa online»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti."
            },
            {
                "q": "«Come salvare prove di una truffa online»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Come salvare prove di una truffa online»: qual è l’errore più comune da evitare?",
                "a": "Salvare solo una parte della conversazione."
            }
        ]
    },
    "truffa-trading-online": {
        "faqs": [
            {
                "q": "«Investimenti truffa (Trading online)»: in quali casi serve?",
                "a": "Prima di versare anche un solo euro in piattaforme pubblicizzate sui social o proposte telefonicamente."
            },
            {
                "q": "«Investimenti truffa (Trading online)»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti per la verifica."
            },
            {
                "q": "«Investimenti truffa (Trading online)»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Investimenti truffa (Trading online)»: qual è l’errore più comune da evitare?",
                "a": "Pensare che la piccola vincita iniziale sia reale (è un esca per farti versare di più)."
            }
        ]
    },
    "password-manager": {
        "faqs": [
            {
                "q": "«Gestore di password (Password Manager)»: in quali casi serve?",
                "a": "Subito, specialmente se usi la stessa password per più siti o se sono facili da indovinare."
            },
            {
                "q": "«Gestore di password (Password Manager)»: qual è l’errore più comune da evitare?",
                "a": "Non usare la Master Password per altri account."
            },
            {
                "q": "«Gestore di password (Password Manager)»: qual è il primo passo?",
                "a": "Scegli un gestore affidabile (es. Bitwarden, KeePass, o quelli integrati in Apple/Google)."
            }
        ]
    },
    "2fa-autenticazione-due-fattori": {
        "faqs": [
            {
                "q": "«Autenticazione a due fattori (2FA)»: in quali casi serve?",
                "a": "Su tutti gli account principali: Email, Banca, Social Network, Amazon."
            },
            {
                "q": "«Autenticazione a due fattori (2FA)»: qual è l’errore più comune da evitare?",
                "a": "Non comunicare mai a nessuno i codici 2FA ricevuti via SMS."
            },
            {
                "q": "«Autenticazione a due fattori (2FA)»: qual è il primo passo?",
                "a": "Vai nelle impostazioni di sicurezza del tuo account."
            }
        ]
    },
    "passkey-guida": {
        "faqs": [
            {
                "q": "«Passkey: guida pratica»: in quali casi serve?",
                "a": "Quando i tuoi account principali (Google, Apple, Microsoft, Amazon) supportano questa tecnologia."
            },
            {
                "q": "«Passkey: guida pratica»: qual è l’errore più comune da evitare?",
                "a": "Pensare che la passkey sia una password da scrivere."
            },
            {
                "q": "«Passkey: guida pratica»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: supporto tecnico del fornitore del servizio (Google, Apple, ecc.); esperti di sicurezza informatica. Chiedilo soprattutto se il tuo dispositivo non viene riconosciuto durante la creazione."
            },
            {
                "q": "«Passkey: guida pratica»: cosa devo avere a portata di mano?",
                "a": "Smartphone recente o computer con modulo TPM; browser aggiornato (Chrome, Safari, Edge); account principale già attivo."
            }
        ]
    },
    "email-compromessa": {
        "faqs": [
            {
                "q": "«Email compromessa: cosa fare subito»: in quali casi serve?",
                "a": "Se ricevi avvisi di accesso sospetto, se i tuoi contatti ricevono email strane da te o se non riesci più ad accedere."
            },
            {
                "q": "«Email compromessa: cosa fare subito»: qual è l’errore più comune da evitare?",
                "a": "Non usare la vecchia password mai più."
            },
            {
                "q": "«Email compromessa: cosa fare subito»: qual è il primo passo?",
                "a": "Prova a cambiare la password immediatamente se riesci ancora ad accedere."
            }
        ]
    },
    "recupero-account-major": {
        "faqs": [
            {
                "q": "«Recupero Account Google, Apple o Meta»: in quali casi serve?",
                "a": "Quando hai dimenticato la password o l'account è stato hackerato e i dati di accesso modificati."
            },
            {
                "q": "«Recupero Account Google, Apple o Meta»: qual è l’errore più comune da evitare?",
                "a": "Cercare numeri di telefono di assistenza su Google (spesso sono truffatori)."
            },
            {
                "q": "«Recupero Account Google, Apple o Meta»: qual è il primo passo?",
                "a": "Usa un dispositivo o una rete Wi-Fi che l'account riconosce (es. il Wi-Fi di casa)."
            }
        ]
    },
    "smartphone-rubato": {
        "faqs": [
            {
                "q": "«Smartphone rubato o perso: azioni urgenti»: in quali casi serve?",
                "a": "Immediatamente dopo esserti accorto dello smarrimento o del furto."
            },
            {
                "q": "«Smartphone rubato o perso: azioni urgenti»: qual è l’errore più comune da evitare?",
                "a": "Non andare da solo a recuperare il telefono se è stato rubato."
            },
            {
                "q": "«Smartphone rubato o perso: azioni urgenti»: qual è il primo passo?",
                "a": "Usa \"Trova il mio dispositivo\" (Android) o \"Dov'è\" (iPhone) da un altro computer."
            }
        ]
    },
    "sim-swap-protezione": {
        "faqs": [
            {
                "q": "«SIM Swap: cos'è e come proteggersi»: in quali casi serve?",
                "a": "Se il tuo telefono smette improvvisamente di avere rete (nessun segnale) senza motivo apparente."
            },
            {
                "q": "«SIM Swap: cos'è e come proteggersi»: qual è l’errore più comune da evitare?",
                "a": "Non pensare che sia un semplice guasto tecnico se dura più di qualche minuto."
            },
            {
                "q": "«SIM Swap: cos'è e come proteggersi»: qual è il primo passo?",
                "a": "Se perdi il segnale in un posto dove di solito prendi, chiama subito l'operatore da un altro telefono."
            }
        ]
    },
    "spyware-stalkerware": {
        "commonErrors": [
            "Disinstallare subito l'app spia se sei in una situazione di pericolo: chi ti controlla potrebbe accorgersene. Prima pensa alla tua sicurezza, salva le prove e chiedi aiuto a un centro antiviolenza o al 1522.",
            "Fare un backup completo e ripristinarlo dopo il reset: rischi di reinstallare il software spia.",
            "Dimenticare di cambiare le password di email e cloud da un dispositivo sicuro dopo la bonifica."
        ],
        "faqs": [
            {
                "q": "«Spyware e Stalkerware: difesa attiva»: in quali casi serve?",
                "a": "Se la batteria scende troppo in fretta, il telefono è sempre caldo, o se qualcuno sa cose che hai scritto solo in chat private."
            },
            {
                "q": "«Spyware e Stalkerware: difesa attiva»: qual è l’errore più comune da evitare?",
                "a": "Disinstallare subito l'app spia se sei in una situazione di pericolo: chi ti controlla potrebbe accorgersene. Prima pensa alla tua sicurezza, salva le prove e chiedi aiuto a un centro antiviolenza o al 1522."
            },
            {
                "q": "«Spyware e Stalkerware: difesa attiva»: qual è il primo passo?",
                "a": "Controlla l'elenco completo delle app (anche quelle di sistema) nelle impostazioni."
            }
        ]
    },
    "doxxing-protezione": {
        "commonErrors": [
            "Rispondere pubblicamente o provocare chi ha diffuso i dati: aumenta l'esposizione.",
            "Cancellare i post o i messaggi prima di aver salvato screenshot con data, ora e link.",
            "Sottovalutare minacce o pedinamenti: se temi per la tua sicurezza chiama il 112."
        ],
        "faqs": [
            {
                "q": "«Doxxing: difendersi dalla diffusione dati»: in quali casi serve?",
                "a": "Appena scopri che i tuoi dati sensibili sono stati diffusi senza consenso."
            },
            {
                "q": "«Doxxing: difendersi dalla diffusione dati»: qual è l’errore più comune da evitare?",
                "a": "Rispondere pubblicamente o provocare chi ha diffuso i dati: aumenta l'esposizione."
            },
            {
                "q": "«Doxxing: difendersi dalla diffusione dati»: qual è il primo passo?",
                "a": "Fai degli screenshot o salva le prove (URL, profili)."
            }
        ]
    },
    "data-breach-controllo": {
        "commonErrors": [
            "Cambiare solo la password del sito violato e non quella degli altri account dove la riutilizzi.",
            "Non attivare l'autenticazione a due fattori dopo una violazione.",
            "Inserire le password su siti di 'verifica' non affidabili: usa solo servizi noti e controlla l'email, non la password."
        ],
        "faqs": [
            {
                "q": "«Data Breach: i tuoi dati sono stati rubati?»: in quali casi serve?",
                "a": "Periodicamente, o quando ricevi notizie di attacchi a servizi che utilizzi."
            },
            {
                "q": "«Data Breach: i tuoi dati sono stati rubati?»: qual è l’errore più comune da evitare?",
                "a": "Cambiare solo la password del sito violato e non quella degli altri account dove la riutilizzi."
            },
            {
                "q": "«Data Breach: i tuoi dati sono stati rubati?»: qual è il primo passo?",
                "a": "Vai sul sito \"Have I Been Pwned\" (servizio sicuro e riconosciuto)."
            }
        ]
    },
    "backup-3-2-1": {
        "faqs": [
            {
                "q": "«Backup 3-2-1 spiegato semplice»: in quali casi serve?",
                "a": "Subito, per prevenire perdite dovute a guasti, furti o virus (Ransomware)."
            },
            {
                "q": "«Backup 3-2-1 spiegato semplice»: qual è l’errore più comune da evitare?",
                "a": "Pensare che la \"sincronizzazione\" sia un backup (se cancelli un file sul PC, sparisce anche dal cloud)."
            },
            {
                "q": "«Backup 3-2-1 spiegato semplice»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: esperti IT; servizi di assistenza tecnica; guide ufficiali dei servizi cloud. Chiedilo soprattutto se la quantità di dati è enorme e non sai come gestirla."
            },
            {
                "q": "«Backup 3-2-1 spiegato semplice»: cosa devo avere a portata di mano?",
                "a": "Hard disk esterno o NAS; account cloud con spazio sufficiente; connessione internet stabile."
            }
        ]
    },
    "privacy-smartphone-impostazioni": {
        "commonErrors": [
            "Concedere a ogni app tutti i permessi richiesti all'installazione senza chiedersi se servono davvero.",
            "Non aggiornare il sistema operativo: molte protezioni della privacy arrivano con gli aggiornamenti.",
            "Lasciare la geolocalizzazione 'sempre attiva' per app che ne hanno bisogno solo durante l'uso."
        ],
        "faqs": [
            {
                "q": "«Privacy Smartphone: impostazioni essenziali»: in quali casi serve?",
                "a": "Subito, e dopo ogni installazione di nuove app."
            },
            {
                "q": "«Privacy Smartphone: impostazioni essenziali»: qual è l’errore più comune da evitare?",
                "a": "Concedere a ogni app tutti i permessi richiesti all'installazione senza chiedersi se servono davvero."
            },
            {
                "q": "«Privacy Smartphone: impostazioni essenziali»: qual è il primo passo?",
                "a": "Vai in \"Privacy e sicurezza\" nelle impostazioni."
            }
        ]
    },
    "watermark-documenti": {
        "faqs": [
            {
                "q": "«Watermark documenti: proteggere le copie»: in quali casi serve?",
                "a": "Ogni volta che devi inviare una scansione o foto di un documento a un servizio online, hotel o privato."
            },
            {
                "q": "«Watermark documenti: proteggere le copie»: qual è l’errore più comune da evitare?",
                "a": "Non coprire i dati che il destinatario deve effettivamente leggere (es. numero documento o scadenza)."
            },
            {
                "q": "«Watermark documenti: proteggere le copie»: qual è il primo passo?",
                "a": "Usa l'editor di foto dello smartphone o del PC."
            }
        ]
    },
    "invio-sicuro-documenti": {
        "faqs": [
            {
                "q": "«Inviare documenti in modo più sicuro»: in quali casi serve?",
                "a": "Quando devi inviare contratti, documenti d'identità o dati sanitari."
            },
            {
                "q": "«Inviare documenti in modo più sicuro»: qual è l’errore più comune da evitare?",
                "a": "Non scrivere la password del file nella stessa email del file."
            },
            {
                "q": "«Inviare documenti in modo più sicuro»: qual è il primo passo?",
                "a": "Usa servizi come WeTransfer (con password) o ProtonDrive / Google Drive (con link a tempo)."
            }
        ]
    },
    "pulizia-sessioni-digitale": {
        "faqs": [
            {
                "q": "«Pulizia sessioni Google/Apple/Meta»: in quali casi serve?",
                "a": "Ogni 3-6 mesi o se sospetti che qualcuno abbia la tua password."
            },
            {
                "q": "«Pulizia sessioni Google/Apple/Meta»: qual è l’errore più comune da evitare?",
                "a": "Confondere un accesso browser (Chrome/Safari) con un nuovo dispositivo."
            },
            {
                "q": "«Pulizia sessioni Google/Apple/Meta»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: centro assistenza dell'account specifico; polizia Postale (se trovi intrusioni reali). Chiedilo soprattutto se un dispositivo rimosso continua a ricomparire."
            },
            {
                "q": "«Pulizia sessioni Google/Apple/Meta»: cosa devo avere a portata di mano?",
                "a": "Smartphone attuale per confermare l'identità (2FA); elenco dei dispositivi che possiedi realmente."
            }
        ]
    },
    "controllo-app-collegate": {
        "faqs": [
            {
                "q": "«Controllo app collegate»: in quali casi serve?",
                "a": "Dopo aver provato nuovi servizi online o durante la pulizia periodica della privacy."
            },
            {
                "q": "«Controllo app collegate»: qual è l’errore più comune da evitare?",
                "a": "Autorizzare app che chiedono di \"inviare email per tuo conto\"."
            },
            {
                "q": "«Controllo app collegate»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: garante Privacy; supporto tecnico della piattaforma principale. Chiedilo soprattutto se un'app rimossa continua a inviarti notifiche o email."
            },
            {
                "q": "«Controllo app collegate»: cosa devo avere a portata di mano?",
                "a": "Credenziali di accesso; smartphone per la verifica."
            }
        ]
    },
    "verifica-mail-falsa": {
        "faqs": [
            {
                "q": "«Verifica mail falsa»: in quali casi serve?",
                "a": "Ogni volta che ricevi una email inaspettata che ti chiede di agire con urgenza."
            },
            {
                "q": "«Verifica mail falsa»: qual è l’errore più comune da evitare?",
                "a": "Fidarsi del logo (è facilissimo da copiare)."
            },
            {
                "q": "«Verifica mail falsa»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale; servizio Clienti dell'azienda citata nella mail. Chiedilo soprattutto se hai già cliccato e inserito dati (cambia subito password!)."
            },
            {
                "q": "«Verifica mail falsa»: cosa devo avere a portata di mano?",
                "a": "Lente d'ingrandimento digitale (il tuo occhio critico); conoscenza del sito ufficiale del presunto mittente."
            }
        ]
    },
    "dns-sicuro-vpn": {
        "faqs": [
            {
                "q": "«DNS sicuro / VPN: quando serve»: in quali casi serve?",
                "a": "Quando usi Wi-Fi di bar, aeroporti o hotel, o quando vuoi evitare il tracciamento del tuo provider internet."
            },
            {
                "q": "«DNS sicuro / VPN: quando serve»: qual è l’errore più comune da evitare?",
                "a": "Pensare che la VPN protegga dai virus (non lo fa)."
            },
            {
                "q": "«DNS sicuro / VPN: quando serve»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: supporto tecnico del provider VPN; esperti di networking. Chiedilo soprattutto se dopo aver cambiato DNS non riesci più a navigare."
            },
            {
                "q": "«DNS sicuro / VPN: quando serve»: cosa devo avere a portata di mano?",
                "a": "App VPN (se scelta); conoscenza delle impostazioni di rete del dispositivo."
            }
        ]
    },
    "browser-privacy-settings": {
        "faqs": [
            {
                "q": "«Browser privacy settings»: in quali casi serve?",
                "a": "Subito, e dopo ogni aggiornamento importante del browser."
            },
            {
                "q": "«Browser privacy settings»: qual è l’errore più comune da evitare?",
                "a": "Pensare che la \"Navigazione in incognito\" ti renda anonimo (nasconde solo la cronologia sul tuo PC)."
            },
            {
                "q": "«Browser privacy settings»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: guide ufficiali (Google Support, Mozilla Support); associazioni per i diritti digitali. Chiedilo soprattutto se alcuni siti smettono di funzionare correttamente (potresti aver bloccato troppo)."
            },
            {
                "q": "«Browser privacy settings»: cosa devo avere a portata di mano?",
                "a": "Browser aperto (PC o Smartphone); pochi minuti di tempo per esplorare i menu."
            }
        ]
    },
    "cyberbullismo-24-ore": {
        "faqs": [
            {
                "q": "«Cyberbullismo: prime 24 ore»: in quali casi serve?",
                "a": "Non appena vieni a conoscenza di atti di bullismo, insulti o esclusione sistematica online."
            },
            {
                "q": "«Cyberbullismo: prime 24 ore»: qual è l’errore più comune da evitare?",
                "a": "Minimizzare dicendo \"sono solo ragazzate\"."
            },
            {
                "q": "«Cyberbullismo: prime 24 ore»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: referente Cyberbullismo della scuola; polizia Postale; telefono Azzurro (1.96.96); centri antiviolenza. Chiedilo soprattutto se il minore manifesta autolesionismo o rifiuto scolastico."
            },
            {
                "q": "«Cyberbullismo: prime 24 ore»: cosa devo avere a portata di mano?",
                "a": "Screenshot chiari con data e ora; link ai profili social dei responsabili; eventuali registrazioni audio/video."
            }
        ]
    },
    "ricatto-sessuale-minori": {
        "faqs": [
            {
                "q": "«Parlare a un figlio vittima di ricatto»: in quali casi serve?",
                "a": "Nel momento in cui il minore confessa di aver inviato foto intime e di essere ricattato."
            },
            {
                "q": "«Parlare a un figlio vittima di ricatto»: qual è l’errore più comune da evitare?",
                "a": "Pagare sperando che finisca (chiederanno sempre più soldi)."
            },
            {
                "q": "«Parlare a un figlio vittima di ricatto»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale (SOS Sextortion); telefono Azzurro; servizi di psicologia clinica. Chiedilo soprattutto sempre. In questi casi serve aiuto professionale immediato."
            },
            {
                "q": "«Parlare a un figlio vittima di ricatto»: cosa devo avere a portata di mano?",
                "a": "Prove del ricatto (screenshot); dati dell'account del ricattatore; eventuali estremi del pagamento richiesto."
            }
        ]
    },
    "gaming-chat-rischi": {
        "faqs": [
            {
                "q": "«Gaming e chat vocali: rischi reali»: in quali casi serve?",
                "a": "Prima di permettere l'uso di giochi online con componenti social."
            },
            {
                "q": "«Gaming e chat vocali: rischi reali»: qual è l’errore più comune da evitare?",
                "a": "Ignorare gli acquisti di \"skin\" o \"valuta virtuale\" (possono costare centinaia di euro)."
            },
            {
                "q": "«Gaming e chat vocali: rischi reali»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: supporto tecnico del gioco; generazioni Connesse (Safer Internet Centre Italia); pedagogisti digitali. Chiedilo soprattutto se il minore riceve regali virtuali da sconosciuti."
            },
            {
                "q": "«Gaming e chat vocali: rischi reali»: cosa devo avere a portata di mano?",
                "a": "Accesso alle impostazioni della console/PC; conoscenza del sistema PEGI (classificazione età)."
            }
        ]
    },
    "parental-control-realistico": {
        "faqs": [
            {
                "q": "«Parental control realistico»: in quali casi serve?",
                "a": "Quando fornisci il primo smartphone o tablet a un minore."
            },
            {
                "q": "«Parental control realistico»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di filtrare anche i risultati di ricerca delle immagini."
            },
            {
                "q": "«Parental control realistico»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: esperti di media education; sportelli per la genitorialità; siti ufficiali dei produttori (Apple/Google). Chiedilo soprattutto se il minore riesce a bypassare i blocchi sistematicamente."
            },
            {
                "q": "«Parental control realistico»: cosa devo avere a portata di mano?",
                "a": "Smartphone del genitore e del minore; account Google o Apple ID per entrambi; pochi minuti per la configurazione."
            }
        ]
    },
    "sharenting-rischi": {
        "faqs": [
            {
                "q": "«Sharenting e foto di minori online»: in quali casi serve?",
                "a": "Sempre, prima di caricare qualsiasi immagine che ritragga un minore."
            },
            {
                "q": "«Sharenting e foto di minori online»: qual è l’errore più comune da evitare?",
                "a": "Pensare che \"lo fanno tutti, non succede nulla\"."
            },
            {
                "q": "«Sharenting e foto di minori online»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: garante Privacy; polizia Postale; associazioni per la tutela dell'infanzia. Chiedilo soprattutto se trovi foto di tuo figlio pubblicate da altri senza permesso."
            },
            {
                "q": "«Sharenting e foto di minori online»: cosa devo avere a portata di mano?",
                "a": "Consapevolezza dei termini di servizio dei social (spesso acquisiscono i diritti sulle foto); conoscenza delle impostazioni di privacy del tuo profilo."
            }
        ]
    },
    "segnalare-contenuti-dannosi": {
        "faqs": [
            {
                "q": "«Segnalare contenuti dannosi»: in quali casi serve?",
                "a": "Immediatamente quando ti imbatti in contenuti illegali, violenti o che ritraggono minori in situazioni di pericolo."
            },
            {
                "q": "«Segnalare contenuti dannosi»: qual è l’errore più comune da evitare?",
                "a": "Pensare che altri abbiano già segnalato."
            },
            {
                "q": "«Segnalare contenuti dannosi»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: polizia Postale; telefono Azzurro; 114 Emergenza Infanzia; 1522 Numero Anti Violenza e Stalking (voce e chat 1522.eu). Chiedilo soprattutto sempre in caso di illegalità evidente."
            },
            {
                "q": "«Segnalare contenuti dannosi»: cosa devo avere a portata di mano?",
                "a": "URL del sito o profilo; data e ora della scoperta; screenshot (ma attenzione a non salvare materiale pedopornografico, in quel caso segnala solo l'URL)."
            }
        ]
    },
    "permesso-soggiorno-base": {
        "faqs": [
            {
                "q": "«Permesso di soggiorno: orientamento base»: in quali casi serve?",
                "a": "Quando entri in Italia con un visto di lunga durata o quando devi regolarizzare la tua posizione."
            },
            {
                "q": "«Permesso di soggiorno: orientamento base»: dove si fa?",
                "a": "Uffici Postali (Sportello Amico) e Questura (Ufficio Immigrazione)."
            },
            {
                "q": "«Permesso di soggiorno: orientamento base»: quanto tempo serve?",
                "a": "Tempi indicativi: 1-2 ore per la compilazione, diversi mesi per il rilascio."
            },
            {
                "q": "«Permesso di soggiorno: orientamento base»: qual è l’errore più comune da evitare?",
                "a": "Compilare il modulo con inchiostro non nero."
            }
        ]
    },
    "rinnovo-permesso-documenti": {
        "faqs": [
            {
                "q": "«Rinnovo permesso: documenti comuni»: in quali casi serve?",
                "a": "Almeno 90 giorni prima della scadenza del permesso attuale."
            },
            {
                "q": "«Rinnovo permesso: documenti comuni»: dove si fa?",
                "a": "Ufficio Postale e poi appuntamento in Questura."
            },
            {
                "q": "«Rinnovo permesso: documenti comuni»: quanto tempo serve?",
                "a": "Tempi indicativi: 2 ore per la preparazione dei documenti."
            },
            {
                "q": "«Rinnovo permesso: documenti comuni»: qual è l’errore più comune da evitare?",
                "a": "Presentare la domanda troppo tardi."
            }
        ]
    },
    "kit-postale-guida": {
        "faqs": [
            {
                "q": "«Kit postale permesso soggiorno»: in quali casi serve?",
                "a": "Ogni volta che devi richiedere o rinnovare un permesso tramite Poste."
            },
            {
                "q": "«Kit postale permesso soggiorno»: dove si fa?",
                "a": "A casa per la compilazione, in Posta per l'invio."
            },
            {
                "q": "«Kit postale permesso soggiorno»: quanto tempo serve?",
                "a": "Tempi indicativi: 30-45 minuti."
            },
            {
                "q": "«Kit postale permesso soggiorno»: qual è l’errore più comune da evitare?",
                "a": "Sbagliare il codice della provincia o dello stato estero."
            }
        ]
    },
    "codice-fiscale-stranieri-immigrazione": {
        "faqs": [
            {
                "q": "«Codice fiscale per stranieri»: in quali casi serve?",
                "a": "Subito dopo l'arrivo in Italia, è prioritario per qualsiasi contratto."
            },
            {
                "q": "«Codice fiscale per stranieri»: dove si fa?",
                "a": "Agenzia delle Entrate (qualsiasi ufficio territoriale)."
            },
            {
                "q": "«Codice fiscale per stranieri»: quanto tempo serve?",
                "a": "Tempi indicativi: 30 minuti (più eventuale coda)."
            },
            {
                "q": "«Codice fiscale per stranieri»: qual è l’errore più comune da evitare?",
                "a": "Riportare male il nome o cognome (deve corrispondere esattamente al passaporto)."
            }
        ]
    },
    "residenza-stranieri": {
        "commonErrors": [
            "Non essere reperibili all'indirizzo durante l'accertamento della Polizia Locale: la richiesta può essere respinta.",
            "Presentarsi senza titolo di occupazione dell'alloggio (contratto o dichiarazione di ospitalità).",
            "Non rinnovare la dichiarazione di dimora abituale dopo il rinnovo del permesso di soggiorno, quando richiesta dal Comune."
        ],
        "faqs": [
            {
                "q": "«Residenza per cittadini stranieri»: qual è l’errore più comune da evitare?",
                "a": "Non essere reperibili all'indirizzo durante l'accertamento della Polizia Locale: la richiesta può essere respinta."
            },
            {
                "q": "«Residenza per cittadini stranieri»: qual è il primo passo?",
                "a": "Recati all'Ufficio Anagrafe del Comune dove dimori."
            }
        ]
    },
    "tessera-sanitaria-ssn": {
        "commonErrors": [
            "Non rinnovare l'iscrizione al SSN quando rinnovi il permesso di soggiorno: l'iscrizione segue la validità del permesso.",
            "Andare in pronto soccorso per ogni problema invece di scegliere un medico di base.",
            "Perdere la ricevuta di iscrizione prima dell'arrivo della tessera plastificata."
        ],
        "faqs": [
            {
                "q": "«Tessera sanitaria / iscrizione SSN»: qual è l’errore più comune da evitare?",
                "a": "Non rinnovare l'iscrizione al SSN quando rinnovi il permesso di soggiorno: l'iscrizione segue la validità del permesso."
            },
            {
                "q": "«Tessera sanitaria / iscrizione SSN»: qual è il primo passo?",
                "a": "Recati allo sportello scelta e revoca della ASL territoriale."
            }
        ]
    },
    "ricongiungimento-familiare": {
        "commonErrors": [
            "Presentare la domanda senza il certificato di idoneità alloggiativa o con un reddito sotto la soglia richiesta.",
            "Inviare documenti stranieri non tradotti e legalizzati come richiesto dal consolato.",
            "Lasciar scadere il nulla osta senza che il familiare chieda il visto entro i termini."
        ],
        "faqs": [
            {
                "q": "«Ricongiungimento familiare orientamento»: qual è l’errore più comune da evitare?",
                "a": "Presentare la domanda senza il certificato di idoneità alloggiativa o con un reddito sotto la soglia richiesta."
            },
            {
                "q": "«Ricongiungimento familiare orientamento»: qual è il primo passo?",
                "a": "Verifica di avere i requisiti di reddito annuo (parametro assegno sociale)."
            }
        ]
    },
    "permesso-ue-lungo-periodo": {
        "commonErrors": [
            "Presentare la domanda senza il test di italiano superato, quando richiesto.",
            "Non dimostrare un reddito sufficiente e continuo negli anni considerati.",
            "Allontanarsi dall'Italia per periodi lunghi senza verificare le conseguenze sulla continuità del soggiorno."
        ],
        "faqs": [
            {
                "q": "«Permesso UE lungo periodo»: qual è l’errore più comune da evitare?",
                "a": "Presentare la domanda senza il test di italiano superato, quando richiesto."
            },
            {
                "q": "«Permesso UE lungo periodo»: cosa devo avere a portata di mano?",
                "a": "Soggiorno regolare da almeno 5 anni; reddito non inferiore all'assegno sociale; superamento test di lingua italiana (livello A2)."
            },
            {
                "q": "«Permesso UE lungo periodo»: qual è il primo passo?",
                "a": "Prenota e supera il test di lingua italiana presso i centri abilitati."
            }
        ]
    },
    "conversione-permesso": {
        "commonErrors": [
            "Aspettare la scadenza del permesso attuale: la conversione va chiesta quando il permesso è ancora valido.",
            "Non verificare se la conversione rientra nelle quote del Decreto Flussi.",
            "Cominciare a lavorare con un permesso per studio oltre i limiti orari consentiti."
        ],
        "faqs": [
            {
                "q": "«Conversione permesso orientamento»: qual è l’errore più comune da evitare?",
                "a": "Aspettare la scadenza del permesso attuale: la conversione va chiesta quando il permesso è ancora valido."
            },
            {
                "q": "«Conversione permesso orientamento»: qual è il primo passo?",
                "a": "Verifica se la conversione è soggetta a quote (Decreto Flussi) o fuori quota."
            }
        ]
    },
    "cittadinanza-base": {
        "commonErrors": [
            "Presentare la domanda con interruzioni nella residenza anagrafica, che azzerano il conteggio degli anni.",
            "Inviare certificati penali stranieri non legalizzati, non tradotti o scaduti.",
            "Affidarsi a intermediari che promettono tempi rapidi a pagamento: la domanda si presenta online sul portale del Ministero dell'Interno."
        ],
        "faqs": [
            {
                "q": "«Cittadinanza: orientamento base»: qual è l’errore più comune da evitare?",
                "a": "Presentare la domanda con interruzioni nella residenza anagrafica, che azzerano il conteggio degli anni."
            },
            {
                "q": "«Cittadinanza: orientamento base»: qual è il primo passo?",
                "a": "Verifica gli anni di residenza ininterrotta (10 anni per extracomunitari, 4 per comunitari)."
            }
        ]
    },
    "reso-online": {
        "faqs": [
            {
                "q": "«Reso online»: in quali casi serve?",
                "a": "Quando ricevi un prodotto che non ti piace o non risponde alle tue aspettative."
            },
            {
                "q": "«Reso online»: dove si fa?",
                "a": "Online tramite il sito del venditore."
            },
            {
                "q": "«Reso online»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti per preparare il pacco."
            },
            {
                "q": "«Reso online»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di inserire il modulo di reso all'interno del pacco."
            }
        ]
    },
    "garanzia-legale": {
        "faqs": [
            {
                "q": "«Garanzia legale 2 anni»: in quali casi serve?",
                "a": "Quando un prodotto smette di funzionare correttamente o mostra difetti non causati da te entro 2 anni."
            },
            {
                "q": "«Garanzia legale 2 anni»: dove si fa?",
                "a": "Presso il punto vendita fisico o tramite il servizio clienti online."
            },
            {
                "q": "«Garanzia legale 2 anni»: quanto tempo serve?",
                "a": "Tempi indicativi: 20 minuti per la segnalazione."
            },
            {
                "q": "«Garanzia legale 2 anni»: qual è l’errore più comune da evitare?",
                "a": "Pensare che la garanzia sia di un solo anno (1 anno è solo per acquisti con Partita IVA)."
            }
        ]
    },
    "pacco-smarrito": {
        "commonErrors": [
            "Aspettare troppo prima di segnalare: i corrieri e i venditori hanno termini brevi per i reclami.",
            "Firmare la consegna 'senza riserva' con un pacco visibilmente danneggiato.",
            "Rivolgersi solo al corriere: per gli acquisti online il responsabile della consegna verso il consumatore è il venditore."
        ],
        "faqs": [
            {
                "q": "«Pacco smarrito o danneggiato»: qual è l’errore più comune da evitare?",
                "a": "Aspettare troppo prima di segnalare: i corrieri e i venditori hanno termini brevi per i reclami."
            },
            {
                "q": "«Pacco smarrito o danneggiato»: qual è il primo passo?",
                "a": "Controlla il tracking per vedere dove si trova il pacco."
            }
        ]
    },
    "prodotto-difettoso": {
        "faqs": [
            {
                "q": "«Prodotto difettoso»: in quali casi serve?",
                "a": "Appena ti accorgi del malfunzionamento."
            },
            {
                "q": "«Prodotto difettoso»: dove si fa?",
                "a": "Contatto diretto col punto vendita o assistenza clienti."
            },
            {
                "q": "«Prodotto difettoso»: quanto tempo serve?",
                "a": "Tempi indicativi: 30 minuti."
            },
            {
                "q": "«Prodotto difettoso»: qual è l’errore più comune da evitare?",
                "a": "Aspettare troppo tempo per segnalare il difetto."
            }
        ]
    },
    "chargeback-pagamento": {
        "commonErrors": [
            "Superare i termini della banca o del circuito per contestare l'addebito.",
            "Non avere prove del tentativo di risolvere con il venditore (email, chat, numero d'ordine).",
            "Usare il chargeback per un ripensamento: per quello esiste il diritto di recesso verso il venditore."
        ],
        "faqs": [
            {
                "q": "«Contestare pagamento carta / Chargeback»: qual è l’errore più comune da evitare?",
                "a": "Superare i termini della banca o del circuito per contestare l'addebito."
            },
            {
                "q": "«Contestare pagamento carta / Chargeback»: qual è il primo passo?",
                "a": "Contatta il venditore per provare a risolvere bonariamente."
            }
        ]
    },
    "paypal-reclamo": {
        "commonErrors": [
            "Lasciar passare i 180 giorni dal pagamento entro cui aprire una contestazione.",
            "Pagare con 'Amici e familiari': quei pagamenti non hanno la Protezione acquisti.",
            "Comunicare con il venditore fuori da PayPal, perdendo traccia delle prove nel Centro risoluzioni."
        ],
        "faqs": [
            {
                "q": "«PayPal reclamo»: qual è l’errore più comune da evitare?",
                "a": "Lasciar passare i 180 giorni dal pagamento entro cui aprire una contestazione."
            },
            {
                "q": "«PayPal reclamo»: qual è il primo passo?",
                "a": "Accedi al tuo conto PayPal e vai nel Centro Risoluzioni."
            }
        ]
    },
    "truffa-marketplace": {
        "commonErrors": [
            "Cliccare link di pagamento o di 'spedizione garantita' ricevuti in chat: sono pagine false che rubano i dati della carta.",
            "Accettare caparre o pagamenti fuori dalla piattaforma.",
            "Spedire l'oggetto prima di aver verificato l'incasso nell'app ufficiale, fidandosi di screenshot o email."
        ],
        "faqs": [
            {
                "q": "«Vinted/Subito/Marketplace: truffe»: qual è l’errore più comune da evitare?",
                "a": "Cliccare link di pagamento o di 'spedizione garantita' ricevuti in chat: sono pagine false che rubano i dati della carta."
            },
            {
                "q": "«Vinted/Subito/Marketplace: truffe»: qual è il primo passo?",
                "a": "Diffida da chi vuole spostare la conversazione fuori dalla piattaforma (es. su WhatsApp)."
            }
        ]
    },
    "recesso-14-giorni": {
        "faqs": [
            {
                "q": "«Recesso entro 14 giorni»: in quali casi serve?",
                "a": "Quando ti penti di un acquisto o di un cambio fornitore (luce, gas, telefonia) fatto via telefono o porta a porta."
            },
            {
                "q": "«Recesso entro 14 giorni»: dove si fa?",
                "a": "Tramite Posta (Raccomandata) o Posta Elettronica Certificata (PEC)."
            },
            {
                "q": "«Recesso entro 14 giorni»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti per inviare una PEC o andare in Posta."
            },
            {
                "q": "«Recesso entro 14 giorni»: qual è l’errore più comune da evitare?",
                "a": "Confondere il recesso con la disdetta (la disdetta interrompe un contratto già avviato, il recesso lo annulla dall'inizio)."
            }
        ]
    },
    "reclamo-telefonico-agcom": {
        "commonErrors": [
            "Andare su ConciliaWeb senza aver prima inviato un reclamo scritto all'operatore.",
            "Smettere di pagare tutte le bollette: rischi la sospensione. Contesta solo gli importi in disputa.",
            "Non conservare copia di reclamo, ricevute e numeri di pratica."
        ],
        "faqs": [
            {
                "q": "«Reclamo telefonia e Conciliaweb»: qual è l’errore più comune da evitare?",
                "a": "Andare su ConciliaWeb senza aver prima inviato un reclamo scritto all'operatore."
            },
            {
                "q": "«Reclamo telefonia e Conciliaweb»: qual è il primo passo?",
                "a": "Invia un reclamo formale al tuo operatore (PEC o raccomandata)."
            }
        ]
    },
    "bollette-contestate": {
        "commonErrors": [
            "Non pagare nulla: il fornitore può avviare la morosità. Paga la parte non contestata.",
            "Contestare senza un'autolettura o una foto del contatore con data.",
            "Ignorare i termini per il reclamo e per la conciliazione."
        ],
        "faqs": [
            {
                "q": "«Bollette contestate»: qual è l’errore più comune da evitare?",
                "a": "Non pagare nulla: il fornitore può avviare la morosità. Paga la parte non contestata."
            },
            {
                "q": "«Bollette contestate»: qual è il primo passo?",
                "a": "Verifica l'autolettura e confrontala con i dati in bolletta."
            }
        ]
    },
    "abbonamenti-non-richiesti": {
        "commonErrors": [
            "Toccare banner pubblicitari su app e siti senza attenzione: è così che si attivano molti servizi a sovrapprezzo.",
            "Chiedere solo la disattivazione e non anche il rimborso di quanto già addebitato.",
            "Non attivare il blocco preventivo dei servizi VAS, gratuito su richiesta."
        ],
        "faqs": [
            {
                "q": "«Abbonamenti non richiesti»: qual è l’errore più comune da evitare?",
                "a": "Toccare banner pubblicitari su app e siti senza attenzione: è così che si attivano molti servizi a sovrapprezzo."
            },
            {
                "q": "«Abbonamenti non richiesti»: qual è il primo passo?",
                "a": "Chiama il servizio clienti o usa l'app del tuo operatore."
            }
        ]
    },
    "salvare-prove-acquisto": {
        "commonErrors": [
            "Conservare solo lo scontrino termico, che sbiadisce in pochi mesi.",
            "Buttare la scatola e le istruzioni prima della fine del periodo di reso.",
            "Non annotare la data di acquisto: la garanzia legale verso il venditore dura 2 anni dalla consegna."
        ],
        "faqs": [
            {
                "q": "«Come salvare prove di acquisto»: qual è l’errore più comune da evitare?",
                "a": "Conservare solo lo scontrino termico, che sbiadisce in pochi mesi."
            },
            {
                "q": "«Come salvare prove di acquisto»: qual è il primo passo?",
                "a": "Fai una foto allo scontrino appena emesso (la carta termica sbiadisce col calore)."
            }
        ]
    },
    "leggere-verbale-multa": {
        "faqs": [
            {
                "q": "«Multa: come leggere il verbale»: in quali casi serve?",
                "a": "Appena ricevi una multa per posta o trovi l'avviso sul parabrezza."
            },
            {
                "q": "«Multa: come leggere il verbale»: dove si fa?",
                "a": "A casa, analizzando il documento ricevuto."
            },
            {
                "q": "«Multa: come leggere il verbale»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti."
            },
            {
                "q": "«Multa: come leggere il verbale»: qual è l’errore più comune da evitare?",
                "a": "Confondere l'avviso di accertamento (sul vetro) con il verbale notificato (a casa)."
            }
        ]
    },
    "pagare-multa-online": {
        "faqs": [
            {
                "q": "«Pagare multa online»: in quali casi serve?",
                "a": "Entro 5 giorni per lo sconto del 30%, o entro 60 giorni per l'importo base."
            },
            {
                "q": "«Pagare multa online»: dove si fa?",
                "a": "Smartphone o PC."
            },
            {
                "q": "«Pagare multa online»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti."
            },
            {
                "q": "«Pagare multa online»: qual è l’errore più comune da evitare?",
                "a": "Inserire l'importo sbagliato (es. dimenticare i centesimi)."
            }
        ]
    },
    "multa-ricorso": {
        "faqs": [
            {
                "q": "«Multe: pagare o fare ricorso»: in quali casi serve?",
                "a": "Entro 60 giorni dalla notifica (Prefetto) o 30 giorni (Giudice di Pace)."
            },
            {
                "q": "«Multe: pagare o fare ricorso»: dove si fa?",
                "a": "PEC, Raccomandata A/R o deposito presso la cancelleria del Giudice di Pace."
            },
            {
                "q": "«Multe: pagare o fare ricorso»: quanto tempo serve?",
                "a": "Tempi indicativi: 2 ore per la preparazione del documento."
            },
            {
                "q": "«Multe: pagare o fare ricorso»: qual è l’errore più comune da evitare?",
                "a": "Sbagliare l'autorità a cui indirizzare il ricorso."
            }
        ]
    },
    "patente-rinnovo": {
        "faqs": [
            {
                "q": "«Patente: rinnovo»: in quali casi serve?",
                "a": "Fino a 4 mesi prima della scadenza indicata sul documento."
            },
            {
                "q": "«Patente: rinnovo»: dove si fa?",
                "a": "Visita medica presso centri autorizzati, ricezione documento a casa."
            },
            {
                "q": "«Patente: rinnovo»: quanto tempo serve?",
                "a": "Tempi indicativi: 30 minuti per la visita, 7 giorni per la ricezione."
            },
            {
                "q": "«Patente: rinnovo»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di portare la ricevuta dei pagamenti PagoPA alla visita."
            }
        ]
    },
    "patente-punti-verifica": {
        "faqs": [
            {
                "q": "«Patente: punti e verifica»: in quali casi serve?",
                "a": "Periodicamente per monitorare il proprio stato o dopo aver ricevuto una multa che comporta decurtazione."
            },
            {
                "q": "«Patente: punti e verifica»: dove si fa?",
                "a": "Online (Portale dell'Automobilista) o App iPatente."
            },
            {
                "q": "«Patente: punti e verifica»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti."
            },
            {
                "q": "«Patente: punti e verifica»: qual è l’errore più comune da evitare?",
                "a": "Pensare che i punti si recuperino pagando la multa (il pagamento e la decurtazione sono processi diversi)."
            }
        ]
    },
    "bollo-auto-guida": {
        "faqs": [
            {
                "q": "«Bollo auto»: in quali casi serve?",
                "a": "Ogni anno, solitamente nel mese in cui è stata immatricolata l'auto."
            },
            {
                "q": "«Bollo auto»: dove si fa?",
                "a": "Online (ACI, App IO) o fisicamente (Tabaccai, Poste)."
            },
            {
                "q": "«Bollo auto»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti."
            },
            {
                "q": "«Bollo auto»: qual è l’errore più comune da evitare?",
                "a": "Sbagliare il calcolo dei kW se si guarda solo la potenza in CV."
            }
        ]
    },
    "cambio-residenza-patente": {
        "faqs": [
            {
                "q": "«Cambio residenza su patente/libretto»: in quali casi serve?",
                "a": "Contestualmente alla richiesta di cambio residenza presso il nuovo Comune."
            },
            {
                "q": "«Cambio residenza su patente/libretto»: dove si fa?",
                "a": "Comune (fisicamente o tramite portale ANPR)."
            },
            {
                "q": "«Cambio residenza su patente/libretto»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti (all'interno della pratica di residenza)."
            },
            {
                "q": "«Cambio residenza su patente/libretto»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di inserire le targhe di moto o rimorchi nella domanda."
            }
        ]
    },
    "pass-disabili-richiesta": {
        "faqs": [
            {
                "q": "«Pass disabili»: in quali casi serve?",
                "a": "In presenza di capacità di deambulazione sensibilmente ridotta o cecità assoluta."
            },
            {
                "q": "«Pass disabili»: dove si fa?",
                "a": "ASL per la visita, Comune per il rilascio."
            },
            {
                "q": "«Pass disabili»: quanto tempo serve?",
                "a": "Tempi indicativi: 15-30 giorni."
            },
            {
                "q": "«Pass disabili»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di rinnovare il pass (quelli permanenti scadono ogni 5 anni)."
            }
        ]
    },
    "passaggio-proprieta-veicolo": {
        "faqs": [
            {
                "q": "«Veicolo venduto: passaggio proprietà»: in quali casi serve?",
                "a": "Immediatamente dopo aver raggiunto un accordo di compravendita."
            },
            {
                "q": "«Veicolo venduto: passaggio proprietà»: dove si fa?",
                "a": "ACI, STA, o agenzie pratiche auto."
            },
            {
                "q": "«Veicolo venduto: passaggio proprietà»: quanto tempo serve?",
                "a": "Tempi indicativi: 30-60 minuti presso uno STA."
            },
            {
                "q": "«Veicolo venduto: passaggio proprietà»: qual è l’errore più comune da evitare?",
                "a": "Non aggiornare la carta di circolazione, rischiando multe pesanti."
            }
        ]
    },
    "assicurazione-rca-controlli": {
        "faqs": [
            {
                "q": "«Assicurazione RCA: cosa controllare»: in quali casi serve?",
                "a": "Almeno 15-30 giorni prima della scadenza della polizza attuale."
            },
            {
                "q": "«Assicurazione RCA: cosa controllare»: dove si fa?",
                "a": "Online (Preventivass) o presso agenzie fisiche."
            },
            {
                "q": "«Assicurazione RCA: cosa controllare»: quanto tempo serve?",
                "a": "Tempi indicativi: 20 minuti."
            },
            {
                "q": "«Assicurazione RCA: cosa controllare»: qual è l’errore più comune da evitare?",
                "a": "Scegliere la polizza solo in base al prezzo più basso trascurando le franchigie alte."
            }
        ]
    },
    "ztl-notifiche-guida": {
        "faqs": [
            {
                "q": "«ZTL e notifiche»: in quali casi serve?",
                "a": "Prima di entrare in un centro storico sconosciuto o se devi trasportare una persona disabile in area ZTL."
            },
            {
                "q": "«ZTL e notifiche»: dove si fa?",
                "a": "Sito web del Comune o sportelli mobilità."
            },
            {
                "q": "«ZTL e notifiche»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti per la verifica online."
            },
            {
                "q": "«ZTL e notifiche»: qual è l’errore più comune da evitare?",
                "a": "Confondere la ZTL con le zone pedonali (dove non passano nemmeno i residenti)."
            }
        ]
    },
    "portale-automobilista-servizi": {
        "faqs": [
            {
                "q": "«Portale dell’Automobilista»: in quali casi serve?",
                "a": "Sempre utile per monitorare scadenze o prima di vendere/comprare un veicolo."
            },
            {
                "q": "«Portale dell’Automobilista»: dove si fa?",
                "a": "Online sul sito www.ilportaledellautomobilista.it."
            },
            {
                "q": "«Portale dell’Automobilista»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti per l'esplorazione completa."
            },
            {
                "q": "«Portale dell’Automobilista»: qual è l’errore più comune da evitare?",
                "a": "Pensare che il portale mostri le multe (non è così, le multe sono gestite dai singoli comuni o organi accertatori)."
            }
        ]
    },
    "scelta-revoca-medico": {
        "faqs": [
            {
                "q": "«Scelta e revoca medico»: in quali casi serve?",
                "a": "Quando ti trasferisci, quando il tuo medico va in pensione o quando vuoi cambiarlo per motivi personali."
            },
            {
                "q": "«Scelta e revoca medico»: dove si fa?",
                "a": "Online sul portale regionale o presso gli uffici ASL."
            },
            {
                "q": "«Scelta e revoca medico»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti online, 1 ora allo sportello."
            },
            {
                "q": "«Scelta e revoca medico»: qual è l’errore più comune da evitare?",
                "a": "Cercare di scegliere un medico che ha già raggiunto il massimale di pazienti."
            }
        ]
    },
    "fascicolo-sanitario-elettronico": {
        "faqs": [
            {
                "q": "«Fascicolo sanitario elettronico»: in quali casi serve?",
                "a": "Per controllare l'esito di un esame, scaricare una ricetta per la farmacia o vedere lo storico delle tue cure."
            },
            {
                "q": "«Fascicolo sanitario elettronico»: dove si fa?",
                "a": "Smartphone (App) o PC."
            },
            {
                "q": "«Fascicolo sanitario elettronico»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti per l'accesso."
            },
            {
                "q": "«Fascicolo sanitario elettronico»: qual è l’errore più comune da evitare?",
                "a": "Pensare che il FSE contenga automaticamente i dati di 20 anni fa (solitamente partono dalla data di attivazione o poco prima)."
            }
        ]
    },
    "ricetta-elettronica": {
        "commonErrors": [
            "Perdere il codice NRE quando il farmacista non riesce a recuperarlo dalla tessera sanitaria.",
            "Usare una ricetta scaduta: ogni prescrizione ha una validità limitata.",
            "Condividere foto della ricetta con dati sanitari in chat o social."
        ],
        "faqs": [
            {
                "q": "«Ricetta elettronica»: qual è l’errore più comune da evitare?",
                "a": "Perdere il codice NRE quando il farmacista non riesce a recuperarlo dalla tessera sanitaria."
            },
            {
                "q": "«Ricetta elettronica»: qual è il primo passo?",
                "a": "Il medico emette la ricetta e ti comunica il codice NRE (via SMS, email o app)."
            }
        ]
    },
    "esenzioni-ticket": {
        "commonErrors": [
            "Autocertificare un'esenzione per reddito senza averne i requisiti: sono previsti controlli e sanzioni.",
            "Non rinnovare l'esenzione quando scade o cambia la situazione reddituale.",
            "Dimenticare di chiedere al medico di indicare il codice di esenzione sulla ricetta."
        ],
        "faqs": [
            {
                "q": "«Esenzioni ticket»: qual è l’errore più comune da evitare?",
                "a": "Autocertificare un'esenzione per reddito senza averne i requisiti: sono previsti controlli e sanzioni."
            },
            {
                "q": "«Esenzioni ticket»: qual è il primo passo?",
                "a": "Verifica se rientri nelle categorie per reddito (E01, E02, E03, E04)."
            }
        ]
    },
    "prenotare-visite-cup": {
        "commonErrors": [
            "Non disdire una visita a cui non vai: in molte Regioni è prevista una sanzione.",
            "Prenotare senza controllare la priorità indicata sull'impegnativa (U, B, D, P).",
            "Accettare una data oltre i tempi massimi senza chiedere al CUP i percorsi di tutela previsti dalla Regione."
        ],
        "faqs": [
            {
                "q": "«Prenotare visite CUP»: qual è l’errore più comune da evitare?",
                "a": "Non disdire una visita a cui non vai: in molte Regioni è prevista una sanzione."
            },
            {
                "q": "«Prenotare visite CUP»: qual è il primo passo?",
                "a": "Ottieni l'impegnativa dal medico di base."
            }
        ]
    },
    "guardia-medica": {
        "commonErrors": [
            "Chiamare la guardia medica per un'emergenza: in caso di pericolo di vita chiama il 112.",
            "Andare in pronto soccorso per disturbi lievi che la continuità assistenziale può gestire.",
            "Non avere a portata di mano farmaci in uso, allergie e tessera sanitaria quando chiami."
        ],
        "faqs": [
            {
                "q": "«Guardia medica / continuità assistenziale»: in quali casi serve?",
                "a": "Dalle 20:00 alle 8:00 nei giorni feriali e 24h/24 nei prefestivi e festivi."
            },
            {
                "q": "«Guardia medica / continuità assistenziale»: qual è l’errore più comune da evitare?",
                "a": "Chiamare la guardia medica per un'emergenza: in caso di pericolo di vita chiama il 112."
            },
            {
                "q": "«Guardia medica / continuità assistenziale»: qual è il primo passo?",
                "a": "Chiama il numero della Guardia Medica del tuo territorio (o il 116117 se attivo)."
            }
        ]
    },
    "consultorio-servizi": {
        "faqs": [
            {
                "q": "«Consultorio: cosa offre»: in quali casi serve?",
                "a": "Per contraccezione, gravidanza, prevenzione, difficoltà di coppia o supporto psicologico agli adolescenti."
            },
            {
                "q": "«Consultorio: cosa offre»: dove si fa?",
                "a": "Sedi territoriali dei consultori (solitamente distinte dagli ospedali)."
            },
            {
                "q": "«Consultorio: cosa offre»: quanto tempo serve?",
                "a": "Tempi indicativi: 30-60 minuti per un colloquio conoscitivo."
            },
            {
                "q": "«Consultorio: cosa offre»: qual è l’errore più comune da evitare?",
                "a": "Confondere il consultorio con un semplice ambulatorio ginecologico (offre molto di più, come supporto sociale e psicologico)."
            }
        ]
    },
    "cps-csm-orientamento": {
        "faqs": [
            {
                "q": "«CPS/CSM: orientamento informativo»: in quali casi serve?",
                "a": "Quando senti un disagio psicologico che interferisce con la tua vita quotidiana o per disturbi ansiosi, depressivi o più complessi."
            },
            {
                "q": "«CPS/CSM: orientamento informativo»: dove si fa?",
                "a": "Presso le sedi dei CPS/CSM della tua ASL di appartenenza."
            },
            {
                "q": "«CPS/CSM: orientamento informativo»: quanto tempo serve?",
                "a": "Tempi indicativi: 45-60 minuti per il primo colloquio."
            },
            {
                "q": "«CPS/CSM: orientamento informativo»: qual è l’errore più comune da evitare?",
                "a": "Pensare che sia un luogo chiuso (è un servizio ambulatoriale aperto)."
            }
        ]
    },
    "numero-116117": {
        "commonErrors": [
            "Usare il 116117 per le emergenze: per quelle c'è il 112.",
            "Dare per scontato che il numero sia attivo nella tua Regione senza verificarlo.",
            "Non segnarsi il numero locale della guardia medica dove il 116117 non è ancora attivo."
        ],
        "faqs": [
            {
                "q": "«Numero 116117: dove attivo»: qual è l’errore più comune da evitare?",
                "a": "Usare il 116117 per le emergenze: per quelle c'è il 112."
            },
            {
                "q": "«Numero 116117: dove attivo»: qual è il primo passo?",
                "a": "Verifica se il numero è attivo nella tua regione (es. Lombardia, Piemonte)."
            }
        ]
    },
    "tessera-sanitaria-smarrita": {
        "commonErrors": [
            "Pagare siti non ufficiali per un duplicato che è gratuito sul sito dell'Agenzia delle Entrate.",
            "Non denunciare il furto se la tessera era insieme ad altri documenti.",
            "Dimenticare che il codice fiscale resta lo stesso: non serve chiederne uno nuovo."
        ],
        "faqs": [
            {
                "q": "«Tessera sanitaria smarrita»: qual è l’errore più comune da evitare?",
                "a": "Pagare siti non ufficiali per un duplicato che è gratuito sul sito dell'Agenzia delle Entrate."
            },
            {
                "q": "«Tessera sanitaria smarrita»: qual è il primo passo?",
                "a": "Accedi al sito dell'Agenzia delle Entrate con SPID/CIE."
            }
        ]
    },
    "invalidita-civile-orientamento": {
        "commonErrors": [
            "Non abbinare il vecchio certificato alla domanda entro il 31 dicembre 2026: dopo quella data non si può più usare.",
            "Non portare alla visita la documentazione sanitaria aggiornata.",
            "Non presentare ricorso entro i termini se il verbale non ti convince."
        ],
        "faqs": [
            {
                "q": "«Invalidità civile: orientamento sanitario»: qual è l’errore più comune da evitare?",
                "a": "Non abbinare il vecchio certificato alla domanda entro il 31 dicembre 2026: dopo quella data non si può più usare."
            },
            {
                "q": "«Invalidità civile: orientamento sanitario»: qual è il primo passo?",
                "a": "Recati dal tuo medico curante per il \"certificato medico introduttivo\" telematico."
            }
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
    "vaccinazione-autunno-fse": {
        "faqs": [
            {
                "q": "«Vaccinazione autunno 2026: prenotazione antinfluenzale e Covid»: in quali casi serve?",
                "a": "Tra ottobre e dicembre per garantire la massima copertura immunitaria nella stagione invernale."
            },
            {
                "q": "«Vaccinazione autunno 2026: prenotazione antinfluenzale e Covid»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare la tessera sanitaria all'appuntamento."
            },
            {
                "q": "«Vaccinazione autunno 2026: prenotazione antinfluenzale e Covid»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: medico di Medicina Generale (MMG) o Pediatra (PLS); farmacie di comunità convenzionate con il SSN; sportello CUP o Ufficio Relazioni con il Pubblico (URP) della ASL. Chiedilo soprattutto se la persona da vaccinare non è trasportabile ed è necessaria la somministrazione a domicilio dal medico curante."
            },
            {
                "q": "«Vaccinazione autunno 2026: prenotazione antinfluenzale e Covid»: cosa devo avere a portata di mano?",
                "a": "Tessera Sanitaria (TS-CNS) in corso di validità; elenco dei farmaci assunti quotidianamente per l'anamnesi preliminare; eventuale certificato di esenzione per patologia (se under 60)."
            }
        ]
    },
    "spid-cie-anziani": {
        "faqs": [
            {
                "q": "«SPID/CIE per genitore anziano»: in quali casi serve?",
                "a": "Quando l'anziano deve consultare il cedolino della pensione o accedere al fascicolo sanitario."
            },
            {
                "q": "«SPID/CIE per genitore anziano»: dove si fa?",
                "a": "Online e presso sportelli fisici accreditati."
            },
            {
                "q": "«SPID/CIE per genitore anziano»: quanto tempo serve?",
                "a": "Tempi indicativi: 30 minuti per la registrazione, 15 per il riconoscimento."
            },
            {
                "q": "«SPID/CIE per genitore anziano»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare le credenziali poco dopo averle create."
            }
        ]
    },
    "delega-digitale": {
        "faqs": [
            {
                "q": "«Delega digitale»: in quali casi serve?",
                "a": "Quando un anziano vuole che un figlio gestisca la sua pensione o le sue tasse online in modo ufficiale."
            },
            {
                "q": "«Delega digitale»: dove si fa?",
                "a": "Portali MyINPS, Agenzia delle Entrate o sportelli fisici."
            },
            {
                "q": "«Delega digitale»: quanto tempo serve?",
                "a": "Tempi indicativi: 20 minuti online, 1 ora allo sportello."
            },
            {
                "q": "«Delega digitale»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di allegare i documenti d'identità al modulo cartaceo."
            }
        ]
    },
    "invalidita-civile-base": {
        "faqs": [
            {
                "q": "«Invalidità civile: domanda base»: in quali casi serve?",
                "a": "Quando le condizioni di salute riducono sensibilmente l'autonomia della persona."
            },
            {
                "q": "«Invalidità civile: domanda base»: dove si fa?",
                "a": "Dal medico di base. Se serve anche la domanda, sul sito INPS o da un patronato."
            },
            {
                "q": "«Invalidità civile: domanda base»: quanto tempo serve?",
                "a": "Tempi indicativi: 1 ora per la parte burocratica, 3-6 mesi per l'esito."
            },
            {
                "q": "«Invalidità civile: domanda base»: qual è l’errore più comune da evitare?",
                "a": "Lasciar passare il 31 dicembre 2026 con un vecchio certificato e senza domanda: il certificato non si può più usare."
            }
        ]
    },
    "accompagnamento-orientamento": {
        "faqs": [
            {
                "q": "«Accompagnamento: orientamento»: in quali casi serve?",
                "a": "Quando la persona anziana perde l'autonomia fisica o cognitiva di base."
            },
            {
                "q": "«Accompagnamento: orientamento»: dove si fa?",
                "a": "Online (Sito INPS) o tramite Patronato."
            },
            {
                "q": "«Accompagnamento: orientamento»: quanto tempo serve?",
                "a": "Tempi indicativi: 30 minuti per la domanda, attesa verbale 3-6 mesi."
            },
            {
                "q": "«Accompagnamento: orientamento»: qual è l’errore più comune da evitare?",
                "a": "Confondere l'accompagnamento con la pensione di invalidità (che invece ha limiti di reddito)."
            }
        ]
    },
    "legge-104-orientamento": {
        "faqs": [
            {
                "q": "«Legge 104: orientamento»: in quali casi serve?",
                "a": "Appena ottenuto il verbale che riconosce la gravità dell'handicap."
            },
            {
                "q": "«Legge 104: orientamento»: dove si fa?",
                "a": "Sito INPS e comunicazione al Datore di Lavoro."
            },
            {
                "q": "«Legge 104: orientamento»: quanto tempo serve?",
                "a": "Tempi indicativi: 20 minuti per la domanda online."
            },
            {
                "q": "«Legge 104: orientamento»: qual è l’errore più comune da evitare?",
                "a": "Non presentare la domanda all'INPS pensando che basti dare il verbale al datore di lavoro."
            }
        ]
    },
    "amministratore-sostegno-orientamento": {
        "faqs": [
            {
                "q": "«Amministratore di sostegno»: in quali casi serve?",
                "a": "Quando l'anziano non è più in grado di gestire il conto in banca, firmare contratti o prendere decisioni sanitarie consapevoli."
            },
            {
                "q": "«Amministratore di sostegno»: dove si fa?",
                "a": "Tribunale (Ufficio Volontaria Giurisdizione)."
            },
            {
                "q": "«Amministratore di sostegno»: quanto tempo serve?",
                "a": "Tempi indicativi: 30-60 minuti per la domanda, 3-6 mesi per la nomina."
            },
            {
                "q": "«Amministratore di sostegno»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di allegare i documenti medici al ricorso."
            }
        ]
    },
    "truffe-anziani-protezione": {
        "faqs": [
            {
                "q": "«Truffe agli anziani»: in quali casi serve?",
                "a": "Sempre, come prevenzione, o immediatamente se si riceve una visita o chiamata sospetta."
            },
            {
                "q": "«Truffe agli anziani»: dove si fa?",
                "a": "A casa propria."
            },
            {
                "q": "«Truffe agli anziani»: quanto tempo serve?",
                "a": "Tempi indicativi: continuativo (prevenzione)."
            },
            {
                "q": "«Truffe agli anziani»: qual è l’errore più comune da evitare?",
                "a": "Credere alla divisa: a volte i truffatori usano finti abiti da forze dell'ordine."
            }
        ]
    },
    "farmaci-fascicolo-sanitario": {
        "faqs": [
            {
                "q": "«Farmaci e fascicolo sanitario»: in quali casi serve?",
                "a": "Dopo una visita medica o quando serve una ricetta ripetitiva per farmaci cronici."
            },
            {
                "q": "«Farmaci e fascicolo sanitario»: dove si fa?",
                "a": "Online sul portale sanitario regionale o app dedicata (es. Salute Lazio, Fascicolo Sanitario Lombardia)."
            },
            {
                "q": "«Farmaci e fascicolo sanitario»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti."
            },
            {
                "q": "«Farmaci e fascicolo sanitario»: qual è l’errore più comune da evitare?",
                "a": "Cercare referti di strutture private non convenzionate (spesso non caricano i dati sul FSE)."
            }
        ]
    },
    "organizzare-documenti-familiare": {
        "faqs": [
            {
                "q": "«Come organizzare documenti di un familiare fragile»: in quali casi serve?",
                "a": "Appena si inizia il percorso di assistenza o in un momento di calma."
            },
            {
                "q": "«Come organizzare documenti di un familiare fragile»: dove si fa?",
                "a": "A casa, in un angolo dedicato all'ufficio familiare."
            },
            {
                "q": "«Come organizzare documenti di un familiare fragile»: quanto tempo serve?",
                "a": "Tempi indicativi: 2-3 ore per l'impostazione iniziale."
            },
            {
                "q": "«Come organizzare documenti di un familiare fragile»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare dove si è messo l'originale del verbale di invalidità (fondamentale per ogni pratica)."
            }
        ]
    },
    "servizi-sociali-comunali-anziani": {
        "faqs": [
            {
                "q": "«Numeri utili e servizi sociali comunali»: in quali casi serve?",
                "a": "Quando l'anziano vive solo e ha bisogno di aiuto per le pulizie, i pasti o il trasporto per visite mediche."
            },
            {
                "q": "«Numeri utili e servizi sociali comunali»: dove si fa?",
                "a": "Municipio o sportello sociale territoriale."
            },
            {
                "q": "«Numeri utili e servizi sociali comunali»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti per la ricerca contatti, 1 ora per il colloquio."
            },
            {
                "q": "«Numeri utili e servizi sociali comunali»: qual è l’errore più comune da evitare?",
                "a": "Pensare che i servizi siano solo per chi è in povertà estrema (molti servizi sono aperti a tutti con tariffe legate all'ISEE)."
            }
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
    "isee-universitario": {
        "faqs": [
            {
                "q": "«ISEE universitario»: in quali casi serve?",
                "a": "Solitamente tra gennaio e ottobre di ogni anno, per l'iscrizione all'anno accademico successivo."
            },
            {
                "q": "«ISEE universitario»: dove si fa?",
                "a": "Online sul sito INPS o presso un CAF."
            },
            {
                "q": "«ISEE universitario»: quanto tempo serve?",
                "a": "Tempi indicativi: 1 ora per raccogliere i dati, 15 minuti per l'invio online."
            },
            {
                "q": "«ISEE universitario»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di inserire i saldi e le giacenze medie di tutti i conti correnti e carte prepagate."
            }
        ]
    },
    "borse-studio-regionali": {
        "faqs": [
            {
                "q": "«Borse di studio regionali»: in quali casi serve?",
                "a": "Tra luglio e settembre (le date variano per Regione e tipo di studente: matricola o anni successivi)."
            },
            {
                "q": "«Borse di studio regionali»: dove si fa?",
                "a": "Portale web dell'ente regionale per il diritto allo studio."
            },
            {
                "q": "«Borse di studio regionali»: quanto tempo serve?",
                "a": "Tempi indicativi: 45 minuti."
            },
            {
                "q": "«Borse di studio regionali»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di confermare la domanda online (spesso serve un ultimo click dopo il caricamento)."
            }
        ]
    },
    "alloggi-studenti-cerca": {
        "faqs": [
            {
                "q": "«Alloggi studenti»: in quali casi serve?",
                "a": "Almeno 2-3 mesi prima dell'inizio delle lezioni (maggio-luglio è il periodo migliore)."
            },
            {
                "q": "«Alloggi studenti»: dove si fa?",
                "a": "Siti di annunci, bacheche universitarie e uffici DSU."
            },
            {
                "q": "«Alloggi studenti»: quanto tempo serve?",
                "a": "Tempi indicativi: diverse settimane di ricerca."
            },
            {
                "q": "«Alloggi studenti»: qual è l’errore più comune da evitare?",
                "a": "Firmare un contratto senza clausola di recesso anticipato per lo studente."
            }
        ]
    },
    "cv-primo-lavoro-giovani": {
        "faqs": [
            {
                "q": "«CV primo lavoro»: in quali casi serve?",
                "a": "Già durante l'ultimo anno di studi o subito dopo la laurea/diploma."
            },
            {
                "q": "«CV primo lavoro»: dove si fa?",
                "a": "Al computer."
            },
            {
                "q": "«CV primo lavoro»: quanto tempo serve?",
                "a": "Tempi indicativi: 2-3 ore per la prima versione ben fatta."
            },
            {
                "q": "«CV primo lavoro»: qual è l’errore più comune da evitare?",
                "a": "Errori di ortografia o grammatica (fai sempre rileggere a qualcuno)."
            }
        ]
    },
    "tasse-universitarie-guida": {
        "faqs": [
            {
                "q": "«Tasse universitarie»: in quali casi serve?",
                "a": "Solitamente tre scadenze: ottobre (iscrizione), gennaio (seconda rata) e maggio (terza rata)."
            },
            {
                "q": "«Tasse universitarie»: dove si fa?",
                "a": "Portale studenti dell'università."
            },
            {
                "q": "«Tasse universitarie»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti per il pagamento."
            },
            {
                "q": "«Tasse universitarie»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare di inserire l'ISEE, pagando così la fascia massima (anche oltre 3000€)."
            }
        ]
    },
    "rinuncia-sospensione-studi": {
        "faqs": [
            {
                "q": "«Rinuncia/sospensione studi»: in quali casi serve?",
                "a": "Quando non si è più in grado di seguire o si vuole cambiare totalmente facoltà."
            },
            {
                "q": "«Rinuncia/sospensione studi»: dove si fa?",
                "a": "Segreteria studenti o sportello online."
            },
            {
                "q": "«Rinuncia/sospensione studi»: quanto tempo serve?",
                "a": "Tempi indicativi: 30 minuti per la pratica, tempi amministrativi per la chiusura."
            },
            {
                "q": "«Rinuncia/sospensione studi»: qual è l’errore più comune da evitare?",
                "a": "Pensare che la rinuncia cancelli i debiti pregressi (vanno pagati comunque)."
            }
        ]
    },
    "stage-tirocini-guida": {
        "faqs": [
            {
                "q": "«Stage/tirocini»: in quali casi serve?",
                "a": "Durante gli studi per acquisire CFU o dopo la laurea per entrare nel mondo del lavoro."
            },
            {
                "q": "«Stage/tirocini»: dove si fa?",
                "a": "Aziende, Enti Pubblici o Studi Professionali."
            },
            {
                "q": "«Stage/tirocini»: quanto tempo serve?",
                "a": "Tempi indicativi: dai 2 ai 6 mesi."
            },
            {
                "q": "«Stage/tirocini»: qual è l’errore più comune da evitare?",
                "a": "Non avere un tutor aziendale di riferimento."
            }
        ]
    },
    "garanzia-giovani-orientamento": {
        "faqs": [
            {
                "q": "«Garanzia Giovani»: in quali casi serve?",
                "a": "Subito dopo aver terminato gli studi se non si trova occupazione."
            },
            {
                "q": "«Garanzia Giovani»: dove si fa?",
                "a": "Online (SIISL) e Centro per l'Impiego territoriale."
            },
            {
                "q": "«Garanzia Giovani»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti per l'iscrizione online."
            },
            {
                "q": "«Garanzia Giovani»: qual è l’errore più comune da evitare?",
                "a": "Pensare che sia un sussidio economico diretto (è un pacchetto di servizi, non un assegno)."
            }
        ]
    },
    "erasmus-documenti-base": {
        "faqs": [
            {
                "q": "«Erasmus documenti base»: in quali casi serve?",
                "a": "Almeno 3-6 mesi prima della partenza (appena pubblicate le graduatorie)."
            },
            {
                "q": "«Erasmus documenti base»: dove si fa?",
                "a": "Ufficio Erasmus della propria università e portali online."
            },
            {
                "q": "«Erasmus documenti base»: quanto tempo serve?",
                "a": "Tempi indicativi: diverse ore per la compilazione dei piani di studio."
            },
            {
                "q": "«Erasmus documenti base»: qual è l’errore più comune da evitare?",
                "a": "Sbagliare il calcolo dei CFU: controlla sempre le tabelle di conversione (ECTS)."
            }
        ]
    },
    "assegno-unico": {
        "faqs": [
            {
                "q": "«Assegno Unico Universale»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti."
            },
            {
                "q": "«Assegno Unico Universale»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Assegno Unico Universale»: qual è l’errore più comune da evitare?",
                "a": "Inserire un IBAN errato."
            },
            {
                "q": "«Assegno Unico Universale»: cosa devo avere a portata di mano?",
                "a": "Codice fiscale componenti famiglia; IBAN per accredito; eventuale ISEE; residenza in Italia."
            }
        ]
    },
    "bonus-nido": {
        "faqs": [
            {
                "q": "«Bonus Asilo Nido»: quanto tempo serve?",
                "a": "Tempi indicativi: 15 minuti."
            },
            {
                "q": "«Bonus Asilo Nido»: quanto costa?",
                "a": "Gratuito."
            },
            {
                "q": "«Bonus Asilo Nido»: qual è l’errore più comune da evitare?",
                "a": "Presentare domanda fuori dai termini."
            },
            {
                "q": "«Bonus Asilo Nido»: cosa devo avere a portata di mano?",
                "a": "Codice fiscale genitore e bambino; ISEE; documenti di iscrizione all'asilo nido; residenza in Italia."
            }
        ]
    },
    "dsu-precompilata": {
        "faqs": [
            {
                "q": "«DSU precompilata: come prepararla»: qual è l’errore più comune da evitare?",
                "a": "Sbagliare gli elementi di riscontro (es. saldo banca al 31/12)."
            },
            {
                "q": "«DSU precompilata: come prepararla»: cosa devo avere a portata di mano?",
                "a": "Dati dei componenti il nucleo familiare; elementi di riscontro (es. saldo contabile di un conto corrente se richiesto per sicurezza); SPID, CIE o CNS; dati su saldi e giacenze medie non ancora precompilati (se necessari)."
            },
            {
                "q": "«DSU precompilata: come prepararla»: qual è il primo passo?",
                "a": "Accedi al Portale Unico ISEE su inps.it."
            }
        ]
    },
    "documenti-necessari-isee": {
        "commonErrors": [
            "Indicare saldi e giacenze medie dell'anno sbagliato: l'ISEE usa il secondo anno precedente.",
            "Dimenticare conti, libretti o carte prepagate con IBAN intestati ai componenti del nucleo.",
            "Non verificare la composizione del nucleo familiare anagrafico prima di firmare la DSU."
        ],
        "faqs": [
            {
                "q": "«Documenti necessari per ISEE»: qual è l’errore più comune da evitare?",
                "a": "Indicare saldi e giacenze medie dell'anno sbagliato: l'ISEE usa il secondo anno precedente."
            },
            {
                "q": "«Documenti necessari per ISEE»: cosa devo avere a portata di mano?",
                "a": "Codice Fiscale e Documento d’identità del dichiarante; codice Fiscale di tutti i componenti del nucleo familiare; contratto di affitto registrato (se in affitto); saldo e giacenza media dei conti correnti (al 31/12 di due anni prima)."
            },
            {
                "q": "«Documenti necessari per ISEE»: qual è il primo passo?",
                "a": "Recupera i dati bancari (saldi e giacenza media) del secondo anno precedente."
            }
        ]
    },
    "isee-universitario-guida": {
        "faqs": [
            {
                "q": "«ISEE universitario»: in quali casi serve?",
                "a": "Va fatto ogni anno, solitamente entro ottobre/novembre (controlla le scadenze del tuo Ateneo)."
            },
            {
                "q": "«ISEE universitario»: qual è l’errore più comune da evitare?",
                "a": "Non barrare la casella specifica per l'università."
            },
            {
                "q": "«ISEE universitario»: qual è il primo passo?",
                "a": "Inizia una normale DSU per ISEE ordinario."
            }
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
        ],
        "faqs": [
            {
                "q": "«Carta acquisti»: qual è l’errore più comune da evitare?",
                "a": "Presentare la domanda con un ISEE scaduto o oltre la soglia prevista."
            },
            {
                "q": "«Carta acquisti»: cosa devo avere a portata di mano?",
                "a": "Cittadinanza italiana o UE (o permesso lungo periodo); avere figli sotto i 3 anni O avere più di 65 anni; ISEE inferiore alla soglia annuale prevista (circa 8.000€)."
            },
            {
                "q": "«Carta acquisti»: qual è il primo passo?",
                "a": "Scarica il modulo di domanda dal sito del Ministero o di Poste Italiane."
            }
        ]
    },
    "adi-sfl-orientamento": {
        "checklist": [
            "Verifica il tuo ISEE (soglia ADI 10.140€)",
            "Controlla se nel nucleo ci sono minori, disabili o persone con oltre 60 anni (diritto ADI)",
            "Se sei occupabile senza fragilità in famiglia, valuta lo SFL (500€ al mese, ISEE fino a 10.140€, per max 12 mesi)",
            "Presenta domanda online sul sito INPS",
            "Iscriviti al portale SIISL e sottoscrivi il PAD (Patto Attivazione Digitale)"
        ],
        "faqs": [
            {
                "q": "«ADI e SFL: orientamento base»: qual è l’errore più comune da evitare?",
                "a": "Non fare il PAD subito dopo la domanda (l'erogazione non parte senza PAD)."
            },
            {
                "q": "«ADI e SFL: orientamento base»: qual è il primo passo?",
                "a": "Verifica il tuo ISEE (soglia ADI 10.140€)."
            }
        ]
    },
    "stato-domanda-inps-controllo": {
        "commonErrors": [
            "Presentare una seconda domanda uguale invece di controllare lo stato della prima.",
            "Ignorare le richieste di documenti integrativi visibili nel fascicolo previdenziale.",
            "Fidarsi di email o SMS con link che chiedono credenziali: l'INPS non li invia."
        ],
        "faqs": [
            {
                "q": "«Come controllare lo stato di una domanda INPS»: qual è l’errore più comune da evitare?",
                "a": "Presentare una seconda domanda uguale invece di controllare lo stato della prima."
            },
            {
                "q": "«Come controllare lo stato di una domanda INPS»: qual è il primo passo?",
                "a": "Accedi al sito INPS con SPID/CIE."
            }
        ]
    },
    "correzione-errori-isee": {
        "faqs": [
            {
                "q": "«Come correggere errori ISEE»: in quali casi serve?",
                "a": "Quando l'attestazione ISEE riporta la dicitura \"Omissioni o Difformità\" o se hai inserito un dato errato per sbaglio."
            },
            {
                "q": "«Come correggere errori ISEE»: qual è l’errore più comune da evitare?",
                "a": "Ignorare le \"omissioni\" segnalate (i bonus potrebbero essere bloccati)."
            },
            {
                "q": "«Come correggere errori ISEE»: qual è il primo passo?",
                "a": "Se la DSU è stata appena inviata ma non ancora attestata, prova a chiederne l'annullamento (se possibile online)."
            }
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
        ],
        "faqs": [
            {
                "q": "«Tipi di ISEE: quale ti serve?»: qual è l’errore più comune da evitare?",
                "a": "Usare l'ISEE ordinario per prestazioni universitarie o socio-sanitarie che richiedono un ISEE specifico."
            },
            {
                "q": "«Tipi di ISEE: quale ti serve?»: cosa devo avere a portata di mano?",
                "a": "**ISEE Ordinario**: per la maggior parte dei bonus sociali.; **ISEE Universitario**: per tasse universitarie e borse di studio.; **ISEE Minorenni**: per prestazioni rivolte a figli di genitori non coniugati e non conviventi.; **ISEE Socio-Sanitario**: per assistenza domiciliare o ricoveri in RSA."
            },
            {
                "q": "«Tipi di ISEE: quale ti serve?»: qual è il primo passo?",
                "a": "Controlla nel bando o nella pagina della prestazione quale ISEE è richiesto (ordinario, minorenni, universitario, socio-sanitario, corrente)."
            }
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
            },
            {
                "q": "«IoT e privacy: chi ti ascolta?»: qual è l’errore più comune da evitare?",
                "a": "Collegare videocamere interne o baby monitor con password semplici senza autenticazione a due fattori."
            },
            {
                "q": "«IoT e privacy: chi ti ascolta?»: qual è il primo passo?",
                "a": "Rivedi e cancella periodicamente le cronologie vocali nelle impostazioni di Alexa, Google Home o Siri."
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
            },
            {
                "q": "«Sicurezza domotica: proteggere gli accessi»: qual è l’errore più comune da evitare?",
                "a": "Esporre le porte della videocamera direttamente su Internet con port forwarding manuale invece della VPN o app ufficiale."
            },
            {
                "q": "«Sicurezza domotica: proteggere gli accessi»: qual è il primo passo?",
                "a": "Attiva l'autenticazione a due fattori (2FA con app o passkey) su ogni app di allarme, videocamera o serratura smart."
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
            },
            {
                "q": "«Gestione tecnologica dell'abitazione»: qual è l’errore più comune da evitare?",
                "a": "Regalare o rivendere un router, smart speaker o telecamera ancora associata al proprio profilo cloud personale."
            },
            {
                "q": "«Gestione tecnologica dell'abitazione»: qual è il primo passo?",
                "a": "Crea un elenco aggiornato di tutti i dispositivi connessi alla tua rete domestica (telefoni, TV, prese, stampanti)."
            }
        ]
    },
    "730-precompilato-base": {
        "checklist": [
            "Dal 30 aprile 2026 accedi all’area riservata dell’Agenzia delle Entrate e apri il 730 precompilato (modalità semplificata o ordinaria).",
            "Dal 14 maggio 2026 puoi accettare, modificare e inviare. Il termine è il 30 settembre 2026.",
            "Se il reddito complessivo supera 75.000 euro, la procedura calcola il limite alle detrazioni in base a reddito e figli a carico.",
            "Puoi presentare anche a sostituto, CAF o professionista; il termine è lo stesso.",
            "Scarica ricevuta e modello 730-3."
        ],
        "faqs": [
            {
                "q": "«730 precompilato 2026: calendario e invio»: qual è l’errore più comune da evitare?",
                "a": "Confondere la data di consultazione (30 aprile) con quella di invio (dal 14 maggio)."
            },
            {
                "q": "«730 precompilato 2026: calendario e invio»: cosa devo avere a portata di mano?",
                "a": "Certificazione Unica; IBAN; spese da confrontare con la precompilata; SPID, CIE o CNS."
            },
            {
                "q": "«730 precompilato 2026: calendario e invio»: qual è il primo passo?",
                "a": "Dal 30 aprile 2026 accedi all’area riservata dell’Agenzia delle Entrate e apri il 730 precompilato (modalità semplificata o ordinaria)."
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
        ],
        "faqs": [
            {
                "q": "«CU: dove trovarla»: qual è l’errore più comune da evitare?",
                "a": "Fare il 730 senza confrontare i dati della CU con quelli della precompilata."
            },
            {
                "q": "«CU: dove trovarla»: qual è il primo passo?",
                "a": "Chiedi al tuo datore di lavoro o ente pensionistico (obbligatorio entro il 16 marzo)."
            }
        ]
    },
    "cassetto-fiscale-cos-e": {
        "commonErrors": [
            "Dare le proprie credenziali SPID a terzi invece di usare la delega ufficiale a un intermediario.",
            "Non controllare i versamenti F24 registrati prima di pagare un avviso.",
            "Confondere il cassetto fiscale con la posizione debitoria presso l'Agenzia delle Entrate-Riscossione."
        ],
        "faqs": [
            {
                "q": "«Cassetto fiscale: cos’è»: qual è l’errore più comune da evitare?",
                "a": "Dare le proprie credenziali SPID a terzi invece di usare la delega ufficiale a un intermediario."
            },
            {
                "q": "«Cassetto fiscale: cos’è»: qual è il primo passo?",
                "a": "Accedi all'area riservata dell'Agenzia delle Entrate."
            }
        ]
    },
    "rimborsi-agenzia-entrate": {
        "faqs": [
            {
                "q": "«Rimborsi Agenzia Entrate»: qual è l’errore più comune da evitare?",
                "a": "Non aspettare l'assegno cartaceo se puoi inserire l'IBAN (è molto più lento)."
            },
            {
                "q": "«Rimborsi Agenzia Entrate»: qual è il primo passo?",
                "a": "Se hai un datore di lavoro, il rimborso arriva direttamente in busta paga (solitamente a luglio)."
            }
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
                "q": "«Canone TV: casi di esonero»: qual è l’errore più comune da evitare?",
                "a": "Non rinnovare ogni anno la dichiarazione di chi non ha la TV: se non la ripeti, il canone torna in bolletta."
            },
            {
                "q": "Compio 75 anni quest'anno: da quando sono esonerato?",
                "a": "Per l'intero anno se li compi entro il 31 gennaio. Per il secondo semestre se li compi dal 1° febbraio al 31 luglio."
            },
            {
                "q": "«Canone TV: casi di esonero»: qual è il primo passo?",
                "a": "Verifica se rientri nei casi: nessuna TV in casa; almeno 75 anni e reddito fino a 8.000 € l'anno, coniuge compreso, senza conviventi con redditi propri (colf e badanti non contano); diplomatici e militari stranieri."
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
        ],
        "faqs": [
            {
                "q": "«Codice fiscale e tessera sanitaria»: qual è l’errore più comune da evitare?",
                "a": "Non dare la tessera sanitaria in farmacia: lo scontrino senza codice fiscale non porta la spesa in precompilata."
            },
            {
                "q": "«Codice fiscale e tessera sanitaria»: qual è il primo passo?",
                "a": "Presenta sempre la tessera sanitaria in farmacia o alle visite mediche."
            }
        ]
    },
    "appuntamento-agenzia-entrate": {
        "commonErrors": [
            "Presentarsi senza documenti o deleghe necessari per la pratica.",
            "Prenotare in ufficio servizi disponibili online o con la videochiamata.",
            "Non disdire un appuntamento a cui non puoi andare, togliendo il posto ad altri."
        ],
        "checklist": [
            "Vai sul sito ufficiale dell'Agenzia delle Entrate",
            "Seleziona \"Contatti e assistenza\" > \"Prenota appuntamento\"",
            "Scegli l'ufficio territoriale più vicino",
            "Scegli il servizio richiesto e l'orario",
            "In alternativa, seleziona \"Web Ticket\" per lo stesso giorno o un appuntamento via videochiamata"
        ],
        "faqs": [
            {
                "q": "«Come prenotare appuntamento Agenzia Entrate»: qual è l’errore più comune da evitare?",
                "a": "Presentarsi senza documenti o deleghe necessari per la pratica."
            },
            {
                "q": "«Come prenotare appuntamento Agenzia Entrate»: qual è il primo passo?",
                "a": "Vai sul sito ufficiale dell'Agenzia delle Entrate."
            }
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
        ],
        "faqs": [
            {
                "q": "«Come usare SPID/CIE per servizi fiscali»: qual è l’errore più comune da evitare?",
                "a": "Usare SPID o CIE su computer pubblici senza uscire dall'area riservata."
            },
            {
                "q": "«Come usare SPID/CIE per servizi fiscali»: qual è il primo passo?",
                "a": "Ottieni SPID o usa la tua CIE con l'app CieID."
            }
        ]
    },
    "secondo-acconto-imposte-f24": {
        "faqs": [
            {
                "q": "«Secondo acconto imposte: scadenza 30 novembre e rate F24»: in quali casi serve?",
                "a": "Nel mese di novembre, prima del termine perentorio del 30 novembre."
            },
            {
                "q": "«Secondo acconto imposte: scadenza 30 novembre e rate F24»: qual è l’errore più comune da evitare?",
                "a": "Sbagliare il codice tributo (es. confondere acconto con saldo)."
            },
            {
                "q": "«Secondo acconto imposte: scadenza 30 novembre e rate F24»: a chi posso chiedere aiuto?",
                "a": "Puoi rivolgerti a: agenzia delle Entrate (assistenza telematica o su appuntamento); commercialista o intermediario abilitato; CAF di riferimento per i lavoratori dipendenti. Chiedilo soprattutto se prevedi un forte calo di fatturato e vuoi applicare il metodo previsionale senza rischiare sanzioni."
            },
            {
                "q": "«Secondo acconto imposte: scadenza 30 novembre e rate F24»: cosa devo avere a portata di mano?",
                "a": "Modello F24 compilato; credenziali SPID o CIE; codice IBAN del conto corrente."
            }
        ]
    },
    "controlli-bancari-fisco-diritti": {
        "faqs": [
            {
                "q": "I dati bancari raccolti senza autorizzazione vengono annullati automaticamente dal giudice?",
                "a": "No: secondo le ordinanze nn. 19956 e 19960/2026 della Corte di Cassazione, il vizio rende inutilizzabili i dati ma deve essere eccepito specificamente dal contribuente fin dal ricorso di primo grado."
            },
            {
                "q": "«Controlli sui conti correnti: regole su autorizzazione e tutele»: qual è l’errore più comune da evitare?",
                "a": "Omettere l’eccezione sull’autorizzazione nel ricorso introduttivo di primo grado sperando che il giudice la rilevi da solo."
            },
            {
                "q": "«Controlli sui conti correnti: regole su autorizzazione e tutele»: qual è il primo passo?",
                "a": "Se ricevi un avviso di accertamento o un questionario basato su movimentazioni bancarie (art. 32 D.P.R. 600/1973), verifica se è allegata o indicata l’autorizzazione del Direttore Regionale AdE o Comandante Regionale GdF."
            }
        ]
    },
    "pagopa-sicuro": {
        "commonErrors": [
            "Pagare avvisi arrivati da mittenti sconosciuti senza verificare codice avviso ed ente creditore.",
            "Pagare due volte lo stesso avviso da canali diversi.",
            "Non conservare la ricevuta di pagamento."
        ],
        "faqs": [
            {
                "q": "«PagoPA: come pagare in sicurezza»: in quali casi serve?",
                "a": "Quando ricevi un avviso di pagamento con il logo PagoPA (multe, TARI, bollo auto, mense)."
            },
            {
                "q": "«PagoPA: come pagare in sicurezza»: qual è l’errore più comune da evitare?",
                "a": "Pagare avvisi arrivati da mittenti sconosciuti senza verificare codice avviso ed ente creditore."
            },
            {
                "q": "«PagoPA: come pagare in sicurezza»: qual è il primo passo?",
                "a": "Inquadra il QR code sull'avviso con l'App IO o con la tua App bancaria."
            }
        ]
    },
    "app-io-guida": {
        "commonErrors": [
            "Disattivare le notifiche e perdere scadenze e messaggi delle amministrazioni.",
            "Credere a SMS o email che chiedono di 'aggiornare IO' tramite link: l'app si aggiorna solo dagli store ufficiali.",
            "Condividere il codice di sblocco dell'app con altri."
        ],
        "faqs": [
            {
                "q": "«App IO: i servizi pubblici in tasca»: in quali casi serve?",
                "a": "Subito, per ricevere notifiche su scadenze, bonus e pagamenti in corso."
            },
            {
                "q": "«App IO: i servizi pubblici in tasca»: qual è l’errore più comune da evitare?",
                "a": "Disattivare le notifiche e perdere scadenze e messaggi delle amministrazioni."
            },
            {
                "q": "«App IO: i servizi pubblici in tasca»: qual è il primo passo?",
                "a": "Scarica l'App IO dagli store ufficiali."
            }
        ]
    },
    "pec-disdetta-reclamo": {
        "faqs": [
            {
                "q": "«PEC: come fare disdette e reclami»: in quali casi serve?",
                "a": "Per disdire abbonamenti, inviare reclami formali o partecipare a concorsi pubblici."
            },
            {
                "q": "«PEC: come fare disdette e reclami»: qual è l’errore più comune da evitare?",
                "a": "Non cancellare le ricevute di consegna."
            },
            {
                "q": "«PEC: come fare disdette e reclami»: qual è il primo passo?",
                "a": "Cerca l'indirizzo PEC del destinatario (spesso su INI-PEC o sul sito ufficiale)."
            }
        ]
    },
    "raccomandata-ar-guida": {
        "commonErrors": [
            "Perdere la ricevuta di spedizione con il codice di tracciamento.",
            "Non conservare la cartolina di ritorno, che prova la consegna.",
            "Usare la raccomandata semplice quando serve la prova della ricezione."
        ],
        "faqs": [
            {
                "q": "«Raccomandata A/R: guida pratica»: in quali casi serve?",
                "a": "Quando devi inviare documenti fisici che richiedono una prova di ricezione legale."
            },
            {
                "q": "«Raccomandata A/R: guida pratica»: qual è l’errore più comune da evitare?",
                "a": "Perdere la ricevuta di spedizione con il codice di tracciamento."
            },
            {
                "q": "«Raccomandata A/R: guida pratica»: qual è il primo passo?",
                "a": "Prepara la busta chiusa con indirizzo mittente e destinatario."
            }
        ]
    },
    "posteid-spid-recupero": {
        "commonErrors": [
            "Comunicare il codice PosteID o gli OTP a chi telefona fingendosi operatore di Poste.",
            "Registrare il recupero su un numero di telefono non tuo.",
            "Creare un nuovo SPID invece di recuperare quello esistente, con due identità da gestire."
        ],
        "faqs": [
            {
                "q": "«PosteID/SPID: recupero credenziali»: in quali casi serve?",
                "a": "Quando non ricordi la password o se l'App PosteID ti chiede un codice che non ricordi."
            },
            {
                "q": "«PosteID/SPID: recupero credenziali»: qual è l’errore più comune da evitare?",
                "a": "Comunicare il codice PosteID o gli OTP a chi telefona fingendosi operatore di Poste."
            },
            {
                "q": "«PosteID/SPID: recupero credenziali»: qual è il primo passo?",
                "a": "Vai sulla pagina di login di PosteID."
            }
        ]
    },
    "bollettini-pagopa-differenze": {
        "commonErrors": [
            "Pagare un avviso pagoPA come bollettino postale ordinario.",
            "Modificare a mano gli importi di un bollettino premarcato.",
            "Non conservare la ricevuta, unica prova del pagamento in caso di contestazioni."
        ],
        "faqs": [
            {
                "q": "«Bollettini e avvisi PagoPA: differenze»: in quali casi serve?",
                "a": "Quando hai un foglio in mano e devi decidere come pagarlo."
            },
            {
                "q": "«Bollettini e avvisi PagoPA: differenze»: qual è l’errore più comune da evitare?",
                "a": "Pagare un avviso pagoPA come bollettino postale ordinario."
            },
            {
                "q": "«Bollettini e avvisi PagoPA: differenze»: qual è il primo passo?",
                "a": "Cerca il logo PagoPA (due frecce che si incontrano): se c'è, usa PagoPA."
            }
        ]
    },
    "f24-orientamento-base": {
        "commonErrors": [
            "Sbagliare codice tributo, anno di riferimento o codice catastale del Comune.",
            "Pagare oltre la scadenza senza usare il ravvedimento operoso, pagando poi sanzioni piene.",
            "Non conservare la quietanza di pagamento."
        ],
        "faqs": [
            {
                "q": "«F24: orientamento base»: in quali casi serve?",
                "a": "Per scadenze fiscali comunicate dal commercialista, dal Comune o dall'Agenzia delle Entrate."
            },
            {
                "q": "«F24: orientamento base»: qual è l’errore più comune da evitare?",
                "a": "Sbagliare codice tributo, anno di riferimento o codice catastale del Comune."
            },
            {
                "q": "«F24: orientamento base»: qual è il primo passo?",
                "a": "Controlla la \"Sezione\" (es. IMU e altri tributi locali)."
            }
        ]
    },
    "iban-verifica-bonifici": {
        "faqs": [
            {
                "q": "«IBAN: verifica e bonifici sicuri»: in quali casi serve?",
                "a": "Prima di confermare un bonifico, specialmente se è la prima volta verso quel destinatario."
            },
            {
                "q": "«IBAN: verifica e bonifici sicuri»: qual è l’errore più comune da evitare?",
                "a": "Non fidarti di IBAN inviati via SMS o mail senza una conferma vocale (rischio truffa Man-in-the-mail)."
            },
            {
                "q": "«IBAN: verifica e bonifici sicuri»: qual è il primo passo?",
                "a": "Verifica che l'IBAN inizi con \"IT\" per l'Italia."
            }
        ]
    },
    "deleghe-semplici-guida": {
        "commonErrors": [
            "Dimenticare la copia del documento d'identità di chi delega.",
            "Scrivere deleghe generiche senza indicare cosa ritirare o fare.",
            "Usare una delega semplice per atti che richiedono procura o la delega del servizio online dell'ente."
        ],
        "faqs": [
            {
                "q": "«Deleghe semplici: come scriverle»: in quali casi serve?",
                "a": "Per ritiro posta, documenti in Comune, o pratiche semplici."
            },
            {
                "q": "«Deleghe semplici: come scriverle»: qual è l’errore più comune da evitare?",
                "a": "Dimenticare la copia del documento d'identità di chi delega."
            },
            {
                "q": "«Deleghe semplici: come scriverle»: qual è il primo passo?",
                "a": "Scrivi i tuoi dati (delegante): Nome, Cognome, Luogo e data di nascita, Codice Fiscale."
            }
        ]
    },
    "autocertificazioni-guida": {
        "faqs": [
            {
                "q": "«Autocertificazioni: cosa sono e come usarle»: in quali casi serve?",
                "a": "Per dichiarare residenza, stato di famiglia, titolo di studio o nascita verso uffici pubblici o gestori di servizi pubblici."
            },
            {
                "q": "«Autocertificazioni: cosa sono e come usarle»: qual è l’errore più comune da evitare?",
                "a": "Non dichiarare il falso: è un reato penale."
            },
            {
                "q": "«Autocertificazioni: cosa sono e come usarle»: qual è il primo passo?",
                "a": "Scarica un modulo di autocertificazione (es. dal sito ANPR o dal sito del tuo Comune)."
            }
        ]
    },
    "pensione-vecchiaia-vs-anticipata": {
        "checklist": [
            "Ho letto la scheda INPS della prestazione che mi interessa",
            "Ho confrontato età e contributi con l’estratto ufficiale",
            "Apri le schede INPS «Pensione di vecchiaia» e «Pensione anticipata»: i requisiti dipendono da quando hai iniziato a versare e dalla gestione.",
            "Per il 2026 la scheda vecchiaia indica 67 anni di età e almeno 20 anni di contribuzione (con regole diverse per chi ha il primo accredito dal 1996 e per alcune categorie).",
            "Per l’anticipata ordinaria, fino al 2026: 42 anni e 10 mesi (uomini) e 41 anni e 10 mesi (donne). Nel 2026 la decorrenza è dopo cinque mesi dalla maturazione dei requisiti."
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
    "ricostituzione-pensione-inps": {
        "checklist": [
            "Scheda ufficiale letta",
            "Domanda inviata con protocollo",
            "Leggi la scheda INPS «Ricostituzione della pensione»: serve quando contributi già esistiti non erano stati considerati alla liquidazione.",
            "Prepara estratto aggiornato e documentazione dei periodi da far valere.",
            "Invia la domanda dal servizio «Domanda Pensione, Ricostituzione, Ratei, Certificazioni…»."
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
    "cu-inps-pensionati-730": {
        "checklist": [
            "CU scaricata",
            "730 confrontato con la CU",
            "Controlla le comunicazioni INPS (sito, app, cedolino) per la CU relativa ai redditi da pensione.",
            "Se non la trovi, accedi al Cassetto fiscale dell’Agenzia delle Entrate e scarica la Certificazione Unica.",
            "Confronta la CU con il 730 precompilato: consultazione dal 30 aprile 2026, invio dal 14 maggio al 30 settembre 2026."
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
            },
            {
                "q": "«Notifiche INPS su SEND e ricongiunzioni con Casse private»: qual è l’errore più comune da evitare?",
                "a": "Cliccare su link SMS che imitano notifiche SEND o recuperi INPS invece di aprire App IO / notifichedigitali.it."
            },
            {
                "q": "«Notifiche INPS su SEND e ricongiunzioni con Casse private»: qual è il primo passo?",
                "a": "Attiva l’App IO con SPID o CIE oppure monitora la tua PEC e il portale ufficiale `notifichedigitali.it` (SEND) per ricevere gli atti INPS a valore legale."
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
    "assegno-unico-e-congedi": {
        "checklist": [
            "DSU 2026 per AUU",
            "Congedi gestiti a parte",
            "AUU: se la domanda è accolta, non rifarla; presenta la DSU 2026. Senza ISEE da marzo: importi minimi. DSU entro 30 giugno 2026: arretrati da marzo.",
            "Congedo parentale e paternità: domande/comunicazioni diverse, schede diverse.",
            "Non sospendere l’AUU perché sei in congedo, salvo variazioni di nucleo da comunicare secondo le istruzioni AUU."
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
        ],
        "faqs": [
            {
                "q": "«Kit Documenti Personali»: qual è l’errore più comune da evitare?",
                "a": "Salvare le scansioni dei documenti in cartelle non protette o condivise."
            },
            {
                "q": "«Kit Documenti Personali»: qual è il primo passo?",
                "a": "Scansiona la Carta d'Identità (fronte/retro)."
            }
        ]
    },
    "kit-sicurezza-account": {
        "commonErrors": [
            "Usare SMS come unico secondo fattore quando sono disponibili app o passkey.",
            "Salvare i codici di backup nello stesso posto della password.",
            "Non controllare periodicamente dispositivi e sessioni collegate agli account."
        ],
        "faqs": [
            {
                "q": "«Kit Sicurezza Account»: qual è l’errore più comune da evitare?",
                "a": "Usare SMS come unico secondo fattore quando sono disponibili app o passkey."
            },
            {
                "q": "«Kit Sicurezza Account»: qual è il primo passo?",
                "a": "Attiva la 2FA (App Authenticator) su Email principale."
            }
        ]
    },
    "kit-telefono-rubato": {
        "commonErrors": [
            "Aspettare prima di bloccare SIM e app bancarie.",
            "Non fare denuncia: serve per l'operatore e per eventuali usi illeciti del numero.",
            "Dimenticare di cambiare password di email e account collegati al telefono."
        ],
        "faqs": [
            {
                "q": "«Kit Telefono Rubato»: qual è l’errore più comune da evitare?",
                "a": "Aspettare prima di bloccare SIM e app bancarie."
            },
            {
                "q": "«Kit Telefono Rubato»: qual è il primo passo?",
                "a": "Usa 'Trova il mio dispositivo' da un altro PC."
            }
        ]
    },
    "cambio-residenza-procedura": {
        "faqs": [
            {
                "q": "Cosa succede se non faccio la verifica?",
                "a": "La pratica può essere respinta e la residenza non confermata."
            },
            {
                "q": "«Come fare il cambio di residenza»: quanto tempo serve?",
                "a": "Tempi indicativi: 20 minuti online."
            },
            {
                "q": "«Come fare il cambio di residenza»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Come fare il cambio di residenza»: qual è l’errore più comune da evitare?",
                "a": "Indirizzo incompleto."
            }
        ]
    },
    "telefono-rubato-primi-passi": {
        "faqs": [
            {
                "q": "Posso ritrovarlo se è spento?",
                "a": "Se è spento, la posizione GPS non è aggiornata, ma la modalità \"Smarrito\" attiva il blocco appena si connetterà."
            },
            {
                "q": "«Cosa fare nei primi 10 minuti»: quanto tempo serve?",
                "a": "Tempi indicativi: 10-15 minuti."
            },
            {
                "q": "«Cosa fare nei primi 10 minuti»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Cosa fare nei primi 10 minuti»: qual è l’errore più comune da evitare?",
                "a": "Aspettare sperando di ritrovarlo."
            }
        ]
    },
    "busta-paga-basi": {
        "faqs": [
            {
                "q": "Cosa è la RAL?",
                "a": "La retribuzione lorda prima di tasse e contributi."
            },
            {
                "q": "«Le voci fondamentali della busta paga»: quanto tempo serve?",
                "a": "Tempi indicativi: 10 minuti."
            },
            {
                "q": "«Le voci fondamentali della busta paga»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Le voci fondamentali della busta paga»: qual è l’errore più comune da evitare?",
                "a": "Confondere il lordo con il netto."
            }
        ]
    },
    "phishing-bancario-riconoscere": {
        "faqs": [
            {
                "q": "Cosa faccio se ho già cliccato?",
                "a": "Cambia subito la password della banca e chiama l'assistenza per bloccare ogni operazione sospetta."
            },
            {
                "q": "«Come distinguere un avviso vero da una truffa»: quanto tempo serve?",
                "a": "Tempi indicativi: 5 minuti."
            },
            {
                "q": "«Come distinguere un avviso vero da una truffa»: quanto costa?",
                "a": "Gratis."
            },
            {
                "q": "«Come distinguere un avviso vero da una truffa»: qual è l’errore più comune da evitare?",
                "a": "Cliccare sul link dell'SMS."
            }
        ]
    }
}
