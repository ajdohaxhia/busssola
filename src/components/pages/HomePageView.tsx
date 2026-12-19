import {
    ArrowRight, Banknote, Briefcase, Calculator, Calendar, Compass, FileText,
    Gift, GraduationCap, Heart, Home as HomeIcon, Newspaper, Scale,
    Search, Stethoscope, Users, Zap,
} from 'lucide-react'
import { GuideSearch } from '@/components/ui/GuideSearch'
import { Card } from '@/components/ui/Card'
import { siteStats } from '@/config/siteStats'
import { CIVIC_NEWS } from '@/data/news'
import { getPublishedEnglishNews } from '@/data/en/news'
import { CIVIC_TEMPLATES } from '@/data/templates'
import { LEARNING_PATHS } from '@/data/paths'
import { getModuleById } from '@/data/modules/index'
import { SecurityAlertBanner } from '@/components/ui/SecurityAlertBanner'
import { FilmPlayer } from '@/components/home/FilmPlayer'
import { EnFallbackNotice } from '@/components/home/EnFallbackNotice'
import { JsonLd } from '@/components/seo/JsonLd'
import { filmStructuredData } from '@/data/film'
import { CREATOR_URL, SITE_URL } from '@/lib/seo-core'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import type { Locale } from '@/i18n/locales'
import { EN_HOME_COPY } from '@/data/en/pages/home'
import { EN_LEARNING_PATHS } from '@/data/en/pages/pathsAndSchools'
import { getEnglishTemplateTranslation } from '@/data/en/templates'
import { DECEMBER_HIGHLIGHT_BOX } from '@/data/editorial/datedHighlights'
import { getPublishedEnTemplateSlugs, LESSON_ROUTES, resolvePathForLocale, type StaticRouteKey } from '@/i18n/routes'

const EN_GUIDES_COUNT = Object.values(LESSON_ROUTES).filter((route) => route.publishedEn).length
const EN_TEMPLATES_COUNT = getPublishedEnTemplateSlugs().length

function hrefIfModule(ids: string[], fallback: string) {
    for (const id of ids) {
        if (getModuleById(id)) return `/moduli/${id}`
    }
    return fallback
}

const IT_STARTERS = [
    { label: 'Scadenze', href: '/scadenze', blurb: 'Calendario tasse, F24, IMU e scadenze 2026-2027.', entity: 'Fisco / INPS' },
    { label: 'Confronti', href: '/confronti', blurb: 'SPID vs CIE, truffe a confronto e tabelle decisionali.', entity: 'Busssola' },
    { label: 'IT-Wallet', href: '/moduli/modulo-11-documenti-identita-avanzata/it-wallet-documenti-digitali-app-io', blurb: 'Patente e tessera sanitaria su App IO con valore legale.', entity: 'Dipartimento Trasformazione Digitale' },
    { label: 'SPID', href: '/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid', blurb: 'Identità digitale per INPS, Ade e Comune.', entity: 'AgID' },
    { label: 'CIE', href: '/moduli/cie-richiesta', blurb: 'Richiesta, rinnovo e uso della carta elettronica.', entity: 'Comune' },
    { label: 'ISEE', href: '/moduli/modulo-23-bonus-isee/isee-cose-e-quando-serve', blurb: 'DSU e attestazione per bonus e prestazioni.', entity: 'INPS' },
    { label: 'Dedicata a Te', href: '/modelli/carta-dedicata-a-te', blurb: 'Contributo 500 euro spesa per ISEE fino a 15.000 euro.', entity: 'MASAF / INPS' },
    { label: '730', href: '/moduli/modulo-25-fisco-cittadini/730-precompilato-orientamento-base', blurb: 'Precompilato 2026: consultare, correggere, inviare.', entity: 'Agenzia delle Entrate' },
    { label: 'NASpI', href: '/modelli/naspi', blurb: 'Disoccupazione: domanda entro 68 giorni.', entity: 'INPS' },
    { label: 'Residenza', href: '/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr', blurb: 'Dichiarazione di cambio residenza, online o allo sportello.', entity: 'ANPR' },
    { label: 'Passaporto', href: '/moduli/modulo-11-documenti-identita-avanzata/richiesta-rinnovo-passaporto', blurb: 'Prenotazione in questura e documenti da portare.', entity: 'Polizia di Stato' },
    { label: 'Bonus', href: '/moduli/modulo-13-casa-residenza/bonus-sociali-energia-gas-acqua', blurb: 'Bonus sociali luce e gas e altre agevolazioni ISEE.', entity: 'ARERA / INPS' },
    { label: 'ADI', href: '/modelli/assegno-inclusione', blurb: 'Assegno di Inclusione: requisiti, PAD e rinnovo 18 mesi.', entity: 'INPS' },
    { label: 'Truffa', href: '/moduli/modulo-03-truffe-phishing', blurb: 'Phishing, SMS falsi, cosa fare dopo un clic.', entity: 'Polizia Postale' },
    { label: 'Scuola', href: '/moduli/modulo-08-scuola-famiglia', blurb: 'Iscrizioni, registro e tutele per famiglie.', entity: 'Ministero Istruzione' },
    { label: 'Pensione', href: hrefIfModule(['modulo-27-pensioni-previdenza'], '/moduli/categoria/lavoro'), blurb: 'Domanda INPS, estratto contributivo, vecchiaia e anticipata.', entity: 'INPS' },
    { label: 'P.IVA', href: hrefIfModule(['modulo-29-partita-iva-forfettario'], '/moduli/modulo-25-fisco-cittadini'), blurb: 'Apertura e adempimenti di base per chi lavora in proprio.', entity: 'Agenzia delle Entrate' },
    { label: 'Cartelle', href: hrefIfModule(['modulo-28-cartelle-riscossione'], '/moduli/categoria/soldi'), blurb: 'Cartelle di pagamento, pagoPA e rateizzazione.', entity: 'Agenzia delle Entrate-Riscossione' },
    { label: '104', href: hrefIfModule(['modulo-31-disabilita-legge-104'], '/moduli/modulo-21-anziani-caregiver'), blurb: 'Invalidità civile, handicap e permessi per caregiver.', entity: 'INPS' },
    { label: 'AIRE', href: hrefIfModule(['modulo-34-aire-esteri'], '/moduli/categoria/documenti'), blurb: 'Iscrizione all’anagrafe degli italiani all’estero.', entity: 'Ministero degli Esteri' },
]

