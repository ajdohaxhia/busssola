/**
 * Genera gli artefatti statici che non possono essere prodotti a runtime
 * con `output: "export"`:
 *
 *  - public/search-index.json     → indice di ricerca full-site (IT)
 *  - public/en/search-index.json  → indice di ricerca pagine inglesi (EN)
 *  - public/feed.xml              → feed RSS delle novità verificate (IT)
 *  - public/en/feed.xml           → feed RSS delle novità inglesi (EN)
 *  - public/_redirects            → redirect 301 dai vecchi URL numerici delle lezioni IT
 *                                   (/moduli/{id}/lezione/{n}/) ai nuovi URL parlanti, e dalle
 *                                   pagine tolte (src/data/seo/redirects.ts)
 *
 * Viene eseguito da `prebuild` e `predev` (vedi package.json) e scrive solo
 * dentro `public/`. Nessuna chiamata di rete, nessun dato personale.
 */
import fs from 'fs'
import path from 'path'
import { ALL_MODULES } from '../src/data/modules/index'
import { LIFE_HACKS } from '../src/data/life-hacks'
import { CIVIC_TEMPLATES } from '../src/data/templates'
import { CIVIC_NEWS } from '../src/data/news'
import { LEARNING_PATHS } from '../src/data/paths'
import { TEACHER_PLANS } from '../src/data/education'
import { SOS_CASES_EN } from '../src/data/en/sos-cases'
import { EN_TRUST_PAGES } from '../src/data/en/pages/trust'
import { EN_AI_PAGE, EN_CHECKLISTS_PAGE, EN_CREATOR_PAGE, EN_FAQ_PAGE, EN_GLOSSARY_PAGE, EN_SITEMAP_PAGE, EN_SOURCES_PAGE } from '../src/data/en/pages/reference'
import { EN_ELECTRICITY_CALCULATOR, EN_TOOLS_HUB } from '../src/data/en/pages/tools'
import { EN_LEARNING_PATHS, EN_PARENTS_GUIDE, EN_PATHS_HUB, EN_SCHOOLS_HUB, EN_TEACHER_PLANS } from '../src/data/en/pages/pathsAndSchools'
import { EN_COMPARISONS_HUB, EN_SCAMS_COMPARISON, EN_SPID_CIE_WALLET } from '../src/data/en/pages/comparisons'
import { getEnglishModuleTranslation } from '../src/data/en/modules'
import { getEnglishTemplateTranslation } from '../src/data/en/templates'
import { getPublishedEnglishTips } from '../src/data/en/tips'
import { getPublishedEnglishNews } from '../src/data/en/news'
import { CATEGORY_LABELS, getCategoryLabel } from '../src/lib/categories'
import { SITE_URL } from '../src/lib/seo-core'
import { legacyLessonPath, lessonPath } from '../src/lib/lessonPath'
import { RETIRED_PAGE_REDIRECTS } from '../src/data/seo/redirects'
import {
    getPublishedEnModuleIds,
    getPublishedEnTemplateSlugs,
    LEARNING_PATH_EN_SLUGS,
    LESSON_ROUTES,
    MODULE_EN_SLUGS,
    STATIC_ROUTES,
    TEACHER_PLAN_EN_SLUGS,
    TEMPLATE_ROUTES,
} from '../src/i18n/routes'
import type { CategoryID } from '../src/types'
import type { SearchItem, SearchItemType } from '../src/types/search'

const PUBLIC_DIR = path.join(process.cwd(), 'public')
const PUBLIC_EN_DIR = path.join(PUBLIC_DIR, 'en')
const SEARCH_INDEX_PATH = path.join(PUBLIC_DIR, 'search-index.json')
const EN_SEARCH_INDEX_PATH = path.join(PUBLIC_EN_DIR, 'search-index.json')
const FEED_PATH = path.join(PUBLIC_DIR, 'feed.xml')
const EN_FEED_PATH = path.join(PUBLIC_EN_DIR, 'feed.xml')
const REDIRECTS_PATH = path.join(PUBLIC_DIR, '_redirects')

const TYPE_ORDER: Record<SearchItemType, number> = {
    guida: 0,
    lezione: 1,
    modello: 2,
    trucco: 3,
    strumento: 4,
    percorso: 5,
    novita: 6,
    sezione: 7,
}

const TOOLS: SearchItem[] = [
    {
        title: 'Trova le tue agevolazioni e bonus',
        summary:
            'Questionario guidato per capire quali bonus e agevolazioni pubbliche possono interessarti, con requisiti, fonte ufficiale e procedura di richiesta.',
        url: '/tool/trova-bonus/',
        type: 'strumento',
        category: 'Bonus e ISEE',
        meta: 'Orientamento',
        keywords: 'bonus agevolazioni isee assegno unico bonus sociale trova bonus',
    },
    {
        title: 'Calcolo stipendio netto da RAL',
        summary:
            'Simulatore da lordo a netto con contributi INPS, IRPEF a scaglioni, detrazioni e numero di mensilità. Mostra formula, ipotesi ed esclusioni.',
        url: '/tool/calcolo-stipendio-netto/',
        type: 'strumento',
        category: 'Lavoro',
        meta: 'Calcolatore',
        keywords: 'stipendio netto ral lordo netto busta paga irpef contributi mensilità',
    },
    {
        title: 'Calcolo tredicesima netta e gratifica natalizia',
        summary:
            'Calcola la tredicesima netta in busta paga da retribuzione lorda o RAL. Calcolo ratei mesi lavorati, contributi IVS, IRPEF senza detrazioni e Bonus Natale.',
        url: '/tool/calcolo-tredicesima/',
        type: 'strumento',
        category: 'Lavoro',
        meta: 'Calcolatore',
        keywords: 'tredicesima netta calcolo tredicesima gratifica natalizia busta paga dicembre ratei mesi bonus natale',
    },
    {
        title: 'Trova la procedura ufficiale',
        summary:
            'Motore di ricerca per intenti: descrivi il problema e ottieni la procedura corrispondente, i documenti, il primo passo e i link ufficiali.',
        url: '/tool/trova-procedura/',
        type: 'strumento',
        category: 'Documenti',
        meta: 'Ricerca guidata',
        keywords: 'procedura documenti sportello comune inps permesso soggiorno spid residenza',
    },
    {
        title: 'Calcolo consumo elettrico degli elettrodomestici',
        summary:
            'Stima il costo in bolletta di condizionatore, forno, lavatrice e altri elettrodomestici a partire da potenza, ore di utilizzo e prezzo del kWh.',
        url: '/tool/calcolo-consumo-elettrico/',
        type: 'strumento',
        category: 'Casa',
        meta: 'Calcolatore',
        keywords: 'consumo elettrico bolletta luce kwh condizionatore costo energia',
    },
    {
        title: 'Scadenzario civico e fiscale',
        summary:
            'Calendario delle scadenze verificate per cittadini e contribuenti: F24, IMU, ISEE, dichiarazione dei redditi e adempimenti INPS.',
        url: '/scadenze/',
        type: 'strumento',
        category: 'Scadenze',
        meta: 'Calendario',
        keywords: 'scadenze fiscali f24 imu isee 730 calendario adempimenti',
    },
    {
        title: 'Scadenze 2027: calendario fiscale, ISEE e adempimenti',
        summary:
            'Tutte le scadenze civiche e fiscali del 2027: rinnovo ISEE, esenzione Canone RAI, iscrizioni scolastiche, Rottamazione-quater e Certificazione Unica.',
        url: '/scadenze/2027/',
        type: 'guida',
        category: 'Scadenze',
        meta: 'Calendario 2027',
        keywords: 'scadenze 2027 isee canone rai rottamazione quater cu',
    },
]

