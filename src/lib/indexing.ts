import { NOINDEX_IT_PATHS } from '@/data/seo/indexing'
import { getAlternateLanguagesForPath } from '@/i18n/routes'
import { SITE_URL, withTrailingSlash } from '@/lib/seo-core'

function cleanPath(pathname: string): string {
    return withTrailingSlash(pathname.split('#')[0].split('?')[0] || '/')
}

/**
 * true se la pagina è fuori dall'indice per scelta editoriale (src/data/seo/indexing.ts).
 * Vale anche per la versione inglese di una pagina italiana in elenco.
 * Le pagine restano online: cambiano solo meta robots, hreflang e sitemap.
 */
export function isHeldFromIndex(pathname: string): boolean {
    const path = cleanPath(pathname)
    if (NOINDEX_IT_PATHS.has(path)) return true
    if (path === '/en/' || path.startsWith('/en/')) {
        const languages = getAlternateLanguagesForPath(path)
        if (languages && NOINDEX_IT_PATHS.has(languages.it.slice(SITE_URL.length))) return true
    }
    return false
}
