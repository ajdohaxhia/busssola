import type { Metadata } from 'next'
import { ALL_MODULES } from '@/data/modules/index'
import { LEARNING_PATHS } from '@/data/paths'
import { siteStats } from '@/lib/stats'
import { CATEGORY_LABELS, getCategoryLabel } from '@/lib/categories'
import { EN_CATEGORY_PROFILES } from '@/data/en/categories'
import { CATEGORY_SEO_PROFILES } from '@/lib/categorySeo'
import type { Lesson, Module, LifeHack, CategoryID, CivicTemplate, NewsItem } from '@/types'
import { lessonPath } from '@/lib/lessonPath'
import { LOCALE_CONFIG, type Locale } from '@/i18n/locales'
import { CATEGORY_EN_SLUGS, LEARNING_PATH_EN_SLUGS, resolvePathForLocale, STATIC_ROUTES } from '@/i18n/routes'
import { getIndexedAlternateLanguages, isHeldFromIndex } from '@/lib/indexing'
import { EN_LEARNING_PATHS, EN_PATHS_HUB, EN_SCHOOLS_HUB } from '@/data/en/pages/pathsAndSchools'
import {
    SITE_URL,
    SITE_NAME,
    CREATOR_NAME,
    DEFAULT_OG_IMAGE,
    CONTACT_EMAIL,
    CREATOR_URL,
    absoluteUrl,
    breadcrumbStructuredData,
} from '@/lib/seo-core'

export {
    SITE_URL,
    SITE_NAME,
    CREATOR_NAME,
    CREATOR_PATH,
    DEFAULT_OG_IMAGE,
    CONTACT_EMAIL,
    CREATOR_URL,
    withTrailingSlash,
    absoluteUrl,
    breadcrumbStructuredData,
} from '@/lib/seo-core'

export const TOTAL_MODULES = siteStats.totalModules
export const TOTAL_LESSONS = siteStats.totalLessons

export const SITE_DESCRIPTION = `Busssola è l'hub pubblico di risorse civiche gratuite per orientarsi tra documenti, diritti e procedure in Italia: ${siteStats.totalLessons} guide pratiche su SPID, CIE, ISEE, 730, secondo acconto, rottamazione cartelle, NASpI, bonus, sicurezza digitale e tutele del cittadino.`

export const SITE_DESCRIPTION_EN = `Busssola is an independent, free civic resource helping people navigate Italian documents, rights, public services and digital safety, created by ${CREATOR_NAME}.`

const baseKeywords = [
    'Busssola',
    'busssola.com',
    'guida civica italia',
    'procedure PA Italia',
    'diritti del cittadino',
    'come fare ISEE',
    '730 precompilato 2026',
    'secondo acconto imposte',
    'rottamazione quater scadenze',
    'domanda NASpI INPS',
    'richiedere SPID gratis',
    'CIE Carta Identità Elettronica',
    'IT-Wallet app IO',
    'cambio residenza ANPR',
    'rinnovo passaporto elettronico',
    'prevenzione truffe e phishing',
    'accensione riscaldamento regole',
    CREATOR_NAME,
    'Adelajdo Haxhiaj Busssola',
]

const baseKeywordsEn = [
    'Busssola',
    'busssola.com',
    'Italy civic guide',
    'Italian bureaucracy in English',
    'living in Italy guide',
    'Italian public services',
    'SPID CIE Italy',
    'Italian digital safety',
    CREATOR_NAME,
]

const categoryDescriptions: Record<CategoryID, string> = {
    documenti: 'Come richiedere SPID, CIE, passaporto, certificati ANPR e gestire i documenti d\'identità in Italia.',
    lavoro: 'NASpI, dimissioni telematiche, contratti, domanda di pensione INPS e diritti del lavoratore.',
    casa: 'Cambio di residenza, contratti di affitto, volture utenze, IMU, catasto e tasse sulla casa.',
    soldi: 'pagoPA, cartelle di riscossione, partita IVA, truffe bancarie e gestione sicura dei pagamenti.',
    bonus: 'Come fare ISEE e DSU, bonus sociali luce e gas, Assegno unico e agevolazioni 2026.',
    sanita: 'Orientamento ai servizi sanitari territoriali, tessera sanitaria, ricette e diritti del paziente.',
    famiglia: 'Tutele per minori, cyberbullismo, patti digitali e sicurezza online per genitori e figli.',
    scuola: 'Iscrizioni, registro elettronico, educazione civica digitale e strumenti per docenti e famiglie.',
    sicurezza: 'Come proteggere account, email e dati personali da accessi non autorizzati e violazioni.',
    truffe: 'Come riconoscere phishing, smishing e truffe online, e cosa fare dopo un clic sbagliato.',
    privacy: 'Gestione dei dati personali, consensi, cookie e strumenti per la tutela della privacy.',
    emergenze: 'Protocolli di primo soccorso digitale per account rubati, ricatti e situazioni urgenti. In pericolo fisico chiama il 112.',
    immigrazione: 'Permesso di soggiorno, cittadinanza e orientamento per cittadini stranieri sulle procedure ufficiali.',
    consumatori: 'Garanzia legale, resi online, bonus energetici e tutele negli acquisti.',
    mobilita: 'Patente, agevolazioni sul trasporto e procedure per la mobilità.',
    universita: 'ISEE universitario, borse di studio e accesso ai servizi accademici.',
    anziani: 'Sostegni per la terza età, caregiver, SPID per un familiare e servizi INPS per over 65.',
    disabilita: 'Legge 104, invalidità civile, agevolazioni e servizi per persone con disabilità e caregiver.',
    'casa-digitale': 'Sicurezza di account domestici, IoT e gestione tecnologica dell\'abitazione.',
    giustizia: 'Patrocinio a spese dello Stato, mediazione civile e orientamento agli uffici giudiziari sul sito della Giustizia.',
}