const HUB_PAGES: SearchItem[] = [
    {
        title: 'Catalogo completo delle guide',
        summary: 'Tutte le guide pratiche e le procedure passo passo, con fonti ufficiali e verifiche.',
        url: '/moduli/',
        type: 'sezione',
        keywords: 'guide catalogo procedure',
    },
    {
        title: 'Guide civiche e tributarie operative',
        summary: 'Guide approfondite su Modello F24, acconti imposte e rateizzazione cartelle esattoriali AdER.',
        url: '/guide/',
        type: 'sezione',
        keywords: 'guide operative f24 rateizzazione cartelle',
    },
    {
        title: 'Rateizzazione cartelle esattoriali AdER (84 e 96 rate)',
        summary: 'Come chiedere online la dilazione ordinaria fino a 84 rate senza ISEE fino a 120.000€, piano straordinario 120 rate e regole di decadenza.',
        url: '/guide/rateizzazione-cartelle/',
        type: 'guida',
        category: 'Soldi e Fisco',
        meta: 'Guida operativa',
        keywords: 'rateizzazione cartelle esattoriali ader rateizza adesso 84 rate 96 rate',
    },
    {
        title: 'Modello F24 acconti imposte: codici tributo e ravvedimento',
        summary: 'Guida pratica alla compilazione del Modello F24 per il secondo acconto IRPEF (4034), forfettari (1791) e cedolare secca (1841).',
        url: '/guide/f24-acconti/',
        type: 'guida',
        category: 'Soldi e Fisco',
        meta: 'Guida operativa',
        keywords: 'f24 secondo acconto 4034 1791 1841 ravvedimento operoso',
    },
    {
        title: 'Guida completa ai Bonus 2027',
        summary: 'Requisiti ISEE, importi e canali ufficiali per Assegno Unico, Carta Dedicata a Te, Bonus Asilo Nido, ristrutturazioni e bonus sociali.',
        url: '/bonus-2027/',
        type: 'guida',
        category: 'Bonus e ISEE',
        meta: 'Speciale 2027',
        keywords: 'bonus 2027 assegno unico carta dedicata a te bonus sociali nido',
    },
    {
        title: 'ISEE 2027 e rinnovo DSU: documenti necessari e BTP',
        summary: 'Documenti patrimoniali e reddituali 2025 per la DSU 2027, ISEE precompilato INPS, esclusione BTP fino a 50.000€ e scadenza Assegno Unico.',
        url: '/isee-2027/',
        type: 'guida',
        category: 'Bonus e ISEE',
        meta: 'Speciale 2027',
        keywords: 'isee 2027 dsu giacenza media 2025 btp esclusione precompilato',
    },
    {
        title: 'Guida Pensioni 2027: requisiti di uscita e rivalutazione',
        summary: 'Vecchiaia, anticipata ordinaria, Quota 103, Opzione Donna, APE Sociale e regole sulla perequazione all’inflazione.',
        url: '/pensioni-2027/',
        type: 'guida',
        category: 'Lavoro e Pensioni',
        meta: 'Speciale 2027',
        keywords: 'pensioni 2027 vecchiaia anticipata quota 103 ape sociale perequazione',
    },
    {
        title: 'Tutti gli strumenti e i calcolatori',
        summary: 'Simulatori gratuiti, questionari guidati e calcolatori civici.',
        url: '/tool/',
        type: 'sezione',
        keywords: 'strumenti calcolatori simulatori',
    },
    {
        title: 'Novità verificate',
        summary: 'Cosa è cambiato nelle procedure pubbliche, con fonti istituzionali e data di verifica.',
        url: '/novita/',
        type: 'sezione',
        keywords: 'novità notizie aggiornamenti',
    },
    {
        title: 'Confronti e guide decisionali',
        summary: 'Tabelle comparative per scegliere tra alternative: SPID, CIE, IT-Wallet e non solo.',
        url: '/confronti/',
        type: 'sezione',
        keywords: 'confronti differenze scelta',
    },
    {
        title: 'Modelli e kit documentali',
        summary: 'Pacchetti stampabili con documenti, passi e controlli finali per le pratiche più comuni.',
        url: '/modelli/',
        type: 'sezione',
        keywords: 'modelli kit documenti stampabili',
    },
    {
        title: 'Trucchi civici',
        summary: 'Scorciatoie legali e consigli pratici per risparmiare tempo ed errori.',
        url: '/tips/',
        type: 'sezione',
        keywords: 'trucchi consigli life hacks',
    },
    {
        title: 'Percorsi guidati',
        summary: 'Sequenze ordinate di guide per situazioni specifiche: primo accesso ai servizi, sicurezza, lavoro.',
        url: '/percorsi/',
        type: 'sezione',
        keywords: 'percorsi itinerari guidati',
    },
    {
        title: 'Intelligenza artificiale: guida critica',
        summary: 'Confronto tra assistenti AI, privacy, fact-checking e uso consapevole.',
        url: '/ai/',
        type: 'sezione',
        keywords: 'intelligenza artificiale chatgpt gemini claude ai privacy',
    },
    {
        title: 'Centro SOS: cosa fare subito',
        summary: 'Protocolli per account violati, truffe, ricatti e urgenze digitali. In pericolo fisico chiama il 112.',
        url: '/sos/',
        type: 'sezione',
        keywords: 'sos emergenza account rubato truffa ricatto',
    },
    {
        title: 'Glossario civico',
        summary: 'Termini burocratici e digitali spiegati in modo semplice.',
        url: '/glossario/',
        type: 'sezione',
        keywords: 'glossario dizionario termini',
    },
    {
        title: 'Domande frequenti',
        summary: 'Risposte rapide sui dubbi più comuni su Busssola e sulle procedure.',
        url: '/faq/',
        type: 'sezione',
        keywords: 'faq domande frequenti',
    },
    {
        title: 'Mappa del sito',
        summary: 'Indice completo di tutte le pagine pubblicate, organizzato per tipo e categoria.',
        url: '/mappa-del-sito/',
        type: 'sezione',
        keywords: 'mappa sito indice archivio tutte le pagine',
    },
]

