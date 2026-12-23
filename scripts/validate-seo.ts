import fs from 'fs'
import { HOLD_ENGLISH_FROM_INDEX, NOINDEX_IT_PATHS } from '../src/data/seo/indexing'
import { RETIRED_PAGE_REDIRECTS } from '../src/data/seo/redirects'
import { getAlternateLanguagesForPath } from '../src/i18n/routes'

/** Con « | Busssola» compreso: oltre questa misura Google taglia il titolo. */
const MAX_TITLE_LENGTH = 68

function attr(html: string, pattern: RegExp) {
    return html.match(pattern)?.[1] ?? null
}

function listHtmlFiles(dir: string): string[] {
    const files: string[] = []
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = `${dir}/${entry.name}`
        if (entry.isDirectory()) files.push(...listHtmlFiles(full))
        else if (entry.name.endsWith('.html')) files.push(full)
    }
    return files
}

function validateSEO(filePath: string) {
    if (!fs.existsSync(filePath)) return [`Missing file: ${filePath}`]

    const html = fs.readFileSync(filePath, 'utf-8')
    const errors: string[] = []

    const title = attr(html, /<title>(.*?)<\/title>/i)
    if (!title) errors.push('Missing <title>')
    else {
        if (title === 'Busssola' && !filePath.endsWith('out/index.html') && !filePath.endsWith('./out/index.html')) {
            errors.push(`Generic title: ${title}`)
        }
        if (title.includes('| Busssola | Busssola')) {
            errors.push(`Duplicate brand suffix in title: ${title}`)
        }
    }

    if (!attr(html, /<meta name="description" content="(.*?)"/i)) {
        errors.push('Missing <meta name="description">')
    }

    const h1s = html.match(/<h1\b/gi) ?? []
    if (h1s.length === 0) errors.push('Missing <h1>')
    if (h1s.length > 1) errors.push(`Multiple <h1> (${h1s.length})`)

    const canonical = attr(html, /<link rel="canonical" href="(.*?)"/i)
    if (!canonical) errors.push('Missing rel="canonical"')
    else if (!canonical.startsWith('https://busssola.com')) {
        errors.push(`Canonical is not busssola.com: ${canonical}`)
    }

    if (!attr(html, /<meta property="og:title" content="(.*?)"/i)) errors.push('Missing og:title')
    if (!attr(html, /<meta property="og:description" content="(.*?)"/i)) errors.push('Missing og:description')
    if (html.includes('BAILOUT_TO_CLIENT_SIDE_RENDERING')) errors.push('SSR bailout detected (BAILOUT_TO_CLIENT_SIDE_RENDERING)')
    if (html.includes('<template id="B:0">')) errors.push('Suspended Suspense template detected in static HTML')
    if (html.includes('"value":"unknown"')) errors.push('Invalid Schema.org MonetaryAmount value "unknown"')

    return errors.length > 0 ? errors : null
}

