/**
 * Verifica automatica integrità multilingua e i18n sull'export statico `out/`:
 * 1. Tutti gli URL italiani presenti prima della migrazione (scripts/baseline-it-urls.txt) esistono ancora.
 * 2. Nessun link interno rotto in qualsiasi pagina IT o EN in `out/`.
 * 3. Ogni pagina `/en/` ha `<html lang="en"`, `og:locale="en_GB"` e JSON-LD `WebSite` con `inLanguage="en-GB"`.
 * 4. Ogni pagina IT ha `<html lang="it"` e `og:locale="it_IT"`.
 * 5. Su ogni pagina `/en/`, nessun link interno verso una pagina italiana è privo di segnalazione
 *    (`data-it-only="true"` + `hreflang="it"`, salvo il selettore lingua `data-language-switch`).
 * 6. Ogni `hreflang` (`it`, `en`, `x-default`) nell'HTML e nella sitemap è reciproco e punta a pagine esistenti non-noindex.
 * 7. Nessuna chiave mancante tra dizionari IT/EN e nessun testo segnaposto nelle pagine EN pubblicate.
 * 8. Nessun titolo `<title>` duplicato col brand su `/en/` e parità di sezioni (`h2`/`h3`) tra IT e EN (salvo differenze intenzionali documentate).
 */
import fs from 'node:fs'
import path from 'node:path'
import { JSDOM } from 'jsdom'
import { itDictionary } from '../src/i18n/dictionaries/it'
import { enDictionary } from '../src/i18n/dictionaries/en'
import {
    getAllRoutePairs,
    getPublishedEnModuleIds,
    getPublishedEnStaticRoutes,
    getPublishedEnTemplateSlugs,
    LESSON_ROUTES,
} from '../src/i18n/routes'
import { ALL_MODULES } from '../src/data/modules/index'
import { CIVIC_TEMPLATES } from '../src/data/templates'
import { LIFE_HACKS } from '../src/data/life-hacks'
import { CATEGORY_IDS } from '../src/lib/categories'
import { EN_MODULES_MAP } from '../src/data/en/modules'
import { EN_TEMPLATES_MAP } from '../src/data/en/templates'
import { EN_TRUST_PAGES } from '../src/data/en/pages/trust'
import { getPublishedEnglishTips } from '../src/data/en/tips'
import { CIVIC_NEWS } from '../src/data/news'
import { EN_NEWS_MAP, getPublishedEnglishNews } from '../src/data/en/news'
import { NEWS_EN_SLUGS } from '../src/data/en/news/routeConfig'
import { TIP_ROUTE_CONFIG } from '../src/data/en/tips/routeConfig'
import { TIP_BADGE_LABELS_EN, TIP_CATEGORY_LABELS_EN } from '../src/data/en/tips/ui'
import { SITE_URL } from '../src/lib/seo-core'
import { HOLD_ENGLISH_FROM_INDEX } from '../src/data/seo/indexing'

const OUT_DIR = path.join(process.cwd(), 'out')
const BASELINE_FILE = path.join(process.cwd(), 'scripts/baseline-it-urls.txt')
const REDIRECTS_FILE = path.join(process.cwd(), 'public/_redirects')

const errors: string[] = []
function fail(msg: string) {
    errors.push(msg)
    console.error(`  ❌ ${msg}`)
}

function collectHtmlFiles(dir: string): string[] {
    const out: string[] = []
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) out.push(...collectHtmlFiles(full))
        else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full)
    }
    return out.sort()
}