function withSlash(url: string) {
    if (url.endsWith('/')) return url
    return `${url}/`
}

function truncate(value: string, max = 220) {
    const clean = value.replace(/\s+/g, ' ').trim()
    if (clean.length <= max) return clean
    return `${clean.slice(0, max - 1).trimEnd()}…`
}

function stripModulePrefix(title: string) {
    return title.replace(/Modulo \d+[b]?:\s*/i, '').trim()
}

function categoryLabel(category?: CategoryID | string) {
    if (!category) return undefined
    return CATEGORY_LABELS[category as CategoryID] ?? category
}

function buildSearchItems(): SearchItem[] {
    const items: SearchItem[] = []

    for (const module of ALL_MODULES) {
        const title = stripModulePrefix(module.title)
        items.push({
            title,
            summary: truncate(module.description),
            url: withSlash(`/moduli/${module.id}/`),
            type: 'guida',
            category: categoryLabel(module.category),
            meta: `${module.lessons.length} guide`,
            keywords: [module.subtitle, module.mainEntity, ...(module.tags ?? [])].filter(Boolean).join(' '),
        })

        module.lessons.forEach((lesson) => {
            items.push({
                title: lesson.title,
                summary: truncate(lesson.summary),
                url: lessonPath(module.id, lesson),
                type: 'lezione',
                category: categoryLabel(module.category),
                meta: title,
                keywords: [lesson.mainEntity, ...(lesson.tags ?? [])].filter(Boolean).join(' '),
            })
        })
    }

    for (const hack of LIFE_HACKS) {
        items.push({
            title: hack.title,
            summary: truncate(hack.summary),
            url: withSlash(`/tips/${hack.slug}/`),
            type: 'trucco',
            category: categoryLabel(hack.category),
            meta: hack.time,
            keywords: [hack.benefit, ...(hack.badges ?? [])].filter(Boolean).join(' '),
        })
    }

    for (const template of CIVIC_TEMPLATES) {
        items.push({
            title: template.title,
            summary: truncate(template.summary),
            url: withSlash(`/modelli/${template.slug}/`),
            type: 'modello',
            category: categoryLabel(template.category),
            meta: template.officialEntity,
            keywords: [template.shortTitle, template.officialEntity].filter(Boolean).join(' '),
        })
    }

    for (const item of CIVIC_NEWS) {
        items.push({
            title: item.title,
            summary: truncate(item.summary),
            url: withSlash(`/novita/${item.slug}/`),
            type: 'novita',
            meta: item.date,
            keywords: [item.whoIsAffected, ...(item.whatChanged ?? [])].join(' '),
        })
    }

    for (const learningPath of LEARNING_PATHS) {
        items.push({
            title: learningPath.title,
            summary: truncate(learningPath.description),
            url: withSlash(`/percorsi/${learningPath.id}/`),
            type: 'percorso',
            meta: learningPath.audience,
            keywords: [learningPath.audience, learningPath.type, learningPath.level].filter(Boolean).join(' '),
        })
    }

    items.push(...TOOLS, ...HUB_PAGES)

    const seen = new Set<string>()
    return items
        .filter((item) => {
            if (seen.has(item.url)) return false
            seen.add(item.url)
            return true
        })
        .sort((a, b) => {
            const byType = TYPE_ORDER[a.type] - TYPE_ORDER[b.type]
            if (byType !== 0) return byType
            return a.title.localeCompare(b.title, 'it')
        })
}

