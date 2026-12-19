'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import {
    ArrowRight,
    Book,
    Building2,
    CheckCircle2,
    CheckSquare,
    Copy,
    Download,
    ExternalLink,
    Filter,
    Globe,
    History,
    Lock,
    Printer,
    RotateCcw,
    Search,
    ShieldCheck,
    Smartphone,
    Upload,
    UserRound,
    X,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { PageHeader } from '@/components/ui/PageHeader'
import { SearchBox } from '@/components/ui/SearchBox'
import { JsonLd } from '@/components/seo/JsonLd'
import { ALL_MODULES } from '@/data/modules/index'
import { OFFICIAL_SOURCES } from '@/data/officialSources'
import { getEnglishModuleTranslation } from '@/data/en/modules'
import { EN_CHECKLISTS_PAGE, EN_GLOSSARY_PAGE, EN_PROFILE_PAGE, EN_SOURCES_PAGE } from '@/data/en/pages/reference'
import type { Locale } from '@/i18n/locales'
import { LESSON_ROUTES, resolvePathForLocale, STATIC_ROUTES } from '@/i18n/routes'
import { getCategoryLabel } from '@/lib/categories'
import { displayModuleTitle } from '@/lib/moduleTitle'
import { absoluteUrl, breadcrumbStructuredData } from '@/lib/seo-core'
import { cn } from '@/lib/utils'
import { useGameStore } from '@/store/useGameStore'
import type { CategoryID } from '@/types'

type GlossaryTerm = {
    term: string
    def: string
    example: string
    action: string
    module: string
    category: string
}