const categoryKeywords: Record<CategoryID, string[]> = {
    documenti: ['come richiedere SPID', 'CIE carta identità elettronica', 'passaporto questura', 'certificati ANPR'],
    lavoro: ['domanda NASpI', 'dimissioni telematiche', 'domanda pensione INPS', 'diritti del lavoratore'],
    casa: ['cambio residenza comune', 'voltura utenze', 'IMU 2026', 'visura catastale'],
    soldi: ['pagoPA', 'cartelle esattoriali', 'aprire partita IVA', 'truffe bancarie'],
    bonus: ['come fare ISEE', 'ISEE 2026', 'bonus sociali luce gas', 'Assegno unico 2026'],
    sanita: ['tessera sanitaria', 'scelta medico di base', 'Fascicolo Sanitario Elettronico'],
    famiglia: ['Assegno unico', 'tutela minori online', 'cyberbullismo scuola'],
    scuola: ['iscrizione scuola online', 'registro elettronico', 'educazione civica digitale'],
    sicurezza: ['attivare 2FA', 'password manager', 'account violato cosa fare'],
    truffe: ['riconoscere phishing', 'SMS truffa INPS', 'truffa bonifico'],
    privacy: ['diritto all\'oblio', 'consenso cookie', 'Garante privacy'],
    emergenze: ['account rubato', 'sextortion cosa fare', 'chiama 112'],
    immigrazione: ['permesso di soggiorno', 'cittadinanza italiana domanda', 'kit permesso di soggiorno'],
    consumatori: ['recesso 14 giorni', 'garanzia legale 2 anni', 'bonus sociale energia'],
    mobilita: ['rinnovo patente', 'bollo auto', 'agevolazioni trasporto'],
    universita: ['ISEE universitario', 'borsa di studio DSU', 'tasse universitarie'],
    anziani: ['SPID per anziani', 'delega INPS', 'accompagnamento INPS'],
    disabilita: ['legge 104 domanda', 'invalidità civile INPS', 'permessi 104'],
    'casa-digitale': ['sicurezza Wi-Fi casa', 'password router', 'telecamere IoT'],
    giustizia: ['patrocinio a spese dello Stato', 'mediazione civile', 'ufficio NEP'],
}

type SeoMetadataOptions = {
    title: string
    description?: string
    path?: string
    locale?: Locale
    keywords?: string[]
    image?: string
    type?: 'website' | 'article'
    noIndex?: boolean
    publishedTime?: string
    modifiedTime?: string
    section?: string
}

export function stripModulePrefix(title: string) {
    return title.replace(/Modulo \d+[b]?:\s*/i, '')
}

/**
 * Formats an SEO title so SERP headlines stay legible (typically <= 62 chars)
 * while expanding thin titles that would otherwise miss search intent keywords.
 */
export function formatSeoTitle(primary: string, suffix?: string, maxBaseLen = 49): string {
    const clean = primary.replace(/\s+/g, ' ').trim()
    if (suffix && clean.length + suffix.length + 3 <= maxBaseLen) {
        return `${clean} — ${suffix}`
    }
    if (clean.length <= maxBaseLen + 4) {
        return clean
    }
    const cut = clean.slice(0, maxBaseLen + 2)
    const lastSpace = cut.lastIndexOf(' ')
    return `${lastSpace > 24 ? cut.slice(0, lastSpace) : cut}…`
}

export function formatSeoDescription(text: string, fallbackContext?: string): string {
    const clean = text.replace(/\s+/g, ' ').trim()
    if (clean.length >= 110 && clean.length <= 165) return clean
    if (clean.length < 110 && fallbackContext) {
        const expanded = `${clean} ${fallbackContext}`.replace(/\s+/g, ' ').trim()
        return expanded.length <= 165 ? expanded : `${expanded.slice(0, 160).trim()}…`
    }
    if (clean.length > 165) {
        const cut = clean.slice(0, 160)
        const lastSpace = cut.lastIndexOf(' ')
        return `${lastSpace > 90 ? cut.slice(0, lastSpace) : cut}…`
    }
    return clean
}

function extractEurAmount(estimatedCosts?: string): string | undefined {
    if (!estimatedCosts) return undefined
    const lower = estimatedCosts.toLowerCase().trim()
    if (lower.includes('gratis') || lower.includes('gratuito') || lower === 'free' || lower.startsWith('free ')) {
        return '0'
    }
    const numMatch =
        estimatedCosts.match(/(\d+(?:[.,]\d{1,2})?)\s*(?:€|eur)/i) ||
        estimatedCosts.match(/(?:€|eur)\s*(\d+(?:[.,]\d{1,2})?)/i)
    return numMatch ? numMatch[1].replace(',', '.') : undefined
}

function uniqueKeywords(keywords: string[]) {
    return [...new Set(keywords.map((keyword) => keyword.trim()).filter(Boolean))]
}

export function buildSeoMetadata({
    title,
    description,
    path = '/',
    locale,
    keywords = [],
    image = DEFAULT_OG_IMAGE,
    type = 'website',
    noIndex = false,
    publishedTime,
    modifiedTime,
    section,
}: SeoMetadataOptions): Metadata {
    const activeLocale: Locale = locale ?? (path === '/en' || path.startsWith('/en/') ? 'en' : 'it')
    const localeCfg = LOCALE_CONFIG[activeLocale]
    const resolvedDescription = description ?? (activeLocale === 'en' ? SITE_DESCRIPTION_EN : SITE_DESCRIPTION)
    const url = absoluteUrl(path)
    const imageUrl = absoluteUrl(image)
    const ogImageAlt =
        activeLocale === 'en'
            ? `${SITE_NAME}: free civic guides to Italian documents, rights and digital safety, created by ${CREATOR_NAME}`
            : `${SITE_NAME}: guide civiche gratuite per procedure italiane, create da ${CREATOR_NAME}`
    const heldFromIndex = noIndex || isHeldFromIndex(path)
    const languages = heldFromIndex ? undefined : getIndexedAlternateLanguages(path)
    const resolvedTitle =
        activeLocale === 'en' && title.toLowerCase().includes(SITE_NAME.toLowerCase())
            ? { absolute: title }
            : title

    return {
        title: resolvedTitle,
        description: resolvedDescription,
        applicationName: SITE_NAME,
        authors: [{ name: CREATOR_NAME, url: CREATOR_URL }],
        creator: CREATOR_NAME,
        publisher: SITE_NAME,
        category: 'education',
        keywords: uniqueKeywords([...(activeLocale === 'en' ? baseKeywordsEn : baseKeywords), ...keywords]),
        alternates: languages
            ? {
                canonical: url,
                languages,
            }
            : {
                canonical: url,
            },
        robots: heldFromIndex
            ? { index: false, follow: true }
            : {
                index: true,
                follow: true,
                googleBot: {
                    index: true,
                    follow: true,
                    'max-snippet': -1,
                    'max-image-preview': 'large',
                    'max-video-preview': -1,
                },
            },
        openGraph: {
            type,
            locale: localeCfg.ogLocale,
            url,
            title,
            description: resolvedDescription,
            siteName: SITE_NAME,
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: ogImageAlt,
                },
            ],
            ...(type === 'article'
                ? {
                    publishedTime,
                    modifiedTime: modifiedTime ?? publishedTime,
                    authors: [CREATOR_NAME],
                    section,
                }
                : {}),
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description: resolvedDescription,
            images: [imageUrl],
        },
    }
}