function buildEnglishSearchItems(): SearchItem[] {
    const items: SearchItem[] = [
        {
            title: 'Busssola English Homepage',
            summary:
                'Free civic guide to Italian bureaucracy, documents, public services and digital safety in plain British English.',
            url: STATIC_ROUTES.home.en,
            type: 'sezione',
            category: 'Overview',
            keywords: 'home english italy bureaucracy spid cie isee naspi 112 1522',
        },
        {
            title: 'Guides Catalogue (Italy in English)',
            summary:
                'Translated step-by-step civic guides to Italian public services, documents and procedures with verified official links.',
            url: STATIC_ROUTES.guides.en,
            type: 'sezione',
            category: 'Guides',
            keywords: 'guides catalogue english spid cie anpr pagopa documents identity cambio residenza tax code codice fiscale id card health card residence permit',
        },
        {
            title: 'Document Preparation Kits (Templates in English)',
            summary:
                'Preparation checklists and document kits in English for SPID, CIE, passport, change of residence, pagoPA, PEC, FSE health record, Permesso di soggiorno and citizenship.',
            url: STATIC_ROUTES.templates.en,
            type: 'modello',
            category: 'Templates',
            keywords: 'templates document kits checklists spid cie passaporto passport cambio residenza registered residence pagopa pec fse health card permesso di soggiorno residence permit cittadinanza citizenship',
        },
        {
            title: EN_COMPARISONS_HUB.title,
            summary: truncate(EN_COMPARISONS_HUB.description),
            url: STATIC_ROUTES.comparisons.en,
            type: 'sezione',
            category: 'Comparisons',
            keywords: 'comparisons decision tables spid vs cie vs it-wallet scams phishing smishing vishing quishing',
        },
        {
            title: EN_SPID_CIE_WALLET.title,
            summary: truncate(EN_SPID_CIE_WALLET.seoDescription),
            url: STATIC_ROUTES.comparisonSpidCieWallet.en,
            type: 'guida',
            category: 'Comparisons',
            meta: 'AgID / CIE / App IO',
            keywords: 'spid vs cie vs it-wallet comparison costs security levels nfc cieid carta identita id card digital identity identita digitale',
        },
        {
            title: EN_SCAMS_COMPARISON.title,
            summary: truncate(EN_SCAMS_COMPARISON.seoDescription),
            url: STATIC_ROUTES.comparisonScams.en,
            type: 'guida',
            category: 'Comparisons',
            meta: 'Polizia Postale / CERT-AgID',
            keywords: 'scams phishing smishing vishing quishing clickfix mirax cie infocamere pec truffe come riconoscerle spoofing',
        },
        {
            title: 'SOS Centre: 112, 1522 & digital emergency protocols',
            summary:
                'Call 112 in immediate danger in Italy. Free 24/7 anti-violence helpline 1522 (with English) and step-by-step protocols for scams, hijacked accounts, SIM swap and stalking.',
            url: STATIC_ROUTES.sos.en,
            type: 'sezione',
            category: 'Emergency',
            keywords: 'sos 112 1522 114 police cybercrime emergency scam hijacked spid cie',
        },
        {
            title: EN_TRUST_PAGES.about.title,
            summary: truncate(EN_TRUST_PAGES.about.subtitle),
            url: STATIC_ROUTES.about.en,
            type: 'sezione',
            category: 'Project',
            keywords: 'about busssola adelajdo haxhiaj independent civic project',
        },
        {
            title: EN_TRUST_PAGES.contact.title,
            summary: truncate(EN_TRUST_PAGES.contact.subtitle),
            url: STATIC_ROUTES.contact.en,
            type: 'sezione',
            category: 'Support',
            keywords: 'contact email schools privacy translation feedback',
        },
        {
            title: EN_TRUST_PAGES.editorialMethod.title,
            summary: truncate(EN_TRUST_PAGES.editorialMethod.subtitle),
            url: STATIC_ROUTES.editorialMethod.en,
            type: 'sezione',
            category: 'Project',
            keywords: 'editorial method verified sources plain english courtesy translation',
        },
        {
            title: EN_TRUST_PAGES.privacy.title,
            summary: truncate(EN_TRUST_PAGES.privacy.subtitle),
            url: STATIC_ROUTES.privacy.en,
            type: 'sezione',
            category: 'Support',
            keywords: 'privacy policy localstorage cookies no tracking cloudflare',
        },
        {
            title: EN_TRUST_PAGES.terms.title,
            summary: truncate(EN_TRUST_PAGES.terms.subtitle),
            url: STATIC_ROUTES.terms.en,
            type: 'sezione',
            category: 'Support',
            keywords: 'terms of use disclaimers official sources prevail',
        },
        {
            title: EN_TRUST_PAGES.accessibility.title,
            summary: truncate(EN_TRUST_PAGES.accessibility.subtitle),
            url: STATIC_ROUTES.accessibility.en,
            type: 'sezione',
            category: 'Support',
            keywords: 'accessibility wcag 2.2 aa dark mode keyboard navigation',
        },
        {
            title: EN_TRUST_PAGES.help.title,
            summary: truncate(EN_TRUST_PAGES.help.subtitle),
            url: STATIC_ROUTES.help.en,
            type: 'sezione',
            category: 'Support',
            keywords: 'help centre support faq aiuto centro aiuto local storage offline schools sos',
        },
        {
            title: EN_TRUST_PAGES.transparency.title,
            summary: truncate(EN_TRUST_PAGES.transparency.subtitle),
            url: STATIC_ROUTES.transparency.en,
            type: 'sezione',
            category: 'Project',
            keywords: 'transparency trasparenza independent funding no ads vendor lock-in open source',
        },
        {
            title: EN_GLOSSARY_PAGE.title,
            summary: truncate(EN_GLOSSARY_PAGE.description),
            url: STATIC_ROUTES.glossary.en,
            type: 'sezione',
            category: 'Support',
            keywords: 'glossary glossario spid cie isee naspi pec anpr dsu tari imu pod pdr italian bureaucracy terms',
        },
        {
            title: EN_FAQ_PAGE.title,
            summary: truncate(EN_FAQ_PAGE.description),
            url: STATIC_ROUTES.faq.en,
            type: 'sezione',
            category: 'Support',
            keywords: 'faq domande frequenti free printable busssola privacy',
        },
        {
            title: EN_SOURCES_PAGE.title,
            summary: truncate(EN_SOURCES_PAGE.description),
            url: STATIC_ROUTES.sources.en,
            type: 'sezione',
            category: 'Project',
            keywords: 'official sources fonti gov.it inps agid agenzia entrate polizia postale',
        },
        {
            title: EN_CHECKLISTS_PAGE.title,
            summary: truncate(EN_CHECKLISTS_PAGE.description),
            url: STATIC_ROUTES.checklists.en,
            type: 'sezione',
            category: 'Support',
            keywords: 'checklists operational lists copy print documents safety',
        },
        {
            title: EN_AI_PAGE.title,
            summary: truncate(EN_AI_PAGE.description),
            url: STATIC_ROUTES.ai.en,
            type: 'guida',
            category: 'Digital',
            keywords: 'ai artificial intelligence chatgpt gemini claude copilot ollama privacy prompt study cv',
        },
        {
            title: EN_CREATOR_PAGE.name,
            summary: truncate(EN_CREATOR_PAGE.intro),
            url: STATIC_ROUTES.creator.en,
            type: 'sezione',
            category: 'Project',
            keywords: 'adelajdo haxhiaj creator busssola',
        },
        {
            title: EN_SITEMAP_PAGE.title,
            summary: truncate(EN_SITEMAP_PAGE.seoDescription),
            url: STATIC_ROUTES.sitemap.en,
            type: 'sezione',
            category: 'Overview',
            keywords: 'sitemap mappa del sito index all english guides',
        },
        {
            title: EN_TOOLS_HUB.title,
            summary: truncate(EN_TOOLS_HUB.seoDescription),
            url: STATIC_ROUTES.tools.en,
            type: 'sezione',
            category: 'Tools',
            keywords: 'calculators tools kwh electricity simulator strumeniti calcolatori',
        },
        {
            title: EN_ELECTRICITY_CALCULATOR.title,
            summary: truncate(EN_ELECTRICITY_CALCULATOR.seoDescription),
            url: STATIC_ROUTES.toolElectricity.en,
            type: 'guida',
            category: 'Tools',
            keywords: 'electricity cost kwh calculator consumo elettrico arera enea bolletta',
        },
        {
            title: EN_PATHS_HUB.seoTitle,
            summary: truncate(EN_PATHS_HUB.description),
            url: STATIC_ROUTES.paths.en,
            type: 'sezione',
            category: 'Pathways',
            keywords: 'guided pathways percorsi guidati step by step italy',
        },
        {
            title: EN_SCHOOLS_HUB.seoTitle,
            summary: truncate(EN_SCHOOLS_HUB.seoDescription),
            url: STATIC_ROUTES.schools.en,
            type: 'sezione',
            category: 'Schools',
            keywords: 'schools teachers scuole educazione civica lesson plans cyberbullying parents',
        },
        {
            title: EN_PARENTS_GUIDE.title,
            summary: truncate(EN_PARENTS_GUIDE.seoDescription),
            url: STATIC_ROUTES.schoolsParents.en,
            type: 'guida',
            category: 'Schools',
            keywords: 'parent guide figli smartphone parental control cyberbullying 114 112 genitori scuole',
        },
        {
            title: 'Life Hacks Catalogue (Italy in English)',
            summary:
                'Short practical Italian life hacks in plain English: documents, security, money, home, mobility and emergencies, each with verified official sources.',
            url: STATIC_ROUTES.tips.en,
            type: 'sezione',
            category: 'Life hacks',
            keywords: 'life hacks trucchi tips catalogue english documents security money home mobility emergencies',
        },
        {
            title: 'Verified news and updates',
            summary: 'What has changed in Italian public procedures, with official sources and verification dates.',
            url: STATIC_ROUTES.news.en,
            type: 'sezione',
            category: 'News',
            keywords: 'news updates alerts scams deadlines novità notizie aggiornamenti',
        },
    ]

    for (const item of getPublishedEnglishNews()) {
        items.push({
            title: item.title,
            summary: truncate(item.summary),
            url: `${STATIC_ROUTES.news.en}${item.slug}/`,
            type: 'novita',
            meta: item.date,
            keywords: [item.whoIsAffected, ...item.whatChanged].join(' '),
        })
    }

    for (const tip of getPublishedEnglishTips()) {
        items.push({
            title: tip.title,
            summary: truncate(tip.summary),
            url: `${STATIC_ROUTES.tips.en}${tip.slug}/`,
            type: 'trucco',
            category: getCategoryLabel(tip.category, 'en'),
            keywords: [tip.title, tip.summary, tip.benefit, 'life hacks', 'trucchi', ...(tip.badges as string[])].join(' '),
        })
    }

    for (const lp of LEARNING_PATHS) {
        const enLp = EN_LEARNING_PATHS[lp.id]
        const cfg = LEARNING_PATH_EN_SLUGS[lp.id]
        if (!enLp || !cfg?.publishedEn) continue
        items.push({
            title: enLp.title,
            summary: truncate(enLp.description),
            url: `${STATIC_ROUTES.paths.en}${cfg.slug}/`,
            type: 'percorso',
            category: 'Pathways',
            meta: enLp.audience,
            keywords: [lp.title, lp.description, enLp.audience, enLp.typeLabel, enLp.level].join(' '),
        })
    }

    for (const plan of TEACHER_PLANS) {
        const enPlan = EN_TEACHER_PLANS[plan.slug]
        const cfg = TEACHER_PLAN_EN_SLUGS[plan.slug]
        if (!enPlan || !cfg?.publishedEn) continue
        items.push({
            title: `${enPlan.title} (Lesson Plan)`,
            summary: truncate(enPlan.summary),
            url: `${STATIC_ROUTES.schools.en}lesson-plans/${cfg.slug}/`,
            type: 'guida',
            category: 'Schools',
            meta: enPlan.target,
            keywords: [plan.title, plan.slug, 'lesson plan', 'piano di lezione', 'scuole', enPlan.type, enPlan.target].join(' '),
        })
    }

    for (const moduleId of getPublishedEnModuleIds()) {
        const baseModule = ALL_MODULES.find((m) => m.id === moduleId)
        const enModule = getEnglishModuleTranslation(moduleId)
        const cfg = MODULE_EN_SLUGS[moduleId]
        if (!baseModule || !enModule || !cfg?.publishedEn) continue

        items.push({
            title: enModule.title,
            summary: truncate(enModule.description),
            url: `/en/guides/${cfg.slug}/`,
            type: 'guida',
            category: 'Guides',
            meta: enModule.mainEntity ?? baseModule.mainEntity,
            keywords: [
                stripModulePrefix(baseModule.title),
                baseModule.description,
                enModule.mainEntity,
                ...(baseModule.tags ?? []),
                'spid cie anpr pagopa it-wallet codice fiscale tax code tessera sanitaria health card id card carta d identita cambio residenza registered residence permesso di soggiorno residence permit passaporto passport pec cittadinanza citizenship',
            ]
                .filter(Boolean)
                .join(' '),
        })

        for (const baseLesson of baseModule.lessons) {
            const lessonRoute = LESSON_ROUTES[`${moduleId}/${baseLesson.id}`]
            const enLesson = enModule.lessons[baseLesson.id]
            if (!lessonRoute?.publishedEn || !enLesson) continue

            items.push({
                title: enLesson.title,
                summary: truncate(enLesson.summary),
                url: lessonRoute.enPath,
                type: 'lezione',
                category: enModule.title,
                meta: enModule.title,
                keywords: [
                    baseLesson.title,
                    baseLesson.summary,
                    baseLesson.mainEntity,
                    enLesson.mainEntity,
                    enLesson.newcomersNote,
                    ...(enLesson.whatToPrepare ?? []),
                    ...(enLesson.prerequisites ?? []),
                    ...(baseLesson.tags ?? []),
                    ...(baseLesson.id === 'anpr-residenza' || baseLesson.id === 'cambio-residenza-online' || baseLesson.id === 'cambio-residenza-procedura' || baseLesson.id === 'residenza-stranieri'
                        ? ['cambio residenza', 'cambio di residenza', 'registered residence', 'change of address', 'residenza', 'permesso di soggiorno', 'residence permit', 'dati catastali']
                        : []),
                    ...(baseLesson.id === 'spid-recovery' || baseLesson.id === 'spid-recupero-credenziali'
                        ? ['spid', 'codice fiscale', 'tax code', 'identity provider', 'digital identity']
                        : []),
                    ...(baseLesson.id === 'cie-richiesta-rinnovo'
                        ? ['cie', 'carta identita', 'carta d identita', 'id card', 'identity card', 'electronic id card', 'codice fiscale', 'tax code', 'tessera sanitaria', 'health card']
                        : []),
                    ...(baseLesson.id === 'codice-fiscale-richiesta' || baseLesson.id === 'codice-fiscale-stranieri' || baseLesson.id === 'codice-fiscale-stranieri-immigrazione'
                        ? ['codice fiscale', 'tax code', 'fiscal code', 'modello aa4/8', 'agenzia delle entrate', 'tessera sanitaria', 'health card']
                        : []),
                    ...(baseLesson.id === 'tessera-sanitaria-europea' || baseLesson.id === 'tessera-sanitaria-ssn'
                        ? ['tessera sanitaria', 'health card', 'health insurance card', 'team', 'ehic', 'ssn', 'medico di base', 'asl', 'permesso di soggiorno', 'residence permit']
                        : []),
                    ...(baseLesson.id === 'permesso-soggiorno-base' || baseLesson.id === 'kit-postale-guida' || baseLesson.id === 'permesso-ue-lungo-periodo' || baseLesson.id === 'conversione-permesso'
                        ? ['permesso di soggiorno', 'residence permit', 'stay permit', 'kit postale', 'questura', 'sportello amico', 'decreto flussi']
                        : []),
                    ...(baseLesson.id === 'cittadinanza-base' || baseLesson.id === 'titoli-soggiorno-sito-interno'
                        ? ['cittadinanza', 'italian citizenship', 'permesso di soggiorno', 'residence permit', 'b1', 'titoli di soggiorno']
                        : []),
                    ...(baseLesson.id === 'pec-guida-pratica' || baseLesson.id === 'firma-digitale-guida'
                        ? ['pec', 'certified email', 'posta elettronica certificata', 'inad', 'firma digitale', 'digital signature', 'cades', 'pades']
                        : []),
                    ...(baseLesson.id === 'pagopa-payment'
                        ? ['pagopa', 'avviso', 'iuv', 'codice fiscale', 'tax code', 'fine', 'bill payment']
                        : []),
                    ...(moduleId === 'modulo-13-casa-residenza'
                        ? [
                              'tenancy contract',
                              'rental contract',
                              'contratto di affitto',
                              'locazione',
                              'cedolare secca',
                              'voltura',
                              'subentro',
                              'utility transfer',
                              'security deposit',
                              'deposito cauzionale',
                              'cauzione',
                              'tari',
                              'waste tax',
                              'isee',
                              'imu',
                              'visura catastale',
                              'condominio',
                              'sfratto',
                              'eviction',
                              'bonus sociali',
                              'via fittizia',
                          ]
                        : []),
                    ...(moduleId === 'modulo-20-sanita-territoriale'
                        ? [
                              'medico di base',
                              'medico di medicina generale',
                              'mmg',
                              'family doctor',
                              'gp',
                              'pediatra',
                              'paediatrician',
                              'fascicolo sanitario elettronico',
                              'fse',
                              'electronic health record',
                              'ricetta elettronica',
                              'nre',
                              'e-prescription',
                              'esenzione ticket',
                              'cup',
                              'guardia medica',
                              '116117',
                              'consultorio familiare',
                              'cps',
                              'csm',
                              'mental health',
                              'tessera sanitaria',
                              'health card',
                              'flu vaccination',
                              'vaccinazione',
                          ]
                        : []),
                    ...(moduleId === 'modulo-10-lavoro-disoccupazione' || moduleId === 'modulo-12-lavoro-diritti' || moduleId === 'busta-paga'
                        ? [
                              'naspi',
                              'naspi-com',
                              'unemployment benefit',
                              'dimissioni telematiche',
                              'online resignation',
                              'busta paga',
                              'cedolino',
                              'payslip',
                              'ral',
                              'irpef',
                              'ccnl',
                              'collective agreement',
                              'cnel',
                              'lavoro nero',
                              'undeclared work',
                              'maternity leave',
                              'paternity leave',
                              'congedo maternita',
                              'patto di servizio',
                              'employment contract',
                              'contratto di lavoro',
                              'somma non imponibile',
                          ]
                        : []),
                    ...(moduleId === 'modulo-03-truffe-phishing' ||
                    moduleId === 'modulo-03b-truffe-phishing' ||
                    moduleId === 'phishing-bancario' ||
                    moduleId === 'modulo-14-soldi-banche-truffe'
                        ? [
                              'phishing',
                              'smishing',
                              'vishing',
                              'quishing',
                              'truffa',
                              'truffe',
                              'scam',
                              'scams',
                              'fake courier',
                              'finto corriere',
                              'bonifico truffa',
                              'recall',
                              'richiamo bonifico',
                              'finta chiamata banca',
                              'spoofing',
                              'paypal',
                              'marketplace',
                              'vinted',
                              'ebay',
                              'subito',
                              'consob',
                              'trading',
                              'polizia postale',
                              'cert-agid',
                              'certfin',
                              'clickfix',
                              'mirax',
                              'apk',
                          ]
                        : []),
                    ...(moduleId === 'modulo-23-bonus-isee'
                        ? [
                              'isee',
                              'dsu',
                              'dsu precompilata',
                              'isee universitario',
                              'isee corrente',
                              'assegno unico',
                              'auu',
                              'child allowance',
                              'bonus sociali',
                              'social utility bonuses',
                              'family income indicator',
                              'inps',
                          ]
                        : []),
                    ...(moduleId === 'modulo-25-fisco-cittadini'
                        ? [
                              'modello 730',
                              '730 precompilato',
                              'tax return',
                              'redditi pf',
                              'certificazione unica',
                              'cu',
                              'cassetto fiscale',
                              'tax drawer',
                              'tax refund',
                              'rimborsi',
                              'canone rai',
                              'canone tv',
                              'tv licence exemption',
                              'ravvedimento operoso',
                              'controlli bancari',
                              'tax audit',
                              'agenzia delle entrate',
                          ]
                        : []),
                    ...(moduleId === 'modulo-27-pensioni-previdenza'
                        ? [
                              'pensione',
                              'pension',
                              'old age pension',
                              'early retirement',
                              'pensione vecchiaia',
                              'pensione anticipata',
                              'ape sociale',
                              'estratto contributivo',
                              'contribution record',
                              'ricostituzione',
                              'pension recalculation',
                              'riscatto laurea',
                              'degree buyback',
                              'fascicolo previdenziale',
                              'cedolino pensione',
                              'tredicesima',
                              'notifiche send',
                              'inps',
                          ]
                        : []),
                    ...(moduleId === 'modulo-28-cartelle-riscossione'
                        ? [
                              'cartelle',
                              'cartella esattoriale',
                              'tax bill',
                              'tax collection',
                              'ader',
                              'equiclick',
                              'sgravio',
                              'autotutela',
                              'rottamazione quinquies',
                              'rottamazione quater',
                              'definizione agevolata',
                              'pagopa',
                          ]
                        : []),
                    ...(moduleId === 'modulo-29-partita-iva-forfettario'
                        ? [
                              'partita iva',
                              'vat number',
                              'aa9/12',
                              'comunica',
                              'comunicazione unica',
                              'regime forfetario',
                              'forfettario',
                              'flat tax',
                              'f24',
                              'gestione separata',
                              'fatturazione elettronica',
                              'e-invoicing',
                              'rf21',
                              'sdi',
                          ]
                        : []),
                    ...(moduleId === 'modulo-30-catasto-imu-successioni'
                        ? [
                              'visura catastale',
                              'catasto',
                              'cadastre',
                              'land registry',
                              'planimetria',
                              'rendita catastale',
                              'imu',
                              'property tax',
                              'successione',
                              'inheritance declaration',
                              'voltura catastale',
                              'voltura web',
                              'foglio particella subalterno',
                          ]
                        : []),
                    ...(moduleId === 'modulo-18-consumatori'
                        ? ['consumer rights', 'garanzia legale', 'recesso', 'rimborso', 'reclamo', 'conciliazione', 'agcm', 'consumatori']
                        : []),
                    ...(moduleId === 'modulo-19-mobilita'
                        ? ['patente', 'driving licence', 'bollo auto', 'car tax', 'multa', 'traffic fine', 'pra', 'revisione', 'vehicle registration']
                        : []),
                    ...(moduleId === 'modulo-22-universita-giovani'
                        ? ['universita', 'university', 'borse di studio', 'scholarship', 'tasse universitarie', 'isee universitario', 'erasmus', 'studenti']
                        : []),
                    ...(moduleId === 'modulo-26-poste-pagamenti'
                        ? ['poste italiane', 'post office', 'libretto postale', 'conto corrente postale', 'buoni fruttiferi', 'pagopa', 'bollettino']
                        : []),
                    ...(moduleId === 'modulo-33-concorsi-pa'
                        ? ['concorso pubblico', 'public competition', 'inpa', 'bando', 'prova scritta', 'graduatoria']
                        : []),
                    ...(moduleId === 'modulo-34-aire-esteri'
                        ? ['aire', 'italiani all estero', 'italians abroad', 'voto dall estero', 'voting abroad', 'consolato']
                        : []),
                    ...(moduleId === 'modulo-35-giustizia-cittadino'
                        ? ['mediazione', 'mediation', 'patrocinio a spese dello stato', 'legal aid', 'giudice di pace', 'negoziazione assistita']
                        : []),
                    ...(moduleId === 'modulo-37-impresa-camerale'
                        ? ['visura camerale', 'registro imprese', 'business register', 'camera di commercio', 'sole trader', 'suap', 'rea']
                        : []),
                    ...(moduleId === 'modulo-36-animali-affezione'
                        ? ['microchip', 'animali domestici', 'pets', 'veterinario', 'anagrafe animali', 'pet passport']
                        : []),
                    ...(moduleId === 'modulo-21-anziani-caregiver'
                        ? ['anziani', 'caregiver', 'badante', 'amministratore di sostegno', 'assistenza domiciliare']
                        : []),
                    ...(moduleId === 'modulo-31-disabilita-legge-104' || moduleId === 'modulo-32-famiglia-avanzata'
                        ? ['disabilita', 'legge 104', 'invalidita civile', 'congedo straordinario', 'dat', 'dichiarazione anticipata di trattamento', 'separazione']
                        : []),
                ]
                    .filter(Boolean)
                    .join(' '),
            })
        }
    }

    for (const slug of getPublishedEnTemplateSlugs()) {
        const baseTpl = CIVIC_TEMPLATES.find((t) => t.slug === slug)
        const enTpl = getEnglishTemplateTranslation(slug)
        const route = TEMPLATE_ROUTES[slug]
        if (!baseTpl || !enTpl || !route?.publishedEn) continue

        items.push({
            title: enTpl.title,
            summary: truncate(enTpl.summary),
            url: route.enPath,
            type: 'modello',
            category: 'Templates',
            meta: enTpl.officialEntity,
            keywords: [
                baseTpl.title,
                baseTpl.shortTitle,
                baseTpl.summary,
                baseTpl.whenToUse,
                ...enTpl.documents,
                enTpl.courtesyOfficeNote,
                'codice fiscale tax code tessera sanitaria health card id card carta d identita cie permesso di soggiorno residence permit cambio residenza registered residence passaporto passport cittadinanza citizenship pagopa pec fse contratto affitto rental contract voltura utilities naspi-com dimissioni telematiche resignation isee dsu assegno unico auu child allowance bonus sociali social bonuses modello 730 redditi pf certificazione unica cu delega inps pensione ape sociale estratto contributivo cartelle ader partita iva aa9/12 visura catastale successione imu saldo f24',
            ]
                .filter(Boolean)
                .join(' '),
        })
    }

    for (const sosCase of SOS_CASES_EN) {
        items.push({
            title: sosCase.title,
            summary: truncate(sosCase.summary),
            url: `${STATIC_ROUTES.sos.en}#${sosCase.id}`,
            type: 'guida',
            category: 'SOS Centre',
            meta: sosCase.kind === 'physical' ? 'Call 112' : 'SOS Protocol',
            keywords: [
                ...sosCase.whoToContact,
                sosCase.whenToCall112,
                ...sosCase.first10Min.slice(0, 2),
            ].join(' '),
        })
    }

    return items.sort((a, b) => {
        const byType = TYPE_ORDER[a.type] - TYPE_ORDER[b.type]
        if (byType !== 0) return byType
        return a.title.localeCompare(b.title, 'en')
    })
}