function checkDictionaryParity(a: unknown, b: unknown, prefix = ''): void {
    if (typeof a === 'string' && typeof b === 'string') {
        if (!a.trim()) fail(`Empty IT dictionary value at ${prefix}`)
        if (!b.trim()) fail(`Empty EN dictionary value at ${prefix}`)
        if (/TODO|TBD|\[inserire/i.test(b)) fail(`Placeholder text in EN dictionary at ${prefix}: ${b}`)
        return
    }
    if (Array.isArray(a) && Array.isArray(b)) {
        if (a.length !== b.length) {
            fail(`Dictionary array length mismatch at ${prefix}: IT=${a.length}, EN=${b.length}`)
            return
        }
        a.forEach((item, idx) => checkDictionaryParity(item, b[idx], `${prefix}[${idx}]`))
        return
    }
    if (a && b && typeof a === 'object' && typeof b === 'object') {
        const keysA = Object.keys(a as Record<string, unknown>).sort()
        const keysB = Object.keys(b as Record<string, unknown>).sort()
        for (const k of keysA) {
            if (!keysB.includes(k)) fail(`Missing EN dictionary key: ${prefix ? `${prefix}.` : ''}${k}`)
        }
        for (const k of keysB) {
            if (!keysA.includes(k)) fail(`Extra EN dictionary key not in IT: ${prefix ? `${prefix}.` : ''}${k}`)
        }
        for (const k of keysA) {
            if (keysB.includes(k)) {
                checkDictionaryParity(
                    (a as Record<string, unknown>)[k],
                    (b as Record<string, unknown>)[k],
                    prefix ? `${prefix}.${k}` : k,
                )
            }
        }
        return
    }
    fail(`Dictionary type mismatch at ${prefix}`)
}

function loadLegacyRedirectSources(): Set<string> {
    const set = new Set<string>()
    if (!fs.existsSync(REDIRECTS_FILE)) return set
    for (const line of fs.readFileSync(REDIRECTS_FILE, 'utf8').split('\n')) {
        const trimmed = line.trim()
        if (!trimmed || trimmed.startsWith('#')) continue
        const from = trimmed.split(/\s+/)[0]
        if (from) set.add(from)
    }
    return set
}

function resolveOutFile(hrefPath: string): string | null {
    const clean = hrefPath.split('#')[0].split('?')[0]
    if (!clean.startsWith('/')) return null

    if (clean === '/') {
        const idx = path.join(OUT_DIR, 'index.html')
        return fs.existsSync(idx) ? idx : null
    }

    const rel = clean.replace(/^\//, '')
    const direct = path.join(OUT_DIR, rel)
    if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct

    const asIndex = path.join(OUT_DIR, rel.replace(/\/$/, ''), 'index.html')
    if (fs.existsSync(asIndex) && fs.statSync(asIndex).isFile()) return asIndex

    const asHtml = path.join(OUT_DIR, `${rel.replace(/\/$/, '')}.html`)
    if (fs.existsSync(asHtml) && fs.statSync(asHtml).isFile()) return asHtml

    return null
}

function isStaticAssetPath(cleanPath: string): boolean {
    return (
        cleanPath === '/feed.xml' ||
        cleanPath === '/en/feed.xml' ||
        cleanPath === '/search-index.json' ||
        cleanPath === '/en/search-index.json' ||
        cleanPath === '/sitemap.xml' ||
        cleanPath === '/robots.txt' ||
        cleanPath === '/manifest.json' ||
        cleanPath.startsWith('/images/') ||
        cleanPath.startsWith('/film/') ||
        /\.(png|jpg|jpeg|webp|svg|ico|xml|json|txt|pdf)$/i.test(cleanPath)
    )
}

interface IntentionalHeadingDiff {
    h2Delta: number
    h3Delta: number
    reason: string
}

/**
 * Differenze intenzionali ed esplicite nel numero di heading (`en - it`) per le pagine tradotte.
 * Ogni altra differenza tra `h2` o `h3` tra versione italiana e versione inglese fa fallire la validazione.
 */
const INTENTIONAL_HEADING_DIFFS: Record<string, IntentionalHeadingDiff> = {
    '/en/': {
        h2Delta: 2,
        h3Delta: 0,
        reason: 'Includes "Available in English right now" index box (+1 h2) and "Deadlines, alerts and tools" heading (+1 h2).',
    },
    '/en/terms/': {
        h2Delta: 2,
        h3Delta: 0,
        reason: 'Includes two separated sections after the translated Italian text: "Official sources prevail" and "Mandatory domain disclaimers" required by AGENTS.md.',
    },
    '/en/editorial-method/': {
        h2Delta: 1,
        h3Delta: 0,
        reason: 'Includes one separated "Note on English translations" section at the bottom.',
    },
    '/en/guides/': {
        h2Delta: 2 - ALL_MODULES.length,
        h3Delta: getPublishedEnModuleIds().length + getPublishedEnTemplateSlugs().length,
        reason: 'Catalogue displays only translated EN modules and linked EN templates rather than all untranslated IT module h2 cards.',
    },
    '/en/guides/identity-documents/': {
        h2Delta: 1,
        h3Delta: 3,
        reason: 'Adds 3 Related Document Kits (+1 h2, +3 h3).',
    },
    '/en/guides/electronic-id-card-cie/': {
        h2Delta: 1,
        h3Delta: 1,
        reason: 'Adds Related Document Kits section (+1 h2, +1 h3 for cie kit).',
    },
    '/en/guides/change-of-residence/': {
        h2Delta: 1,
        h3Delta: 1,
        reason: 'Adds Related Document Kits section (+1 h2, +1 h3 for cambio-residenza kit).',
    },
    '/en/guides/identity-documents-advanced/': {
        h2Delta: 1,
        h3Delta: 3,
        reason: 'Adds 3 Related Document Kits (+1 h2, +3 h3).',
    },
    '/en/guides/immigration-and-permits/': {
        h2Delta: 1,
        h3Delta: 3,
        reason: 'Adds 3 Related Document Kits (+1 h2, +3 h3).',
    },
    '/en/guides/housing-and-residence/': {
        h2Delta: 1,
        h3Delta: 3,
        reason: 'Adds 3 Related Document Kits (+1 h2, +3 h3 for cambio-residenza, contratto-affitto, volture-utenze).',
    },
    '/en/guides/healthcare-and-ssn/': {
        h2Delta: 1,
        h3Delta: 1,
        reason: 'Adds 1 Related Document Kit (+1 h2, +1 h3 for fse-scelta-medico).',
    },
    '/en/guides/work-and-unemployment/': {
        h2Delta: 1,
        h3Delta: 2,
        reason: 'Adds 2 Related Document Kits (+1 h2, +2 h3 for naspi-com, dimissioni-telematiche).',
    },
    '/en/guides/account-security/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 1 IT-only held-back lesson (+1 h2).',
    },
    '/en/guides/privacy-and-security-checkup/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 1 IT-only held-back lesson (+1 h2).',
    },
    '/en/guides/sextortion-and-blackmail/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 2 IT-only held-back lessons (+1 h2).',
    },
    '/en/guides/sextortion-advanced-protocols/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 1 IT-only held-back lesson (+1 h2).',
    },
    '/en/guides/cyberstalking-legal-protection-and-spyware/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 1 IT-only held-back lesson (+1 h2).',
    },
    '/en/guides/smartphone-privacy/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 1 IT-only held-back lesson (+1 h2).',
    },
    '/en/guides/advanced-digital-security/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 3 IT-only held-back lessons (+1 h2).',
    },
    '/en/guides/school-and-digital-family/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 3 IT-only held-back lessons (+1 h2).',
    },
    '/en/guides/school-and-family-deep-dive/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 1 IT-only held-back lesson (+1 h2).',
    },
    '/en/guides/family-and-minors/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 1 IT-only held-back lesson (+1 h2).',
    },
    '/en/guides/older-adults-and-caregivers/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 5 IT-only held-back lessons (+1 h2).',
    },
    '/en/guides/disability-and-law-104/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 1 IT-only held-back lesson (+1 h2).',
    },
    '/en/tools/procedure-finder/': {
        h2Delta: 1,
        h3Delta: 4,
        reason: 'Adds a visible FAQ section (+1 h2, +4 h3) required by the EN tool page.',
    },
    '/en/tools/benefits-finder/': {
        h2Delta: 1,
        h3Delta: 5,
        reason: 'Adds a visible FAQ section (+1 h2, +5 h3) required by the EN tool page.',
    },
    '/en/tools/net-salary-calculator/': {
        h2Delta: 1,
        h3Delta: 5,
        reason: 'Adds a visible FAQ section (+1 h2, +5 h3) required by the EN tool page.',
    },
    '/en/tools/thirteenth-month-pay-calculator/': {
        h2Delta: 1,
        h3Delta: 5,
        reason: 'Adds a visible FAQ section (+1 h2, +5 h3) required by the EN tool page.',
    },
    '/en/guides/money-banking-and-scams/': {
        h2Delta: 0,
        h3Delta: 0,
        reason: 'Separates 3 IT-only held-back lessons (+1 h2).',
    },
    '/en/guides/benefits-and-isee/': {
        h2Delta: 1,
        h3Delta: 3,
        reason: 'Adds 3 Related Document Kits (+1 h2, +3 h3).',
    },
    '/en/guides/taxes-and-citizens/': {
        h2Delta: 1,
        h3Delta: 4,
        reason: 'Adds 4 Related Document Kits (+1 h2, +4 h3).',
    },
    '/en/guides/pensions-and-social-security/': {
        h2Delta: 1,
        h3Delta: 4,
        reason: 'Adds Related Document Kits section (+1 h2, +4 h3).',
    },
    '/en/guides/tax-bills-and-collections/': {
        h2Delta: 1,
        h3Delta: 1,
        reason: 'Adds 1 Related Document Kit (+1 h2, +1 h3).',
    },
    '/en/guides/self-employment-and-vat/': {
        h2Delta: 1,
        h3Delta: 1,
        reason: 'Adds 1 Related Document Kit (+1 h2, +1 h3).',
    },
    '/en/guides/property-cadastre-imu-and-inheritance/': {
        h2Delta: 1,
        h3Delta: 3,
        reason: 'Adds Related Document Kits section (+1 h2, +3 h3).',
    },
    '/en/templates/': {
        h2Delta: Object.keys(EN_TEMPLATES_MAP).length - CIVIC_TEMPLATES.length,
        h3Delta: 0,
        reason: 'Catalogue displays only translated English kits rather than all untranslated Italian kit cards.',
    },
    '/en/checklists/': {
        h2Delta: 0,
        h3Delta:
            ALL_MODULES.flatMap((m) =>
                m.lessons.filter(
                    (l) =>
                        l.status === 'published' &&
                        LESSON_ROUTES[`${m.id}/${l.id}`]?.publishedEn &&
                        EN_MODULES_MAP[m.id]?.lessons[l.id]?.checklist?.length,
                ),
            ).length -
            ALL_MODULES.flatMap((m) =>
                m.lessons.filter((l) => l.status === 'published' && l.checklist && l.checklist.length > 0),
            ).length,
        reason: 'Displays checklists only from guides currently translated into English rather than untranslated Italian checklists.',
    },
    '/en/sitemap/': {
        h2Delta: -2,
        h3Delta: (() => {
            const pubModIds = new Set(getPublishedEnModuleIds())
            const pubTplSlugs = new Set(getPublishedEnTemplateSlugs())
            const enH3 =
                CATEGORY_IDS.filter((id) => ALL_MODULES.some((m) => pubModIds.has(m.id) && m.category === id)).length +
                CATEGORY_IDS.filter((id) =>
                    CIVIC_TEMPLATES.some((t) => pubTplSlugs.has(t.slug) && t.category === id),
                ).length
            const itH3 =
                CATEGORY_IDS.filter((id) => ALL_MODULES.some((m) => m.category === id)).length +
                (ALL_MODULES.some((m) => !m.category || !CATEGORY_IDS.includes(m.category)) ? 1 : 0) +
                CATEGORY_IDS.filter((id) => LIFE_HACKS.some((h) => h.category === id)).length +
                CATEGORY_IDS.filter((id) => CIVIC_TEMPLATES.some((t) => t.category === id)).length
            return enH3 - itH3
        })(),
        reason: 'English sitemap lists currently translated English guides, kits and hubs.',
    },
    '/en/tools/': {
        h2Delta: -4,
        h3Delta: 5,
        reason: 'EN hub shows five available tools (one h3 per card) instead of the Italian directory h2 sections.',
    },
}

