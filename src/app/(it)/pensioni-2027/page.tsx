import Link from 'next/link'
import {
    Briefcase,
    Clock,
    HelpCircle,
    ShieldCheck,
    AlertCircle,
    UserCheck,
} from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Disclaimers } from '@/components/ui/Disclaimers'
import { AiNote } from '@/components/ui/AiNote'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildSeoMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/seo-core'

const CHECKED_AT = '2026-12-23'

export const metadata = buildSeoMetadata({
    title: 'Pensioni 2027: requisiti, età e rivalutazione',
    description: 'Come andare in pensione nel 2027: vecchiaia a 67 anni e 1 mese, anticipata a 42 anni e 11 mesi (uomini) e 41 e 11 (donne), APE Sociale fino al 31 dicembre 2026. Quota 103 e Opzione Donna non sono prorogate.',
    path: '/pensioni-2027/',
})

const RETIREMENT_CHANNELS = [
    {
        name: 'Pensione di Vecchiaia Ordinaria',
        age: '67 anni e 1 mese nel 2027 (67 anni e 3 mesi nel 2028)',
        contributions: 'Almeno 20 anni di contribuzione (1.040 settimane)',
        window: 'Decorrenza dal primo giorno del mese successivo alla maturazione dei requisiti',
        summary: 'Il canale standard di pensionamento valido per tutti i lavoratori dipendenti, autonomi e parasubordinati. Per i contributivi puri (primo accredito dal 1996) serve anche un assegno pari almeno all’assegno sociale. Restano esclusi dall’aumento i lavori gravosi e usuranti alle condizioni della circolare INPS 28/2026.',
    },
    {
        name: 'Pensione Anticipata Ordinaria',
        age: 'Nessun limite di età anagrafica',
        contributions: '42 anni e 11 mesi per gli uomini; 41 anni e 11 mesi per le donne nel 2027 (43 e 1 mese, 42 e 1 mese nel 2028)',
        window: 'Finestra mobile di decorrenza pari a 3 mesi dalla maturazione del requisito',
        summary: 'Consente il collocamento a riposo indipendentemente dall’età. Dal 2027 i requisiti salgono di un mese per l’adeguamento alla speranza di vita; non cambiano per i lavori gravosi e usuranti alle condizioni della circolare INPS 28/2026.',
    },

    {
        name: 'APE Sociale (Indennità Ponte)',
        age: 'Almeno 63 anni e 5 mesi',
        contributions: 'Da 30 a 36 anni a seconda della categoria tutelata',
        window: 'Erogata fino al raggiungimento dell’età per la pensione di vecchiaia',
        summary: 'Indennità economica a carico dello Stato per disoccupati di lungo corso, caregiver, invalidi civili al 74% o addetti a mansioni gravose. Vale fino al 31 dicembre 2026. La legge di bilancio 2027 approvata dalla Camera il 22 dicembre, ora al Senato, la prorogherebbe al 31 dicembre 2027 con almeno 63 anni e 6 mesi: non è ancora in vigore.',
    },
]

const CLOSED_CHANNELS = [
    {
        name: 'Quota 103',
        requirements: '62 anni e 41 anni di contributi maturati entro il 31 dicembre 2025',
        summary: 'Non è prorogata per il 2027. Può ancora usarla solo chi ha maturato i requisiti entro il 31 dicembre 2025; il disegno di legge di bilancio 2027 non la riapre.',
    },
    {
        name: 'Opzione Donna',
        requirements: '61 anni (60 con 1 figlio, 59 con 2 o più) e 35 anni di contributi maturati entro il 31 dicembre 2024, più una delle condizioni di legge',
        summary: 'Non è prorogata per il 2027. Resta accessibile solo a chi aveva già maturato i requisiti entro il 31 dicembre 2024 ed è caregiver, invalida almeno al 74% o dipendente di un’azienda in crisi.',
    },
]

