import type { MetadataRoute } from 'next'
import { ALL_MODULES } from '@/data/modules/index'
import { LEARNING_PATHS } from '@/data/paths'
import { LIFE_HACKS } from '@/data/life-hacks'
import { CIVIC_TEMPLATES } from '@/data/templates'
import { CIVIC_NEWS } from '@/data/news'
import { CATEGORY_IDS } from '@/lib/categories'
import { SITE_URL, withTrailingSlash } from '@/lib/seo-core'
import { siteStats } from '@/config/siteStats'
import { lessonPath } from '@/lib/lessonPath'
import { IL_POSTO_VUOTO } from '@/data/film'
import { EDUCATION_REVIEWED_AT, TEACHER_PLANS } from '@/data/education'
import { getAllRoutePairs, getPublishedEnStaticRoutes, STATIC_ROUTES } from '@/i18n/routes'
import { getIndexedAlternateLanguages, isHeldFromIndex } from '@/lib/indexing'

export const dynamic = 'force-static'

const HIGH_INTENT_PAGES = new Set([
    '/about/',
    '/moduli/',
    '/percorsi/',
    '/tips/',
    '/checklist/',
    '/sos/',
    '/glossario/',
    '/fonti/',
    '/scuole/',
    '/scuole/genitori/',
    '/modelli/',
    '/novita/',
    '/faq/',
    '/scadenze/',
    '/scadenze/2027/',
    '/confronti/',
    '/confronti/spid-cie-it-wallet/',
    '/confronti/truffe-come-riconoscerle/',
    '/bonus-2027/',
    '/isee-2027/',
    '/pensioni-2027/',
    '/guide/',
    '/guide/f24-acconti/',
    '/guide/rateizzazione-cartelle/',
    '/tool/',
    '/tool/trova-bonus/',
    '/tool/calcolo-stipendio-netto/',
    '/tool/calcolo-tredicesima/',
    '/tool/trova-procedura/',
    '/tool/calcolo-consumo-elettrico/',
    '/ai/',
    '/en/about/',
    '/en/sos/',
    '/en/guides/',
    '/en/templates/',
    '/en/comparisons/',
    '/en/comparisons/spid-cie-it-wallet/',
])

const LOW_PRIORITY_UTILITY = new Set([
    '/contact/',
    '/privacy/',
    '/termini/',
    '/accessibilita/',
    '/trasparenza/',
    '/metodo-editoriale/',
    '/aiuto/',
    '/en/contact/',
    '/en/privacy/',
    '/en/terms/',
    '/en/accessibility/',
    '/en/editorial-method/',
])

const staticRoutes = [
    '/',
    '/about/',
    '/moduli/',
    '/percorsi/',
    '/tips/',
    '/checklist/',
    '/sos/',
    '/glossario/',
    '/fonti/',
    '/scuole/',
    '/modelli/',
    '/novita/',
    '/faq/',
    '/scadenze/',
    '/scadenze/2027/',
    '/confronti/',
    '/confronti/spid-cie-it-wallet/',
    '/confronti/truffe-come-riconoscerle/',
    '/bonus-2027/',
    '/isee-2027/',
    '/pensioni-2027/',
    '/guide/',
    '/guide/f24-acconti/',
    '/guide/rateizzazione-cartelle/',
    '/tool/',
    '/tool/trova-bonus/',
    '/tool/calcolo-stipendio-netto/',
    '/tool/calcolo-tredicesima/',
    '/tool/trova-procedura/',
    '/tool/calcolo-consumo-elettrico/',
    '/ai/',
    '/mappa-del-sito/',
    '/contact/',
    '/privacy/',
    '/termini/',
    '/accessibilita/',
    '/trasparenza/',
    '/metodo-editoriale/',
    '/aiuto/',
    '/adelajdo-haxhiaj/',
]

const fallbackDate = new Date(siteStats.lastContentUpdate)

function toDate(value?: string) {
    if (!value) return undefined
    const parsed = new Date(value)
    return Number.isNaN(parsed.getTime()) ? undefined : parsed
}

function latest(...values: (string | undefined)[]) {
    const dates = values.map(toDate).filter((d): d is Date => Boolean(d))
    if (!dates.length) return fallbackDate
    return new Date(Math.max(...dates.map((d) => d.getTime())))
}