export const creatorPerson = {
    '@type': 'Person',
    '@id': `${CREATOR_URL}#person`,
    name: CREATOR_NAME,
    url: CREATOR_URL,
    jobTitle: `Creatore di ${SITE_NAME}`,
    description: `${CREATOR_NAME} è il creatore di ${SITE_NAME}, piattaforma civica gratuita per orientarsi tra diritti, documenti e sicurezza digitale in Italia.`,
    knowsAbout: [
        'cittadinanza attiva',
        'burocrazia italiana',
        'diritti del cittadino',
        'sicurezza online',
        'privacy digitale',
        'prevenzione dei rischi online',
    ],
}

export const organizationStructuredData = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ['Busssola Civica', 'Busssola Italia'],
    url: `${SITE_URL}/`,
    logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/icon.png'),
        width: '512',
        height: '512',
    },
    email: CONTACT_EMAIL,
    founder: { '@id': `${CREATOR_URL}#person` },
    creator: { '@id': `${CREATOR_URL}#person` },
    description: SITE_DESCRIPTION,
    publishingPrinciples: absoluteUrl('/metodo-editoriale/'),
    sameAs: ['https://github.com/ajdohaxhia/busssola'],
    knowsAbout: [
        'Pubblica Amministrazione italiana',
        'SPID e Carta Identità Elettronica CIE',
        'IT-Wallet e documenti digitali',
        'Dichiarazione dei redditi 730 e scadenze fiscali',
        'ISEE e bonus sociali',
        'NASpI e tutele del lavoro',
        'Sicurezza informatica e prevenzione truffe',
    ],
    contactPoint: [
        {
            '@type': 'ContactPoint',
            contactType: 'Civic Support and Inquiries',
            email: CONTACT_EMAIL,
            availableLanguage: ['Italian', 'English'],
            url: absoluteUrl('/contact/'),
        },
    ],
}

export const websiteStructuredData = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: ['Busssola.com', 'Bussola civica', 'Busssola Civica Italia'],
    url: `${SITE_URL}/`,
    inLanguage: 'it-IT',
    description: SITE_DESCRIPTION,
    publisher: { '@id': `${SITE_URL}/#organization` },
    creator: { '@id': `${CREATOR_URL}#person` },
    author: { '@id': `${CREATOR_URL}#person` },
    isAccessibleForFree: true,
    potentialAction: {
        '@type': 'SearchAction',
        target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE_URL}/cerca/?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
    },
}

export function getSiteStructuredData(locale: Locale = 'it') {
    const isEn = locale === 'en'
    const person = isEn
        ? {
            ...creatorPerson,
            jobTitle: `Creator of ${SITE_NAME}`,
            description: `${CREATOR_NAME} is the creator of ${SITE_NAME}, a free civic platform helping people navigate rights, public paperwork and digital safety in Italy.`,
        }
        : creatorPerson

    const organization = isEn
        ? {
            ...organizationStructuredData,
            description: SITE_DESCRIPTION_EN,
            publishingPrinciples: absoluteUrl(STATIC_ROUTES.editorialMethod.en),
            contactPoint: [
                {
                    '@type': 'ContactPoint',
                    contactType: 'Civic Support and Inquiries',
                    email: CONTACT_EMAIL,
                    availableLanguage: ['Italian', 'English'],
                    url: absoluteUrl(STATIC_ROUTES.contact.en),
                },
            ],
        }
        : organizationStructuredData

    const website = isEn
        ? {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/en/#website`,
            name: SITE_NAME,
            alternateName: ['Busssola.com', 'Busssola Civic Guide'],
            url: `${SITE_URL}/en/`,
            inLanguage: 'en-GB',
            description: SITE_DESCRIPTION_EN,
            publisher: { '@id': `${SITE_URL}/#organization` },
            creator: { '@id': `${CREATOR_URL}#person` },
            author: { '@id': `${CREATOR_URL}#person` },
            isAccessibleForFree: true,
            potentialAction: {
                '@type': 'SearchAction',
                target: {
                    '@type': 'EntryPoint',
                    urlTemplate: `${SITE_URL}/en/search/?q={search_term_string}`,
                },
                'query-input': 'required name=search_term_string',
            },
        }
        : websiteStructuredData

    return {
        '@context': 'https://schema.org',
        '@graph': [person, organization, website],
    }
}

export const siteStructuredData = getSiteStructuredData('it')

export function profilePageStructuredData(locale: Locale = 'it') {
    const isEn = locale === 'en'
    const profileUrl = isEn ? absoluteUrl(STATIC_ROUTES.creator.en) : CREATOR_URL
    return {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        '@id': `${profileUrl}#profile`,
        url: profileUrl,
        name: isEn ? `${CREATOR_NAME} — creator of ${SITE_NAME}` : `${CREATOR_NAME} - creatore di ${SITE_NAME}`,
        headline: isEn ? `${CREATOR_NAME}, creator of ${SITE_NAME}` : `${CREATOR_NAME}, creatore di ${SITE_NAME}`,
        description: isEn
            ? `${CREATOR_NAME} is the creator of ${SITE_NAME}, a free digital civic-education platform for citizens, families and schools.`
            : `${CREATOR_NAME} è il creatore di ${SITE_NAME}, piattaforma gratuita di educazione civica digitale per ragazzi, famiglie e scuole.`,
        dateCreated: '2025-01-01',
        dateModified: '2026-12-19',
        inLanguage: LOCALE_CONFIG[locale].bcp47,
        isAccessibleForFree: true,
        mainEntity: creatorPerson,
        isPartOf: { '@id': `${SITE_URL}/#website` },
    }
}

