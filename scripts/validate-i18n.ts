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
import { getAllRoutePairs, getPublishedEnStaticRoutes } from '../src/i18n/routes'
import { SITE_URL } from '../src/lib/seo-core'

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
        h2Delta: 1,
        h3Delta: 0,
        reason: 'Includes one extra "Available in English right now" index box at the top while interior sections are translated in stages.',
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
}

function countHeadings(htmlFilePath: string): { h2: number; h3: number } {
    const html = fs.readFileSync(htmlFilePath, 'utf8')
    const dom = new JSDOM(html)
    try {
        const doc = dom.window.document
        for (const el of Array.from(doc.body?.querySelectorAll('script, style, template') ?? [])) {
            el.remove()
        }
        return {
            h2: doc.body?.querySelectorAll('h2').length ?? 0,
            h3: doc.body?.querySelectorAll('h3').length ?? 0,
        }
    } finally {
        dom.window.close()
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

    // 1. Dictionary parity & placeholder check
    checkDictionaryParity(itDictionary, enDictionary)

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
        if (canonical && canonical.startsWith(SITE_URL)) {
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
        `  ✅ Checked ${htmlFiles.length} HTML files, ${hreflangPairsChecked} bilingual hreflang pages, ${headingPairsChecked} heading-parity pairs`,
    )

    if (errors.length > 0) {
        console.error(`\n🚨 i18n VALIDATION FAILED: ${errors.length} errors found.`)
        process.exit(1)
    }
    console.log('\n✅ ALL i18n CHECKS PASSED.')
}

main()
