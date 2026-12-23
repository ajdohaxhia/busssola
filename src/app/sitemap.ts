import type { MetadataRoute } from 'next'
import { ALL_MODULES } from '@/data/modules/index'
import { LEARNING_PATHS } from '@/data/paths'
import { LIFE_HACKS } from '@/data/life-hacks'
import { CIVIC_TEMPLATES } from '@/data/templates'
import { CIVIC_NEWS } from '@/data/news'
import { CATEGORY_IDS } from '@/lib/categories'
import { SITE_URL, withTrailingSlash } from '@/lib/seo-core'
import { lessonPath } from '@/lib/lessonPath'
import { IL_POSTO_VUOTO } from '@/data/film'
import { EDUCATION_REVIEWED_AT, TEACHER_PLANS } from '@/data/education'
import { getAllRoutePairs, getPublishedEnStaticRoutes, STATIC_ROUTES } from '@/i18n/routes'
import { getIndexedAlternateLanguages, isHeldFromIndex } from '@/lib/indexing'

export const dynamic = 'force-static'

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
    '/confronti/',
    '/confronti/spid-cie-it-wallet/',
    '/confronti/truffe-come-riconoscerle/',
    '/bonus-2027/',
    '/isee-2027/',
    '/pensioni-2027/',
    '/guide/',
    '/guide/f24-acconti/',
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

/**
 * `lastmod` compare solo dove c'è una data di revisione vera della singola pagina.
 * `priority` e `changefreq` non ci sono: Google li ignora.
 */
function entry(path: string, ...reviewDates: (string | undefined)[]): MetadataRoute.Sitemap[number] {
    const normalizedPath = withTrailingSlash(path)
    const languages = getIndexedAlternateLanguages(normalizedPath)
    const lastModified = reviewDates.filter((d): d is string => Boolean(d)).sort().at(-1)
    return {
        url: `${SITE_URL}${normalizedPath}`,
        ...(lastModified ? { lastModified } : {}),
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
    const categories = CATEGORY_IDS.map((cat) => entry(`/moduli/categoria/${cat}/`))

    const modules = ALL_MODULES.map((module) =>
        entry(`/moduli/${module.id}/`, ...module.lessons.map((l) => l.lastReviewedAt)),
    )

    const lessons = ALL_MODULES.flatMap((module) =>
        module.lessons
            .filter((lesson) => lesson.status === 'published' && lesson.qualityGatePassed)
            .map((lesson) => entry(lessonPath(module.id, lesson), lesson.lastReviewedAt)),
    )

    const paths = LEARNING_PATHS.map((path) => entry(`/percorsi/${path.id}/`))
    const tips = LIFE_HACKS.map((hack) => entry(`/tips/${hack.slug}/`, hack.lastReviewedAt))
    const templates = CIVIC_TEMPLATES.map((tpl) => entry(`/modelli/${tpl.slug}/`, tpl.lastReviewedAt))
    const news = CIVIC_NEWS.map((item) => entry(`/novita/${item.slug}/`, item.date, item.lastReviewedAt))

    const staticEntries = staticRoutes
        .map((route) => entry(route))
        .map((item) => (item.url === `${SITE_URL}/` ? { ...item, ...homeVideoSitemap() } : item))

    const englishStaticEntries = getPublishedEnStaticRoutes()
        .filter((r) => !r.noIndex)
        .map((route) => entry(route.en))
        .map((item) => (item.url === `${SITE_URL}/en/` ? { ...item, ...homeVideoSitemap() } : item))

    const staticEnPaths = new Set(Object.values(STATIC_ROUTES).map((r) => r.en))
    const englishDynamicEntries = getAllRoutePairs()
        .filter((pair) => pair.publishedEn && !pair.noIndex && !staticEnPaths.has(pair.en))
        .map((pair) => entry(pair.en))

    const teacherPlans = TEACHER_PLANS.map((plan) => entry(`/scuole/piani/${plan.slug}/`, EDUCATION_REVIEWED_AT))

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