function entry(
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'],
    lastModified: Date = fallbackDate,
) {
    const normalizedPath = withTrailingSlash(path)
    const languages = getIndexedAlternateLanguages(normalizedPath)
    return {
        url: `${SITE_URL}${normalizedPath}`,
        lastModified,
        changeFrequency,
        priority,
        ...(languages ? { alternates: { languages } } : {}),
    }
}

/** Cortometraggio embeddato in home: video sitemap (Google Video) + immagine. */
function homeVideoSitemap() {
    const { video, poster, summary } = IL_POSTO_VUOTO
    const thumbnail = `${SITE_URL}${poster.src}`
    return {
        images: [thumbnail],
        videos: [
            {
                title: video.name,
                thumbnail_loc: thumbnail,
                description: summary,
                player_loc: video.embedUrl,
                duration: video.durationSeconds,
                publication_date: video.uploadDate,
                family_friendly: 'yes' as const,
            },
        ],
    }
}

export default function sitemap(): MetadataRoute.Sitemap {
    const categories = CATEGORY_IDS.map((cat) =>
        entry(`/moduli/categoria/${cat}/`, 0.85, 'weekly', fallbackDate),
    )

    const modules = ALL_MODULES.map((module) =>
        entry(
            `/moduli/${module.id}/`,
            0.9,
            'weekly',
            latest(module.lastUpdated, ...module.lessons.map((l) => l.lastReviewedAt)),
        ),
    )

    const lessons = ALL_MODULES.flatMap((module) =>
        module.lessons
            .map((lesson, index) => ({ lesson, index }))
            .filter(({ lesson }) => lesson.status === 'published' && lesson.qualityGatePassed)
            .map(({ lesson }) =>
                entry(
                    lessonPath(module.id, lesson),
                    0.85,
                    'weekly',
                    latest(lesson.lastReviewedAt, module.lastUpdated),
                ),
            ),
    )

    const paths = LEARNING_PATHS.map((path) => entry(`/percorsi/${path.id}/`, 0.8, 'monthly'))

    const tips = LIFE_HACKS.map((hack) =>
        entry(`/tips/${hack.slug}/`, 0.85, 'weekly', latest(hack.lastReviewedAt)),
    )

    const templates = CIVIC_TEMPLATES.map((tpl) =>
        entry(`/modelli/${tpl.slug}/`, 0.85, 'weekly', latest(tpl.lastReviewedAt)),
    )

    const news = CIVIC_NEWS.map((item) =>
        entry(`/novita/${item.slug}/`, 0.85, 'weekly', latest(item.date, item.lastReviewedAt)),
    )

    const staticEntries = staticRoutes
        .map((route) =>
            entry(
                route,
                route === '/' ? 1 : HIGH_INTENT_PAGES.has(route) ? 0.9 : LOW_PRIORITY_UTILITY.has(route) ? 0.4 : 0.6,
                route === '/novita/' || route === '/' || route === '/scadenze/' ? 'weekly' : 'monthly',
            ),
        )
        .map((item) => (item.url === `${SITE_URL}/` ? { ...item, ...homeVideoSitemap() } : item))

    const englishStaticEntries = getPublishedEnStaticRoutes()
        .filter((r) => !r.noIndex)
        .map((route) =>
            entry(
                route.en,
                route.en === '/en/' ? 1 : HIGH_INTENT_PAGES.has(route.en) ? 0.9 : LOW_PRIORITY_UTILITY.has(route.en) ? 0.4 : 0.6,
                route.en === '/en/' ? 'weekly' : 'monthly',
            ),
        )
        .map((item) => (item.url === `${SITE_URL}/en/` ? { ...item, ...homeVideoSitemap() } : item))

    const staticEnPaths = new Set(Object.values(STATIC_ROUTES).map((r) => r.en))
    const englishDynamicEntries = getAllRoutePairs()
        .filter((pair) => pair.publishedEn && !pair.noIndex && !staticEnPaths.has(pair.en))
        .map((pair) => entry(pair.en, 0.85, 'weekly', fallbackDate))

    const teacherPlans = TEACHER_PLANS.map((plan) =>
        entry(`/scuole/piani/${plan.slug}/`, 0.75, 'monthly', latest(EDUCATION_REVIEWED_AT)),
    )

    return [
        ...staticEntries,
        ...englishStaticEntries,
        ...englishDynamicEntries,
        ...teacherPlans,
        ...categories,
        ...paths,
        ...modules,
        ...lessons,
        ...tips,
        ...templates,
        ...news,
    ].filter((item) => !isHeldFromIndex(item.url.slice(SITE_URL.length) || '/'))
}