function escapeXml(value: string) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;')
}

function toRfc822(date: string) {
    const parsed = new Date(`${date}T06:00:00Z`)
    return Number.isNaN(parsed.getTime()) ? new Date().toUTCString() : parsed.toUTCString()
}

function buildFeed() {
    const items = [...CIVIC_NEWS]
        .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
        .slice(0, 50)

    const lastBuild = items.reduce((max, item) => (item.date > max ? item.date : max), items[0]?.date ?? '2026-01-01')

    const entries = items
        .map((item) => {
            const url = `${SITE_URL}${withSlash(`/novita/${item.slug}/`)}`
            return [
                '    <item>',
                `      <title>${escapeXml(item.title)}</title>`,
                `      <link>${escapeXml(url)}</link>`,
                `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
                `      <pubDate>${toRfc822(item.date)}</pubDate>`,
                `      <category>${escapeXml('Novità civiche')}</category>`,
                `      <description>${escapeXml(item.summary)}</description>`,
                '    </item>',
            ].join('\n')
        })
        .join('\n')

    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
        '  <channel>',
        '    <title>Busssola — Novità civiche verificate</title>',
        `    <link>${SITE_URL}/novita/</link>`,
        '    <description>Cambiamenti verificati nelle procedure pubbliche italiane: scadenze, bonus, documenti e sicurezza digitale. Ogni notizia riporta la fonte ufficiale e la data di verifica.</description>',
        '    <language>it-IT</language>',
        `    <lastBuildDate>${toRfc822(lastBuild)}</lastBuildDate>`,
        `    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />`,
        entries,
        '  </channel>',
        '</rss>',
        '',
    ].join('\n')
}

function buildEnglishFeed() {
    const channelLink = STATIC_ROUTES.news.publishedEn
        ? `${SITE_URL}${STATIC_ROUTES.news.en}`
        : `${SITE_URL}${STATIC_ROUTES.home.en}`
    const items = getPublishedEnglishNews().slice(0, 50)
    const lastBuild = items[0]?.date ?? '2026-12-12'
    const entries = items.map((item) => {
        const url = `${SITE_URL}${STATIC_ROUTES.news.en}${item.slug}/`
        return [
            '    <item>',
            `      <title>${escapeXml(item.title)}</title>`,
            `      <link>${escapeXml(url)}</link>`,
            `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
            `      <pubDate>${toRfc822(item.date)}</pubDate>`,
            '      <category>Civic news</category>',
            `      <description>${escapeXml(item.summary)}</description>`,
            '    </item>',
        ].join('\n')
    })

    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
        '  <channel>',
        '    <title>Busssola — Verified Italian civic updates (English)</title>',
        `    <link>${channelLink}</link>`,
        '    <description>English updates on Italian public procedures, deadlines, benefits and digital safety.</description>',
        '    <language>en-GB</language>',
        `    <lastBuildDate>${toRfc822(lastBuild)}</lastBuildDate>`,
        `    <atom:link href="${SITE_URL}/en/feed.xml" rel="self" type="application/rss+xml" />`,
        ...entries,
        '  </channel>',
        '</rss>',
        '',
    ].join('\n')
}