const IT_FIRST_STEPS = [
    { n: '01', title: 'SPID e CIE', text: 'La chiave per i servizi pubblici. Confronta i provider e usa IT-Wallet.', href: '/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid' },
    { n: '02', title: 'IT-Wallet', text: 'Patente di guida e tessera sanitaria su App IO con valore legale.', href: '/moduli/modulo-11-documenti-identita-avanzata/it-wallet-documenti-digitali-app-io' },
    { n: '03', title: 'pagoPA e App IO', text: 'Pagamenti alla PA e avvisi sul canale ufficiale, non via SMS.', href: '/moduli/modulo-09-documenti-identita/come-pagare-avviso-pagopa' },
    { n: '04', title: 'Kit documenti', text: 'Cosa tenere in ordine: identità, sanitario, fiscale, casa.', href: '/moduli/modulo-99-kit-checklist' },
]

const FEATURED_TEMPLATE_SLUGS = ['carta-dedicata-a-te', 'naspi', 'assegno-unico', 'assegno-inclusione', 'domanda-pensione-inps', 'redditi-pf', 'contratto-affitto', 'denuncia-furto']
const HOME_PATH_IDS = ['inizia-da-qui', 'documenti-essenziali', 'lavoro-e-diritti', 'genitori-famiglie']

const IT_AUDIENCES = [
    {
        title: 'Famiglie',
        icon: Heart,
        links: [
            { label: 'ISEE e DSU 2026', href: '/moduli/modulo-23-bonus-isee/isee-cose-e-quando-serve' },
            { label: 'Carta Dedicata a Te', href: '/modelli/carta-dedicata-a-te' },
            { label: 'Assegno Unico', href: '/modelli/assegno-unico' },
            { label: 'Assegno Inclusione', href: '/modelli/assegno-inclusione' },
        ],
    },
    {
        title: 'Lavoratori',
        icon: Briefcase,
        links: [
            { label: '730 precompilato', href: '/moduli/modulo-25-fisco-cittadini/730-precompilato-orientamento-base' },
            { label: 'NASpI', href: '/modelli/naspi' },
            { label: 'Patente Cantieri', href: '/modelli/patente-crediti-cantieri' },
            { label: 'Busta paga', href: '/moduli/modulo-10-lavoro-disoccupazione/come-leggere-la-busta-paga' },
        ],
    },
    {
        title: 'Studenti',
        icon: GraduationCap,
        links: [
            { label: 'ISEE universitario', href: '/moduli/modulo-22-universita-giovani' },
            { label: 'Borse e tasse', href: '/moduli/categoria/universita' },
            { label: 'Materiali per le scuole', href: '/scuole' },
        ],
    },
    {
        title: 'Caregiver',
        icon: Users,
        links: [
            { label: 'Legge 104 e invalidità', href: hrefIfModule(['modulo-31-disabilita-legge-104'], '/moduli/modulo-21-anziani-caregiver') },
            { label: 'Delega INPS', href: '/moduli/modulo-31-disabilita-legge-104/deleghe-inps-per-caregiver-e-disabilita' },
            { label: 'SPID per un familiare', href: '/moduli/modulo-21-anziani-caregiver' },
        ],
    },
]