export function moduleStructuredData(
    module: Module,
    locale: Locale = 'it',
    publishedLessonTitles?: string[],
) {
    const title = stripModulePrefix(module.title)
    const modulePath = resolvePathForLocale(`/moduli/${module.id}/`, locale).href
    const isEn = locale === 'en'

    return {
        '@context': 'https://schema.org',
        '@type': 'Course',
        '@id': `${absoluteUrl(modulePath)}#course`,
        name: title,
        description: module.description,
        url: absoluteUrl(modulePath),
        inLanguage: LOCALE_CONFIG[locale].bcp47,
        isAccessibleForFree: true,
        provider: { '@id': `${SITE_URL}/#organization` },
        creator: { '@id': `${CREATOR_URL}#person` },
        author: { '@id': `${CREATOR_URL}#person` },
        educationalLevel: module.difficulty ?? 'base',
        dateModified: module.lastUpdated,
        teaches: publishedLessonTitles ?? module.lessons.map((lesson) => lesson.title),
        hasCourseInstance: {
            '@type': 'CourseInstance',
            courseMode: 'online',
            courseWorkload: `PT${module.lessons.reduce((total, lesson) => total + (lesson.estimatedMinutes || 0), 0)}M`,
        },
        ...(isEn ? { isPartOf: { '@id': `${SITE_URL}/en/#website` } } : {}),
    }
}

export function howToStructuredData(lesson: Lesson, path: string, locale: Locale = 'it') {
    if (!lesson.steps || lesson.steps.length === 0) return null
    const stepPrefix = locale === 'en' ? 'Step' : 'Passaggio'

    return {
        '@type': 'HowTo',
        name: lesson.title,
        description: lesson.summary,
        url: absoluteUrl(path),
        inLanguage: LOCALE_CONFIG[locale].bcp47,
        isAccessibleForFree: true,
        step: lesson.steps.map((step, index) => {
            const match = step.match(/^([^:.—]{3,50})[:.—]/)
            const stepName = match ? match[1].trim() : `${stepPrefix} ${index + 1}`
            return {
                '@type': 'HowToStep',
                position: index + 1,
                name: stepName,
                text: step,
                url: `${absoluteUrl(path)}#step-${index + 1}`,
            }
        }),
        tool: lesson.whatToPrepare && lesson.whatToPrepare.length > 0
            ? lesson.whatToPrepare.map((item) => ({
                '@type': 'HowToTool',
                name: item,
            }))
            : undefined,
        supply: lesson.prerequisites && lesson.prerequisites.length > 0
            ? lesson.prerequisites.map((item) => ({
                '@type': 'HowToSupply',
                name: item,
            }))
            : undefined,
        totalTime: lesson.estimatedMinutes ? `PT${lesson.estimatedMinutes}M` : undefined,
        ...(extractEurAmount(lesson.estimatedCosts)
            ? {
                estimatedCost: {
                    '@type': 'MonetaryAmount',
                    currency: 'EUR',
                    value: extractEurAmount(lesson.estimatedCosts),
                },
            }
            : {}),
    }
}

export function faqPageStructuredData(faqs: { q: string; a: string }[], locale: Locale = 'it') {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: LOCALE_CONFIG[locale].bcp47,
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
            },
        })),
    }
}