const FAQS = [
    {
        question: 'Quota 103 e Opzione Donna valgono anche nel 2027?',
        answer: 'No, non sono state prorogate. Quota 103 resta accessibile solo a chi ha maturato i requisiti entro il 31 dicembre 2025 (62 anni e 41 anni di contributi). Opzione Donna solo a chi li ha maturati entro il 31 dicembre 2024 (61 anni, ridotti con i figli, e 35 anni di contributi, più caregiver, invalidità almeno al 74% o crisi aziendale). Il testo della legge di bilancio 2027 approvato dalla Camera il 22 dicembre 2026 non le riapre.',
    },
    {
        question: 'Nel 2027 si può andare in pensione a 64 anni con 39 anni di contributi?',
        answer: 'Non ancora. La legge di bilancio 2027 approvata dalla Camera il 22 dicembre 2026, ora al Senato, prevede questa uscita per chi entro il 31 dicembre 2026 ha almeno 64 anni e 39 anni di contributi (38 per le donne). La domanda andrebbe fatta entro il 30 aprile 2027 e la pensione partirebbe non prima del 1° maggio. Il calcolo sarebbe tutto contributivo, con un importo massimo di quattro volte il trattamento minimo fino all’età della pensione di vecchiaia. Vale solo il testo che sarà pubblicato in Gazzetta Ufficiale.',
    },
    {
        question: 'Come posso controllare quanti contributi ho versato fino ad oggi?',
        answer: 'Accedendo al portale MyINPS con SPID o CIE puoi consultare l’"Estratto Conto Contributivo" (ordinario o certificativo EcoCert). Il documento elenca anno per anno e datore per datore tutti i contributi versati (obbligatori da lavoro, figurativi per maternità, malattia o servizio militare, da riscatto e volontari). In caso di buchi contributivi, è possibile inviare telematicamente una richiesta di Segnalazione Contributiva (RVPA).',
    },
    {
        question: 'Come funziona la rivalutazione (perequazione) delle pensioni all’inflazione?',
        answer: 'Ogni anno il Ministero dell’Economia e delle Finanze emana un decreto che adegua gli importi delle pensioni alla variazione dell’indice ISTAT dei prezzi al consumo per famiglie di operai e impiegati (FOI). La rivalutazione si applica al 100% per i trattamenti fino a 4 volte il trattamento minimo INPS, per poi applicarsi a percentuali decrescenti per gli importi superiori. Nel 2026 la soglia di 4 volte il minimo vale circa 2.447 euro lordi al mese. L’aumento è automatico, senza domanda, e arriva con il cedolino di gennaio, che puoi controllare a fine dicembre su inps.it nel servizio «Cedolino della pensione», con SPID, CIE o CNS.',
    },
    {
        question: 'Posso cumulare gratuitamente i contributi versati in casse diverse (es. INPS e Gestione Separata)?',
        answer: 'Sì. La legge consente il "Cumulo Gratuito" dei periodi assicurativi non coincidenti maturati presso diverse gestioni previdenziali pubbliche (Fondo Pensioni Lavoratori Dipendenti, Gestione Separata, artigiani, commercianti ed ex INPDAP), consentendo di sommare i periodi per raggiungere l’anzianità contributiva necessaria senza dover pagare onerosi riscatti.',
    },
    {
        question: 'Che differenza c’è tra riscatto della laurea ordinario e riscatto agevolato?',
        answer: 'Il riscatto agevolato della laurea è applicabile esclusivamente per gli anni di studio che ricadono dal 1° gennaio 1996 in poi (nel sistema contributivo) o se si opta per la liquidazione della pensione interamente contributiva. Il costo è forfettario e si basa sul minimale contributivo della Gestione Artigiani e Commercianti moltiplicato per l’aliquota del 33%, con onere interamente deducibile dal reddito imponibile IRPEF.',
    },
]

