import { HOLD_ENGLISH_FROM_INDEX, NOINDEX_IT_PATHS } from '@/data/seo/indexing'
import { getAlternateLanguagesForPath } from '@/i18n/routes'
import { SITE_URL, withTrailingSlash } from '@/lib/seo-core'

function cleanPath(pathname: string): string {
    return withTrailingSlash(pathname.split('#')[0].split('?')[0] || '/')
}

function isEnglishPath(path: string): boolean {
    return path === '/en/' || path.startsWith('/en/')
}

/**
 * true se la pagina è fuori dall'indice per scelta editoriale (src/data/seo/indexing.ts):
 * è in NOINDEX_IT_PATHS, è la versione inglese di una pagina in elenco, oppure è
 * inglese mentre HOLD_ENGLISH_FROM_INDEX è attivo.
 * Le pagine restano online: cambiano solo meta robots, hreflang e sitemap.
 */
export function isHeldFromIndex(pathname: string): boolean {
    const path = cleanPath(pathname)
    if (NOINDEX_IT_PATHS.has(path)) return true
    if (isEnglishPath(path)) {
        if (HOLD_ENGLISH_FROM_INDEX) return true
        const languages = getAlternateLanguagesForPath(path)
        if (languages && NOINDEX_IT_PATHS.has(languages.it.slice(SITE_URL.length))) return true
    }
    return false
}

/**
 * Le alternative di lingua (hreflang) da dichiarare nei metadati e nella sitemap,
 * oppure undefined. Niente hreflang se la pagina è fuori dall'indice o se lo è
 * tutta la versione inglese: un hreflang non deve mai puntare a una pagina con noindex.
 */
export function getIndexedAlternateLanguages(pathname: string) {
    if (HOLD_ENGLISH_FROM_INDEX || isHeldFromIndex(pathname)) return undefined
    return getAlternateLanguagesForPath(cleanPath(pathname))
}
