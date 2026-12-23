import { Module } from '@/types';

const CHECKED = '2026-12-23';

export const cie_richiesta: Module = {
    id: 'cie-richiesta',
    lastUpdated: CHECKED,
    title: 'Carta d\'Identità Elettronica (CIE)',
    description: 'Come chiedere, rinnovare o rifare la carta d’identità elettronica: costo, documenti, durata e cosa fare se la perdi.',
    category: 'documenti',
    difficulty: 'base',
    icon: 'IdCard',
    lessons: [
        {
            id: 'cie-richiesta-rinnovo',
            slug: 'richiesta-rinnovo-cie',
            title: 'Carta d’identità elettronica (CIE): richiesta, rinnovo e costo',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 8,
            mainEntity: 'Ministero dell’Interno',
            summary: 'La CIE si chiede in Comune, costa 16,79 euro più gli eventuali diritti comunali e arriva entro 6 giorni lavorativi. Se hai ancora la carta d’identità di carta puoi chiederla subito.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: CHECKED,
            whenToDo: 'Quando la carta sta per scadere, se l’hai persa, te l’hanno rubata o è rovinata, oppure se hai ancora quella di carta.',
            whereToDo: 'In Comune: quello di residenza o un altro. Chi è iscritto all’AIRE può rivolgersi anche al Consolato.',
            estimatedCosts: '16,79 euro, più i diritti fissi e di segreteria se il Comune li prevede',
            timeToComplete: 'Una visita in Comune; la carta arriva entro 6 giorni lavorativi',
            whatToPrepare: [
                'La vecchia carta d’identità, oppure la denuncia se è persa o rubata',
                'Una fototessera recente nel formato del passaporto',
                'Il codice fiscale o la tessera sanitaria',
                'Se è la tua prima carta: un altro documento valido, oppure due testimoni'
            ],
            steps: [
                'Prenota l’appuntamento sul sito del Comune oppure con Agenda CIE (prenotazionicie.interno.gov.it), se il Comune la usa.',
                'Porta la fototessera stampata; se l’hai già caricata in Agenda CIE non serve.',
                'Allo sportello consegna la vecchia carta e controlla con l’operatore che i tuoi dati siano giusti.',
                'Lascia le impronte digitali e, se vuoi, indica la tua scelta sulla donazione degli organi.',
                'Scegli se riceverla a un indirizzo o ritirarla in Comune. Puoi indicare una persona che la ritiri per te.',
                'Conserva il modulo che ti consegnano: contiene la prima metà dei codici PIN e PUK, che servono per i servizi online.'
            ],
            officialLinksV2: [
                {
                    sourceId: 'cieHome',
                    useWhen: 'Per vedere le regole aggiornate, i requisiti della foto e l’assistenza.',
                    beforeOpening: []
                }
            ],
            commonErrors: [
                'Portare una foto che non rispetta il formato del passaporto',
                'Andare in Comune senza appuntamento, dove è obbligatorio',
                'Buttare il modulo con la prima metà di PIN e PUK'
            ],
            dontDo: [
                'Non partire per l’estero con la carta d’identità di carta: dal 3 agosto 2026 non è più valida per viaggiare',
                'Non aspettare la scadenza se hai un viaggio in programma'
            ],
            ifYouHaveProblems: [
                'Per l’appuntamento e i dati anagrafici chiama l’ufficio anagrafe del tuo Comune',
                'Per la CIE e i servizi online c’è l’assistenza del Ministero: 06 4298 5699 o cie.cittadini@interno.it'
            ],
            checklist: [
                'Appuntamento prenotato',
                'Fototessera nel formato del passaporto',
                'Vecchia carta o denuncia',
                'Codice fiscale o tessera sanitaria',
                'Pagamento: 16,79 euro più eventuali diritti del Comune'
            ],
            faqs: [
                { q: 'Quanto costa la carta d’identità elettronica?', a: '16,79 euro, più i diritti fissi e di segreteria se il Comune li prevede: l’importo finale cambia da Comune a Comune.' },
                { q: 'Quanto tempo prima posso rinnovarla?', a: 'Da 180 giorni prima della scadenza. Se hai ancora la carta di carta puoi chiedere la CIE in qualsiasi momento.' },
                { q: 'Quanto dura?', a: 'Per gli adulti al massimo 10 anni. Per i bambini sotto i 3 anni scade al primo compleanno dopo 3 anni dal rilascio, dai 3 ai 18 anni al primo compleanno dopo 5 anni. Dal 30 luglio 2026, a chi la chiede con almeno 70 anni viene rilasciata di norma senza scadenza.' },
                { q: 'La carta d’identità di carta vale ancora?', a: 'Per l’estero no, dal 3 agosto 2026. In Italia, se non è scaduta, si può usare fino al 31 gennaio 2027 per sanità, pensione, banca, posta e uffici pubblici. Il 22 dicembre 2026 il Governo ha approvato una proroga al 31 dicembre 2027 per i diritti fondamentali e le prestazioni sanitarie, non ancora pubblicata in Gazzetta Ufficiale.' },
                { q: 'Ho perso la CIE o me l’hanno rubata: cosa faccio?', a: 'Fai denuncia alle forze dell’ordine, poi blocca la carta chiamando l’800 098558: ti chiederanno i dati della denuncia. Per averne una nuova prenota in Comune.' },
                { q: 'Devo partire e non faccio in tempo: come posso fare?', a: 'Se hai il passaporto usa quello. Nei casi urgenti, fino al 31 dicembre 2027, il sindaco può rilasciare un documento provvisorio valido al massimo 6 mesi, anche per l’estero: alcuni Paesi però possono non accettarlo.' }
            ],
            sources: [
                {
                    title: 'Rilascio e rinnovo della CIE in Italia',
                    organization: 'Ministero dell’Interno',
                    url: 'https://www.cartaidentita.interno.gov.it/richiedi/rilascio-e-rinnovo-in-italia/',
                    type: 'official',
                    usedFor: 'Costo, documenti, durata, rinnovo e consegna',
                    lastCheckedAt: CHECKED
                },
                {
                    title: 'Assistenza CIE: blocco per furto o smarrimento, PIN e PUK',
                    organization: 'Ministero dell’Interno',
                    url: 'https://www.cartaidentita.interno.gov.it/assistenza/',
                    type: 'official',
                    usedFor: 'Numeri di assistenza e blocco della carta',
                    lastCheckedAt: CHECKED
                },
                {
                    title: 'Decreto-legge 26 giugno 2026, n. 108, art. 11 (testo coordinato con la legge 142/2026)',
                    organization: 'Gazzetta Ufficiale',
                    url: 'https://www.gazzettaufficiale.it/eli/id/2026/08/07/26A04071/sg',
                    type: 'official',
                    usedFor: 'Validità della carta di carta e documento provvisorio',
                    lastCheckedAt: CHECKED
                },
                {
                    title: 'Circolare DAIT n. 60/2026: CIE senza scadenza dai 70 anni (PDF)',
                    organization: 'Ministero dell’Interno — DAIT',
                    url: 'https://dait.interno.gov.it/documenti/circ-dait-060-servdemo-24-07-2026.pdf',
                    type: 'official',
                    usedFor: 'Durata della carta per chi ha almeno 70 anni',
                    lastCheckedAt: CHECKED
                }
            ]
        }
    ]
};