export default function Pensioni2027Page() {
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Guida Pensioni 2027: Requisiti di Uscita, Canali e Rivalutazione',
        description: 'Tutti i canali di pensionamento in Italia per il 2027 spiegati senza tecnicismi: età, anni di contribuzione, finestre mobili e calcolo.',
        url: absoluteUrl('/pensioni-2027/'),
        author: {
            '@type': 'Person',
            name: 'Adelajdo Haxhiaj',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Busssola',
        },
        datePublished: '2026-11-03',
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
                badge="Guida Previdenziale 2027"
                icon={Briefcase}
                title="Pensione 2027: Requisiti, Canali di Uscita e Rivalutazione"
                description="La bussola chiara per capire quando andare in pensione nel 2027: vecchiaia a 67 anni e 1 mese, anticipata a 42 anni e 11 mesi per gli uomini e 41 e 11 per le donne, APE Sociale fino al 31 dicembre 2026. Quota 103 e Opzione Donna non sono prorogate. Come verificare i contributi su MyINPS."
            >
                <AiNote checkedAt={CHECKED_AT} />
            </PageHeader>

            {/* Crucial Disclaimer */}
            <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-5 text-amber-950 dark:text-amber-100 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs md:text-sm">
                    <strong className="font-semibold text-amber-900 dark:text-amber-200">
                        Avvertenza di orientamento previdenziale:
                    </strong>
                    <p className="text-amber-900/80 dark:text-amber-200/90 leading-relaxed">
                        I contenuti di Busssola hanno finalità puramente informative e divulgative. La posizione previdenziale di ciascun lavoratore dipende da decorrenze specifiche, maggiorazioni e casse di appartenenza. Prima di compiere scelte irrevocabili come le dimissioni volontarie, richiedi sempre l’estratto conto certificativo (EcoCert) all’INPS o consulta un patronato riconosciuto.
                    </p>
                </div>
            </div>

            {/* Main Retirement Channels Table / Cards */}
            <section className="space-y-6">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    I principali canali di pensionamento nel 2027
                </h2>

                <div className="grid gap-6">
                    {RETIREMENT_CHANNELS.map((ch, idx) => (
                        <article
                            key={idx}
                            className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4 hover:border-primary/50 transition-all shadow-sm"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
                                <h3 className="font-display font-semibold text-xl md:text-2xl text-foreground">
                                    {ch.name}
                                </h3>
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface-muted text-secondary border border-border">
                                    <Clock className="w-3.5 h-3.5 text-primary" />
                                    {ch.window}
                                </span>
                            </div>

                            <p className="text-sm text-secondary leading-relaxed">
                                {ch.summary}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg bg-surface-muted border border-border/40 text-xs">
                                <div>
                                    <span className="font-semibold text-foreground block mb-0.5">
                                        Requisito di Età Anagrafica:
                                    </span>
                                    <p className="text-secondary font-medium">{ch.age}</p>
                                </div>
                                <div>
                                    <span className="font-semibold text-foreground block mb-0.5">
                                        Requisito di Contribuzione Minima:
                                    </span>
                                    <p className="text-secondary font-medium">{ch.contributions}</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Canali chiusi nel 2027 */}
            <section className="space-y-4">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    Non più accessibili nel 2027 per chi non ha già il diritto
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {CLOSED_CHANNELS.map((ch) => (
                        <article key={ch.name} className="bg-surface-muted border border-border rounded-xl p-5 space-y-2">
                            <h3 className="font-display font-semibold text-lg text-foreground">{ch.name}</h3>
                            <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">{ch.requirements}</p>
                            <p className="text-sm text-secondary leading-relaxed">{ch.summary}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/* How to check MyINPS step by step */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4">
                <div className="flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-primary" />
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        Come verificare i tuoi contributi in 3 passi
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs md:text-sm">
                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">1</span>
                            Accedi al Fascicolo Previdenziale
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Entra su inps.it con SPID o CIE e cerca &quot;Fascicolo Previdenziale del Cittadino&quot;. Troverai la cronistoria completa di tutti i versamenti.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">2</span>
                            Verifica i periodi non lavorati
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            Controlla se risultano accreditate le settimane di servizio militare, maternità obbligatoria o cassa integrazione, che possono essere accreditate gratuitamente.
                        </p>
                    </div>

                    <div className="p-4 rounded-lg bg-surface-muted border border-border/50 space-y-2">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">3</span>
                            Richiedi l&apos;EcoCert prima di decidere
                        </strong>
                        <p className="text-secondary leading-relaxed">
                            A ridosso della pensione, inoltra online la richiesta di &quot;Estratto Conto Certificativo&quot; (EcoCert): è il solo documento vincolante con valore legale emesso dall&apos;INPS.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ Accordion */}
            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-display font-semibold text-foreground">
                        Domande Frequenti sulle Pensioni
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

            {/* Related Modules and Official Portals */}
            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Fonti: circolari INPS e legge di bilancio.</span>
                </div>
                <div className="flex items-center gap-3">
                    <Link href="/moduli/modulo-27-pensioni-previdenza" className="font-semibold text-primary hover:underline">
                        Guida completa al modulo previdenza ↗
                    </Link>
                    <a
                        href="https://www.inps.it"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-foreground"
                    >
                        Portale INPS ↗
                    </a>
                </div>
            </div>

            <Disclaimers ids={['finanza', 'legale']} />
        </div>
    )
}