const AUDIENCE_ICONS = [Heart, Briefcase, GraduationCap, Users] as const

const IT_AREAS = [
    { title: 'Scadenze', icon: Calendar, href: '/scadenze' },
    { title: 'Confronti', icon: Scale, href: '/confronti' },
    { title: 'Documenti', icon: FileText, href: '/moduli/categoria/documenti' },
    { title: 'Fisco e 730', icon: Banknote, href: '/moduli/modulo-25-fisco-cittadini/730-precompilato-orientamento-base' },
    { title: 'Lavoro', icon: Briefcase, href: '/moduli/categoria/lavoro' },
    { title: 'Casa', icon: HomeIcon, href: '/moduli/categoria/casa' },
    { title: 'Sanità', icon: Stethoscope, href: '/moduli/categoria/sanita' },
    { title: 'Scuola', icon: GraduationCap, href: '/moduli/categoria/scuola' },
    { title: 'Caregiver', icon: Users, href: '/moduli/categoria/anziani' },
    { title: 'Modelli', icon: FileText, href: '/modelli' },
]

const EN_AREA_ICON_BY_HREF: Record<string, typeof FileText> = {
    '/confronti': Scale,
    '/moduli/modulo-25-fisco-cittadini/730-precompilato-orientamento-base': Banknote,
    '/modelli': FileText,
    '/scuole': GraduationCap,
    '/percorsi': Compass,
    '/moduli/categoria/documenti': FileText,
    '/moduli/categoria/lavoro': Briefcase,
    '/moduli/categoria/casa': HomeIcon,
    '/moduli/categoria/sanita': Stethoscope,
    '/scadenze': Calendar,
}

function SectionHead({
    title,
    href,
    routeKey,
    linkLabel,
    locale = 'it',
}: {
    title: string
    href?: string
    routeKey?: StaticRouteKey
    linkLabel?: string
    locale?: Locale
}) {
    const defaultLabel = locale === 'en' ? 'View all' : 'Vedi tutti'
    return (
        <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-display font-semibold">{title}</h2>
            {(href || routeKey) && (
                <LocalizedLink
                    href={href}
                    routeKey={routeKey}
                    locale={locale}
                    className="text-sm font-semibold text-primary inline-flex items-center gap-1 shrink-0"
                >
                    {linkLabel ?? defaultLabel} <ArrowRight className="w-4 h-4" />
                </LocalizedLink>
            )}
        </div>
    )
}

function ItalianBadge({ href, locale }: { href: string; locale: Locale }) {
    if (locale !== 'en') return null
    if (!resolvePathForLocale(href, locale).isItalianFallback) return null
    return (
        <span className="rounded border border-border bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase text-muted">
            IT
        </span>
    )
}