export function lessonStructuredData(module: Module, lesson: Lesson, lessonNumber: number, locale: Locale = 'it') {
    const moduleTitle = stripModulePrefix(module.title)
    const path = resolvePathForLocale(lessonPath(module.id, lesson), locale).href
    const modulePath = resolvePathForLocale(`/moduli/${module.id}/`, locale).href
    const guidesHref = locale === 'en' ? STATIC_ROUTES.guides.en : '/moduli/'
    const guidesLabel = locale === 'en' ? 'Guides' : 'Guide'
    const reviewed = lesson.lastReviewedAt

    const article = {
        '@type': 'Article',
        '@id': `${absoluteUrl(path)}#article`,
        headline: `${lesson.title} - ${moduleTitle}`,
        description: lesson.summary,
        url: absoluteUrl(path),
        image: absoluteUrl(DEFAULT_OG_IMAGE),
        inLanguage: LOCALE_CONFIG[locale].bcp47,
        isAccessibleForFree: true,
        author: { '@id': `${CREATOR_URL}#person` },
        creator: { '@id': `${CREATOR_URL}#person` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        datePublished: reviewed,
        dateModified: reviewed,
        articleSection: moduleTitle,
        position: lessonNumber,
        isPartOf: { '@id': `${absoluteUrl(modulePath)}#course` },
    }

    const graph: Record<string, unknown>[] = [article]

    const howTo = howToStructuredData(lesson, path, locale)
    if (howTo) graph.push(howTo)

    if (lesson.faqs && lesson.faqs.length > 0) {
        const faq = faqPageStructuredData(lesson.faqs, locale)
        graph.push({
            '@type': faq['@type'],
            inLanguage: faq.inLanguage,
            mainEntity: faq.mainEntity,
        })
    }

    graph.push(breadcrumbStructuredData([
        { name: guidesLabel, path: guidesHref },
        { name: moduleTitle, path: modulePath },
        { name: lesson.title, path },
    ]))

    return {
        '@context': 'https://schema.org',
        '@graph': graph,
    }
}

export function moduleMetadata(
    module: Module,
    locale: Locale = 'it',
    enSeo?: { seoTitle?: string; seoDescription?: string },
): Metadata {
    const rawTitle = stripModulePrefix(module.title)
    const isEn = locale === 'en'
    const modulePath = resolvePathForLocale(`/moduli/${module.id}/`, locale).href
    const entityHint = module.mainEntity
        ? `${module.mainEntity}: ${isEn ? 'practical guide' : 'guida pratica'}`
        : isEn
          ? 'practical guide and official sources'
          : 'guida pratica e fonti ufficiali'
    const title = isEn && enSeo?.seoTitle
        ? enSeo.seoTitle
        : rawTitle.length < 34
          ? formatSeoTitle(rawTitle, entityHint, 54)
          : formatSeoTitle(rawTitle, undefined, 54)
    const description = formatSeoDescription(
        isEn && enSeo?.seoDescription ? enSeo.seoDescription : module.description,
        isEn
            ? module.mainEntity
                ? `Step-by-step Italian procedures for ${module.mainEntity} with official links.`
                : 'Step-by-step Italian procedures and official sources.'
            : module.mainEntity
              ? `Procedure passo dopo passo su ${module.mainEntity} con link ufficiali.`
              : 'Procedure passo passo e fonti ufficiali.',
    )

    return buildSeoMetadata({
        title,
        description,
        path: modulePath,
        locale,
        type: 'article',
        modifiedTime: module.lastUpdated,
        section: isEn ? 'Guides' : module.category ? CATEGORY_LABELS[module.category] : undefined,
        keywords: [
            rawTitle,
            module.subtitle ?? '',
            module.difficulty ?? '',
            ...(module.tags || []),
            ...module.lessons.slice(0, 8).map((lesson) => lesson.title),
        ],
    })
}

/**
 * Titolo SERP di una lezione: domanda reale + intento ("guida passo passo") + ente, poi il brand.
 * Es. «Come fare domanda NASpI (INPS): guida passo passo | Busssola».
 */
export function lessonSeoTitle(lesson: Lesson, locale: Locale = 'it'): string {
    const base = lesson.title.replace(/\s+/g, ' ').trim()
    const entity = lesson.mainEntity?.trim()
    const mentionsEntity = entity ? base.toLowerCase().includes(entity.toLowerCase()) : true
    const stepSuffix = locale === 'en' ? 'step-by-step guide' : 'guida passo passo'
    const candidates = [
        entity && !mentionsEntity ? `${base} (${entity}): ${stepSuffix}` : '',
        `${base}: ${stepSuffix}`,
        entity && !mentionsEntity ? `${base} (${entity})` : '',
    ].filter(Boolean)
    const fitted = candidates.find((candidate) => candidate.length <= 54) ?? formatSeoTitle(base, undefined, 54)
    return fitted.length + ` | ${SITE_NAME}`.length <= 66 ? `${fitted} | ${SITE_NAME}` : fitted
}

export function lessonMetadata(
    module: Module,
    lesson: Lesson,
    locale: Locale = 'it',
    enSeo?: { seoTitle?: string; seoDescription?: string },
): Metadata {
    const moduleTitle = stripModulePrefix(module.title)
    const isEn = locale === 'en'
    const path = resolvePathForLocale(lessonPath(module.id, lesson), locale).href
    const baseTitle = isEn && enSeo?.seoTitle ? enSeo.seoTitle : lessonSeoTitle(lesson, locale)
    const title = baseTitle.toLowerCase().includes(SITE_NAME.toLowerCase())
        ? baseTitle
        : baseTitle.length + ` | ${SITE_NAME}`.length <= 66
          ? `${baseTitle} | ${SITE_NAME}`
          : baseTitle
    const description = formatSeoDescription(
        isEn && enSeo?.seoDescription ? enSeo.seoDescription : lesson.summary,
        isEn
            ? `Practical courtesy guide on Busssola (${moduleTitle}) with verified Italian official sources.`
            : `Guida pratica su Busssola (${moduleTitle}) con fonti istituzionali verificate.`,
    )

    const metadata = buildSeoMetadata({
        title,
        description,
        path,
        locale,
        type: 'article',
        publishedTime: lesson.lastReviewedAt,
        modifiedTime: lesson.lastReviewedAt,
        section: moduleTitle,
        keywords: [
            lesson.title,
            moduleTitle,
            lesson.mainEntity ?? '',
            ...(lesson.tags || []),
        ],
    })

    // `absolute`: il titolo include già il brand, evitiamo il template del layout padre.
    return { ...metadata, title: { absolute: title } }
}

export function tipMetadata(hack: LifeHack): Metadata {
    const title = hack.title.length < 36
        ? formatSeoTitle(hack.title, 'Trucco civico', 54)
        : formatSeoTitle(hack.title, undefined, 54)
    const description = formatSeoDescription(
        hack.summary,
        'Consiglio pratico verificato su fonti ufficiali italiane.',
    )

    return buildSeoMetadata({
        title,
        description,
        path: `/tips/${hack.slug}/`,
        type: 'article',
        publishedTime: hack.lastReviewedAt,
        modifiedTime: hack.lastReviewedAt,
        section: CATEGORY_LABELS[hack.category] ?? hack.category,
        keywords: [hack.title, hack.category, hack.benefit, ...(hack.badges as string[])],
    })
}

export function clusterMetadata(category: CategoryID, locale: Locale = 'it'): Metadata {
    if (locale === 'en') {
        const en = EN_CATEGORY_PROFILES[category]
        return buildSeoMetadata({
            title: en.seoTitle,
            description: en.seoDescription,
            path: `/en/guides/category/${CATEGORY_EN_SLUGS[category].slug}/`,
            locale: 'en',
            keywords: [getCategoryLabel(category, 'en'), ...en.entities],
        })
    }
    const profile = CATEGORY_SEO_PROFILES[category]
    const label = CATEGORY_LABELS[category]
    return buildSeoMetadata({
        title: profile?.seoTitle ?? `${label}: guide pratiche e procedure ufficiali`,
        description: profile?.seoDescription ?? categoryDescriptions[category] ?? `Elenco di tutte le guide e procedure per la categoria ${label}.`,
        path: `/moduli/categoria/${category}/`,
        keywords: categoryKeywords[category] ?? [label],
    })
}

export function learningPathMetadata(pathId: string, locale: Locale = 'it'): Metadata | undefined {
    const path = LEARNING_PATHS.find((item) => item.id === pathId)
    if (!path) return undefined

    if (locale === 'en') {
        const enPath = EN_LEARNING_PATHS[path.id]
        const cfg = LEARNING_PATH_EN_SLUGS[path.id]
        if (!enPath || !cfg?.publishedEn) return undefined
        return buildSeoMetadata({
            title: enPath.seoTitle,
            description: enPath.seoDescription,
            path: `${STATIC_ROUTES.paths.en}${cfg.slug}/`,
            locale: 'en',
            keywords: [enPath.title, enPath.audience, enPath.typeLabel, enPath.level, path.title],
        })
    }

    return buildSeoMetadata({
        title: `${path.title} | Percorso guidato`,
        description: path.description,
        path: `/percorsi/${path.id}/`,
        keywords: [path.title, path.audience, path.type, path.level],
    })
}

export function tipStructuredData(hack: LifeHack) {
    const path = `/tips/${hack.slug}/`
    const article = {
        '@type': 'Article',
        '@id': `${absoluteUrl(path)}#article`,
        headline: hack.title,
        description: hack.summary,
        url: absoluteUrl(path),
        image: absoluteUrl(DEFAULT_OG_IMAGE),
        inLanguage: 'it-IT',
        isAccessibleForFree: true,
        author: { '@id': `${CREATOR_URL}#person` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        datePublished: hack.lastReviewedAt,
        dateModified: hack.lastReviewedAt,
    }

    const graph: Record<string, unknown>[] = [article]

    if (hack.steps && hack.steps.length > 0) {
        graph.push({
            '@type': 'HowTo',
            name: hack.title,
            description: hack.summary,
            url: absoluteUrl(path),
            inLanguage: 'it-IT',
            isAccessibleForFree: true,
            step: hack.steps.map((step, index) => {
                const match = step.match(/^([^:.—]{3,50})[:.—]/)
                const stepName = match ? match[1].trim() : `Passaggio ${index + 1}`
                return {
                    '@type': 'HowToStep',
                    position: index + 1,
                    name: stepName,
                    text: step,
                    url: `${absoluteUrl(path)}#step-${index + 1}`,
                }
            }),
            tool: hack.whatYouNeed && hack.whatYouNeed.length > 0
                ? hack.whatYouNeed.map((item) => ({
                    '@type': 'HowToTool',
                    name: item,
                }))
                : undefined,
            totalTime: hack.time.includes('min') ? `PT${hack.time.replace(/\D/g, '')}M` : undefined,
        })
    }

    graph.push(breadcrumbStructuredData([
        { name: 'Trucchi', path: '/tips/' },
        { name: hack.title, path },
    ]))

    return {
        '@context': 'https://schema.org',
        '@graph': graph,
    }
}

export function templateMetadata(tpl: CivicTemplate, locale: Locale = 'it'): Metadata {
    const isEn = locale === 'en'
    const path = resolvePathForLocale(`/modelli/${tpl.slug}/`, locale).href
    const title = tpl.title.length < 34
        ? formatSeoTitle(tpl.title, `${tpl.officialEntity} (kit)`, 54)
        : formatSeoTitle(tpl.title, undefined, 54)
    const description = formatSeoDescription(
        tpl.summary,
        isEn
            ? `Document checklist and preparation steps for ${tpl.officialEntity}.`
            : `Documenti e passi operativi per ${tpl.officialEntity}.`,
    )

    return buildSeoMetadata({
        title,
        description,
        path,
        locale,
        type: 'article',
        publishedTime: tpl.lastReviewedAt,
        modifiedTime: tpl.lastReviewedAt,
        section: isEn ? 'Templates & Kits' : CATEGORY_LABELS[tpl.category] ?? tpl.category,
        keywords: [tpl.title, tpl.shortTitle, tpl.officialEntity, tpl.category],
    })
}

export function newsMetadata(item: NewsItem, locale: Locale = 'it'): Metadata {
    if (locale === 'en') {
        return buildSeoMetadata({
            title: formatSeoTitle(item.title, undefined, 54),
            description: formatSeoDescription(item.summary, 'Update verified against official Italian sources.'),
            path: `/en/news/${item.slug}/`,
            type: 'article',
            publishedTime: item.date,
            modifiedTime: item.lastReviewedAt,
            section: 'News',
            keywords: [item.title, 'Italy news 2026', item.whoIsAffected],
            locale: 'en',
        })
    }
    return buildSeoMetadata({
        title: formatSeoTitle(item.title, undefined, 54),
        description: formatSeoDescription(item.summary, 'Aggiornamento verificato con fonte ufficiale italiana.'),
        path: `/novita/${item.slug}/`,
        type: 'article',
        publishedTime: item.date,
        modifiedTime: item.lastReviewedAt,
        section: 'Novità',
        keywords: [item.title, 'novità 2026', item.whoIsAffected],
    })
}

export function templateStructuredData(tpl: CivicTemplate, locale: Locale = 'it') {
    const isEn = locale === 'en'
    const path = resolvePathForLocale(`/modelli/${tpl.slug}/`, locale).href
    const stepPrefix = isEn ? 'Step' : 'Passaggio'
    const templatesHub = resolvePathForLocale('/modelli/', locale).href
    const templatesLabel = isEn ? 'Templates' : 'Modelli'
    const article = {
        '@type': 'Article',
        '@id': `${absoluteUrl(path)}#article`,
        headline: tpl.title,
        description: tpl.summary,
        url: absoluteUrl(path),
        image: absoluteUrl(DEFAULT_OG_IMAGE),
        inLanguage: LOCALE_CONFIG[locale].bcp47,
        isAccessibleForFree: true,
        author: { '@id': `${CREATOR_URL}#person` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        datePublished: tpl.lastReviewedAt,
        dateModified: tpl.lastReviewedAt,
        articleSection: isEn ? 'Templates & Kits' : CATEGORY_LABELS[tpl.category] ?? tpl.category,
    }

    const graph: Record<string, unknown>[] = [article]

    if (tpl.steps.length > 0) {
        graph.push({
            '@type': 'HowTo',
            name: tpl.title,
            description: tpl.summary,
            url: absoluteUrl(path),
            inLanguage: LOCALE_CONFIG[locale].bcp47,
            isAccessibleForFree: true,
            totalTime: `PT${tpl.estimatedMinutes}M`,
            supply: tpl.documents && tpl.documents.length > 0
                ? tpl.documents.map((item) => ({
                    '@type': 'HowToSupply',
                    name: item,
                }))
                : undefined,
            step: tpl.steps.map((step, index) => {
                const match = step.match(/^([^:.—]{3,50})[:.—]/)
                const stepName = match ? match[1].trim() : `${stepPrefix} ${index + 1}`
                return {
                    '@type': 'HowToStep',
                    position: index + 1,
                    name: stepName,
                    text: step,
                    url: `${absoluteUrl(path)}#step-${index + 1}`,
                }
            }),
        })
    }

    graph.push(breadcrumbStructuredData([
        { name: templatesLabel, path: templatesHub },
        { name: tpl.shortTitle, path },
    ]))

    return {
        '@context': 'https://schema.org',
        '@graph': graph,
    }
}

export function newsStructuredData(item: NewsItem, locale: Locale = 'it') {
    const isEn = locale === 'en'
    const path = isEn ? `/en/news/${item.slug}/` : `/novita/${item.slug}/`
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'NewsArticle',
                '@id': `${absoluteUrl(path)}#article`,
                headline: item.title,
                description: item.summary,
                url: absoluteUrl(path),
                image: absoluteUrl(DEFAULT_OG_IMAGE),
                inLanguage: LOCALE_CONFIG[locale].bcp47,
                isAccessibleForFree: true,
                datePublished: item.date,
                dateModified: item.lastReviewedAt,
                author: { '@id': `${CREATOR_URL}#person` },
                creator: { '@id': `${CREATOR_URL}#person` },
                publisher: { '@id': `${SITE_URL}/#organization` },
                mainEntityOfPage: {
                    '@type': 'WebPage',
                    '@id': absoluteUrl(path),
                },
                speakable: {
                    '@type': 'SpeakableSpecification',
                    cssSelector: ['h1', 'p'],
                },
                articleSection: isEn ? 'Civic news' : 'Novità civiche',
                keywords: isEn
                    ? [item.title, 'Italy news 2026', 'official procedures Italy', item.whoIsAffected]
                    : [item.title, 'novità 2026', 'procedure ufficiali italia', item.whoIsAffected],
                citation: item.sources.map((source) => ({
                    '@type': 'CreativeWork',
                    name: source.title,
                    url: source.url,
                    publisher: source.organization,
                })),
            },
            breadcrumbStructuredData([
                isEn ? { name: 'News', path: '/en/news/' } : { name: 'Novità', path: '/novita/' },
                { name: item.title, path },
            ]),
        ],
    }
}