function normalizeNumericToken(raw: string): string {
    // Normalizza separatori italiani (es. 1.000,50) e inglesi (es. 1,000.50)
    if (/^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(raw)) {
        return raw.replace(/\./g, '').replace(',', '.')
    }
    if (/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(raw)) {
        return raw.replace(/,/g, '')
    }
    if (/^\d+,\d+$/.test(raw)) {
        return raw.replace(',', '.')
    }
    return raw
}

function sortedCounts(values: string[]): string {
    return [...values].sort().join(' | ')
}

function extractFactTokens(text: string) {
    const urls = [...text.matchAll(/https?:\/\/[^\s"'<>]+|mailto:[^\s"'<>]+|tel:[^\s"'<>]+/gi)].map((m) =>
        m[0].replace(/[.,;)]+$/, ''),
    )
    const strippedUrls = text.replace(/https?:\/\/[^\s"'<>]+|mailto:[^\s"'<>]+|tel:[^\s"'<>]+/gi, ' ')
    const dates = [...strippedUrls.matchAll(/\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b/g)].map((m) => m[0])
    const phones = [
        ...strippedUrls.matchAll(
            /\b(?:112|113|114|115|117|118|1522|199\s*\d{3}\s*\d{3}|800\s*\d{3,}|0\d{1,3}[\s.-]\d{5,8})\b/g,
        ),
    ].map((m) => m[0].replace(/\D/g, ''))
    const laws = [
        ...strippedUrls.matchAll(
            /\b(?:art(?:icle|icolo|\.)\s*\d+(?:\s*(?:bis|ter|quater))?|d\.?\s*lgs\.?\s*n?\.?\s*\d+(?:\/\d+)?|l\.?\s*n?\.?\s*\d+(?:\/\d+)?|d\.?\s*p\.?\s*r\.?\s*\d+(?:\/\d+)?)\b/gi,
        ),
    ].map((m) => m[0].replace(/\s+/g, ' ').toLowerCase().replace(/\b(?:article|articolo)\b/g, 'art.'))

    // Estrai numeri e importi (escludendo URL, gestendo suffissi IT come "45gg")
    const numbers = [...strippedUrls.matchAll(/\b\d+(?:[.,]\d+)*(?=(?:gg|min|h)?\b)/g)].map((m) =>
        normalizeNumericToken(m[0]),
    )
    const euroCount = (strippedUrls.match(/€|\beur\b/gi) ?? []).length

    return {
        urls: sortedCounts(urls),
        dates: sortedCounts(dates),
        phones: sortedCounts(phones),
        laws: sortedCounts(laws),
        numbers: sortedCounts(numbers),
        euroCount,
    }
}