/**
 * Redirect 301 dai vecchi URL numerici delle lezioni ai nuovi URL con slug,
 * poi dalle pagine tolte e dai vecchi indirizzi senza pagina.
 * Formato compatibile con Cloudflare Pages e Netlify (max 2.000 regole statiche su Pages).
 */
function buildRedirects() {
    const lines = [
        '# AUTO-GENERATO da scripts/build-site-artifacts.ts — non modificare a mano.',
        '# Vecchi URL numerici delle lezioni -> URL parlanti (301 permanente).',
    ]
    const sources = new Set<string>()
    const add = (from: string, to: string) => {
        if (sources.has(from)) throw new Error(`_redirects: sorgente duplicata ${from}`)
        sources.add(from)
        lines.push(`${from} ${to} 301`)
    }
    for (const module of ALL_MODULES) {
        module.lessons.forEach((lesson, index) => {
            const from = legacyLessonPath(module.id, index + 1)
            const to = lessonPath(module.id, lesson)
            add(from, to)
            add(from.slice(0, -1), to)
        })
    }
    lines.push('# Pagine tolte e vecchi indirizzi senza pagina (src/data/seo/redirects.ts).')
    for (const { from, to } of RETIRED_PAGE_REDIRECTS) {
        if (!from.endsWith('/') || !to.endsWith('/')) {
            throw new Error(`_redirects: usa lo slash finale in ${from} -> ${to}`)
        }
        add(from, to)
        add(from.slice(0, -1), to)
    }
    return { content: `${lines.join('\n')}\n`, count: sources.size }
}

