import Link from 'next/link'
import {
    Gift,
    CheckCircle2,
    Calendar,
    HelpCircle,
    ArrowRight,
    ShieldCheck,
} from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Disclaimers } from '@/components/ui/Disclaimers'
import { AiNote } from '@/components/ui/AiNote'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildSeoMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/seo-core'

const CHECKED_AT = '2026-12-23'

export const metadata = buildSeoMetadata({
    title: 'Bonus 2027: guida ISEE, Assegno Unico e domande',
    description: 'Bonus e agevolazioni in vigore per il 2027 in Italia e proposte della manovra: Assegno Unico, Carta Dedicata a Te, Bonus Asilo Nido, detrazioni edilizie e bonus sociali in bolletta.',
    path: '/bonus-2027/',
})

const BONUS_CATALOG = [
    {
        name: 'Assegno Unico e Universale 2027',
        category: 'Famiglia e Figli',
        iseeThreshold: 'Soglie 2026: importo massimo con ISEE fino a 17.468,51€, minimo senza ISEE o oltre 46.582,71€. Nel 2027 vengono rivalutate',
        amount: 'Nel 2026 da 58,30€ a 203,80€ al mese per figlio minorenne, più le maggiorazioni (per esempio figli con disabilità o famiglie numerose)',
        channel: 'La domanda accolta continua da sola: serve la nuova DSU',
        summary: 'Il sostegno per ogni figlio a carico, dal 7° mese di gravidanza fino a 21 anni (senza limiti di età per i figli con disabilità). Importi e soglie sono rivalutati ogni anno.',
        detailsLink: '/moduli/modulo-23-bonus-isee',
    },
    {
        name: 'Carta "Dedicata a Te" 2027',
        category: 'Spesa Alimentare',
        iseeThreshold: 'ISEE fino a 15.000€. Le carte sono limitate: precedenza alle famiglie di almeno 3 persone con minori e, a parità di fascia, all’ISEE più basso',
        amount: '500€ per il 2027 (ricarica da aprile), dopo i 500€ del 2026: 1.000€ nel biennio',
        channel: 'Nessuna domanda: INPS e Comuni formano gli elenchi',
        summary: 'Carta prepagata di Poste per beni alimentari di prima necessità, esclusi gli alcolici. L’elenco è unico per 2026 e 2027. Sono esclusi, tra gli altri, i nuclei con Assegno di inclusione, Carta acquisti, NASpI, DIS-COLL o cassa integrazione.',
        detailsLink: '/modelli/carta-dedicata-a-te',
    },
    {
        name: 'Bonus Asilo Nido e Supporto Domiciliare',
        category: 'Infanzia ed Educazione',
        iseeThreshold: 'Spetta anche senza ISEE: l’importo cambia secondo l’ISEE per i minorenni',
        amount: 'Fino a 3.600€/anno per i nati dal 1° gennaio 2024 con ISEE fino a 40.000€; 1.500€ oltre la soglia. Per i nati prima del 2024: 3.000€, 2.500€ o 1.500€ secondo l’ISEE.',
        channel: 'Domanda INPS; ricevute entro il 30 aprile dell’anno dopo',
        summary: 'Rimborso delle rette di asili nido pubblici e privati autorizzati. Dal 2026 la domanda resta valida fino ad agosto dell’anno in cui il bambino compie 3 anni. Le ricevute di un anno vanno inviate entro il 30 aprile dell’anno successivo.',
        detailsLink: '/moduli/modulo-23-bonus-isee',
    },
    {
        name: 'Bonus Ristrutturazioni Edilizie 2027',
        category: 'Casa ed Energia',
        iseeThreshold: 'Nessun limite di reddito ISEE',
        amount: 'Detrazione IRPEF al 36% per l’abitazione principale e al 30% per gli altri immobili, su un tetto di 96.000€ in entrambi i casi (legge in vigore a dicembre 2026)',
        channel: 'Dichiarazione dei redditi (Modello 730 o Redditi PF) con bonifico parlante e comunicazione ENEA',
        summary: 'Agevolazione fiscale per manutenzione straordinaria, restauro e riqualificazione edilizia, in 10 quote annuali. La legge di bilancio 2027 approvata dalla Camera il 22 dicembre, ora al Senato, porterebbe le quote al 50% e al 36% e conferma il bonus mobili al 50% fino a 5.000€: non è ancora in vigore.',
        detailsLink: '/moduli/modulo-13-casa-residenza',
    },
    {
        name: 'Esenzione dal bollo auto 2027',
        category: 'Auto e moto',
        iseeThreshold: 'Nessun limite ISEE',
        amount: 'Niente bollo per un veicolo a persona, se il termine per pagare cade tra il 1° gennaio e il 31 dicembre 2027',
        channel: 'Nessuna domanda nazionale: segui le istruzioni della tua Regione',
        summary: 'Vale per un’auto a benzina o diesel fino a 80 kW, anche ibrida, oppure per una moto o un ciclomotore se non hai un’auto entro il limite. Il veicolo deve essere assicurato.',
        detailsLink: '/moduli/modulo-19-mobilita/bollo-auto-pagamento-scadenze',
    },
    {
        name: 'Bonus Sociali Luce, Gas e Acqua',
        category: 'Utenze Domestiche',
        iseeThreshold: 'Fino a 9.796€ ISEE dal 1° gennaio 2026 (elevato a 20.000€ con almeno 4 figli a carico)',
        amount: 'Sconto diretto e continuativo applicato sulle bollette energetiche per 12 mesi',
        channel: 'Completamente automatico dopo l’attestazione della DSU ISEE',
        summary: 'Sconto automatico su luce, gas e acqua per 12 mesi. Dopo la DSU le forniture vengono verificate dal Sistema Informativo Integrato (luce e gas) e dal gestore idrico.',
        detailsLink: '/moduli/modulo-23-bonus-isee',
    },
    {
        name: 'Bonus Valore Cultura (dal 2027)',
        category: 'Giovani e Cultura',
        iseeThreshold: 'Nessun limite ISEE',
        amount: 'Lo stabilisce un decreto del Ministro della cultura: la legge non fissa una cifra',
        channel: 'Carta giovani nazionale, l’anno dopo il diploma',
        summary: 'Credito per libri, cinema, teatro, musei, musica e altri consumi culturali. Spetta a chi, dal 2026, prende il diploma di scuola superiore entro l’anno in cui compie 19 anni: i diplomati del 2026 lo usano nel 2027. Sostituisce la Carta Cultura Giovani e la Carta del Merito.',
        detailsLink: '/moduli/modulo-22-universita-giovani',
    },
]