function checkLessonAndTemplateParity() {
    let lessonsChecked = 0
    let templatesChecked = 0

    for (const [moduleId, enMod] of Object.entries(EN_MODULES_MAP)) {
        const baseMod = ALL_MODULES.find((m) => m.id === moduleId)
        if (!baseMod) {
            fail(`Translated EN module references missing IT module: ${moduleId}`)
            continue
        }

        for (const [lessonId, enLesson] of Object.entries(enMod.lessons)) {
            const baseLesson = baseMod.lessons.find((l) => l.id === lessonId)
            if (!baseLesson) {
                fail(`Translated EN lesson references missing IT lesson: ${moduleId}/${lessonId}`)
                continue
            }

            const requiredTranslatedFields = [
                'subtitle',
                'synthesis',
                'whatIsHappening',
                'scenario',
                'question',
                'whenToDo',
                'whereToDo',
                'estimatedCosts',
                'timeToComplete',
                'practicalDisclaimer',
                'prerequisites',
                'whatToPrepare',
                'whatYouNeed',
                'steps',
                'doNow',
                'commonErrors',
                'dontDo',
                'ifYouHaveProblems',
                'askHelpWhen',
                'whoCanHelp',
                'warningSigns',
                'preserveEvidence',
                'checklist',
                'faqs',
            ] as const

            for (const field of requiredTranslatedFields) {
                const itVal = (baseLesson as unknown as Record<string, unknown>)[field]
                const hasIt = Array.isArray(itVal) ? itVal.length > 0 : Boolean(itVal)
                const enVal = (enLesson as unknown as Record<string, unknown>)[field]
                if (hasIt && !enVal) {
                    fail(`Untranslated fallback field in ${moduleId}/${lessonId}: missing "${field}" in EN overlay`)
                }
            }

            const countChecks: [string, number, number][] = [
                ['steps/doNow', (baseLesson.steps || baseLesson.doNow || []).length, (enLesson.steps || enLesson.doNow || []).length],
                ['faqs', (baseLesson.faqs ?? []).length, (enLesson.faqs ?? []).length],
                ['checklist', (baseLesson.checklist ?? []).length, (enLesson.checklist ?? []).length],
                ['commonErrors', (baseLesson.commonErrors ?? []).length, (enLesson.commonErrors ?? []).length],
                ['dontDo', (baseLesson.dontDo ?? []).length, (enLesson.dontDo ?? []).length],
                ['warningSigns', (baseLesson.warningSigns ?? []).length, (enLesson.warningSigns ?? []).length],
                ['preserveEvidence', (baseLesson.preserveEvidence ?? []).length, (enLesson.preserveEvidence ?? []).length],
                ['prerequisites', (baseLesson.prerequisites ?? []).length, (enLesson.prerequisites ?? []).length],
                ['whatToPrepare', (baseLesson.whatToPrepare ?? []).length, (enLesson.whatToPrepare ?? []).length],
                ['ifYouHaveProblems', (baseLesson.ifYouHaveProblems ?? []).length, (enLesson.ifYouHaveProblems ?? []).length],
                ['officialLinksV2', (baseLesson.officialLinksV2 ?? []).length, (enLesson.officialLinksV2 ?? []).length],
                ['sources', baseLesson.sources.length, enLesson.sources.length],
            ]

            for (const [field, itLen, enLen] of countChecks) {
                if (itLen !== enLen) {
                    fail(`Parity mismatch in ${moduleId}/${lessonId} (${field}): IT=${itLen}, EN=${enLen}`)
                }
            }

            const itText = [
                baseLesson.title,
                baseLesson.summary,
                baseLesson.synthesis,
                baseLesson.whatIsHappening,
                baseLesson.scenario,
                baseLesson.question,
                baseLesson.whenToDo,
                baseLesson.whereToDo,
                baseLesson.estimatedCosts,
                baseLesson.timeToComplete,
                ...(baseLesson.prerequisites ?? []),
                ...(baseLesson.whatToPrepare ?? []),
                ...(baseLesson.steps ?? baseLesson.doNow ?? []),
                ...(baseLesson.warningSigns ?? []),
                ...(baseLesson.preserveEvidence ?? []),
                ...(baseLesson.commonErrors ?? []),
                ...(baseLesson.dontDo ?? []),
                ...(baseLesson.ifYouHaveProblems ?? []),
                ...(baseLesson.askHelpWhen ?? []),
                ...(baseLesson.whoCanHelp ?? []),
                ...(baseLesson.checklist ?? []),
                ...(baseLesson.faqs ?? []).flatMap((f) => [f.q, f.a]),
                ...(baseLesson.sources ?? []).flatMap((s) => [s.title, s.usedFor, s.url, s.lastCheckedAt]),
                ...(baseLesson.officialLinksV2 ?? []).flatMap((o) => [o.useWhen, ...o.beforeOpening, o.warning ?? '', o.url ?? '']),
            ]
                .filter(Boolean)
                .join('\n')

            const enText = [
                enLesson.title,
                enLesson.summary,
                enLesson.synthesis,
                enLesson.whatIsHappening,
                enLesson.scenario,
                enLesson.question,
                enLesson.whenToDo,
                enLesson.whereToDo,
                enLesson.estimatedCosts,
                enLesson.timeToComplete,
                ...(enLesson.prerequisites ?? []),
                ...(enLesson.whatToPrepare ?? []),
                ...(enLesson.steps ?? enLesson.doNow ?? []),
                ...(enLesson.warningSigns ?? []),
                ...(enLesson.preserveEvidence ?? []),
                ...(enLesson.commonErrors ?? []),
                ...(enLesson.dontDo ?? []),
                ...(enLesson.ifYouHaveProblems ?? []),
                ...(enLesson.askHelpWhen ?? []),
                ...(enLesson.whoCanHelp ?? []),
                ...(enLesson.checklist ?? []),
                ...(enLesson.faqs ?? []).flatMap((f) => [f.q, f.a]),
                ...baseLesson.sources.map((s, idx) => `${enLesson.sources[idx]?.title ?? ''} ${enLesson.sources[idx]?.usedFor ?? ''} ${s.url} ${s.lastCheckedAt}`),
                ...(enLesson.officialLinksV2 ?? []).flatMap((o, idx) => [
                    o.useWhen,
                    ...o.beforeOpening,
                    o.warning ?? '',
                    baseLesson.officialLinksV2?.[idx]?.url ?? '',
                ]),
            ]
                .filter(Boolean)
                .join('\n')

            const itTokens = extractFactTokens(itText)
            const enTokens = extractFactTokens(enText)

            if (itTokens.numbers !== enTokens.numbers) {
                fail(`Numbers mismatch in ${moduleId}/${lessonId}: IT=[${itTokens.numbers}] vs EN=[${enTokens.numbers}]`)
            }
            if (itTokens.euroCount !== enTokens.euroCount) {
                fail(`Euro currency symbol mismatch in ${moduleId}/${lessonId}: IT=${itTokens.euroCount} vs EN=${enTokens.euroCount}`)
            }
            if (itTokens.dates !== enTokens.dates) {
                fail(`Date mismatch in ${moduleId}/${lessonId}: IT=[${itTokens.dates}] vs EN=[${enTokens.dates}]`)
            }
            if (itTokens.laws !== enTokens.laws) {
                fail(`Law article mismatch in ${moduleId}/${lessonId}: IT=[${itTokens.laws}] vs EN=[${enTokens.laws}]`)
            }
            if (itTokens.phones !== enTokens.phones) {
                fail(`Phone number mismatch in ${moduleId}/${lessonId}: IT=[${itTokens.phones}] vs EN=[${enTokens.phones}]`)
            }
            if (itTokens.urls !== enTokens.urls) {
                fail(`URL mismatch in ${moduleId}/${lessonId}: IT=[${itTokens.urls}] vs EN=[${enTokens.urls}]`)
            }
            lessonsChecked++
        }
    }

    for (const [slug, enTpl] of Object.entries(EN_TEMPLATES_MAP)) {
        const baseTpl = CIVIC_TEMPLATES.find((t) => t.slug === slug)
        if (!baseTpl) {
            fail(`Translated EN template references missing IT template: ${slug}`)
            continue
        }
        const tplChecks: [string, number, number][] = [
            ['documents', baseTpl.documents.length, enTpl.documents.length],
            ['steps', baseTpl.steps.length, enTpl.steps.length],
            ['dontForget', baseTpl.dontForget.length, enTpl.dontForget.length],
            ['sources', baseTpl.sources.length, enTpl.sources.length],
        ]
        for (const [field, itLen, enLen] of tplChecks) {
            if (itLen !== enLen) {
                fail(`Template parity mismatch in ${slug} (${field}): IT=${itLen}, EN=${enLen}`)
            }
        }
        const itText = [baseTpl.title, baseTpl.summary, baseTpl.whenToUse, ...baseTpl.documents, ...baseTpl.steps, ...baseTpl.dontForget, ...baseTpl.sources.map((s) => `${s.url} ${s.lastCheckedAt}`)].join('\n')
        const enText = [enTpl.title, enTpl.summary, enTpl.whenToUse, ...enTpl.documents, ...enTpl.steps, ...enTpl.dontForget, ...baseTpl.sources.map((s) => `${s.url} ${s.lastCheckedAt}`)].join('\n')
        const itTokens = extractFactTokens(itText)
        const enTokens = extractFactTokens(enText)
        if (itTokens.numbers !== enTokens.numbers || itTokens.urls !== enTokens.urls || itTokens.dates !== enTokens.dates || itTokens.phones !== enTokens.phones) {
            fail(`Fact parity mismatch in EN template ${slug}`)
        }
        templatesChecked++
    }

    console.log(`  ✅ Content parity verified: ${lessonsChecked} EN lessons, ${templatesChecked} EN templates`)
}

