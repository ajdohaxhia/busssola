import { RETIRED_PAGE_REDIRECTS } from '@/data/seo/redirects'

/**
 * Pagine tolte dal sito e pagina che le sostituisce (src/data/seo/redirects.ts).
 * Serve a non creare catene di redirect e a non linkare pagine che non esistono più.
 */
const RETIRED = new Map(RETIRED_PAGE_REDIRECTS.map(({ from, to }) => [from, to]))

export function isRetiredPath(path: string): boolean {
    return RETIRED.has(path)
}

/** Segue i redirect delle pagine tolte fino alla pagina che esiste ancora. */
export function resolveRetiredPath(path: string): string {
    let current = path
    for (let hops = 0; hops < 10 && RETIRED.has(current); hops++) {
        current = RETIRED.get(current) as string
    }
    return current
}
