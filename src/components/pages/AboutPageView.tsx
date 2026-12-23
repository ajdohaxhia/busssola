import { Globe, LineChart, Shield, Users, Zap } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { siteStats } from '@/config/siteStats'
import type { Locale } from '@/i18n/locales'
import { EN_TRUST_PAGES } from '@/data/en/pages/trust'
import { CREATOR_NAME } from '@/lib/seo-core'

const VALUE_STYLE = [
    { icon: Shield, tone: 'text-primary bg-primary/10' },
    { icon: Zap, tone: 'text-amber-600 bg-amber-50' },
    { icon: Users, tone: 'text-purple-600 bg-purple-50' },
    { icon: LineChart, tone: 'text-emerald-600 bg-emerald-50' },
    { icon: Globe, tone: 'text-blue-600 bg-blue-50' },
    { icon: Shield, tone: 'text-sos bg-sos-bg' },
]

const IT_ABOUT: typeof EN_TRUST_PAGES.about = {
    badge: 'Progetto Indipendente',
    title: 'Orientarsi tra i propri diritti non deve essere difficile.',
    subtitle:
        'Busssola è una guida indipendente e gratuita. Aiutiamo le persone a capire documenti, procedure, bonus e tutele in Italia con guide semplici, basate su fonti ufficiali.',
    createdByPrefix: 'Creato con ❤️ da',
    missionTitle: 'Semplificare, non sostituire.',
    missionBody:
        'Busssola non sostituisce gli enti ufficiali, ma agisce come un traduttore tra la burocrazia e le persone. Ogni scheda indica cosa serve, dove andare e quali sono i passaggi reali per completare una procedura, dal rilascio dello SPID alla richiesta della NASpI.',
    principlesTitle: 'I nostri principi',
    principlesSubtitle: 'Le fondamenta su cui costruiamo ogni risorsa, ogni articolo e ogni interazione su Busssola.',
    values: [
        {
            title: 'Chiarezza',
            description:
                'Trasformiamo il gergo burocratico in guide semplici, lineari e immediatamente applicabili, indicando sempre gli enti ufficiali di riferimento.',
        },
        {
            title: 'Cittadinanza Attiva',
            description:
                'Crediamo che conoscere i propri diritti e le procedure per esercitarli sia il primo passo per una partecipazione consapevole alla vita pubblica.',
        },
        {
            title: 'A misura di persona',
            description:
                'Busssola è pensata per cittadini, famiglie, studenti e lavoratori. Usiamo un linguaggio umano, chiaro e privo di tecnicismi inutili.',
        },
        {
            title: 'Fonti ufficiali',
            description:
                'Ogni guida parte da siti istituzionali, leggi e circolari, e ne riporta il link, così puoi controllare di persona.',
        },
        {
            title: 'Aperta a tutti',
            description:
                'L’accesso alle informazioni civiche è un diritto. La nostra piattaforma è e resterà gratuita, senza pubblicità e senza profilazione.',
        },
        {
            title: 'Indipendenza e Privacy',
            description:
                'Busssola è un progetto civico indipendente e senza scopo di lucro. Non chiede registrazioni e non profila chi la visita.',
        },
    ],
    statsLabels: {
        modules: 'Moduli Civici',
        guides: 'Guide Pratiche',
        access: 'Accesso gratuito',
        ads: 'Pubblicità',
    },
    contributeTitle: 'Vuoi aiutare a migliorare Busssola?',
    contributeBody:
        'Il progetto è aperto a contributi tecnici, revisioni delle fonti, correzioni e segnalazioni. Ogni contributo viene valutato secondo i principi editoriali del progetto.',
    contributeCta: 'Contribuisci su GitHub →',
    domainNoteTitle: 'Nota sul nome:',
    domainNoteBody:
        'il progetto usa il dominio busssola.com con tre ‘s’ solo per disponibilità del dominio. La grafia non ha significati simbolici, politici o ideologici: il nome pubblico del progetto richiama semplicemente l’idea di una bussola per orientarsi tra guide, procedure e servizi.',
}

export function AboutPageView({ locale = 'it' }: { locale?: Locale }) {
    const t = locale === 'en' ? EN_TRUST_PAGES.about : IT_ABOUT
    const stats = [
        { number: siteStats.modulesCount, label: t.statsLabels.modules },
        { number: siteStats.guidesCount, label: t.statsLabels.guides },
        { number: '24/7', label: t.statsLabels.access },
        { number: 0, label: t.statsLabels.ads },
    ]

    return (
        <Container size="md" className="py-8 md:py-10 space-y-16">
            <header className="text-center space-y-6 max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide mb-2">
                    <Shield className="w-4 h-4" aria-hidden="true" /> {t.badge}
                </div>
                <h1 className="text-4xl md:text-6xl font-display font-semibold text-foreground tracking-tight leading-[1.1] text-balance">
                    {t.title}
                </h1>
                <p className="text-xl text-secondary leading-relaxed max-w-2xl mx-auto">{t.subtitle}</p>
                <p className="text-sm font-semibold text-secondary">
                    {t.createdByPrefix}{' '}
                    <LocalizedLink routeKey="creator" locale={locale} className="text-primary hover:underline">
                        {CREATOR_NAME}
                    </LocalizedLink>
                    .
                </p>
            </header>

            <section className="rounded-xl border border-border bg-surface p-6 md:p-12">
                <div className="text-center max-w-3xl mx-auto space-y-5">
                    <h2 className="text-2xl md:text-4xl font-display font-semibold text-foreground tracking-tight">{t.missionTitle}</h2>
                    <p className="text-lg text-secondary leading-relaxed">{t.missionBody}</p>
                </div>
            </section>

            <section className="space-y-12">
                <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground tracking-tight mb-4">
                        {t.principlesTitle}
                    </h2>
                    <p className="text-secondary max-w-xl mx-auto">{t.principlesSubtitle}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {t.values.map((value, i) => {
                        const { icon: Icon, tone } = VALUE_STYLE[i]
                        return (
                            <div key={value.title} className="h-full p-5 md:p-6 flex flex-col gap-4 rounded-xl border border-border bg-surface">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${tone}`}>
                                    <Icon className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-lg font-semibold text-foreground">{value.title}</h3>
                                    <p className="text-secondary leading-relaxed">{value.description}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </section>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat) => (
                    <div key={stat.label} className="text-center p-5 rounded-xl border border-border bg-surface">
                        <div className="text-3xl sm:text-4xl font-display font-semibold text-foreground mb-1">{stat.number}</div>
                        <div className="text-sm text-muted">{stat.label}</div>
                    </div>
                ))}
            </div>

            <section className="rounded-xl border border-border bg-surface p-6 md:p-8 space-y-4">
                <h2 className="text-2xl font-display font-semibold text-foreground tracking-tight">{t.contributeTitle}</h2>
                <p className="text-secondary leading-relaxed max-w-2xl">{t.contributeBody}</p>
                <a
                    href="https://github.com/ajdohaxhia/busssola"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                >
                    {t.contributeCta}
                </a>
            </section>

            <div className="pt-8 border-t border-border text-center">
                <p className="text-xs text-secondary leading-relaxed max-w-xl mx-auto">
                    <strong>{t.domainNoteTitle}</strong> {t.domainNoteBody}
                </p>
            </div>
        </Container>
    )
}