function main() {
    if (!fs.existsSync(PUBLIC_DIR)) {
        throw new Error(`Directory public/ non trovata: ${PUBLIC_DIR}`)
    }
    fs.mkdirSync(PUBLIC_EN_DIR, { recursive: true })

    const items = buildSearchItems()
    const payload = {
        generatedAt: new Date().toISOString(),
        count: items.length,
        items,
    }

    const enItems = buildEnglishSearchItems()
    const enPayload = {
        generatedAt: new Date().toISOString(),
        count: enItems.length,
        items: enItems,
    }

    fs.writeFileSync(SEARCH_INDEX_PATH, `${JSON.stringify(payload)}\n`, 'utf8')
    fs.writeFileSync(EN_SEARCH_INDEX_PATH, `${JSON.stringify(enPayload)}\n`, 'utf8')
    fs.writeFileSync(FEED_PATH, buildFeed(), 'utf8')
    fs.writeFileSync(EN_FEED_PATH, buildEnglishFeed(), 'utf8')
    const redirects = buildRedirects()
    if (redirects.count > 2000) {
        throw new Error(`_redirects: ${redirects.count} regole, oltre il limite di 2.000 di Cloudflare Pages`)
    }
    fs.writeFileSync(REDIRECTS_PATH, redirects.content, 'utf8')

    const sizeKb = Math.round(Buffer.byteLength(JSON.stringify(payload)) / 1024)
    const enSizeKb = Math.round(Buffer.byteLength(JSON.stringify(enPayload)) / 1024)
    console.log(`✅ search-index.json: ${items.length} elementi (~${sizeKb} KB)`)
    console.log(`✅ en/search-index.json: ${enItems.length} items (~${enSizeKb} KB)`)
    console.log(`✅ feed.xml: ${Math.min(CIVIC_NEWS.length, 50)} novità`)
    console.log(`✅ en/feed.xml: ready (en-GB)`)
    console.log(`✅ _redirects: ${redirects.count} redirect 301`)
}

main()