const FAQS = [
    {
        question: 'Devo rifare la domanda dell’Assegno Unico ogni anno?',
        answer: 'No: la domanda accolta continua da sola, salvo variazioni da comunicare all’INPS. Serve però la nuova DSU: senza un ISEE valido, da marzo 2027 spetta l’importo minimo. Se presenti la DSU entro il 30 giugno 2027, l’INPS ricalcola l’assegno con gli arretrati da marzo.',
    },
    {
        question: 'Come posso sapere se sono nella lista della Carta Dedicata a Te?',
        answer: 'Gli elenchi li preparano INPS e Comuni, senza domanda. Il tuo Comune li pubblica e spiega come ritirare la carta in un ufficio postale abilitato. Chi aveva già la carta ed è confermato riceve la ricarica su quella. Per il 2026 il primo acquisto andava fatto entro il 16 dicembre 2026.',
    },
    {
        question: 'Qual è la differenza per le detrazioni edilizie tra prima casa e seconda casa nel 2027?',
        answer: 'Secondo la legge vigente, per le spese del 2027 la detrazione è del 36% per l’abitazione principale e del 30% per gli altri immobili, fino a 96.000 euro per unità. La legge di bilancio 2027 approvata dalla Camera il 22 dicembre 2026, ora al Senato, le porterebbe al 50% e al 36%: vale solo il testo che sarà pubblicato in Gazzetta Ufficiale.',
    },
    {
        question: 'I titoli di Stato (BTP, Buoni Fruttiferi) vengono conteggiati nell’ISEE 2027?',
        answer: 'Fino a 50.000 euro per nucleo, no: dal 2025 titoli di Stato (BTP, BOT, CCT), buoni fruttiferi postali e libretti di risparmio postale sono esclusi dal patrimonio mobiliare dell’ISEE. La parte che supera 50.000 euro va invece considerata.',
    },
    {
        question: 'Cosa prevede la manovra 2027 per famiglie e lavoratori?',
        answer: 'Il testo approvato dalla Camera il 22 dicembre 2026, ora al Senato, prevede il Bonus mamme da 100 euro al mese per le lavoratrici con due o più figli (il limite di 40.000 euro di reddito da lavoro vale solo per chi ne ha due), 100 euro l’anno fino ai 18 anni per chi nasce dal 1° gennaio 2027, da uno a tre mesi in più di congedo parentale all’80% per chi finisce il congedo di maternità o paternità dopo il 31 dicembre 2026 e, per il solo 2027, lo scaglione IRPEF al 33% fino a 55.000 euro. Non è ancora legge: vale solo il testo che sarà pubblicato in Gazzetta Ufficiale.',
    },
]