export function HomePageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const en = EN_HOME_COPY

    const latestNews = isEn
        ? getPublishedEnglishNews().slice(0, 3)
        : [...CIVIC_NEWS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
    const featuredTemplates = FEATURED_TEMPLATE_SLUGS
        .map((slug) => CIVIC_TEMPLATES.find((t) => t.slug === slug))
        .filter((t): t is NonNullable<typeof t> => Boolean(t))
        .map((t) => {
            if (!isEn) return t
            const enTpl = getEnglishTemplateTranslation(t.slug)
            if (!enTpl) return t
            return {
                ...t,
                title: enTpl.title,
                shortTitle: enTpl.shortTitle,
                summary: enTpl.summary,
                officialEntity: enTpl.officialEntity,
            }
        })
        .sort((a, b) =>
            isEn
                ? Number(resolvePathForLocale(`/modelli/${a.slug}/`, 'en').isItalianFallback) -
                  Number(resolvePathForLocale(`/modelli/${b.slug}/`, 'en').isItalianFallback)
                : 0,
        )
    const homePaths = HOME_PATH_IDS
        .map((id) => LEARNING_PATHS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .map((p) => {
            if (!isEn) return p
            const enP = EN_LEARNING_PATHS[p.id]
            return enP
                ? {
                      ...p,
                      title: enP.title,
                      description: enP.description,
                      estimatedDuration: enP.estimatedDuration,
                      level: enP.level,
                  }
                : p
        })

    const starters = isEn
        ? [...en.starters].sort(
              (a, b) =>
                  Number(resolvePathForLocale(a.href, 'en').isItalianFallback) -
                  Number(resolvePathForLocale(b.href, 'en').isItalianFallback),
          )
        : IT_STARTERS
    const firstSteps = isEn ? en.firstSteps : IT_FIRST_STEPS

    const decemberAndBodySections = (
        <>
            {/* FESTIVE-START: card stagionale di dicembre */}
            <section
                aria-labelledby="dicembre-in-una-bussola"
                className="relative overflow-hidden rounded-xl border border-sos/25 bg-sos-bg p-6 md:p-8"
            >
                <svg aria-hidden="true" viewBox="0 0 120 120" className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 text-success/15">
                    <path fill="currentColor" d="M60 4 L74 40 L64 40 L84 70 L70 70 L96 108 L24 108 L50 70 L36 70 L56 40 L46 40 Z" />
                </svg>
                <div className="relative space-y-4 max-w-3xl">
                    <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sos">
                        <Gift className="h-4 w-4" aria-hidden="true" /> {DECEMBER_HIGHLIGHT_BOX.badge[locale]}
                    </p>
                    <h2 id="dicembre-in-una-bussola" className="font-display text-2xl md:text-3xl font-semibold">
                        {DECEMBER_HIGHLIGHT_BOX.title[locale]}
                    </h2>
                    <ul className="grid gap-2 text-sm text-secondary sm:grid-cols-2">
                        {DECEMBER_HIGHLIGHT_BOX.items.map((item) => (
                            <li key={`${item.isoDate}-${item.text.it}`}>
                                <strong className="text-foreground">{item.dateLabel[locale]}</strong> · {item.text[locale]}
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-wrap gap-3">
                        <LocalizedLink
                            href={DECEMBER_HIGHLIGHT_BOX.calendarLink.href}
                            locale={locale}
                            badgeClassName="ml-1 inline-flex items-center rounded border border-background/30 px-1 py-0 text-[9px] font-semibold uppercase text-background/80"
                            className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-semibold text-background hover:bg-primary-hover"
                        >
                            {DECEMBER_HIGHLIGHT_BOX.calendarLink.label[locale]} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </LocalizedLink>
                        <LocalizedLink
                            routeKey={DECEMBER_HIGHLIGHT_BOX.thirteenthLink.routeKey}
                            locale={locale}
                            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground hover:border-foreground/40"
                        >
                            {DECEMBER_HIGHLIGHT_BOX.thirteenthLink.label[locale]}
                        </LocalizedLink>
                    </div>
                </div>
            </section>
            {/* FESTIVE-END */}

            <SecurityAlertBanner variant="home" locale={locale} />

            <section className="space-y-6">
                <SectionHead
                    title={isEn ? en.firstStepsTitle : 'Inizia da qui'}
                    href="/percorsi/inizia-da-qui"
                    linkLabel={isEn ? en.firstStepsLink : 'Percorso completo'}
                    locale={locale}
                />
                <p className="text-secondary max-w-2xl">
                    {isEn ? en.firstStepsSub : 'Il kit civico di partenza: identità digitale, documenti e pagamenti alla PA. Poi scegli la pratica che ti serve.'}
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {firstSteps.map((step) => (
                        <LocalizedLink key={step.n} href={step.href} locale={locale} hideItalianBadge>
                            <Card className="p-6 h-full space-y-3 hover:border-primary">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="font-display text-2xl text-primary">{step.n}</p>
                                    <ItalianBadge href={step.href} locale={locale} />
                                </div>
                                <h3 className="font-display font-semibold text-xl">{step.title}</h3>
                                <p className="text-sm text-secondary leading-relaxed">{step.text}</p>
                            </Card>
                        </LocalizedLink>
                    ))}
                </div>
            </section>

            <section className="space-y-6">
                <SectionHead
                    title={isEn ? en.toolsTitle : 'Simulatori e Strumenti Interattivi'}
                    routeKey="tools"
                    linkLabel={isEn ? en.toolsLink : 'Tutti gli strumenti'}
                    locale={locale}
                />
                <p className="text-secondary max-w-2xl">
                    {isEn
                        ? en.toolsSub
                        : 'Calcolatori pratici ed educativi eseguiti al 100% in locale nel tuo browser. Nessun dato personale viene salvato né inviato a server esterni.'}
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {(isEn
                        ? [
                            { ...en.tools[0], icon: Gift, iconCls: 'bg-rose-500/10 text-rose-600 dark:text-rose-400', cardCls: 'border-primary/30' },
                            { ...en.tools[1], icon: Calculator, iconCls: 'bg-primary/10 text-primary', cardCls: '' },
                            { ...en.tools[2], icon: Gift, iconCls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400', cardCls: '' },
                            { ...en.tools[3], icon: Search, iconCls: 'bg-blue-500/10 text-blue-600 dark:text-blue-400', cardCls: '' },
                            { ...en.tools[4], icon: Zap, iconCls: 'bg-amber-500/10 text-amber-600 dark:text-amber-400', cardCls: '' },
                        ].sort(
                            (a, b) =>
                                Number(resolvePathForLocale(a.href, 'en').isItalianFallback) -
                                Number(resolvePathForLocale(b.href, 'en').isItalianFallback),
                        )
                        : [
                            { title: 'Tredicesima Netta', text: 'Simula la gratifica natalizia da RAL o mensile con ratei, contributi IVS e IRPEF 2026.', href: '/tool/calcolo-tredicesima/', icon: Gift, iconCls: 'bg-rose-500/10 text-rose-600 dark:text-rose-400', cardCls: 'border-primary/30' },
                            { title: 'Stipendio Netto', text: 'Da RAL a netto mensile e annuo con le 3 aliquote IRPEF, contributi IVS e detrazioni TUIR.', href: '/tool/calcolo-stipendio-netto', icon: Calculator, iconCls: 'bg-primary/10 text-primary', cardCls: '' },
                            { title: 'Trova-Bonus', text: 'Questionario guidato in 5 passi per scoprire i sostegni pubblici compatibili con il tuo nucleo e ISEE.', href: '/tool/trova-bonus', icon: Gift, iconCls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400', cardCls: '' },
                            { title: 'Trova la Procedura', text: "Carta d'identità, passaporto, NASpI o dimissioni: primo passo, documenti e link ufficiale .gov.it.", href: '/tool/trova-procedura', icon: Search, iconCls: 'bg-blue-500/10 text-blue-600 dark:text-blue-400', cardCls: '' },
                            { title: 'Consumi Elettrici', text: 'Calcola quanto spendi in bolletta per condizionatore, lavatrice e boiler con tariffa ARERA e consigli ENEA.', href: '/tool/calcolo-consumo-elettrico', icon: Zap, iconCls: 'bg-amber-500/10 text-amber-600 dark:text-amber-400', cardCls: '' },
                        ]
                    ).map((tool) => (
                        <LocalizedLink key={tool.href} href={tool.href} locale={locale} hideItalianBadge>
                            <Card className={`p-6 h-full space-y-3 hover:border-primary ${tool.cardCls}`}>
                                <div className="flex items-center justify-between">
                                    <span className={`w-10 h-10 flex items-center justify-center rounded-lg ${tool.iconCls}`}>
                                        <tool.icon className="w-5 h-5" />
                                    </span>
                                    <ItalianBadge href={tool.href} locale={locale} />
                                </div>
                                <h3 className="font-display font-semibold text-xl">{tool.title}</h3>
                                <p className="text-sm text-secondary leading-relaxed">{tool.text}</p>
                            </Card>
                        </LocalizedLink>
                    ))}
                </div>
            </section>

            <section className="space-y-6">
                <SectionHead
                    title={isEn ? en.specialTitle : 'Guide speciali e confronti 2026–2027'}
                    routeKey="taxGuides"
                    linkLabel={isEn ? en.specialLink : 'Tutte le guide'}
                    locale={locale}
                />
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(isEn
                        ? [...en.specialCards].sort(
                              (a, b) =>
                                  Number(resolvePathForLocale(a.href, 'en').isItalianFallback) -
                                  Number(resolvePathForLocale(b.href, 'en').isItalianFallback),
                          )
                        : [
                            { tag: 'INPS · DSU 2027', title: 'ISEE 2027 e BTP', text: 'Documenti 2025, esclusione titoli fino a 50.000€ e rinnovo DSU precompilata.', href: '/isee-2027/' },
                            { tag: 'Agevolazioni', title: 'Guida Bonus 2027', text: 'Assegno Unico, Carta Dedicata a Te, bonus asilo nido e bollette per fasce ISEE.', href: '/bonus-2027/' },
                            { tag: 'Previdenza', title: 'Pensioni 2027', text: 'Vecchiaia, anticipata, APE Sociale e cedolino di dicembre con tredicesima.', href: '/pensioni-2027/' },
                            { tag: 'Fisco · AdER', title: 'Rateizzazione Cartelle', text: 'Fino a 84 e 96 rate senza ISEE fino a 120.000€ e rottamazione enti locali.', href: '/moduli/modulo-28-cartelle-riscossione/come-rateizzare-cartelle-agenzia-entrate-riscossione/' },
                            { tag: 'Tributi · F24', title: 'Modello F24 Acconti', text: 'Codici tributo 4034 e 1791, metodo storico vs previsionale e ravvedimento.', href: '/guide/f24-acconti/' },
                            { tag: 'Identità Digitale', title: 'SPID vs CIE vs IT-Wallet', text: 'Confronto completo su costi, livelli 1-2-3, chip NFC e patente su App IO.', href: '/confronti/spid-cie-it-wallet/' },
                            { tag: 'Difesa Digitale', title: 'Matrice Truffe & Phishing', text: 'Smishing SMS, false telefonate banca, siti clone CIE, ClickFix e finte PEC.', href: '/confronti/truffe-come-riconoscerle/' },
                            { tag: 'Busssola AI', title: 'AI Gratis e Privacy', text: 'ChatGPT, Gemini e Claude a confronto per studio e lavoro senza perdere dati.', href: '/ai/' },
                        ]
                    ).map((card) => (
                        <LocalizedLink key={card.href} href={card.href} locale={locale} hideItalianBadge>
                            <Card className="p-5 h-full space-y-2 hover:border-primary">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-xs font-medium text-primary">{card.tag}</p>
                                    <ItalianBadge href={card.href} locale={locale} />
                                </div>
                                <h3 className="font-display font-semibold text-lg">{card.title}</h3>
                                <p className="text-sm text-secondary">{card.text}</p>
                            </Card>
                        </LocalizedLink>
                    ))}
                </div>
            </section>

            <section className="space-y-6">
                <SectionHead
                    title={isEn ? en.popularTitle : 'Procedure più cercate'}
                    routeKey="guides"
                    linkLabel={isEn ? en.popularLink : 'Tutte le guide'}
                    locale={locale}
                />
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {starters.map((item) => (
                        <LocalizedLink key={item.label} href={item.href} locale={locale} hideItalianBadge>
                            <Card className="p-5 h-full space-y-2 hover:border-primary">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-xs font-medium text-primary">{item.entity}</p>
                                    <ItalianBadge href={item.href} locale={locale} />
                                </div>
                                <h3 className="font-display font-semibold text-lg">{item.label}</h3>
                                <p className="text-sm text-secondary leading-relaxed">{item.blurb}</p>
                            </Card>
                        </LocalizedLink>
                    ))}
                </div>
            </section>

            <section className="space-y-6">
                <SectionHead
                    title={isEn ? en.templatesTitle : 'Modelli da stampare'}
                    routeKey="templates"
                    linkLabel={isEn ? en.templatesLink : 'Tutti i kit'}
                    locale={locale}
                />
                <p className="text-secondary max-w-2xl">
                    {isEn
                        ? en.templatesSub
                        : 'Liste di documenti e passi. Non sono PDF ufficiali di INPS o dell’Agenzia delle Entrate: servono a preparare la pratica.'}
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {featuredTemplates.map((t) => {
                        const href = `/modelli/${t.slug}`
                        return (
                            <LocalizedLink key={t.slug} href={href} locale={locale} hideItalianBadge>
                                <Card className="p-6 h-full space-y-2 hover:border-primary">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="text-xs font-medium text-primary">{t.shortTitle} · {t.officialEntity}</p>
                                        <ItalianBadge href={href} locale={locale} />
                                    </div>
                                    <h3 className="font-display font-semibold text-lg">{t.title}</h3>
                                    <p className="text-sm text-secondary line-clamp-2">{t.summary}</p>
                                </Card>
                            </LocalizedLink>
                        )
                    })}
                </div>
            </section>

            <section className="space-y-6">
                <SectionHead
                    title={isEn ? en.newsTitle : 'Cosa è cambiato nel 2026'}
                    routeKey="news"
                    linkLabel={isEn ? en.newsLink : 'Archivio'}
                    locale={locale}
                />
                <div className="grid md:grid-cols-3 gap-4">
                    {latestNews.map((n) => {
                        const href = isEn ? `/en/news/${n.slug}/` : `/novita/${n.slug}`
                        return (
                            <LocalizedLink key={n.slug} href={href} locale={locale} hideItalianBadge>
                                <Card className="p-6 h-full flex flex-col justify-between space-y-3 hover:border-primary transition-all">
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="text-xs text-muted flex items-center gap-1.5">
                                                <Newspaper className="w-3.5 h-3.5 text-primary" />{n.date}
                                            </p>
                                            <div className="flex items-center gap-1.5">
                                                {n.sources[0] && (
                                                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                                                        {n.sources[0].organization}
                                                    </span>
                                                )}
                                                <ItalianBadge href={href} locale={locale} />
                                            </div>
                                        </div>
                                        <h3 className="font-display font-semibold text-lg leading-snug">{n.title}</h3>
                                        <p className="text-sm text-secondary line-clamp-3">{n.summary}</p>
                                    </div>
                                    <div className="pt-3 border-t border-border/40 text-xs flex items-center justify-between text-primary font-medium">
                                        <span className="inline-flex items-center gap-1.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                            {isEn ? en.newsVerifiedPrefix : 'Fonte verificata:'} {n.sources[0]?.organization || (isEn ? 'Official' : 'Ufficiale')}
                                        </span>
                                        <span>↗</span>
                                    </div>
                                </Card>
                            </LocalizedLink>
                        )
                    })}
                </div>
                <p className="text-sm text-muted">
                    {isEn ? en.newsFeedBefore : 'Ogni notizia indica ente, fonte primaria e data di verifica.'}{' '}
                    <a href={isEn ? '/en/feed.xml' : '/feed.xml'} className="font-semibold text-primary hover:underline">
                        {isEn ? en.newsFeedCta : 'Segui il feed RSS delle novità'}
                    </a>
                    .
                </p>
            </section>

            <section className="space-y-6">
                <SectionHead
                    title={isEn ? en.pathsTitle : 'Percorsi'}
                    routeKey="paths"
                    linkLabel={isEn ? en.pathsLink : 'Tutti i percorsi'}
                    locale={locale}
                />
                <div className="grid sm:grid-cols-2 gap-4">
                    {homePaths.map((path) => {
                        const href = `/percorsi/${path.id}`
                        return (
                            <LocalizedLink key={path.id} href={href} locale={locale} hideItalianBadge>
                                <Card className="p-6 h-full space-y-2 hover:border-primary">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="text-xs font-medium text-primary">{path.estimatedDuration} · {path.level}</p>
                                        <ItalianBadge href={href} locale={locale} />
                                    </div>
                                    <h3 className="font-display font-semibold text-xl">{path.title}</h3>
                                    <p className="text-sm text-secondary leading-relaxed">{path.description}</p>
                                </Card>
                            </LocalizedLink>
                        )
                    })}
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-3xl font-display font-semibold">{isEn ? en.audienceTitle : 'Per chi sei'}</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(isEn ? en.audiences : IT_AUDIENCES).map((row, idx) => {
                        const Icon = AUDIENCE_ICONS[idx]
                        return (
                            <Card key={row.title} className="p-6 space-y-4">
                                <div className="flex items-center gap-2">
                                    <Icon className="w-5 h-5 text-primary" />
                                    <h3 className="font-display font-semibold text-lg">{row.title}</h3>
                                </div>
                                <ul className="space-y-2">
                                    {row.links.map((link) => (
                                        <li key={link.label}>
                                            <LocalizedLink href={link.href} locale={locale} className="text-sm text-secondary hover:text-primary inline-flex items-center gap-1">
                                                {link.label}
                                                <ArrowRight className="w-3 h-3" />
                                            </LocalizedLink>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        )
                    })}
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-3xl font-display font-semibold">{isEn ? en.areasTitle : 'Esplora per area'}</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {(isEn ? en.areas : IT_AREAS).map((area, idx) => {
                        const Icon = isEn ? EN_AREA_ICON_BY_HREF[area.href] ?? FileText : IT_AREAS[idx].icon
                        return (
                            <LocalizedLink key={area.title} href={area.href} locale={locale} hideItalianBadge>
                                <Card className="p-5 flex items-center justify-between gap-2 hover:border-primary">
                                    <span className="flex items-center gap-3">
                                        <Icon className="w-5 h-5 text-primary" />
                                        <span className="font-medium text-sm">{area.title}</span>
                                    </span>
                                    <ItalianBadge href={area.href} locale={locale} />
                                </Card>
                            </LocalizedLink>
                        )
                    })}
                </div>
            </section>

            <section>
                <LocalizedLink routeKey="schools" locale={locale} hideItalianBadge>
                    <Card className="p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-primary">
                        <div className="space-y-2 max-w-2xl">
                            <p className="text-sm font-medium text-primary">
                                {isEn ? en.schoolsKicker : 'Scuole'}
                                <ItalianBadge href="/scuole" locale={locale} />
                            </p>
                            <h2 className="text-2xl font-display font-semibold">
                                {isEn ? en.schoolsTitle : 'Lezioni pronte per la cittadinanza digitale'}
                            </h2>
                            <p className="text-secondary">
                                {isEn
                                    ? en.schoolsDesc
                                    : 'Piani da 45–60 minuti su phishing, privacy e SPID/CIE, pensati per secondaria e laboratori.'}
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary shrink-0">
                            {isEn ? en.schoolsCta : 'Apri i materiali'} <ArrowRight className="w-4 h-4" />
                        </span>
                    </Card>
                </LocalizedLink>
            </section>
        </>
    )

    return (
        <div className="space-y-20 pb-24 pt-8">
            {isEn && <EnFallbackNotice />}

            <section className="max-w-3xl mx-auto text-center space-y-6 px-2">
                <p className="text-sm font-medium text-primary">{isEn ? en.eyebrow : 'Guida civica · Italia 2026'}</p>
                <h1 className="text-5xl md:text-7xl font-display font-semibold tracking-tight leading-[1.05]">
                    {isEn ? en.headline : 'Dal dubbio alla pratica ufficiale.'}
                </h1>
                <p className="text-lg md:text-xl text-secondary leading-relaxed">
                    {isEn ? (
                        <>
                            {EN_GUIDES_COUNT} guides and {EN_TEMPLATES_COUNT} document kits in English,{' '}
                            {en.subtitleSuffix}
                        </>
                    ) : (
                        <>
                            {siteStats.guidesCount} guide, {siteStats.templatesCount} kit documentali e {siteStats.newsCount} novità
                            verificate su INPS, Agenzia delle Entrate e Ministeri. Gratuito, senza login.
                        </>
                    )}
                </p>
                <GuideSearch />
                <p className="text-sm text-muted">
                    {isEn ? en.searchHintBefore : 'La ricerca copre guide, procedure, modelli e novità.'}{' '}
                    <LocalizedLink routeKey="sitemap" locale={locale} className="font-semibold text-primary hover:underline">
                        {isEn ? en.searchHintLink : 'Sfoglia la mappa completa del sito'}
                    </LocalizedLink>
                    {isEn ? en.searchHintAfter : '.'}
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                    {starters.map((item) => (
                        <LocalizedLink
                            key={item.label}
                            href={item.href}
                            locale={locale}
                            className="px-4 py-2 rounded-full border border-border bg-surface text-sm hover:border-primary"
                        >
                            {item.label}
                        </LocalizedLink>
                    ))}
                </div>
                <p className="text-sm text-muted">
                    {isEn ? en.emergencyPrefix : 'Hai un’urgenza digitale o sei in pericolo?'}{' '}
                    <LocalizedLink routeKey="sos" locale={locale} className="font-semibold text-primary hover:underline">
                        {isEn ? en.emergencyCta : "Ho un'urgenza"}
                    </LocalizedLink>
                </p>
                {isEn && (
                    <p className="text-xs text-muted border border-border bg-surface rounded-xl px-4 py-2.5 inline-block">
                        {en.courtesyNotice}
                    </p>
                )}
            </section>

            {isEn && (
                <section className="rounded-2xl border border-primary/25 bg-primary/5 p-6 md:p-8 space-y-5">
                    <h2 className="text-2xl font-display font-semibold">{en.englishNowHeading}</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {en.englishFeaturedGuides.map((guide) => (
                            <LocalizedLink
                                key={guide.href}
                                href={guide.href}
                                locale="en"
                                className="rounded-xl border border-border bg-surface p-4 hover:border-primary transition-all flex items-center justify-between gap-2"
                            >
                                <div>
                                    <span className="text-xs font-semibold text-primary uppercase tracking-wider block">
                                        {guide.kind}
                                    </span>
                                    <span className="text-sm font-semibold text-foreground">{guide.label}</span>
                                </div>
                                <ArrowRight className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                            </LocalizedLink>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-2.5 pt-2 border-t border-primary/15">
                        {en.englishNowLinks.map((item) => (
                            <LocalizedLink
                                key={item.routeKey}
                                routeKey={item.routeKey}
                                locale="en"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-medium text-foreground hover:border-primary"
                            >
                                {item.label}
                                <ArrowRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            </LocalizedLink>
                        ))}
                    </div>
                </section>
            )}

            {/* Film completo IL POSTO VUOTO: facciata click-to-load, nessuna richiesta a YouTube prima del play */}
            <JsonLd data={filmStructuredData(SITE_URL, `${CREATOR_URL}#person`, locale)} />
            <FilmPlayer />

            {isEn ? (
                <section aria-labelledby="more-in-italian-heading" className="space-y-16 pt-8 border-t-2 border-border">
                    <div className="space-y-2 max-w-3xl">
                        <h2 id="more-in-italian-heading" className="text-3xl font-display font-semibold">
                            Deadlines, alerts and tools
                        </h2>
                    </div>
                    {decemberAndBodySections}
                </section>
            ) : (
                decemberAndBodySections
            )}

            <section className="rounded-3xl border border-border bg-surface p-8 md:p-10 space-y-4">
                <h2 className="text-2xl font-display font-semibold">
                    {isEn ? en.compassTitle : 'Una bussola, non uno sportello'}
                </h2>
                <p className="text-secondary max-w-3xl leading-relaxed">
                    {isEn
                        ? `${en.compassDescPrefix} ${siteStats.lastEditorialReview}.`
                        : `Busssola è una risorsa civica open source: traduce procedure pubbliche in passi chiari, con fonti istituzionali. Non è un sito della Pubblica Amministrazione e non sostituisce INPS, Agenzia delle Entrate o i Comuni. Aggiornato al ${siteStats.lastEditorialReview}.`}
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    {(isEn
                        ? en.compassLinks
                        : [
                            { routeKey: 'sources' as const, label: 'Fonti' },
                            { routeKey: 'editorialMethod' as const, label: 'Metodo' },
                            { routeKey: 'search' as const, label: 'Cerca nel sito' },
                            { routeKey: 'sitemap' as const, label: 'Mappa del sito' },
                            { routeKey: 'about' as const, label: "Cos'è Busssola" },
                            { routeKey: 'sos' as const, label: "Ho un'urgenza" },
                        ]
                    ).map((link) => (
                        <LocalizedLink key={link.routeKey} routeKey={link.routeKey} locale={locale} className="font-semibold text-primary hover:underline">
                            {link.label}
                        </LocalizedLink>
                    ))}
                    <a href={siteStats.githubUrl} className="font-semibold text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                        {isEn ? en.githubLabel : 'Codice su GitHub'}
                    </a>
                </div>
            </section>
        </div>
    )
}
