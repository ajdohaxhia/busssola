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
import { JsonLd } from '@/components/seo/JsonLd'
import { buildSeoMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/seo-core'

export const metadata = buildSeoMetadata({
    title: 'Bonus 2027: guida ISEE, Assegno Unico e domande',
    description: 'Bonus e agevolazioni in vigore per il 2027 in Italia e proposte della manovra: Assegno Unico, Carta Dedicata a Te, Bonus Asilo Nido, detrazioni edilizie e bonus sociali in bolletta.',
    path: '/bonus-2027/',
    keywords: [
        'bonus 2027',
        'guida bonus 2027',
        'bonus famiglia 2027',
        'assegno unico 2027 importi',
        'carta dedicata a te 2027',
        'bonus asilo nido 2027',
        'bonus ristrutturazioni 2027 36 per cento',
        'bonus sociali bollette 2027',
    ],
})

const BONUS_CATALOG = [
    {
        name: 'Assegno Unico e Universale 2027',
        category: 'Famiglia e Figli',
        iseeThreshold: 'Importo massimo con ISEE fino a 17.468,51€; minimo senza ISEE o oltre 46.582,71€',
        amount: 'Da 58,30€ a 203,80€ al mese per figlio minorenne, più maggiorazioni per non autosufficienza e famiglie numerose',
        channel: 'Automatico previa presentazione DSU ISEE entro febbraio 2027 (oppure domanda sul portale INPS)',
        summary: 'Il sostegno universale per ogni figlio a carico dal 7° mese di gravidanza fino ai 21 anni. L’importo viene rivalutato annualmente all’inflazione ISTAT.',
        detailsLink: '/moduli/modulo-23-bonus-isee',
    },
    {
        name: 'Carta "Dedicata a Te" 2027',
        category: 'Spesa Alimentare',
        iseeThreshold: 'Fino a 15.000€ ISEE (nuclei di almeno 3 persone, con priorità ai nuclei con figli piccoli)',
        amount: '500€ nel 2027, dopo i 500€ del 2026: 1.000€ totali sul biennio',
        channel: 'Assegnazione automatica da INPS e Comuni (nessuna domanda da compilare)',
        summary: 'Carta prepagata per l’acquisto di beni alimentari di prima necessità, esclusi gli alcolici. Nel 2026 e nel 2027 non copre carburanti e trasporti.',
        detailsLink: '/modelli/carta-dedicata-a-te',
    },
    {
        name: 'Bonus Asilo Nido e Supporto Domiciliare',
        category: 'Infanzia ed Educazione',
        iseeThreshold: 'Fino a 40.000€ ISEE (rimborso scaglionato per fasce)',
        amount: 'Fino a 3.600€/anno per i nati dal 1° gennaio 2024 con ISEE fino a 40.000€; 1.500€ oltre la soglia. Per i nati prima del 2024: 3.000€, 2.500€ o 1.500€ secondo l’ISEE.',
        channel: 'Domanda online sul portale INPS con allegate le ricevute di pagamento delle rette',
        summary: 'Rimborso per le rette di asili nido pubblici e privati autorizzati, erogato mensilmente dall’INPS su presentazione delle fatture quietanzate.',
        detailsLink: '/moduli/modulo-23-bonus-isee',
    },
    {
        name: 'Bonus Ristrutturazioni Edilizie 2027',
        category: 'Casa ed Energia',
        iseeThreshold: 'Nessun limite di reddito ISEE',
        amount: 'Detrazione IRPEF al 36% per l’abitazione principale e al 30% per gli altri immobili, su un tetto di 96.000€ in entrambi i casi (legge in vigore a dicembre 2026)',
        channel: 'Dichiarazione dei redditi (Modello 730 o Redditi PF) con bonifico parlante e comunicazione ENEA',
        summary: 'Agevolazione fiscale per manutenzione straordinaria, restauro e riqualificazione edilizia, in 10 quote annuali. La manovra 2027 propone di mantenere il 50% per la prima casa e il 36% per le altre: è una proposta, non ancora legge.',
        detailsLink: '/moduli/modulo-13-casa-residenza',
    },
    {
        name: 'Bonus Sociali Luce, Gas e Acqua',
        category: 'Utenze Domestiche',
        iseeThreshold: 'Fino a 9.796€ ISEE dal 1° gennaio 2026 (elevato a 20.000€ con almeno 4 figli a carico)',
        amount: 'Sconto diretto e continuativo applicato sulle bollette energetiche per 12 mesi',
        channel: 'Completamente automatico dopo l’attestazione della DSU ISEE',
        summary: 'Sconto automatico sulla spesa per l’energia elettrica, il gas naturale e il servizio idrico integrato, gestito tramite il sistema informativo SGAte.',
        detailsLink: '/moduli/modulo-23-bonus-isee',
    },
    {
        name: 'Carta Valore (dal 2027)',
        category: 'Giovani e Cultura',
        iseeThreshold: 'Nessun limite ISEE e nessun requisito di voto',
        amount: 'Importo da definire ogni anno con decreto: la legge non fissa 500€',
        channel: 'Piattaforma telematica del Ministero della Cultura con credenziali SPID o CIE',
        summary: 'Dal 2027 sostituisce la Carta Cultura Giovani e la Carta del Merito. Spetta a chi si diploma entro l’anno in cui compie 19 anni, senza ISEE e senza voto. I primi beneficiari sono i diplomati del 2026, che la usano nel 2027.',
        detailsLink: '/moduli/modulo-22-universita-giovani',
    },
]

const FAQS = [
    {
        question: 'Devo rifare la domanda dell’Assegno Unico ogni anno?',
                        answer: 'No. Chi percepisce già l’Assegno Unico e non ha subito variazioni nel nucleo familiare non deve ripresentare la domanda all’INPS. Tuttavia, è obbligatorio presentare la nuova DSU per ottenere l’ISEE 2027 entro l’ultimo giorno di febbraio 2027. Se non lo fai, da marzo 2027 l’assegno scende all’importo minimo di 58,30€ a figlio.',
    },
    {
        question: 'Come posso sapere se sono nella lista della Carta Dedicata a Te?',
        answer: 'L’INPS invia le liste dei nuclei beneficiari direttamente ai Comuni di residenza. Ciascun Comune pubblica sul proprio sito istituzionale la graduatoria definitiva (anonimizzata con il numero di protocollo della DSU ISEE) e invia una comunicazione ai beneficiari per il ritiro della carta presso gli uffici postali.',
    },
    {
        question: 'Qual è la differenza per le detrazioni edilizie tra prima casa e seconda casa nel 2027?',
                        answer: 'Con la legge in vigore a dicembre 2026, per le spese del 2027 la detrazione è del 36% per l’abitazione principale e del 30% per gli altri immobili, su un massimale di 96.000 euro in entrambi i casi. La manovra 2027 propone di mantenere il 50% per la prima casa e il 36% per le altre, ma il testo non è ancora legge.',
    },
    {
        question: 'I titoli di Stato (BTP, Buoni Fruttiferi) vengono conteggiati nell’ISEE 2027?',
        answer: 'La legge di bilancio ha stabilito l’esclusione dei titoli di Stato italiani (BTP, BOT, CCT) e dei prodotti finanziari di raccolta del risparmio con obbligo di rimborso assistito dalla garanzia dello Stato (come i Buoni Postali Fruttiferi) dal calcolo dell’ISEE fino a un valore complessivo di 50.000 euro.',
    },
    {
        question: 'Cosa prevede la manovra 2027 per famiglie e lavoratori?',
        answer: 'Al 17 dicembre 2026 il disegno di legge di bilancio (A.C. 3174-bis) è ancora alla Camera e va approvato entro il 31 dicembre. Propone il Bonus mamme da 60 a 100 euro al mese dal 2027, per madri lavoratrici con almeno due figli e reddito da lavoro fino a 40.000 euro, e un fondo «Valore nuovi nati» da 100 euro l’anno fino ai 18 anni per chi nasce dal 1° gennaio 2027. Per il solo 2027 lo scaglione IRPEF al 33% arriverebbe a 55.000 euro. Sono proposte: valgono solo dopo la pubblicazione in Gazzetta Ufficiale.',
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
        dateModified: '2026-12-13',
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
                description="La guida verificata e senza tecnicismi per orientarsi tra i sostegni economici pubblici del 2027: Assegno Unico rivalutato, Carta Dedicata a Te, Bonus Nido, sconti in bolletta e agevolazioni per la casa."
            />

            {/* Crucial Timing Alert */}
            <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-5 text-amber-950 dark:text-amber-100 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 font-semibold text-base text-amber-900 dark:text-amber-200">
                        <Calendar className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                        <span>Regola fondamentale: Rinnova la DSU a gennaio 2027</span>
                    </div>
                    <p className="text-xs md:text-sm text-amber-900/80 dark:text-amber-200/90 max-w-2xl leading-relaxed">
                        Quasi tutti i bonus dipendono dall&apos;ISEE. Il tuo ISEE attuale scade il 31 dicembre. Per non subire il taglio dell&apos;Assegno Unico al minimo o la sospensione dei bonus sociali, compila la nuova DSU subito dopo Capodanno.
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

                            <div className="pt-2 flex items-center justify-between">
                                <span className="text-xs text-muted">Dati normativi verificati con MEF e INPS</span>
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
                            Se risiedi in affitto, tieni a portata di mano gli estremi di registrazione del contratto all&apos;Agenzia delle Entrate per beneficiare delle detrazioni per canone.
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
                    Scarica il kit documentale ISEE ↗
                </Link>
            </div>
        </div>
    )
}