export default function Bonus2027Page() {
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Guida Completa ai Bonus 2027: Requisiti ISEE, Importi e Domande',
        description: 'Bonus e contributi per famiglie, lavoratori e casa in Italia per il 2027: regole in vigore, proposte della manovra, soglie ISEE e canali ufficiali.',
        url: absoluteUrl('/bonus-2027/'),
        author: {
            '@type': 'Person',
            name: 'Adelajdo Haxhiaj',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Busssola',
        },
        datePublished: '2026-11-01',
        dateModified: CHECKED_AT,
    }

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    }

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={articleSchema} />
            <JsonLd data={faqSchema} />

            <PageHeader
                badge="Guida Completa 2027"
                icon={Gift}
                title="Tutti i Bonus 2027: Requisiti, Soglie ISEE e Come Richiederli"
                description="La guida senza tecnicismi per orientarsi tra i sostegni economici pubblici del 2027: Assegno Unico, Carta Dedicata a Te, Bonus Nido, sconti in bolletta e agevolazioni per la casa."
            >
                <AiNote checkedAt={CHECKED_AT} />
            </PageHeader>

            {/* Crucial Timing Alert */}
            <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-5 text-amber-950 dark:text-amber-100 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 font-semibold text-base text-amber-900 dark:text-amber-200">
                        <Calendar className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                        <span>Regola fondamentale: Rinnova la DSU a gennaio 2027</span>
                    </div>
                    <p className="text-xs md:text-sm text-amber-900/80 dark:text-amber-200/90 max-w-2xl leading-relaxed">
                        Quasi tutti i bonus dipendono dall&apos;ISEE. L&apos;ISEE 2026 scade il 31 dicembre 2026: presenta la nuova DSU da gennaio 2027, per non avere l&apos;Assegno Unico al minimo da marzo e per rinnovare i bonus sociali alla scadenza.
                    </p>
                </div>
                <Link
                    href="/isee-2027"
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover transition-colors whitespace-nowrap shadow-sm"
                >
                    Guida al Rinnovo ISEE
                </Link>
            </div>

            {/* Catalog Grid */}
            <section className="space-y-6">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    Catalogo dei bonus e agevolazioni 2027
                </h2>

                <div className="grid gap-6">
                    {BONUS_CATALOG.map((b, idx) => (
                        <article
                            key={idx}
                            className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4 hover:border-primary/50 transition-all shadow-sm"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
                                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface-muted text-secondary border border-border">
                                    {b.category}
                                </span>
                                <span className="text-xs font-semibold text-primary">
                                    {b.channel}
                                </span>
                            </div>

                            <h3 className="font-display font-semibold text-xl md:text-2xl text-foreground">
                                {b.name}
                            </h3>

                            <p className="text-sm text-secondary leading-relaxed">
                                {b.summary}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg bg-surface-muted border border-border/40 text-xs">
                                <div>
                                    <span className="font-semibold text-foreground block mb-1">
                                        Soglia ISEE richiesta:
                                    </span>
                                    <p className="text-secondary leading-normal">{b.iseeThreshold}</p>
                                </div>
                                <div>
                                    <span className="font-semibold text-emerald-600 dark:text-emerald-400 block mb-1">
                                        Importo e beneficio:
                                    </span>
                                    <p className="text-secondary leading-normal">{b.amount}</p>
                                </div>
                            </div>

                            <div className="pt-2">
                                <Link
                                    href={b.detailsLink}
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                                >
                                    Approfondisci nella guida dedicata
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Checklist: How to prepare */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    Cosa preparare per ottenere tutte le agevolazioni
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs md:text-sm">
                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            1. Saldi e giacenze bancarie
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Scarica dagli home banking i saldi e le giacenze medie al 31 dicembre 2025 di conti correnti, carte prepagate e libretti di tutti i componenti familiari.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            2. Codici fiscali e credenziali
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Assicurati di avere SPID o CIE attivi con livello 2 per accedere al portale ISEE precompilato sul sito dell&apos;INPS in piena autonomia senza code al CAF.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-1.5">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            3. Contratto di locazione
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Se sei in affitto, tieni a portata di mano gli estremi di registrazione del contratto: servono per detrarre il canone nel calcolo dell&apos;ISEE.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ Accordion */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-display font-semibold text-foreground">
                        Domande Frequenti sui Bonus 2027
                    </h2>
                </div>
                <div className="grid gap-4">
                    {FAQS.map((faq, idx) => (
                        <div key={idx} className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2">
                            <h3 className="font-semibold text-sm md:text-base text-foreground">
                                {faq.question}
                            </h3>
                            <p className="text-xs md:text-sm text-secondary leading-relaxed">
                                {faq.answer}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Institutional Source Note */}
            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Riferimenti normativi: Legge di Bilancio, Circolari INPS e decreti attuativi ministeriali. Nessun contenuto sponsorizzato.</span>
                </div>
                <Link href="/moduli/modulo-23-bonus-isee/isee-cose-e-quando-serve" className="font-semibold text-primary hover:underline">
                    Guida all’ISEE: cos’è e quando serve
                </Link>
            </div>

            <Disclaimers ids={['finanza', 'legale']} />
        </div>
    )
}