function main() {
    console.log('🚀 Validating SEO for key pages...')

    const pages = [
        './out/index.html',
        './out/moduli/index.html',
        './out/moduli/categoria/scuola/index.html',
        './out/moduli/categoria/bonus/index.html',
        './out/moduli/categoria/soldi/index.html',
        './out/sos/index.html',
        './out/faq/index.html',
        './out/about/index.html',
        './out/novita/index.html',
        './out/tips/index.html',
        './out/modelli/index.html',
        './out/scuole/index.html',
        './out/checklist/index.html',
        './out/glossario/index.html',
        './out/guide/index.html',
        './out/guide/f24-acconti/index.html',
        './out/confronti/index.html',
        './out/confronti/spid-cie-it-wallet/index.html',
        './out/confronti/truffe-come-riconoscerle/index.html',
        './out/bonus-2027/index.html',
        './out/isee-2027/index.html',
        './out/pensioni-2027/index.html',
        './out/scadenze/index.html',
        './out/tool/index.html',
        './out/tool/calcolo-tredicesima/index.html',
        './out/ai/index.html',
        './out/en/index.html',
        './out/en/about/index.html',
        './out/en/contact/index.html',
        './out/en/sos/index.html',
        './out/en/privacy/index.html',
        './out/en/terms/index.html',
        './out/en/accessibility/index.html',
        './out/en/editorial-method/index.html',
        './out/en/guides/index.html',
        './out/en/guides/identity-documents/index.html',
        './out/en/guides/identity-documents-advanced/recover-spid-credentials/index.html',
        './out/en/guides/identity-documents/online-change-of-residence-anpr/index.html',
        './out/en/guides/identity-documents/how-to-pay-pagopa-notice/index.html',
        './out/en/templates/naspi/index.html',
        './out/en/404/index.html',
        './out/en/404.html',
    ]

    let failed = false
    for (const page of pages) {
        const errors = validateSEO(page)
        if (errors) {
            console.error(`  ❌ SEO errors in ${page}:`)
            errors.forEach((e) => console.error(`     - ${e}`))
            failed = true
        } else {
            console.log(`  ✅ ${page} SEO looks good`)
        }
    }

    if (fs.existsSync('./out/sitemap.xml')) {
        const sitemap = fs.readFileSync('./out/sitemap.xml', 'utf-8')
        if (
            sitemap.includes('/profilo/') ||
            sitemap.includes('/cerca/') ||
            sitemap.includes('/en/search/') ||
            sitemap.includes('/en/404/')
        ) {
            console.error('  ❌ out/sitemap.xml contains noindex URL (/profilo/, /cerca/, /en/search/ or /en/404/)')
            failed = true
        } else {
            console.log('  ✅ out/sitemap.xml excludes noindex routes')
        }
    }

    // Pagine fuori dall'indice per scelta editoriale (src/data/seo/indexing.ts):
    // noindex nella pagina italiana e nel suo gemello inglese, e nessuna delle due in sitemap.
    // Le pagine tolte (src/data/seo/redirects.ts) non devono più esistere in out/.
    if (fs.existsSync('./out/sitemap.xml')) {
        const sitemap = fs.readFileSync('./out/sitemap.xml', 'utf-8')
        const inSitemap = new Set([...sitemap.matchAll(/<loc>https:\/\/busssola\.com(.*?)<\/loc>/g)].map((m) => m[1] || '/'))
        const held: string[] = []
        for (const itPath of NOINDEX_IT_PATHS) {
            held.push(itPath)
            const en = getAlternateLanguagesForPath(itPath)?.en
            if (en) held.push(en.replace('https://busssola.com', ''))
        }
        let heldErrors = 0
        for (const p of held) {
            const file = `./out${p}index.html`
            if (!fs.existsSync(file)) {
                console.error(`  ❌ Noindex page missing in out/: ${p}`)
                heldErrors++
                continue
            }
            const robots = attr(fs.readFileSync(file, 'utf-8'), /<meta name="robots" content="(.*?)"/i) ?? ''
            if (!robots.includes('noindex')) {
                console.error(`  ❌ ${p} should be noindex (src/data/seo/indexing.ts), robots="${robots}"`)
                heldErrors++
            }
            if (inSitemap.has(p)) {
                console.error(`  ❌ out/sitemap.xml lists noindex page ${p}`)
                heldErrors++
            }
        }
        for (const { from } of RETIRED_PAGE_REDIRECTS) {
            if (fs.existsSync(`./out${from}index.html`)) {
                console.error(`  ❌ ${from} still exists in out/ but has a redirect in src/data/seo/redirects.ts`)
                heldErrors++
            }
            if (inSitemap.has(from)) {
                console.error(`  ❌ out/sitemap.xml lists redirected page ${from}`)
                heldErrors++
            }
        }
        if (heldErrors) failed = true
        else console.log(`  ✅ ${held.length} pages held from the index, ${RETIRED_PAGE_REDIRECTS.length} retired pages redirected`)
    }

    // Nessun link interno verso una pagina tolta: deve puntare alla pagina che la sostituisce,
    // senza passare dal redirect. Vale per l'HTML e per gli indici di ricerca.
    {
        const retired = new Set(RETIRED_PAGE_REDIRECTS.flatMap(({ from }) => [from, from.slice(0, -1)]))
        const targets: string[] = [...listHtmlFiles('./out'), './out/search-index.json', './out/en/search-index.json']
        let linkErrors = 0
        for (const file of targets) {
            if (!fs.existsSync(file)) continue
            const content = fs.readFileSync(file, 'utf-8')
            const links = file.endsWith('.json')
                ? [...content.matchAll(/"url":"([^"#?]+)/g)].map((m) => m[1])
                : [...content.matchAll(/href="([^"#?]+)/g)].map((m) => m[1])
            for (const link of new Set(links)) {
                if (!retired.has(link)) continue
                if (linkErrors < 20) console.error(`  ❌ ${file} links to retired page ${link}`)
                linkErrors++
            }
        }
        if (linkErrors) {
            console.error(`  ❌ ${linkErrors} links to retired pages (src/data/seo/redirects.ts)`)
            failed = true
        } else console.log('  ✅ No internal links to retired pages')
    }

    // Pagine che Google può indicizzare: titoli interi, brevi e diversi tra loro,
    // e nessun link interno con parametri (`?q=`, `?cat=`), che crea copie inutili delle pagine.
    {
        const decode = (s: string) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&')
        const titles = new Map<string, string>()
        let pageErrors = 0
        const report = (message: string) => {
            if (pageErrors < 30) console.error(`  ❌ ${message}`)
            pageErrors++
        }
        for (const file of listHtmlFiles('./out')) {
            const html = fs.readFileSync(file, 'utf-8')
            const withQuery = [...html.matchAll(/<a\b[^>]*\shref="(\/[^"]*\?[^"]*)"/g)].map((m) => m[1])
            if (withQuery.length) report(`${file} links to a URL with parameters: ${withQuery[0]}`)
            if ((attr(html, /<meta name="robots" content="(.*?)"/i) ?? '').includes('noindex')) continue
            if (/<meta http-equiv="refresh"/i.test(html)) continue
            const title = decode(attr(html, /<title>(.*?)<\/title>/i) ?? '')
            if (title.length > MAX_TITLE_LENGTH) report(`${file} title is ${title.length} characters (max ${MAX_TITLE_LENGTH}): ${title}`)
            if (title.includes('…')) report(`${file} title is cut: ${title}`)
            if (decode(attr(html, /<meta name="description" content="(.*?)"/i) ?? '').endsWith('…')) report(`${file} description is cut`)
            const twin = titles.get(title)
            if (twin) report(`${file} has the same title as ${twin}: ${title}`)
            titles.set(title, file)
        }
        if (pageErrors) {
            console.error(`  ❌ ${pageErrors} title or link errors on indexable pages (short titles go in src/data/seo/snippets.ts)`)
            failed = true
        } else console.log(`  ✅ ${titles.size} indexable pages with whole, short and unique titles; no internal links with parameters`)
    }

    // Versione inglese fuori dall'indice, per ora (HOLD_ENGLISH_FROM_INDEX in src/data/seo/indexing.ts):
    // ogni pagina inglese ha noindex, la sitemap non elenca pagine inglesi
    // e nessuna pagina dichiara hreflang, perché punterebbe a pagine con noindex.
    if (HOLD_ENGLISH_FROM_INDEX && fs.existsSync('./out/sitemap.xml')) {
        let enErrors = 0
        const sitemap = fs.readFileSync('./out/sitemap.xml', 'utf-8')
        if (sitemap.includes('<loc>https://busssola.com/en/') || /hreflang="en"/i.test(sitemap)) {
            console.error('  ❌ out/sitemap.xml still lists English pages or hreflang="en"')
            enErrors++
        }
        let enPages = 0
        for (const file of listHtmlFiles('./out')) {
            const html = fs.readFileSync(file, 'utf-8')
            if (/<link rel="alternate" hreflang="/i.test(html)) {
                console.error(`  ❌ ${file} declares hreflang, but the English version is held from the index`)
                enErrors++
            }
            if (file.startsWith('./out/en/')) {
                enPages++
                const robots = attr(html, /<meta name="robots" content="(.*?)"/i) ?? ''
                if (!robots.includes('noindex')) {
                    console.error(`  ❌ ${file} should be noindex (HOLD_ENGLISH_FROM_INDEX), robots="${robots}"`)
                    enErrors++
                }
            }
        }
        if (enErrors) failed = true
        else console.log(`  ✅ English version held from the index: ${enPages} pages noindex, no hreflang, none in the sitemap`)
    }

    if (failed) process.exit(1)
    console.log('\n✅ ALL SEO VALIDATED.')
}

main()
