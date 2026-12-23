import { IT_GLOSSARY_TERMS } from '@/data/glossary'
import { EN_GLOSSARY_PAGE } from '@/data/en/pages/reference'
import type { Locale } from '@/i18n/locales'

/** Àncora di una voce nella pagina del glossario, per esempio `/glossario/#isee-corrente`. */
export const glossaryAnchor = (term: string) =>
    term
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')

const withoutParentheses = (term: string) => glossaryAnchor(term.replace(/\s*\([^)]*\)/g, ''))

/**
 * La voce del glossario che corrisponde al termine citato in una lezione, o null se non c'è.
 * Le due lingue hanno le stesse voci nello stesso ordine.
 */
export function glossaryEntry(label: string, locale: Locale) {
    const index = IT_GLOSSARY_TERMS.findIndex((t) => withoutParentheses(t.term) === withoutParentheses(label))
    if (index === -1) return null
    const { term } = (locale === 'en' ? EN_GLOSSARY_PAGE.terms : IT_GLOSSARY_TERMS)[index]
    return { term, id: glossaryAnchor(term) }
}