const IT_GLOSSARY_TERMS: GlossaryTerm[] = [
    { term: '2FA (Two-Factor Authentication)', def: "L'autenticazione a due fattori aggiunge un secondo livello di sicurezza oltre alla password (es. un codice via SMS o app).", example: 'Quando accedi a Instagram, ti viene chiesto un codice inviato sul telefono.', action: 'Attivala su ogni account importante.', module: 'modulo-02-account-security', category: 'sicurezza-digitale' },
    { term: 'Backup Codes', def: "Codici monouso da stampare e conservare per accedere all'account se perdi il telefono o non ricevi l'SMS.", example: 'Google e Meta forniscono una lista di 8-10 codici da salvare.', action: 'Salvali in un luogo sicuro (non sul telefono).', module: 'modulo-02-account-security', category: 'sicurezza-digitale' },
    { term: 'Phishing', def: 'Truffa via email o messaggi che cerca di rubare password o dati bancari fingendosi un servizio affidabile.', example: 'Una finta mail della banca che ti chiede di cliccare su un link per "sbloccare il conto".', action: "Non cliccare mai. Verifica l'indirizzo del mittente.", module: 'modulo-03-truffe-phishing', category: 'sicurezza-digitale' },
    { term: 'Smishing', def: 'Phishing effettuato tramite messaggi SMS invece di email.', example: 'Un SMS che dice "Il tuo pacco è bloccato, paga 2€ per sbloccarlo".', action: 'Ignora e blocca il numero. Non cliccare sul link.', module: 'modulo-03-truffe-phishing', category: 'sicurezza-digitale' },
    { term: 'Vishing', def: 'Truffa effettuata tramite chiamate vocali in cui il truffatore si finge un operatore bancario o di supporto tecnico.', example: 'Qualcuno ti chiama dicendo di essere della tua banca e ti chiede il codice OTP ricevuto via SMS.', action: 'Riaggancia e chiama tu il numero ufficiale della banca.', module: 'modulo-03-truffe-phishing', category: 'sicurezza-digitale' },
    { term: 'Passkey', def: "Nuova tecnologia che sostituisce la password con l'impronta digitale o il volto (biometria), molto più sicura.", example: 'Accedere a Google usando solo lo sblocco del telefono.', action: 'Inizia a usarle dove supportate.', module: 'modulo-02-account-security', category: 'sicurezza-digitale' },
    { term: 'Password Manager', def: 'App che crea e conserva password complesse e diverse per ogni sito, così devi ricordarne solo una.', example: 'Bitwarden, 1Password o il Portachiavi iCloud.', action: 'Usane uno. Non riutilizzare mai le password.', module: 'modulo-02-account-security', category: 'sicurezza-digitale' },
    { term: 'Malware', def: 'Software dannoso (virus, trojan, spyware) progettato per infettare il sistema o rubare dati.', example: 'Un file scaricato che rallenta il PC e ruba le tue credenziali.', action: 'Mantieni il sistema aggiornato e scarica solo da fonti ufficiali.', module: 'modulo-07-privacy-smartphone', category: 'sicurezza-digitale' },
    { term: 'SIM Swap', def: 'Attacco in cui un criminale riesce a trasferire il tuo numero di telefono su una sua SIM per ricevere i tuoi codici 2FA.', example: 'Il tuo telefono perde improvvisamente il segnale e non riesci più a chiamare.', action: 'Metti un PIN alla tua SIM fisica.', module: 'modulo-01b-primo-soccorso', category: 'sicurezza-digitale' },
    { term: 'Data Breach', def: 'Violazione di sicurezza in cui dati riservati vengono rubati da un database aziendale e messi online.', example: 'Hacker rubano milioni di password da un sito di shopping.', action: 'Controlla su Have I Been Pwned.', module: 'modulo-02-account-security', category: 'sicurezza-digitale' },
    { term: 'Doxxing', def: "Pubblicazione online di dati privati (indirizzo, telefono) con l'intento di intimidire o danneggiare una persona.", example: 'Qualcuno pubblica il tuo indirizzo di casa dopo una lite sui social.', action: 'Segnala il contenuto e rendi i profili privati.', module: 'modulo-06-stalking-doxxing', category: 'sicurezza-digitale' },
    { term: 'SPID (Sistema Pubblico di Identità Digitale)', def: 'Le credenziali uniche per accedere ai servizi online della Pubblica Amministrazione.', example: "Usare SPID per entrare nel sito dell'INPS o dell'Agenzia delle Entrate.", action: 'Mantieni aggiornati i tuoi dati di contatto nello SPID.', module: 'modulo-09-documenti-identita', category: 'burocrazia' },
    { term: 'CIE (Carta di Identità Elettronica)', def: "Il documento di identità fisico che contiene un chip per l'accesso ai servizi digitali.", example: "Appoggiare la CIE sul retro dello smartphone per autenticarsi nell'app IO.", action: 'Assicurati di avere il PIN e il PUK ricevuti con la carta.', module: 'modulo-09-documenti-identita', category: 'burocrazia' },
    { term: 'PEC (Posta Elettronica Certificata)', def: 'Email con valore legale equivalente a una raccomandata con ricevuta di ritorno.', example: "Inviare una disdetta o una comunicazione formale a un'azienda o al Comune.", action: 'Controlla periodicamente la tua PEC: le comunicazioni lì sono legali.', module: 'modulo-09-documenti-identita', category: 'burocrazia' },
    { term: 'ANPR (Anagrafe Nazionale Popolazione Residente)', def: 'Banca dati unica nazionale che permette di scaricare certificati anagrafici online gratuitamente.', example: 'Scaricare lo stato di famiglia dal portale ANPR senza andare in Comune.', action: 'Usa il portale ANPR per certificati gratuiti con bollo assolto.', module: 'modulo-09-documenti-identita', category: 'burocrazia' },
    { term: 'ISEE (Indicatore Situazione Economica Equivalente)', def: 'Parametro che serve a valutare la situazione economica delle famiglie per accedere a bonus e agevolazioni.', example: "Presentare l'ISEE per avere lo sconto sulle tasse universitarie o il bonus bollette.", action: "Puoi fare l'ISEE precompilato direttamente sul sito INPS.", module: 'modulo-09-documenti-identita', category: 'burocrazia' },
    { term: 'NASpI', def: 'Indennità mensile di disoccupazione per i lavoratori dipendenti che perdono involontariamente il lavoro.', example: 'Ricevere il sostegno economico dopo la fine di un contratto a termine.', action: 'Fai domanda entro 68 giorni dalla fine del rapporto.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
    { term: 'Dimissioni Telematiche', def: 'Procedura obbligatoria online per lasciare il lavoro; le dimissioni cartacee non sono più valide.', example: 'Accedere al portale del Ministero del Lavoro per inviare le dimissioni.', action: 'Serve lo SPID o la CIE per completare la procedura.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
    { term: 'DID (Dichiarazione Immediata Disponibilità)', def: 'Atto con cui si dichiara di essere disoccupati e disponibili a lavorare o a percorsi di formazione.', example: 'Rilasciare la DID per poter richiedere la NASpI.', action: "Si fa online sul portale SIISL o tramite i Centri per l'Impiego.", module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
    { term: 'TFR (Trattamento di Fine Rapporto)', def: 'Somma accantonata dal datore di lavoro e corrisposta al dipendente alla fine del rapporto.', example: 'Ricevere la "liquidazione" dopo essersi licenziati.', action: 'Puoi decidere di lasciarlo in azienda o versarlo in un fondo pensione.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
    { term: 'Busta Paga (Cedolino)', def: 'Documento che riepiloga la retribuzione, le trattenute fiscali e i contributi versati in un mese.', example: 'Controllare quante ferie sono rimaste o lo stipendio netto ricevuto.', action: 'Conserva sempre tutti i cedolini in formato digitale o cartaceo.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
    { term: 'Cyberbullismo', def: 'Attacchi, offese o umiliazioni ripetute verso una persona tramite strumenti digitali.', example: 'Insulti continui in un gruppo classe su WhatsApp verso un compagno.', action: 'Documenta, non rispondere e segnala a genitori o docenti.', module: 'modulo-06-stalking-doxxing', category: 'famiglia' },
    { term: 'Sharenting', def: 'La pratica dei genitori di condividere foto e video dei figli sui social network in modo eccessivo.', example: 'Pubblicare ogni giorno foto del figlio piccolo sul proprio profilo pubblico.', action: 'Evita di pubblicare foto dove il volto del minore è riconoscibile.', module: 'modulo-08-scuola-famiglia', category: 'famiglia' },
    { term: 'Parental Control', def: "Software o impostazioni che permettono ai genitori di limitare l'accesso a contenuti o app per i figli.", example: 'Usare Family Link o Tempo di Utilizzo per bloccare app a una certa ora.', action: 'Usalo come supporto, non come sostituto del dialogo.', module: 'modulo-08-scuola-famiglia', category: 'famiglia' },
    { term: 'Firma Elettronica Avanzata (FEA)', def: 'Firma digitale realizzata con mezzi sui quali il firmatario conserva un controllo esclusivo (es. OTP o grafometrica).', example: 'Firmare la modulistica in banca su un tablet con la penna digitale.', action: 'Ha piena validità legale per la maggior parte dei contratti privati.', module: '#', category: 'burocrazia' },
    { term: 'Protocollo', def: 'Codice univoco assegnato a un documento o una pratica per attestarne la ricezione da parte della PA.', example: 'Salvare il numero di protocollo dopo aver inviato la domanda NASpI.', action: 'È la tua prova legale di invio: conservalo sempre.', module: '#', category: 'burocrazia' },
    { term: 'Ricevuta (Telematica)', def: "Conferma digitale dell'avvenuta operazione o pagamento.", example: 'La ricevuta PDF scaricata dopo un pagamento pagoPA.', action: 'Salvala subito in una cartella dedicata sul telefono o computer.', module: '#', category: 'burocrazia' },
    { term: 'Alias Email', def: 'Indirizzo email secondario che inoltra i messaggi alla tua casella principale senza rivelarla.', example: 'Usare un indirizzo temporaneo per iscriversi a un sito di shopping.', action: 'Utile per evitare lo spam e proteggere la tua email reale.', module: '#', category: 'privacy' },
    { term: 'Watermark Documenti', def: "Testo sovrapposto a una foto di un documento per impedirne l'uso fraudolento da parte di terzi.", example: 'Scrivere "Uso esclusivo per contratto affitto Rossi 2024" sopra la foto della carta d\'identità.', action: 'Aggiungilo sempre prima di inviare documenti via chat o email a sconosciuti.', module: '#', category: 'privacy' },
    { term: 'Screenshot Probatorio', def: 'Cattura dello schermo effettuata in modo da avere valore di prova (es. con data e ora visibili).', example: 'Fotografare una minaccia ricevuta in chat prima che venga cancellata.', action: "Includi sempre l'URL del sito o il profilo dell'interlocutore.", module: '#', category: 'sicurezza-digitale' },
    { term: 'IMEI', def: 'Codice di 15 cifre che identifica univocamente il tuo telefono cellulare.', example: "Fornire l'IMEI alla Polizia per denunciare il furto dello smartphone.", action: 'Digitalo sul tastierino: *#06# e segnatelo in un posto sicuro.', module: '#', category: 'sicurezza-digitale' },
    { term: 'PIN SIM', def: "Codice di 4 cifre che blocca l'accesso alla scheda telefonica al riavvio.", example: 'Impostare un PIN per evitare che un ladro usi la tua SIM in un altro telefono.', action: 'Disattiva il PIN di default (solitamente 0000 o 1111) e mettine uno tuo.', module: '#', category: 'sicurezza-digitale' },
    { term: 'POD / PDR', def: 'Codici univoci che identificano rispettivamente il punto di prelievo della luce e del gas.', example: 'Fornire il POD al nuovo gestore per fare la voltura delle utenze.', action: 'Li trovi sempre nella prima o seconda pagina della bolletta.', module: '#', category: 'casa' },
    { term: 'DSU (Dichiarazione Sostitutiva Unica)', def: "Il documento che contiene i dati anagrafici, reddituali e patrimoniali necessari per calcolare l'ISEE.", example: "Compilare la DSU sul sito dell'INPS per ottenere l'attestazione ISEE.", action: 'Puoi usare la DSU precompilata per fare più in fretta.', module: 'modulo-23-bonus-isee', category: 'burocrazia' },
    { term: 'ISEE Corrente', def: "Una versione aggiornata dell'ISEE che rispecchia la situazione economica recente in caso di variazioni rilevanti di reddito o lavoro.", example: "Richiedere l'ISEE Corrente dopo aver perso il lavoro per avere agevolazioni basate sul reddito attuale.", action: 'Ha una validità limitata (solitamente 6 mesi).', module: 'modulo-23-bonus-isee', category: 'burocrazia' },
    { term: 'ISEE Minorenni', def: "Calcolo dell'ISEE specifico per prestazioni rivolte a minorenni i cui genitori non sono sposati e non convivono.", example: "Presentare l'ISEE Minorenni per richiedere l'Assegno Unico.", action: 'Verifica se il genitore non convivente viene considerato "componente attratta".', module: 'modulo-23-bonus-isee', category: 'famiglia' },
    { term: 'CNS (Carta Nazionale dei Servizi)', def: "Dispositivo (smart card o chiavetta USB) che contiene un certificato digitale per l'autenticazione ai siti della PA.", example: "Usare la Tessera Sanitaria abilitata come CNS per entrare nel sito dell'Agenzia delle Entrate.", action: "Richiede un lettore di smart card e l'attivazione del PIN in ASL.", module: 'modulo-09-documenti-identita', category: 'identita-digitale' },
    { term: 'FSE (Fascicolo Sanitario Elettronico)', def: 'Raccolta online di tutta la tua storia sanitaria: referti, ricette, lettere di dimissioni e vaccinazioni.', example: "Scaricare l'esito degli esami del sangue direttamente dal portale FSE senza andare in ospedale.", action: 'Accedi tramite SPID o CIE per vedere i tuoi referti in tempo reale.', module: 'modulo-20-sanita-territoriale', category: 'sanita' },
    { term: 'CUP (Centro Unico di Prenotazione)', def: 'Il sistema centralizzato per prenotare visite mediche ed esami specialistici nel Servizio Sanitario Nazionale.', example: "Chiamare il numero verde del CUP o usare l'app regionale per fissare un'ecografia.", action: "Tieni a portata di mano l'impegnativa del medico (ricetta rossa o elettronica).", module: 'modulo-20-sanita-territoriale', category: 'sanita' },
    { term: 'ADI (Assegno di Inclusione)', def: 'Misura di sostegno economico e di inclusione sociale per nuclei familiari con persone disabili, minorenni, anziani o in condizioni di svantaggio.', example: "Richiedere l'ADI se il nucleo familiare ha un ISEE sotto le soglie previste e componenti fragili.", action: 'Richiede la sottoscrizione di un Patto di attivazione digitale (PAD).', module: 'modulo-23-bonus-isee', category: 'famiglia' },
    { term: 'SFL (Supporto Formazione e Lavoro)', def: 'Indennità mensile per persone occupabili che partecipano a progetti di formazione e orientamento al lavoro.', example: 'Ricevere 500 euro al mese mentre si frequenta un corso di formazione professionale approvato.', action: "Destinato a chi ha tra i 18 e i 59 anni e non ha i requisiti per l'ADI.", module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
    { term: 'NASpI-COM', def: "Modello telematico per comunicare all'INPS variazioni che influiscono sulla disoccupazione (es. nuovo lavoro, espatrio).", example: "Inviare la NASpI-COM entro 30 giorni dall'inizio di un lavoro autonomo durante la disoccupazione.", action: "Obbligatorio per non perdere il diritto all'indennità o evitare sanzioni.", module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
    { term: "CPI (Centro per l'Impiego)", def: 'Ufficio pubblico che aiuta i cittadini nella ricerca di lavoro e gestisce le pratiche amministrative della disoccupazione.', example: 'Andare al CPI per fare il colloquio di orientamento dopo aver presentato la DID.', action: 'Molti servizi ora sono disponibili online sui portali regionali del lavoro.', module: 'modulo-10-lavoro-disoccupazione', category: 'lavoro' },
    { term: 'CU (Certificazione Unica)', def: "Documento annuale che riassume i redditi percepiti e le tasse pagate nell'anno precedente.", example: "Scaricare la CU dal sito dell'INPS o riceverla dal datore di lavoro per fare la dichiarazione dei redditi.", action: "Controlla che tutti i datori di lavoro dell'anno precedente ti abbiano inviato la CU.", module: 'modulo-12-lavoro-diritti', category: 'lavoro' },
    { term: '730', def: 'Modello per la dichiarazione dei redditi dedicato a lavoratori dipendenti e pensionati.', example: 'Presentare il 730 per recuperare le spese mediche o gli interessi del mutuo (detrazioni).', action: "Usa il 730 Precompilato dell'Agenzia delle Entrate per semplificare la procedura.", module: 'modulo-23-bonus-isee', category: 'soldi' },
    { term: 'Cassetto Fiscale', def: "Servizio online dell'Agenzia delle Entrate dove consultare le proprie dichiarazioni, i pagamenti F24 e gli atti registrati.", example: 'Entrare nel Cassetto Fiscale per scaricare una copia di un contratto di affitto registrato anni fa.', action: 'Accessibile tramite SPID, CIE o CNS.', module: 'modulo-11-documenti-identita-avanzata', category: 'burocrazia' },
    { term: 'F24', def: 'Modello utilizzato per il pagamento della grande maggioranza delle imposte, tasse e contributi in Italia.', example: "Pagare l'IMU o la TARI utilizzando il modello F24 fornito dal Comune o dalla banca.", action: "Puoi pagarlo online tramite l'home banking o il sito dell'Agenzia delle Entrate.", module: 'modulo-23-bonus-isee', category: 'soldi' },
    { term: 'APE (Attestato di Prestazione Energetica)', def: 'Documento che indica il livello di efficienza energetica di un edificio, assegnando una classe da A4 a G.', example: "Richiedere l'APE a un tecnico abilitato prima di vendere o affittare un appartamento.", action: 'È obbligatorio per legge per i contratti di locazione e compravendita.', module: 'modulo-13-casa-residenza', category: 'casa' },
    { term: 'Cedolare Secca', def: "Regime fiscale opzionale per l'affitto di case che sostituisce l'IRPEF e le imposte di registro/bollo con un'aliquota fissa.", example: "Scegliere la cedolare secca al 21% per non sommare il reddito dell'affitto agli altri redditi.", action: 'Conveniente per chi ha redditi alti, ma non permette detrazioni su quel canone.', module: 'modulo-13-casa-residenza', category: 'casa' },
    { term: 'TARI', def: 'Tassa sui Rifiuti destinata a finanziare i costi del servizio di raccolta e smaltimento dei rifiuti.', example: 'Pagare la bolletta della TARI inviata dal Comune in base ai metri quadri della casa e agli abitanti.', action: "Ricordati di denunciare l'occupazione della casa al Comune per attivare la tassa.", module: 'modulo-13-casa-residenza', category: 'casa' },
    { term: 'Voltura', def: 'Contestuale cambio di intestazione di un contratto di luce o gas ancora attivo senza interruzione della fornitura.', example: 'Fare la voltura delle bollette quando si entra in una nuova casa dove il precedente inquilino non ha staccato i contatori.', action: 'Richiede il codice POD (luce) o PDR (gas) e i dati del vecchio intestatario.', module: 'modulo-13-casa-residenza', category: 'casa' },
    { term: 'Subentro', def: 'Riattivazione di un contatore di luce o gas precedentemente chiuso o disattivato dal vecchio inquilino.', example: 'Chiedere il subentro per riavere la corrente in un appartamento sfitto da tempo con contatore sigillato.', action: 'I tempi di riattivazione sono solitamente di 7 giorni lavorativi per la luce.', module: 'modulo-13-casa-residenza', category: 'casa' },
    { term: 'Raccomandata A/R', def: 'Lettera raccomandata con Avviso di Ricevimento (cartolina di ritorno) che prova legalmente la consegna.', example: 'Inviare una disdetta formale a un fornitore di servizi tramite raccomandata A/R.', action: 'Conserva sempre la ricevuta di spedizione e la cartolina che ti torna firmata.', module: 'modulo-11-documenti-identita-avanzata', category: 'burocrazia' },
    { term: 'Chargeback', def: 'Procedura per richiedere alla banca lo storno di un pagamento effettuato con carta in caso di truffa o mancata consegna.', example: 'Chiedere il chargeback se hai pagato un prodotto online che non è mai arrivato e il venditore è sparito.', action: 'Contatta subito la tua banca e fornisci prova della tentata risoluzione con il venditore.', module: 'modulo-14-soldi-banche-truffe', category: 'consumatori' },
    { term: 'Conciliazione (Conciliaweb)', def: 'Procedura gratuita e online per risolvere controversie tra cittadini e operatori di telefonia, internet o TV.', example: "Aprire una pratica su Conciliaweb se l'operatore ti ha addebitato costi non dovuti e il reclamo è stato ignorato.", action: 'È obbligatoria prima di poter andare in tribunale contro un operatore telefonico.', module: 'modulo-18-consumatori', category: 'consumatori' },
    { term: 'AGCOM', def: "L'Autorità per le Garanzie nelle Comunicazioni, che vigila sui settori delle telecomunicazioni, editoria e poste.", example: "Segnalare all'AGCOM una pratica scorretta del proprio operatore telefonico.", action: 'Gestisce la piattaforma Conciliaweb per la risoluzione delle liti.', module: 'modulo-18-consumatori', category: 'consumatori' },
    { term: 'ARERA', def: "L'Autorità di Regolazione per Energia Reti e Ambiente, che tutela i consumatori nei servizi di luce, gas, acqua e rifiuti.", example: 'Consultare il sito ARERA per capire i propri diritti in caso di distacco della luce.', action: 'Mette a disposizione lo Sportello per il Consumatore per risolvere i problemi.', module: 'modulo-18-consumatori', category: 'consumatori' },
    { term: 'Questura', def: "Ufficio territoriale del Ministero dell'Interno che si occupa di sicurezza pubblica, passaporti e permessi di soggiorno.", example: 'Andare in Questura per il rilievo delle impronte digitali dopo la richiesta del permesso di soggiorno.', action: "Per molti uffici (come l'Ufficio Passaporti) serve l'appuntamento online.", module: 'modulo-17-immigrazione', category: 'immigrazione' },
    { term: 'Prefettura', def: 'Ufficio che rappresenta il Governo in ogni provincia; si occupa di cittadinanza, legalizzazioni e patenti sospese.', example: "Presentare domanda di cittadinanza italiana tramite il portale del Ministero dell'Interno gestito dalla Prefettura.", action: "È l'autorità a cui rivolgersi per i ricorsi contro le multe al Codice della Strada.", module: 'modulo-11-documenti-identita-avanzata', category: 'burocrazia' },
    { term: 'Permesso UE per soggiornanti di lungo periodo', def: 'Documento di soggiorno a tempo indeterminato (ex Carta di Soggiorno) per cittadini non UE residenti in Italia da almeno 5 anni.', example: 'Richiedere il permesso UE per poter lavorare e soggiornare in Italia senza dover più rinnovare il permesso ogni due anni.', action: 'Richiede il superamento di un test di lingua italiana e un reddito minimo.', module: 'modulo-17-immigrazione', category: 'immigrazione' },
    { term: 'SSN (Servizio Sanitario Nazionale)', def: "Il sistema pubblico che garantisce l'assistenza sanitaria universale a tutti i cittadini e residenti.", example: 'Iscriversi al SSN per avere il medico di base e accedere alle cure specialistiche.', action: "La tessera sanitaria è il documento che attesta l'iscrizione al SSN.", module: 'modulo-20-sanita-territoriale', category: 'sanita' },
    { term: 'Esenzione Ticket', def: 'Il diritto a non pagare il costo della prestazione sanitaria (ticket) per motivi di reddito, età o patologia.', example: "Richiedere l'esenzione E01 se si ha più di 65 anni e un reddito familiare sotto la soglia.", action: 'Controlla la scadenza della tua esenzione sul portale della sanità regionale.', module: 'modulo-20-sanita-territoriale', category: 'sanita' },
    { term: 'Amministratore di Sostegno', def: 'Figura nominata dal Giudice Tutelare per assistere persone che non possono provvedere ai propri interessi (anziani, disabili).', example: 'Nominare un amministratore di sostegno per gestire i conti correnti di un parente con demenza senile.', action: 'Mira a tutelare la persona con la minore limitazione possibile della capacità di agire.', module: 'modulo-21-anziani-caregiver', category: 'famiglia' },
]

const IT_GLOSSARY_CATEGORIES = [
    { id: 'all', label: 'Tutti' },
    { id: 'burocrazia', label: 'Burocrazia' },
    { id: 'identita-digitale', label: 'Identità Digitale' },
    { id: 'lavoro', label: 'Lavoro' },
    { id: 'casa', label: 'Casa' },
    { id: 'soldi', label: 'Soldi' },
    { id: 'sicurezza-digitale', label: 'Sicurezza' },
    { id: 'privacy', label: 'Privacy' },
    { id: 'scuola', label: 'Scuola' },
    { id: 'famiglia', label: 'Famiglia' },
    { id: 'consumatori', label: 'Consumatori' },
    { id: 'immigrazione', label: 'Immigrazione' },
    { id: 'sanita', label: 'Sanità' },
    { id: 'mobilita', label: 'Mobilità' },
]

/** Pannello dei filtri: leggero, senza ombre, nascosto in stampa. */
const FILTER_PANEL =
    'grid grid-cols-1 items-start gap-6 rounded-xl border border-border bg-surface p-5 text-left md:grid-cols-2 md:p-6 print:hidden'

/** Etichetta piccola sopra un campo dei filtri. */
const FILTER_LABEL = 'flex items-center gap-1.5 text-xs font-semibold text-muted'

/** Riquadro tratteggiato per le ricerche senza risultati. */
const EMPTY_STATE =
    'col-span-full flex flex-col items-center rounded-xl border border-dashed border-border bg-surface px-6 py-16 text-center'

/** Link testuale piccolo, in colore accento. */
const TEXT_LINK = 'inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline underline-offset-4'

/** Filtro a pillola: quello attivo è pieno, gli altri restano leggeri. */
function chipClass(active: boolean) {
    return cn(
        'rounded-full border px-3 py-1.5 text-sm transition-colors',
        active
            ? 'border-foreground bg-foreground text-background'
            : 'border-border bg-surface text-secondary hover:border-foreground/40 hover:text-foreground',
    )
}

export function GlossaryPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')

    const terms = isEn ? EN_GLOSSARY_PAGE.terms : IT_GLOSSARY_TERMS
    const categories = isEn ? EN_GLOSSARY_PAGE.categories : IT_GLOSSARY_CATEGORIES

    const filteredTerms = useMemo(() => {
        return terms
            .filter((t) => {
                const matchesSearch =
                    t.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    t.def.toLowerCase().includes(searchQuery.toLowerCase())
                const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory
                return matchesSearch && matchesCategory
            })
            .sort((a, b) => a.term.localeCompare(b.term))
    }, [terms, searchQuery, selectedCategory])

    const glossaryPath = isEn ? STATIC_ROUTES.glossary.en : '/glossario/'

    return (
        <Container size="lg" className="py-8 md:py-12 space-y-10">
            <JsonLd data={breadcrumbStructuredData([{ name: isEn ? 'Glossary' : 'Glossario', path: glossaryPath }])} />
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'DefinedTermSet',
                    inLanguage: isEn ? 'en-GB' : 'it-IT',
                    name: isEn ? 'Busssola Civic Glossary' : 'Glossario Civico Busssola',
                    description: isEn
                        ? 'Italian bureaucratic and technical terms explained plainly.'
                        : 'Termini burocratici e tecnici spiegati in modo semplice per i cittadini.',
                    hasDefinedTerm: filteredTerms.map((t) => ({
                        '@type': 'DefinedTerm',
                        name: t.term,
                        description: t.def,
                        url: absoluteUrl(`${glossaryPath}?query=${encodeURIComponent(t.term)}`),
                    })),
                } as Record<string, unknown>}
            />

            <PageHeader
                badge={isEn ? EN_GLOSSARY_PAGE.badge : 'Dizionario Civico'}
                icon={Book}
                title={isEn ? EN_GLOSSARY_PAGE.title : 'Glossario dei termini'}
                description={
                    isEn
                        ? EN_GLOSSARY_PAGE.description
                        : 'Il gergo burocratico e tecnico spiegato in parole povere. Tutto quello che serve per non perdersi tra sigle e termini complessi.'
                }
            />

            {isEn && (
                <p className="rounded-lg border border-border bg-surface px-4 py-2 text-xs text-muted">
                    {EN_GLOSSARY_PAGE.courtesyNotice}
                </p>
            )}

            <div className={FILTER_PANEL}>
                <div className="space-y-2">
                    <label className={FILTER_LABEL}>
                        <Search className="h-3.5 w-3.5" aria-hidden="true" /> {isEn ? EN_GLOSSARY_PAGE.searchLabel : 'Cerca un termine'}
                    </label>
                    <SearchBox
                        value={searchQuery}
                        onChange={setSearchQuery}
                        placeholder={isEn ? EN_GLOSSARY_PAGE.searchPlaceholder : 'Es: SPID, Phishing, ISEE...'}
                    />
                </div>
                <div className="space-y-2">
                    <label className={FILTER_LABEL}>
                        <Filter className="h-3.5 w-3.5" aria-hidden="true" /> {isEn ? EN_GLOSSARY_PAGE.categoryLabel : 'Categoria'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {categories.slice(0, 10).map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={chipClass(selectedCategory === cat.id)}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div>
                {filteredTerms.length === 0 ? (
                    <div className={EMPTY_STATE}>
                        <Icons.SearchX className="mb-4 h-8 w-8 text-muted" aria-hidden="true" />
                        <h3 className="text-xl font-display font-semibold text-foreground">
                            {isEn ? EN_GLOSSARY_PAGE.emptyTitle : 'Nessun termine trovato'}
                        </h3>
                        <p className="mt-1 max-w-sm text-secondary">
                            {isEn ? EN_GLOSSARY_PAGE.emptyBody : 'Prova con un termine diverso o cambia categoria.'}
                        </p>
                        <button
                            onClick={() => {
                                setSearchQuery('')
                                setSelectedCategory('all')
                            }}
                            className={cn(TEXT_LINK, 'mt-5 gap-1.5')}
                        >
                            <RotateCcw className="h-4 w-4" aria-hidden="true" /> {isEn ? EN_GLOSSARY_PAGE.resetLabel : 'Reset'}
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {filteredTerms.map((item, i) => (
                            <Card key={i} className="flex flex-col gap-3 p-5 text-left break-inside-avoid">
                                <div className="space-y-1">
                                    <p className="text-xs font-semibold text-accent">
                                        {categories.find((c) => c.id === item.category)?.label || item.category}
                                    </p>
                                    <h3 className="text-xl font-display font-semibold leading-snug text-foreground">{item.term}</h3>
                                </div>

                                <p className="leading-relaxed text-secondary">{item.def}</p>

                                {(item.example || item.action) && (
                                    <div className="grid grid-cols-1 gap-3 border-t border-border pt-3 sm:grid-cols-2">
                                        {item.example && (
                                            <div className="space-y-1 rounded-lg bg-surface-muted p-3">
                                                <p className="text-xs font-semibold text-muted">
                                                    {isEn ? EN_GLOSSARY_PAGE.exampleLabel : 'Esempio pratico'}
                                                </p>
                                                <p className="text-sm italic leading-relaxed text-secondary">&quot;{item.example}&quot;</p>
                                            </div>
                                        )}
                                        {item.action && (
                                            <div className="space-y-1 rounded-lg bg-accent-bg p-3">
                                                <p className="text-xs font-semibold text-accent">
                                                    {isEn ? EN_GLOSSARY_PAGE.adviceLabel : 'Consiglio'}
                                                </p>
                                                <p className="text-sm leading-relaxed text-foreground">{item.action}</p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="mt-auto pt-1 print:hidden">
                                    {item.module === '#' ? (
                                        <LocalizedLink routeKey="guides" locale={locale} className={TEXT_LINK}>
                                            {isEn ? EN_GLOSSARY_PAGE.goToGuideLabel : 'Vai alla guida'}{' '}
                                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                        </LocalizedLink>
                                    ) : (
                                        <LocalizedLink
                                            href={item.module.startsWith('/') ? item.module : `/moduli/${item.module}/`}
                                            locale={locale}
                                            className={TEXT_LINK}
                                        >
                                            {isEn ? EN_GLOSSARY_PAGE.goToGuideLabel : 'Vai alla guida'}{' '}
                                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                        </LocalizedLink>
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            <section className="space-y-3 rounded-xl border border-border bg-surface p-5 md:p-6 print:hidden">
                <h3 className="text-xl font-display font-semibold text-foreground">
                    {isEn ? EN_GLOSSARY_PAGE.printTitle : 'Vuoi stampare il glossario?'}
                </h3>
                <p className="max-w-2xl leading-relaxed text-secondary">
                    {isEn
                        ? EN_GLOSSARY_PAGE.printBody
                        : 'Puoi stampare questa pagina per tenerla a portata di mano o consegnarla a chi ha difficoltà con il linguaggio digitale.'}
                </p>
                <Button onClick={() => window.print()} className="gap-2">
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    {isEn ? EN_GLOSSARY_PAGE.printCta : 'Stampa ora'}
                </Button>
            </section>
        </Container>
    )
}

export function SourcesPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedType, setSelectedType] = useState<'all' | string>('all')

    const organizations = useMemo(() => {
        const sourcesFromLessons = ALL_MODULES.flatMap((m) => m.lessons.flatMap((l) => l.sources))
        const registrySources = Object.values(OFFICIAL_SOURCES)

        const allOrgNames = Array.from(
            new Set([...sourcesFromLessons.map((s) => s.organization), ...registrySources.map((s) => s.ente)]),
        )

        return allOrgNames
            .map((orgName) => {
                const lessonSources = sourcesFromLessons.filter((s) => s.organization === orgName)
                const regSources = registrySources.filter((s) => s.ente === orgName)

                const relatedLessons = ALL_MODULES.flatMap((m) =>
                    m.lessons
                        .filter(
                            (l) =>
                                l.sources.some((s) => s.organization === orgName) ||
                                l.officialLinksV2?.some((ol) => OFFICIAL_SOURCES[ol.sourceId]?.ente === orgName),
                        )
                        .map((l) => ({
                            id: l.id,
                            title: l.title,
                            moduleId: m.id,
                        })),
                )

                const uniqueLessons = Array.from(new Map(relatedLessons.map((l) => [l.id, l])).values())
                const enLessons = isEn
                    ? uniqueLessons
                          .filter((l) => LESSON_ROUTES[`${l.moduleId}/${l.id}`]?.publishedEn)
                          .map((l) => ({
                              ...l,
                              title: getEnglishModuleTranslation(l.moduleId)?.lessons[l.id]?.title ?? l.title,
                              href: LESSON_ROUTES[`${l.moduleId}/${l.id}`].enPath,
                          }))
                    : []

                const categories = Array.from(
                    new Set([
                        ...(lessonSources.map((s) => (s as { category?: CategoryID }).category).filter(Boolean) as CategoryID[]),
                        ...regSources.map((s) => s.category),
                    ]),
                )

                const type = regSources[0]?.type || (lessonSources[0]?.type === 'official' ? 'servizio ufficiale' : 'ente istituzionale')
                const url = regSources[0]?.url || lessonSources[0]?.url

                return {
                    name: orgName,
                    type,
                    lessonCount: uniqueLessons.length,
                    relatedLessons: uniqueLessons.slice(0, 5),
                    enLessons: enLessons.slice(0, 5),
                    firstModuleId: uniqueLessons[0]?.moduleId,
                    categories,
                    url,
                    lastChecked: lessonSources.map((s) => s.lastCheckedAt).sort().reverse()[0] || '2026-05-14',
                }
            })
            .filter((org) => org.name)
            .sort((a, b) => b.lessonCount - a.lessonCount)
    }, [isEn])

    const typeLabels: Record<string, string> = isEn
        ? EN_SOURCES_PAGE.typeLabels
        : {
              'servizio ufficiale': 'Servizio Ufficiale',
              'assistenza ufficiale': 'Assistenza Istituzionale',
              'ente istituzionale': 'Ente dello Stato',
              'supporto tecnico': 'Supporto Tecnico',
          }

    const filteredOrganizations = useMemo(() => {
        return organizations.filter((org) => {
            const matchesSearch =
                org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                org.categories.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (isEn && org.categories.some((c) => getCategoryLabel(c, 'en').toLowerCase().includes(searchQuery.toLowerCase())))
            const matchesType = selectedType === 'all' || org.type === selectedType
            return matchesSearch && matchesType
        })
    }, [organizations, searchQuery, selectedType, isEn])

    return (
        <Container size="lg" className="py-8 md:py-12 space-y-10">
            <PageHeader
                badge={isEn ? EN_SOURCES_PAGE.badge : 'Trasparenza e Affidabilità'}
                icon={Globe}
                title={isEn ? EN_SOURCES_PAGE.title : 'Archivio Fonti Ufficiali'}
                description={
                    isEn
                        ? EN_SOURCES_PAGE.description
                        : 'Busssola non inventa procedure. Ogni guida è mappata su portali governativi, leggi o manuali di supporto tecnico ufficiali.'
                }
            />

            {isEn && (
                <p className="rounded-lg border border-border bg-surface px-4 py-2 text-xs text-muted">
                    {EN_SOURCES_PAGE.courtesyNotice}
                </p>
            )}

            <div className={FILTER_PANEL}>
                <div className="space-y-2">
                    <label className={FILTER_LABEL}>
                        <Search className="h-3.5 w-3.5" aria-hidden="true" /> {isEn ? EN_SOURCES_PAGE.searchLabel : 'Cerca ente o categoria'}
                    </label>
                    <SearchBox
                        value={searchQuery}
                        onChange={setSearchQuery}
                        placeholder={isEn ? EN_SOURCES_PAGE.searchPlaceholder : 'Es: INPS, Agenzia Entrate, identità...'}
                    />
                </div>
                <div className="space-y-2">
                    <label className={FILTER_LABEL}>
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> {isEn ? EN_SOURCES_PAGE.filterLabel : 'Tipo di Affidabilità'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {['all', 'servizio ufficiale', 'ente istituzionale', 'supporto tecnico'].map((type) => (
                            <button key={type} onClick={() => setSelectedType(type)} className={chipClass(selectedType === type)}>
                                {type === 'all' ? (isEn ? EN_SOURCES_PAGE.typeLabels.all : 'Tutti') : typeLabels[type] || type}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredOrganizations.length === 0 ? (
                    <div className={EMPTY_STATE}>
                        <p className="text-secondary">
                            {isEn ? EN_SOURCES_PAGE.emptyText : 'Nessun ente corrisponde alla tua ricerca.'}
                        </p>
                        <button
                            onClick={() => {
                                setSearchQuery('')
                                setSelectedType('all')
                            }}
                            className={cn(TEXT_LINK, 'mt-4 gap-1.5')}
                        >
                            <RotateCcw className="h-4 w-4" aria-hidden="true" /> {isEn ? EN_SOURCES_PAGE.resetLabel : 'Reset'}
                        </button>
                    </div>
                ) : (
                    filteredOrganizations.map((org) => {
                        const isInstitutional = org.type === 'servizio ufficiale' || org.type === 'ente istituzionale'
                        const hasRelated = isEn ? org.enLessons.length > 0 || Boolean(org.firstModuleId) : org.relatedLessons.length > 0
                        return (
                            <Card key={org.name} className="flex flex-col gap-4 p-5 text-left">
                                <div className="flex items-start justify-between gap-3">
                                    <span
                                        className={cn(
                                            'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                                            isInstitutional ? 'bg-accent-bg text-accent' : 'bg-surface-muted text-secondary',
                                        )}
                                    >
                                        {isInstitutional ? (
                                            <Building2 className="h-4 w-4" aria-hidden="true" />
                                        ) : (
                                            <Globe className="h-4 w-4" aria-hidden="true" />
                                        )}
                                    </span>
                                    {org.lessonCount > 0 && (
                                        <span className="pt-0.5 text-xs text-muted">
                                            {org.lessonCount} {isEn ? EN_SOURCES_PAGE.guidesBadgeLabel : 'Guide'}
                                        </span>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <p className="text-xs font-semibold text-accent">{typeLabels[org.type as string] || org.type}</p>
                                    <h3 className="text-lg font-display font-semibold leading-snug text-foreground">{org.name}</h3>
                                    {org.categories.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                                            {org.categories.map((cat, i) => (
                                                <span
                                                    key={i}
                                                    className="rounded-md bg-surface-muted px-1.5 py-0.5 text-xs text-secondary"
                                                >
                                                    {getCategoryLabel(cat, isEn ? 'en' : 'it')}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {hasRelated && (
                                    <div className="space-y-2 border-t border-border pt-3">
                                        <p className="text-xs font-semibold text-muted">
                                            {isEn ? EN_SOURCES_PAGE.relatedLabel : 'Esempi di guide collegate:'}
                                        </p>
                                        {isEn ? (
                                            org.enLessons.length > 0 ? (
                                                <ul className="m-0 list-none space-y-1.5 p-0">
                                                    {org.enLessons.map((lesson) => (
                                                        <li key={lesson.id}>
                                                            <a
                                                                href={lesson.href}
                                                                className="flex items-center gap-2 text-sm text-secondary hover:text-foreground hover:underline underline-offset-4"
                                                            >
                                                                <span className="h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                                                                <span className="truncate">{lesson.title}</span>
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : org.firstModuleId ? (
                                                <LocalizedLink
                                                    href={`/moduli/${org.firstModuleId}/`}
                                                    locale="en"
                                                    className="text-sm text-secondary hover:text-foreground hover:underline underline-offset-4"
                                                >
                                                    <span>{EN_SOURCES_PAGE.italianSummaryFallback}</span>
                                                </LocalizedLink>
                                            ) : null
                                        ) : (
                                            <ul className="m-0 list-none space-y-1.5 p-0">
                                                {org.relatedLessons.map((lesson) => (
                                                    <li key={lesson.id}>
                                                        <a
                                                            href={`/moduli/${lesson.moduleId}/`}
                                                            className="flex items-center gap-2 text-sm text-secondary hover:text-foreground hover:underline underline-offset-4"
                                                        >
                                                            <span className="h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                                                            <span className="truncate">{lesson.title}</span>
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                )}

                                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
                                    <a href={org.url} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                                        {isEn ? EN_SOURCES_PAGE.officialSiteCta : 'Sito Ufficiale'}{' '}
                                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                    </a>
                                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                                        <History className="h-3.5 w-3.5" aria-hidden="true" /> {org.lastChecked}
                                    </span>
                                </div>
                            </Card>
                        )
                    })
                )}
            </div>

            <section className="space-y-6 rounded-xl border border-border bg-surface p-5 md:p-6">
                <div className="space-y-2">
                    <h2 className="flex items-center gap-2 text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                        <ShieldCheck className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
                        {isEn ? EN_SOURCES_PAGE.gateHeading : 'Criteri di Affidabilità'}
                    </h2>
                    <p className="max-w-2xl leading-relaxed text-secondary">
                        {isEn
                            ? EN_SOURCES_PAGE.gateSubtitle
                            : 'Ogni singola informazione su Busssola viene sottoposta a un controllo incrociato con le fonti ufficiali.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {(isEn
                        ? EN_SOURCES_PAGE.gateItems
                        : [
                              {
                                  title: 'Badge Ufficiale',
                                  desc: 'Assegnato solo a portali .gov.it, .it istituzionali o pagine di supporto verificate delle grandi piattaforme.',
                              },
                              {
                                  title: 'Indipendenza Totale',
                                  desc: 'Busssola non riceve finanziamenti da privati. Consigliamo software solo se sono standard di mercato o open-source.',
                              },
                              {
                                  title: 'Monitoraggio Link',
                                  desc: "I link esterni vengono controllati periodicamente per evitare 'link rot' e garantire che tu finisca nel posto giusto.",
                              },
                              {
                                  title: 'No Consulenza',
                                  desc: 'Non diamo pareri legali. Riportiamo i passaggi burocratici così come sono descritti dagli enti che erogano il servizio.',
                              },
                          ]
                    ).map((item, i) => (
                        <div key={i} className="space-y-1.5 rounded-lg border border-border bg-background p-4">
                            <h4 className="flex items-center gap-2 font-semibold leading-snug text-foreground">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                                {item.title}
                            </h4>
                            <p className="text-sm leading-relaxed text-secondary">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </Container>
    )
}

const IT_CHECKLIST_CATEGORIES: { id: CategoryID | 'all'; label: string }[] = [
    { id: 'all', label: 'Tutte' },
    { id: 'emergenze', label: 'Emergenze' },
    { id: 'sicurezza', label: 'Sicurezza Account' },
    { id: 'soldi', label: 'Banca e Soldi' },
    { id: 'documenti', label: 'Documenti' },
    { id: 'lavoro', label: 'Lavoro' },
    { id: 'scuola', label: 'Scuola' },
    { id: 'famiglia', label: 'Famiglia' },
    { id: 'casa', label: 'Casa' },
    { id: 'bonus', label: 'Bonus / ISEE' },
    { id: 'giustizia', label: 'Giustizia' },
    { id: 'disabilita', label: 'Disabilità' },
]

export function ChecklistsPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<CategoryID | 'all'>('all')

    const categories = isEn ? (EN_CHECKLISTS_PAGE.categories as { id: CategoryID | 'all'; label: string }[]) : IT_CHECKLIST_CATEGORIES

    const checklists = useMemo(() => {
        if (isEn) {
            return ALL_MODULES.flatMap((m) => {
                const enMod = getEnglishModuleTranslation(m.id)
                if (!enMod) return []
                return m.lessons
                    .filter((l) => l.status === 'published' && LESSON_ROUTES[`${m.id}/${l.id}`]?.publishedEn)
                    .map((l) => {
                        const enLesson = enMod.lessons[l.id]
                        if (!enLesson?.checklist?.length) return null
                        return {
                            id: l.id,
                            title: enLesson.title,
                            items: enLesson.checklist,
                            moduleId: m.id,
                            moduleTitle: enMod.title,
                            category: l.category as CategoryID,
                        }
                    })
                    .filter((x): x is NonNullable<typeof x> => Boolean(x))
            })
        }

        return ALL_MODULES.flatMap((m) =>
            m.lessons
                .filter((l) => l.status === 'published' && l.checklist && l.checklist.length > 0)
                .map((l) => ({
                    id: l.id,
                    title: l.title,
                    items: l.checklist || [],
                    moduleId: m.id,
                    moduleTitle: displayModuleTitle(m.title),
                    category: l.category as CategoryID,
                })),
        )
    }, [isEn])

    const filteredChecklists = useMemo(() => {
        return checklists.filter((c) => {
            const matchesSearch =
                c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                c.items.some((i) => i.toLowerCase().includes(searchQuery.toLowerCase()))
            const matchesCategory =
                selectedCategory === 'all' ||
                c.category === selectedCategory ||
                (selectedCategory === 'emergenze' && (c.category as string) === 'first-aid')
            return matchesSearch && matchesCategory
        })
    }, [checklists, searchQuery, selectedCategory])

    const handleCopy = (title: string, items: string[]) => {
        const footer = isEn ? 'Source: Busssola.com' : 'Fonte: Busssola.com'
        const text = `${title}\n\n${items.map((i) => `[ ] ${i}`).join('\n')}\n\n${footer}`
        navigator.clipboard.writeText(text)
        toast.success(isEn ? EN_CHECKLISTS_PAGE.copiedToast : 'Checklist copiata negli appunti')
    }

    const checklistsPath = isEn ? STATIC_ROUTES.checklists.en : '/checklist/'

    return (
        <Container size="lg" className="py-8 md:py-12 space-y-10">
            <JsonLd data={breadcrumbStructuredData([{ name: isEn ? 'Checklists' : 'Checklist', path: checklistsPath }])} />
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'ItemList',
                    inLanguage: isEn ? 'en-GB' : 'it-IT',
                    name: isEn ? 'Busssola Operational Checklists' : 'Checklist Operative Busssola',
                    description: isEn
                        ? 'Actionable checklists for Italian civic procedures and digital safety.'
                        : 'Raccolta di checklist per procedure burocratiche e sicurezza digitale.',
                    itemListElement: filteredChecklists.map((c, i) => ({
                        '@type': 'ListItem',
                        position: i + 1,
                        name: c.title,
                        url: absoluteUrl(resolvePathForLocale(`/moduli/${c.moduleId}/`, locale).href),
                    })),
                } as Record<string, unknown>}
            />

            <PageHeader
                badge={isEn ? EN_CHECKLISTS_PAGE.badge : 'Strumenti Operativi'}
                icon={CheckSquare}
                title={isEn ? EN_CHECKLISTS_PAGE.title : 'Checklist di Sicurezza'}
                description={
                    isEn
                        ? EN_CHECKLISTS_PAGE.description
                        : "Protocolli rapidi da seguire passo dopo passo. Mobile-first, azionabili e pronti all'uso per gestire ogni situazione civile e digitale."
                }
            />

            {isEn && (
                <p className="rounded-lg border border-border bg-surface px-4 py-2 text-xs text-muted">
                    {EN_CHECKLISTS_PAGE.courtesyNotice}
                </p>
            )}

            <div className={FILTER_PANEL}>
                <div className="space-y-2">
                    <label className={FILTER_LABEL}>
                        <Search className="h-3.5 w-3.5" aria-hidden="true" /> {isEn ? EN_CHECKLISTS_PAGE.searchLabel : 'Cerca checklist'}
                    </label>
                    <SearchBox
                        value={searchQuery}
                        onChange={setSearchQuery}
                        placeholder={isEn ? EN_CHECKLISTS_PAGE.searchPlaceholder : 'Es: SPID, Instagram, banca...'}
                    />
                </div>
                <div className="space-y-2">
                    <label className={FILTER_LABEL}>
                        <Filter className="h-3.5 w-3.5" aria-hidden="true" /> {isEn ? EN_CHECKLISTS_PAGE.filterLabel : 'Filtra per area'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {categories.slice(0, 8).map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={chipClass(selectedCategory === cat.id)}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredChecklists.length === 0 ? (
                    <div className={EMPTY_STATE}>
                        <Icons.SearchX className="mb-4 h-8 w-8 text-muted" aria-hidden="true" />
                        <h3 className="text-xl font-display font-semibold text-foreground">
                            {isEn ? EN_CHECKLISTS_PAGE.emptyTitle : 'Nessuna checklist trovata'}
                        </h3>
                        <p className="mt-1 max-w-sm text-secondary">
                            {isEn ? EN_CHECKLISTS_PAGE.emptyBody : 'Prova a cambiare i filtri o i termini di ricerca.'}
                        </p>
                        <Button
                            onClick={() => {
                                setSearchQuery('')
                                setSelectedCategory('all')
                            }}
                            variant="outline"
                            className="mt-5 gap-2"
                        >
                            <RotateCcw className="h-4 w-4" aria-hidden="true" /> {isEn ? EN_CHECKLISTS_PAGE.resetFiltersLabel : 'Reset filtri'}
                        </Button>
                    </div>
                ) : (
                    filteredChecklists.map((check) => (
                        <article
                            key={check.id}
                            className={cn(
                                'flex flex-col gap-4 rounded-xl border bg-surface p-5 text-left md:p-6 break-inside-avoid',
                                check.category === 'emergenze' ? 'border-sos-border' : 'border-border',
                            )}
                        >
                            <div className="flex items-start justify-between gap-3">
                                <p className="text-xs font-semibold text-accent">{check.moduleTitle}</p>
                                <span
                                    className={cn(
                                        'shrink-0 rounded-full border px-2.5 py-0.5 text-xs',
                                        check.category === 'emergenze' ? 'border-sos-border bg-sos-bg text-sos' : 'border-border text-muted',
                                    )}
                                >
                                    {getCategoryLabel(check.category, isEn ? 'en' : 'it')}
                                </span>
                            </div>

                            <h3 className="text-xl font-display font-semibold leading-snug text-foreground">{check.title}</h3>

                            <ul className="m-0 list-none space-y-2.5 p-0">
                                {check.items.map((item, i) => (
                                    <li key={i} className="flex gap-3 text-foreground">
                                        <span className="mt-0.5 h-5 w-5 shrink-0 rounded border-2 border-border" aria-hidden="true" />
                                        <span className="leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 print:hidden">
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="gap-1.5 px-3 text-sm"
                                        onClick={() => handleCopy(check.title, check.items)}
                                    >
                                        <Copy className="h-4 w-4" aria-hidden="true" /> {isEn ? EN_CHECKLISTS_PAGE.copyLabel : 'Copia'}
                                    </Button>
                                    <Button variant="outline" size="sm" className="gap-1.5 px-3 text-sm" onClick={() => window.print()}>
                                        <Printer className="h-4 w-4" aria-hidden="true" /> {isEn ? EN_CHECKLISTS_PAGE.printLabel : 'Stampa'}
                                    </Button>
                                </div>
                                <LocalizedLink href={`/moduli/${check.moduleId}/`} locale={locale} className={TEXT_LINK}>
                                    {isEn ? EN_CHECKLISTS_PAGE.fullGuideCta : 'Guida Completa'}{' '}
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </LocalizedLink>
                            </div>
                        </article>
                    ))
                )}
            </div>

            <section className="space-y-4 rounded-xl border border-border bg-surface p-5 text-left md:p-6">
                <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground text-balance">
                    {isEn ? EN_CHECKLISTS_PAGE.whyTitle : 'Perché usare queste checklist?'}
                </h2>
                <p className="max-w-3xl leading-relaxed text-secondary">
                    {isEn
                        ? EN_CHECKLISTS_PAGE.whyBody
                        : 'Nelle situazioni di stress o urgenza burocratica, la memoria è il primo ostacolo. Abbiamo trasformato le guide complesse in liste di controllo rigorose per aiutarti a non saltare passaggi critici e mantenere la calma.'}
                </p>

                <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-3">
                    {(isEn
                        ? EN_CHECKLISTS_PAGE.whyCards.map((c, idx) => ({
                              ...c,
                              icon: [Smartphone, Lock, CheckCircle2][idx],
                          }))
                        : [
                              {
                                  icon: Smartphone,
                                  title: 'Ottimizzate Mobile',
                                  desc: 'Progettate per essere usate dal telefono mentre sei in coda o in emergenza.',
                              },
                              {
                                  icon: Lock,
                                  title: 'Protocolli Sicuri',
                                  desc: 'Basate su procedure ufficiali e verificate da esperti civici e tecnici.',
                              },
                              {
                                  icon: CheckCircle2,
                                  title: 'Azioni Reali',
                                  desc: "Ogni punto è un'azione concreta che puoi spuntare subito.",
                              },
                          ]
                    ).map((card) => (
                        <div key={card.title} className="space-y-1.5">
                            <card.icon className="h-5 w-5 text-accent" aria-hidden="true" />
                            <h4 className="font-semibold leading-snug text-foreground">{card.title}</h4>
                            <p className="text-sm leading-relaxed text-secondary">{card.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </Container>
    )
}

export function ProfilePageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const { modules, userId, createdAt, ensureUserId, exportProgress, importProgress, resetProgress } = useGameStore()
    const [importText, setImportText] = useState('')
    const [showImport, setShowImport] = useState(false)

    useEffect(() => {
        ensureUserId()
    }, [ensureUserId])

    const completedModulesCount = useMemo(
        () => Object.values(modules).filter((moduleProgress) => moduleProgress.completed).length,
        [modules],
    )

    const totalLessonsRead = useMemo(
        () => Object.values(modules).reduce((acc, moduleProgress) => acc + moduleProgress.lessonsViewed.length, 0),
        [modules],
    )

    const createdLabel = createdAt
        ? new Intl.DateTimeFormat(isEn ? 'en-GB' : 'it-IT', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(createdAt))
        : isEn
          ? EN_PROFILE_PAGE.defaultCreatedLabel
          : 'Profilo locale'

    const handleExport = () => {
        const data = exportProgress()
        const blob = new Blob([data], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const anchor = document.createElement('a')
        anchor.href = url
        anchor.download = `bussola-backup-${new Date().toISOString().split('T')[0]}.json`
        anchor.click()
        anchor.remove()
        URL.revokeObjectURL(url)
    }

    const handleImport = () => {
        if (!importText.trim()) return
        importProgress(importText)
        setShowImport(false)
        window.location.reload()
    }

    const handleReset = () => {
        const confirmed = confirm(
            isEn
                ? EN_PROFILE_PAGE.resetConfirm
                : 'Questo cancellerà definitivamente tutti i progressi salvati su questo dispositivo. Continuare?',
        )
        if (confirmed) resetProgress()
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 md:py-12 space-y-10 pb-32">
            <header className="space-y-4 max-w-3xl">
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    {isEn ? EN_PROFILE_PAGE.badge : 'Progressi salvati solo sul dispositivo'}
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-[1.1] text-foreground text-balance">
                    {isEn ? EN_PROFILE_PAGE.title : 'Profilo'}
                </h1>
                <p className="text-lg text-secondary leading-relaxed">
                    {isEn
                        ? EN_PROFILE_PAGE.subtitle
                        : 'Gestisci i tuoi progressi locali, crea un backup e ripristina un percorso da un altro dispositivo.'}
                </p>
            </header>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <Card className="space-y-6 p-5 md:p-6 lg:col-span-2">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent-bg text-accent">
                            <UserRound className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 space-y-0.5">
                            <p className="text-xs font-semibold text-muted">
                                {isEn ? EN_PROFILE_PAGE.localIdLabel : 'ID profilo locale'}
                            </p>
                            <p className="font-mono text-sm text-foreground truncate">
                                {userId || (isEn ? EN_PROFILE_PAGE.generatingLabel : 'Generazione in corso')}
                            </p>
                            <p className="text-sm text-muted">{createdLabel}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border border-border bg-surface-muted p-4">
                            <p className="text-sm text-secondary">
                                {isEn ? EN_PROFILE_PAGE.completedModulesLabel : 'Moduli completati'}
                            </p>
                            <p className="mt-1 text-3xl font-display font-semibold text-foreground">{completedModulesCount}</p>
                        </div>
                        <div className="rounded-lg border border-border bg-surface-muted p-4">
                            <p className="text-sm text-secondary">
                                {isEn ? EN_PROFILE_PAGE.lessonsReadLabel : 'Lezioni lette'}
                            </p>
                            <p className="mt-1 text-3xl font-display font-semibold text-foreground">{totalLessonsRead}</p>
                        </div>
                    </div>
                </Card>

                <Card className="space-y-5 p-5 md:p-6">
                    <div className="space-y-1.5">
                        <h2 className="text-xl font-display font-semibold text-foreground">
                            {isEn ? EN_PROFILE_PAGE.backupTitle : 'Dati e backup'}
                        </h2>
                        <p className="text-sm text-secondary leading-relaxed">
                            {isEn
                                ? EN_PROFILE_PAGE.backupDesc
                                : 'Busssola non usa account: esporta un file JSON se vuoi conservare o spostare i progressi.'}
                        </p>
                    </div>

                    <div className="space-y-2">
                        <Button onClick={handleExport} className="w-full justify-center">
                            <Download className="w-4 h-4 mr-2" aria-hidden="true" />
                            {isEn ? EN_PROFILE_PAGE.exportCta : 'Backup JSON'}
                        </Button>
                        <Button onClick={() => setShowImport(true)} variant="outline" className="w-full justify-center">
                            <Upload className="w-4 h-4 mr-2" aria-hidden="true" />
                            {isEn ? EN_PROFILE_PAGE.importCta : 'Importa backup'}
                        </Button>
                        <Button
                            onClick={handleReset}
                            variant="ghost"
                            className="w-full justify-center text-sos hover:text-sos hover:bg-sos/10"
                        >
                            <RotateCcw className="w-4 h-4 mr-2" aria-hidden="true" />
                            {isEn ? EN_PROFILE_PAGE.resetCta : 'Reset progressi'}
                        </Button>
                    </div>
                </Card>
            </div>

            {isEn && <p className="text-xs text-muted">{EN_PROFILE_PAGE.courtesyNotice}</p>}

            <AnimatePresence>
                {showImport && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/40 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.96, opacity: 0, y: 12 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.96, opacity: 0, y: 12 }}
                            className="w-full max-w-xl rounded-xl border border-border bg-surface shadow-lg p-5 md:p-6 space-y-5"
                        >
                            <div className="flex items-start justify-between gap-6">
                                <div className="space-y-1.5">
                                    <h2 className="text-xl md:text-2xl font-display font-semibold tracking-tight text-foreground">
                                        {isEn ? EN_PROFILE_PAGE.modalTitle : 'Importa progressi'}
                                    </h2>
                                    <p className="text-sm text-secondary leading-relaxed">
                                        {isEn ? EN_PROFILE_PAGE.modalDesc : 'Incolla il contenuto del backup JSON esportato da Busssola.'}
                                    </p>
                                </div>
                                <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => setShowImport(false)}
                                    aria-label={isEn ? EN_PROFILE_PAGE.modalCloseAria : 'Chiudi importazione'}
                                >
                                    <X className="w-5 h-5" />
                                </Button>
                            </div>

                            <textarea
                                className="w-full h-56 bg-surface-muted border border-border rounded-lg p-4 font-mono text-xs text-foreground focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none resize-none"
                                placeholder={isEn ? EN_PROFILE_PAGE.modalPlaceholder : 'Incolla qui il JSON del backup'}
                                value={importText}
                                onChange={(event) => setImportText(event.target.value)}
                            />

                            <div className="flex flex-col sm:flex-row gap-3">
                                <Button onClick={handleImport} disabled={!importText.trim()} className="flex-1">
                                    {isEn ? EN_PROFILE_PAGE.modalImportCta : 'Importa'}
                                </Button>
                                <Button onClick={() => setShowImport(false)} variant="outline" className="flex-1">
                                    {isEn ? EN_PROFILE_PAGE.modalCancelCta : 'Annulla'}
                                </Button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