function countHeadings(htmlFilePath: string): { h2: number; h3: number } {
    const html = fs.readFileSync(htmlFilePath, 'utf8').replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, '')
    return {
        h2: (html.match(/<h2[\s>]/gi) ?? []).length,
        h3: (html.match(/<h3[\s>]/gi) ?? []).length,
    }
}

interface PageMeta {
    file: string
    urlPath: string
    isEn: boolean
    noIndex: boolean
    alternates: Record<string, string>
}

function main() {
    console.log('🌐 Running i18n, baseline, link & hreflang validation...')

    if (!fs.existsSync(OUT_DIR)) {
        fail('Missing out/ directory. Run `npm run build` first.')
        process.exit(1)
    }

    // 1. Dictionary parity & placeholder check & 199 helpline check
    checkDictionaryParity(itDictionary, enDictionary)
    if (/freephone/i.test(JSON.stringify(EN_TRUST_PAGES))) {
        fail('EN trust pages must never describe 199 284 284 as freephone')
    }
    checkLessonAndTemplateParity()

    // 2. Baseline Italian URLs preservation
    if (!fs.existsSync(BASELINE_FILE)) {
        fail(`Missing baseline file: ${BASELINE_FILE}`)
    } else {
        const baselineLines = fs
            .readFileSync(BASELINE_FILE, 'utf8')
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean)
        let missingIt = 0
        for (const relPath of baselineLines) {
            if (!fs.existsSync(path.join(process.cwd(), relPath))) {
                fail(`Baseline Italian file missing after changes: ${relPath}`)
                missingIt++
            }
        }
        console.log(`  ✅ Baseline IT preservation: ${baselineLines.length - missingIt}/${baselineLines.length} files intact`)
    }

    // 3. Published EN static routes + artifacts exist
    for (const r of getPublishedEnStaticRoutes()) {
        if (!resolveOutFile(r.en)) {
            fail(`Published EN route missing in out/: ${r.en}`)
        }
    }
    for (const requiredFile of [
        '404.html',
        'en/404.html',
        'en/search-index.json',
        'en/feed.xml',
        'search-index.json',
        'feed.xml',
        'robots.txt',
        'sitemap.xml',
    ]) {
        if (!fs.existsSync(path.join(OUT_DIR, requiredFile))) {
            fail(`Missing expected output artifact: out/${requiredFile}`)
        }
    }

    // 3-bis. Published EN life hacks exist in out/ and match the routeConfig gate
    const enTips = getPublishedEnglishTips()
    const heldTips = LIFE_HACKS.length - enTips.length
    const heldByConfig = Object.keys(TIP_ROUTE_CONFIG).filter((slug) => !TIP_ROUTE_CONFIG[slug].publishedEn).length
    if (heldTips !== heldByConfig) {
        fail(`Held EN life hacks (${heldTips}) do not match routeConfig (${heldByConfig})`)
    }
    let missingTips = 0
    for (const tip of enTips) {
        const rel = `en/tips/${tip.slug}/index.html`
        if (!fs.existsSync(path.join(OUT_DIR, rel))) {
            fail(`Published EN life hack missing in out/: ${rel}`)
            missingTips++
        }
    }
    console.log(`  ✅ Published EN life hacks: ${enTips.length - missingTips}/${enTips.length} (${heldTips} held)`)

    // 3-ter. Published EN news: one slug per translation, same list lengths as Italian, page in out/
    for (const slug of new Set([...Object.keys(EN_NEWS_MAP), ...Object.keys(NEWS_EN_SLUGS)])) {
        const base = CIVIC_NEWS.find((item) => item.slug === slug)
        const overlay = EN_NEWS_MAP[slug]
        if (!base || !overlay || !NEWS_EN_SLUGS[slug]) {
            fail(`EN news without Italian item, translation or slug: ${slug}`)
            continue
        }
        for (const field of ['body', 'whatChanged', 'whatToDo'] as const) {
            if (base[field].length !== overlay[field].length) {
                fail(`EN news parity mismatch in ${slug} (${field}): IT=${base[field].length}, EN=${overlay[field].length}`)
            }
        }
    }
    const enNews = getPublishedEnglishNews()
    if (new Set(enNews.map((item) => item.slug)).size !== enNews.length) fail('Duplicate EN news slug')
    for (const item of enNews) {
        if (!fs.existsSync(path.join(OUT_DIR, `en/news/${item.slug}/index.html`))) {
            fail(`Published EN news missing in out/: ${item.slug}`)
        }
    }
    console.log(`  ✅ Published EN news: ${enNews.length}/${CIVIC_NEWS.length}`)

    // 4. Scan all HTML files in out/ (lightweight regex for head/links, JSDOM only for /en/ pages)
    const legacyRedirects = loadLegacyRedirectSources()
    const htmlFiles = collectHtmlFiles(OUT_DIR)
    const pagesByUrl = new Map<string, PageMeta>()

    for (const file of htmlFiles) {
        const rel = path.relative(OUT_DIR, file).replace(/\\/g, '/')
        const isEn = rel === 'en.html' || rel.startsWith('en/')
        const html = fs.readFileSync(file, 'utf8')
        const isLegacyNumericLesson = /\/lezione\/\d+\/index\.html$/.test(rel)

        const langMatch = html.match(/<html\b[^>]*\blang="([^"]+)"/i)
        const htmlLang = langMatch?.[1] ?? null
        const expectedLang = isEn ? 'en' : 'it'
        if (htmlLang !== expectedLang) {
            fail(`Wrong <html lang="${htmlLang}"> in out/${rel} (expected "${expectedLang}")`)
        }

        const ogLocaleMatch = html.match(/<meta\s+property="og:locale"\s+content="([^"]+)"/i)
        const ogLocale = ogLocaleMatch?.[1] ?? null
        const expectedOgLocale = isEn ? 'en_GB' : 'it_IT'
        if (!isLegacyNumericLesson && ogLocale !== expectedOgLocale) {
            fail(`Wrong og:locale="${ogLocale}" in out/${rel} (expected "${expectedOgLocale}")`)
        }

        const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)
        const noIndex = (robotsMatch?.[1] ?? '').toLowerCase().includes('noindex')

        const alternates: Record<string, string> = {}
        const linkMatches = html.matchAll(/<link\b([^>]*\brel="alternate"[^>]*)>/gi)
        for (const lm of linkMatches) {
            const attrs = lm[1]
            const hl = attrs.match(/\bhreflang="([^"]+)"/i)?.[1]
            const href = attrs.match(/\bhref="([^"]+)"/i)?.[1]
            if (hl && href) alternates[hl.toLowerCase()] = href
        }

        if (noIndex && Object.keys(alternates).length > 0) {
            fail(`noindex page out/${rel} must not declare hreflang alternates`)
        }

        const canonical = html.match(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]+)"/i)?.[1]
        let urlPath =
            rel === 'index.html'
                ? '/'
                : rel.endsWith('/index.html')
                  ? `/${rel.slice(0, -'/index.html'.length)}/`
                  : `/${rel}`
        if (!isLegacyNumericLesson && !noIndex && canonical && canonical.startsWith(SITE_URL)) {
            urlPath = canonical.slice(SITE_URL.length) || '/'
        }
        pagesByUrl.set(urlPath, { file: rel, urlPath, isEn, noIndex, alternates })

        // Verify all internal <a href="/..."> across ALL HTML pages
        const anchorMatches = html.matchAll(/<a\b([^>]*\bhref="(\/[^"]*)"[^>]*)>/gi)
        for (const am of anchorMatches) {
            const attrs = am[1]
            const rawHref = am[2]
            if (rawHref.startsWith('//')) continue
            const cleanPath = rawHref.split('#')[0].split('?')[0]
            if (!cleanPath) continue

            if (!resolveOutFile(cleanPath) && !legacyRedirects.has(cleanPath)) {
                fail(`Broken internal link "${rawHref}" in out/${rel}`)
            }

            if (isEn && !isStaticAssetPath(cleanPath)) {
                const pointsToEn = cleanPath === '/en' || cleanPath.startsWith('/en/')
                if (!pointsToEn) {
                    const isLanguageSwitch = /\bdata-language-switch="/i.test(attrs)
                    const hasFlag = /\bdata-it-only="true"/i.test(attrs)
                    const hasHreflang = /\bhreflang="it"/i.test(attrs)
                    if (!isLanguageSwitch && (!hasFlag || !hasHreflang)) {
                        fail(
                            `Unflagged Italian internal link "${rawHref}" on EN page out/${rel} (missing data-it-only="true" or hreflang="it")`,
                        )
                    }
                }
            }
        }

        if (isEn) {
            // Gli importi nelle pagine inglesi usano il formato inglese: €1,000.50, mai 1.000,50€
            // (esclusi i titoli originali marcati lang="it")
            const visibleText = html.replace(/<span lang="it">[^<]*<\/span>/g, ' ').replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')
            const italianAmount = visibleText.match(/(?<![\d.,])(?:\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+,\d{2})\s?(?:€|euros?\b)|€\s?(?:\d{1,3}(?:\.\d{3})+|\d+,\d{2}(?!\d))/i)
            if (italianAmount) fail(`Italian number format in out/${rel}: "${italianAmount[0]}"`)

            const dom = new JSDOM(html)
            try {
                const doc = dom.window.document
                const pageTitle = doc.title.trim()
                if (!pageTitle) {
                    fail(`Missing <title> in out/${rel}`)
                } else if ((pageTitle.match(/busssola/gi) ?? []).length > 1) {
                    fail(`Duplicate brand name in <title> of out/${rel}: "${pageTitle}"`)
                }
                const jsonLdNodes = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'))
                const hasEnWebsite = jsonLdNodes.some((node) => {
                    const text = node.textContent ?? ''
                    return text.includes('"@type":"WebSite"') && text.includes('"inLanguage":"en-GB"')
                })
                if (!hasEnWebsite) {
                    fail(`Missing WebSite JSON-LD with inLanguage "en-GB" in out/${rel}`)
                }

                for (const el of Array.from(doc.body?.querySelectorAll('script, style, template') ?? [])) {
                    el.remove()
                }
                const visibleText = doc.body?.textContent ?? ''
                if (/\bTODO\b|\bTBD\b|\[inserire|\bundefined\b/.test(visibleText)) {
                    fail(`Placeholder or undefined text found in visible content of out/${rel}`)
                }
                if (/\bfreephone\b/i.test(visibleText)) {
                    fail(`Inaccurate "freephone" claim found on EN page out/${rel}`)
                }

                // No untranslated Italian UI labels in /en/: tip badges, tip category
                // breadcrumbs/filters and the tips catalogue chrome must be English.
                // Cheap regex on the rendered HTML (no second DOM traversal) and no
                // false positives from long Italian titles in the "Italian only" cards.
                const italianUiLabels = new Set<string>([
                    'Tutti i temi',
                    'Cerca un tip',
                    'Leggi tip',
                    'Tipo di beneficio',
                    'Nessun trucco trovato',
                    'Tutti i Life Hacks',
                    'Reset Filtri',
                    'Argomento',
                    ...Object.keys(TIP_BADGE_LABELS_EN).filter((label) => label !== 'Privacy'),
                    ...Object.keys(TIP_CATEGORY_LABELS_EN).filter(
                        (id) => id !== 'privacy' && id !== 'bonus',
                    ),
                ])
                const flaggedItalianLabels: string[] = []
                for (const label of italianUiLabels) {
                    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
                    if (new RegExp(`>\\s*${escaped}\\s*<`).test(html)) flaggedItalianLabels.push(label)
                }
                if (flaggedItalianLabels.length > 0) {
                    fail(
                        `Untranslated Italian UI labels in out/${rel}: ${Array.from(new Set(flaggedItalianLabels))
                            .sort()
                            .join(', ')}`,
                    )
                }
                if (rel.startsWith('en/guides/') && !rel.endsWith('en/guides/index.html') && rel.split('/').length >= 4) {
                    const hasHowToOrCourse = jsonLdNodes.some((node) => {
                        const t = node.textContent ?? ''
                        return (t.includes('"@type":"Course"') || t.includes('"@type":"HowTo"') || t.includes('"@type":"Article"')) && t.includes('"inLanguage":"en-GB"')
                    })
                    // Le pagine categoria sono elenchi: il tipo corretto è CollectionPage.
                    const isCategoryPage = rel.startsWith('en/guides/category/')
                    const hasCollection = jsonLdNodes.some((node) => {
                        const t = node.textContent ?? ''
                        return t.includes('"@type":"CollectionPage"') && t.includes('"inLanguage":"en-GB"')
                    })
                    if (isCategoryPage ? !hasCollection : !hasHowToOrCourse) {
                        fail(`Missing en-GB Course/Article/HowTo JSON-LD in out/${rel}`)
                    }
                    if (!visibleText.toLowerCase().includes('courtesy translation')) {
                        fail(`Missing courtesy translation notice in out/${rel}`)
                    }
                    if (
                        rel.startsWith('en/guides/healthcare-and-ssn/') &&
                        rel.split('/').length >= 5 &&
                        !(visibleText.includes('112') && visibleText.includes('Telefono Amico'))
                    ) {
                        fail(`Missing mandatory SSN Health disclaimer in out/${rel}`)
                    }
                    if (
                        (rel === 'en/guides/understanding-your-payslip/core-payslip-lines/index.html' ||
                            ((rel.startsWith('en/guides/money-banking-and-scams/') ||
                                rel.startsWith('en/guides/taxes-and-citizens/') ||
                                rel.startsWith('en/guides/tax-bills-and-collections/') ||
                                rel.startsWith('en/guides/self-employment-and-vat/') ||
                            rel.startsWith('en/guides/sole-traders-and-chamber-of-commerce/')) &&
                                rel.split('/').length >= 5)) &&
                        !visibleText.includes('Consolidated Law on Finance (TUF)')
                    ) {
                        fail(`Missing mandatory Personal Finance disclaimer in out/${rel}`)
                    }
                }
            } finally {
                dom.window.close()
            }
        }
    }

    // 5. Verify strict hreflang reciprocity across HTML pages
    let hreflangPairsChecked = 0
    for (const page of pagesByUrl.values()) {
        const alts = page.alternates
        const keys = Object.keys(alts)
        if (keys.length === 0) continue

        if (!alts.it || !alts.en || !alts['x-default']) {
            fail(`Incomplete hreflang set on ${page.file}: ${JSON.stringify(alts)}`)
            continue
        }
        if (alts['x-default'] !== alts.it) {
            fail(`x-default must equal Italian URL on ${page.file}: ${JSON.stringify(alts)}`)
        }

        for (const [lang, targetUrl] of Object.entries(alts)) {
            if (!targetUrl.startsWith(SITE_URL)) {
                fail(`Invalid hreflang domain for ${lang} on ${page.file}: ${targetUrl}`)
                continue
            }
            const targetPath = targetUrl.slice(SITE_URL.length) || '/'
            const targetFile = resolveOutFile(targetPath)
            if (!targetFile) {
                fail(`hreflang ${lang} target does not exist in out/: ${targetUrl} (from ${page.file})`)
                continue
            }
            const peer = pagesByUrl.get(targetPath)
            if (!peer) {
                fail(`hreflang ${lang} target missing page metadata: ${targetPath}`)
                continue
            }
            if (peer.noIndex) {
                fail(`hreflang ${lang} points to noindex page: ${targetPath}`)
            }
            if (
                peer.alternates.it !== alts.it ||
                peer.alternates.en !== alts.en ||
                peer.alternates['x-default'] !== alts['x-default']
            ) {
                fail(`Non-reciprocal hreflang between ${page.file} and ${peer.file}`)
            }
        }
        hreflangPairsChecked++
    }

    // 6. Verify sitemap.xml entries & xhtml:link alternates
    const sitemapPath = path.join(OUT_DIR, 'sitemap.xml')
    if (fs.existsSync(sitemapPath)) {
        const xml = fs.readFileSync(sitemapPath, 'utf8')
        const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
        for (const m of urlBlocks) {
            const block = m[1]
            const loc = block.match(/<loc>(.*?)<\/loc>/)?.[1]
            if (!loc) continue
            const p = loc.replace(SITE_URL, '') || '/'
            if (!resolveOutFile(p)) {
                fail(`Sitemap URL missing in out/: ${loc}`)
            }
            const xhtmlLinks = [...block.matchAll(/<xhtml:link[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/g)]
            for (const xl of xhtmlLinks) {
                const targetPath = xl[2].replace(SITE_URL, '') || '/'
                if (!resolveOutFile(targetPath)) {
                    fail(`Sitemap hreflang (${xl[1]}) target missing in out/: ${xl[2]}`)
                }
            }
        }
        console.log(`  ✅ Sitemap verified (${urlBlocks.length} URLs)`)
    }

    // 7. Heading count parity across all published IT <-> EN route pairs
    const publishedPairs = getAllRoutePairs().filter((p) => p.publishedEn)
    let headingPairsChecked = 0
    for (const pair of publishedPairs) {
        const itFile = resolveOutFile(pair.it)
        const enFile = resolveOutFile(pair.en)
        if (!itFile || !enFile) {
            fail(`Cannot compare headings for ${pair.it} <-> ${pair.en}: missing rendered HTML`)
            continue
        }
        const itCounts = countHeadings(itFile)
        const enCounts = countHeadings(enFile)
        const actualH2Delta = enCounts.h2 - itCounts.h2
        const actualH3Delta = enCounts.h3 - itCounts.h3
        const allowed = INTENTIONAL_HEADING_DIFFS[pair.en] ?? { h2Delta: 0, h3Delta: 0, reason: '' }

        if (actualH2Delta !== allowed.h2Delta || actualH3Delta !== allowed.h3Delta) {
            fail(
                `Heading count mismatch for ${pair.it} <-> ${pair.en}: IT(h2=${itCounts.h2}, h3=${itCounts.h3}) vs EN(h2=${enCounts.h2}, h3=${enCounts.h3}); expected delta (h2=${allowed.h2Delta}, h3=${allowed.h3Delta})`,
            )
        } else if (allowed.h2Delta !== 0 || allowed.h3Delta !== 0) {
            console.log(
                `  ℹ️ Intentional heading diff ${pair.it} <-> ${pair.en} (h2=${actualH2Delta >= 0 ? `+${actualH2Delta}` : actualH2Delta}, h3=${actualH3Delta >= 0 ? `+${actualH3Delta}` : actualH3Delta}): ${allowed.reason}`,
            )
        }
        headingPairsChecked++
    }

    console.log(
        `  ✅ Checked ${htmlFiles.length} HTML files, ${hreflangPairsChecked} bilingual hreflang pages${HOLD_ENGLISH_FROM_INDEX ? ' (English held from the index, none expected)' : ''}, ${headingPairsChecked} heading-parity pairs`,
    )

    if (errors.length > 0) {
        console.error(`\n🚨 i18n VALIDATION FAILED: ${errors.length} errors found.`)
        process.exit(1)
    }
    console.log('\n✅ ALL i18n CHECKS PASSED.')
}

main()