export function HUB_METADATA_BUILDER(key: string, locale: Locale = 'it'): SeoMetadataOptions {
    if (locale === 'en') {
        const enMap: Record<string, SeoMetadataOptions> = {
            moduli: {
                title: 'Practical Guides Catalogue — Italy in English',
                description:
                    'Step-by-step courtesy translations of Busssola’s civic guides with verified official sources: SPID, CIE, ANPR residence, housing, SSN healthcare, work, scams and banking defence.',
                path: STATIC_ROUTES.guides.en,
                locale: 'en',
                keywords: ['Italy civic guides in English', 'SPID guide', 'CIE guide', 'Permesso di soggiorno guide', 'phishing scams banking Italy'],
            },
            modelli: {
                title: 'Document Preparation Kits (Templates) in English',
                description:
                    'Verified English preparation checklists and step-by-step kits for Italian procedures: SPID, CIE, passport, change of residence, pagoPA, PEC, residence permit and citizenship.',
                path: STATIC_ROUTES.templates.en,
                locale: 'en',
                keywords: ['Italian document kits', 'SPID application kit', 'CIE renewal checklist', 'residence permit kit Italy', 'pagoPA guide'],
            },
            confronti: {
                title: 'Civic Comparisons: SPID vs CIE & How to Spot Scams',
                description:
                    'Independent, side-by-side comparison tables for choosing Italian digital identities and spotting online scams channel by channel using verified official sources.',
                path: STATIC_ROUTES.comparisons.en,
                locale: 'en',
                keywords: ['SPID vs CIE vs IT-Wallet', 'Italian digital identity comparison', 'how to spot scams Italy', 'smishing vishing quishing'],
            },
            sos: {
                title: 'SOS Centre: call 112 in danger, then follow digital protocols',
                description: 'If you are in physical danger in Italy, call 112 immediately. Busssola is not an emergency service. Practical protocols for stalking, sextortion, hijacked accounts and scams.',
                path: STATIC_ROUTES.sos.en,
                locale: 'en',
                keywords: ['call 112 Italy', '1522 helpline English', 'digital SOS Italy', 'scam emergency', 'hijacked account Italy'],
            },
            checklist: {
                title: 'Operational Checklists for Italian Procedures & Safety',
                description: 'Step-by-step checklists from translated English guides: SPID, CIE, ANPR residence, Permesso di soggiorno, healthcare, work and scam defence.',
                path: STATIC_ROUTES.checklists.en,
                locale: 'en',
                keywords: ['Italy bureaucracy checklists', 'online safety checklist', 'SPID CIE documents checklist'],
            },
            glossario: {
                title: 'Civic Glossary: Italian Bureaucracy Terms in Plain English',
                description: 'Practical dictionary for citizens and residents: SPID, CIE, ISEE, NASpI, PEC and digital security terms explained clearly with examples.',
                path: STATIC_ROUTES.glossary.en,
                locale: 'en',
                keywords: ['Italian bureaucracy glossary', 'what is ISEE', 'meaning of SPID NASpI PEC', 'Italy civic terms'],
            },
            fonti: {
                title: 'Archive of Verified Official Italian Sources (.gov.it)',
                description: 'Complete transparency: directory of Italian government portals (.gov.it), agencies and official help documentation used to verify our guides.',
                path: STATIC_ROUTES.sources.en,
                locale: 'en',
                keywords: ['Italian official sources .gov.it', 'public body portals Italy', 'verified Italian links'],
            },
            ai: {
                title: 'Free AI Tools, ChatGPT, Gemini & Claude: Guide & Privacy',
                description: 'Independent guide to AI tools for study and work: ChatGPT, Gemini, Claude, Copilot and local open-source models compared with practical privacy rules.',
                path: STATIC_ROUTES.ai.en,
                locale: 'en',
                keywords: ['ChatGPT vs Gemini vs Claude', 'AI privacy settings', 'AI for studying and CVs', 'Ollama local models'],
            },
            tool: {
                title: 'Free Calculators & Civic Tools in English',
                description: 'Browser-only privacy-first calculators for daily life in Italy: electricity kWh cost estimator aligned with ENEA & ARERA benchmarks plus Italian tax and bonus tools.',
                path: STATIC_ROUTES.tools.en,
                locale: 'en',
                keywords: ['Italy calculators', 'electricity cost calculator kWh', 'Italian civic tools'],
            },
            percorsi: {
                title: EN_PATHS_HUB.seoTitle,
                description: EN_PATHS_HUB.seoDescription,
                path: STATIC_ROUTES.paths.en,
                locale: 'en',
                keywords: ['Italy guided pathways', 'SPID CIE pathway', 'work and rights Italy', 'online safety Italy'],
            },
            scuole: {
                title: EN_SCHOOLS_HUB.seoTitle,
                description: EN_SCHOOLS_HUB.seoDescription,
                path: STATIC_ROUTES.schools.en,
                locale: 'en',
                keywords: ['digital civic education Italy', 'cyberbullying lesson plans', 'teachers parents online safety Italy'],
            },
        }
        if (enMap[key]) return enMap[key]
    }
    const map: Record<string, SeoMetadataOptions> = {
        moduli: {
            title: 'Catalogo guide pratiche e procedure ufficiali',
            description: 'Guide passo-passo su SPID, CIE, ISEE, 730, secondo acconto, rottamazione, NASpI, cambio residenza, bonus e sicurezza digitale con fonti ufficiali.',
            path: '/moduli/',
            keywords: ['catalogo guide civiche', 'come fare ISEE', '730 2026', 'secondo acconto imposte', 'domanda NASpI', 'cambio residenza', 'come richiedere SPID', 'CIE carta identità'],
        },
        sos: {
            title: 'SOS: in pericolo chiama 112. Poi i protocolli',
            description: 'Se sei in pericolo fisico chiama subito il 112. Busssola non è un servizio di emergenza. Qui trovi protocolli per stalking, sextortion, furto account, truffe e altre urgenze, con fonti ufficiali.',
            path: '/sos/',
            keywords: ['chiama 112', 'sos digitale', 'stalking 1522', 'sextortion cosa fare', 'account rubato instagram', 'truffa bancaria rimborso'],
        },
        checklist: {
            title: 'Checklist operative per procedure e sicurezza',
            description: 'Liste di controllo rapide per non dimenticare nulla: rinnovo passaporto, cambio residenza, sicurezza account e protocolli di emergenza.',
            path: '/checklist/',
            keywords: ['checklist burocrazia', 'protocollo sicurezza', 'cose da fare passaporto', 'sicurezza account checklist'],
        },
        glossario: {
            title: 'Glossario civico: termini burocratici spiegati semplici',
            description: 'Dizionario pratico per cittadini: SPID, CIE, ISEE, NASpI, phishing e termini tecnici spiegati in parole povere con esempi reali.',
            path: '/glossario/',
            keywords: ['glossario burocrazia', 'significato SPID', 'cos\'è ISEE', 'termini sicurezza digitale'],
        },
        tips: {
            title: 'Life hacks civici: scorciatoie legali e trucchi pratici',
            description: 'Consigli rapidi per risparmiare tempo e denaro con la Pubblica Amministrazione e proteggere la tua vita digitale in modo intelligente.',
            path: '/tips/',
            keywords: ['life hacks civici', 'trucchi burocrazia', 'risparmiare tempo PA', 'consigli digitali'],
        },
        modelli: {
            title: 'Modelli e kit documentali per procedure italiane',
            description: 'Pacchetti stampabili e verificabili per 730, ISEE, NASpI, SPID, CIE, residenza, permesso di soggiorno e altre pratiche con fonti istituzionali.',
            path: '/modelli/',
            keywords: ['modello 730 documenti', 'kit ISEE DSU', 'checklist NASpI', 'documenti cambio residenza', 'come richiedere SPID'],
        },
        novita: {
            title: 'Novità civiche 2026: scadenze INPS, AdE e truffe',
            description: 'Cosa è cambiato nelle procedure pubbliche, bonus e sicurezza digitale in Italia: allarmi Polizia Postale, scadenze fiscali, novità INPS e bollettini CERT-AgID.',
            path: '/novita/',
            keywords: ['novità sicurezza 2026', 'secondo acconto imposte 2026', 'rottamazione quater scadenza', 'it-wallet app io', 'truffe online polizia postale', 'allarmi cert-agid', 'novità ISEE 2026', 'accensione riscaldamento zona d'],
        },
        fonti: {
            title: 'Archivio fonti ufficiali .gov.it e istituzionali',
            description: 'Trasparenza totale: l\'elenco di tutti i portali governativi (.gov.it) e manuali tecnici utilizzati per validare le nostre guide.',
            path: '/fonti/',
            keywords: ['fonti ufficiali PA', 'portali governativi Italia', 'trasparenza contenuti civici'],
        },
        scuole: {
            title: 'Educazione civica digitale: kit per scuole e docenti',
            description: 'Materiali didattici, piani di lezione da 45 minuti e kit pronti per laboratori su cyberbullismo, truffe e cittadinanza digitale.',
            path: '/scuole/',
            keywords: ['materiali didattici educazione civica', 'lezione cyberbullismo', 'kit docenti sicurezza digitale'],
        },
        scadenze: {
            title: 'Scadenze fiscali, ISEE e INPS 2026–2027: calendario',
            description: 'Tutte le scadenze obbligatorie verificate per cittadini e contribuenti: secondo acconto imposte, rottamazione-quater, saldo IMU, rinnovo ISEE 2027 e bonus.',
            path: '/scadenze/',
            keywords: ['scadenze fiscali 2026', 'scadenze 2027', 'calendario fiscale adempimenti', 'secondo acconto imposte', 'scadenza saldo IMU', 'rinnovo ISEE 2027', 'rottamazione quater rate', 'scadenze INPS'],
        },
        confronti: {
            title: 'Confronti civici: SPID vs CIE e matrice truffe',
            description: 'Tabelle comparative pratiche per scegliere senza dubbi: SPID vs CIE vs IT-Wallet, canali di truffa a confronto, 730 vs Modello Redditi.',
            path: '/confronti/',
            keywords: ['confronti burocrazia', 'spid vs cie differenze', 'it-wallet o spid', 'riconoscere phishing o smishing', 'confronto opzioni civiche'],
        },
        tool: {
            title: 'Calcolatori gratis: netto, tredicesima e trova bonus',
            description: 'Calcolatori pratici ed educativi per cittadini eseguiti nel browser: stipendio netto, tredicesima, Trova-Bonus, cerca procedure e consumi luce.',
            path: '/tool/',
            keywords: ['calcolatori civici', 'calcolo stipendio netto', 'trova bonus', 'trova procedura', 'calcolo consumo elettrico', 'strumenti online gratis'],
        },
        ai: {
            title: 'AI gratis, ChatGPT, Gemini e Claude: guida e privacy',
            description: 'Guida indipendente agli strumenti di intelligenza artificiale: ChatGPT, Gemini e Claude a confronto per studio e lavoro, con regole pratiche sulla privacy.',
            path: '/ai/',
            keywords: ['migliore intelligenza artificiale', 'chatgpt vs gemini', 'ai per studiare', 'ai per lavorare', 'privacy intelligenza artificiale', 'ai gratis'],
        },
        guide: {
            title: 'Guide pratiche su fisco, F24 e cartelle AdER',
            description: 'Guide operative passo-passo con codici tributo, scadenze, piani di rateizzazione cartelle e verifiche istituzionali.',
            path: '/guide/',
            keywords: ['guide pratiche burocrazia', 'modello f24 acconti', 'rateizzazione cartelle AdER', 'guide fiscali italiane'],
        },
    }
    return map[key] || { title: SITE_NAME }
}

export function getModule(id: string) {
    return ALL_MODULES.find((module) => module.id === id)
}
