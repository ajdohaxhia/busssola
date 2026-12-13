import type { SearchItem, SearchItemType } from '@/types/search'
import type { Locale } from '@/i18n/locales'

/**
 * Logica di ricerca pura, condivisa tra l'interfaccia /cerca (/en/search) e i test.
 * Nessuna dipendenza da React o dal browser: può essere eseguita in Node.
 */

export const TYPE_BOOST: Record<SearchItemType, number> = {
    strumento: 9,
    guida: 8,
    modello: 7,
    trucco: 5,
    lezione: 4,
    percorso: 3,
    novita: 2,
    sezione: 1,
}

const IT_STOPWORDS = new Set([
    'come', 'cosa', 'quando', 'dove', 'perche', 'quale', 'quali', 'quanto', 'quanta', 'quanti', 'quante',
    'posso', 'devo', 'voglio', 'fare', 'sono', 'essere', 'avere', 'ho', 'hai', 'ha', 'abbiamo', 'avete',
    'hanno', 'per', 'con', 'senza', 'della', 'dello', 'delle', 'degli', 'alla', 'allo', 'alle', 'agli',
    'nel', 'nella', 'che', 'chi', 'non', 'piu', 'anche', 'questo', 'questa', 'questi', 'queste', 'quello',
    'quella', 'mi', 'ti', 'si', 'il', 'lo', 'la', 'i', 'gli', 'le', 'un', 'una', 'uno', 'di', 'da', 'in',
    'su', 'e', 'o', 'ma', 'se', 'al', 'del', 'dei', 'dal', 'dalla', 'sul', 'sulla',
])

const EN_STOPWORDS = new Set([
    'how', 'what', 'when', 'where', 'why', 'which', 'who', 'whom', 'whose',
    'can', 'could', 'should', 'would', 'will', 'must', 'have', 'has', 'had',
    'are', 'was', 'were', 'been', 'being', 'for', 'with', 'without', 'from',
    'into', 'onto', 'upon', 'about', 'above', 'below', 'under', 'over',
    'and', 'but', 'not', 'the', 'this', 'that', 'these', 'those', 'there',
    'here', 'you', 'your', 'our', 'their', 'they', 'them', 'she', 'her',
    'his', 'him', 'its', 'does', 'did', 'doing', 'get', 'got', 'make',
])

export const EN_IT_SYNONYMS: readonly string[][] = [
    ['residence permit', 'stay permit', 'permesso di soggiorno'],
    ['tax code', 'tax identification code', 'fiscal code', 'codice fiscale'],
    ['id card', 'identity card', 'electronic id card', 'carta identita', 'carta d identita', 'cie'],
    ['health card', 'health insurance card', 'medical card', 'tessera sanitaria'],
    ['ehic', 'european health insurance card', 'tessera sanitaria europea', 'team'],
    ['registered residence', 'change of residence', 'change of address', 'cambio residenza', 'cambio di residenza', 'anpr', 'residenza'],
    ['digital identity', 'spid', 'identita digitale'],
    ['italian citizenship', 'citizenship', 'cittadinanza'],
    ['certified email', 'pec', 'posta elettronica certificata'],
    ['digital signature', 'firma digitale'],
    ['passport', 'passaporto'],
    ['unemployment', 'unemployment benefit', 'naspi', 'naspi com', 'disoccupazione'],
    ['tenancy contract', 'rental contract', 'lease agreement', 'contratto di affitto', 'contratto affitto', 'locazione'],
    ['security deposit', 'deposito cauzionale', 'cauzione'],
    ['utility transfer', 'voltura', 'subentro', 'luce gas', 'utilities'],
    ['waste tax', 'tari', 'tassa rifiuti'],
    ['family doctor', 'gp', 'medico di base', 'medico di medicina generale', 'mmg'],
    ['electronic health record', 'fse', 'fascicolo sanitario elettronico', 'fascicolo sanitario'],
    ['prescription', 'e prescription', 'ricetta elettronica', 'nre'],
    ['out of hours doctor', 'guardia medica', 'continuita assistenziale', '116117'],
    ['paediatrician', 'pediatrician', 'pediatra'],
    ['payslip', 'busta paga', 'cedolino', 'ral'],
    ['resignation', 'online resignation', 'dimissioni', 'dimissioni telematiche'],
    ['undeclared work', 'off the books', 'lavoro nero'],
    ['collective agreement', 'ccnl', 'cnel'],
    ['maternity leave', 'paternity leave', 'congedo maternita', 'maternita paternita'],
    ['phishing', 'smishing', 'vishing', 'quishing', 'truffa', 'truffe', 'scam', 'scams', 'fraud'],
    ['fake courier', 'finto corriere', 'parcel scam', 'truffa pacco'],
    ['bank fraud', 'scam transfer', 'bonifico truffa', 'recall', 'richiamo bonifico'],
    ['bank call', 'fake bank call', 'finta chiamata banca', 'spoofing'],
    ['paypal dispute', 'contestare paypal', 'buyer protection', 'protezione acquisti'],
    ['online trading', 'investment scam', 'truffa trading', 'consob'],
    ['cybercrime police', 'polizia postale', 'commissariato ps'],
    ['help centre', 'help', 'aiuto', 'centro aiuto'],
    ['transparency', 'trasparenza'],
    ['isee', 'dsu', 'family income indicator', 'dsu precompilata', 'isee universitario', 'isee corrente'],
    ['child allowance', 'assegno unico', 'auu', 'assegno unico universale'],
    ['social bonuses', 'utility bonuses', 'utility bonus', 'bonus sociali'],
    ['tax return', 'income tax return', 'modello 730', '730 precompilato', 'redditi pf', 'modello redditi'],
    ['tax drawer', 'cassetto fiscale'],
    ['income certificate', 'withholding certificate', 'certificazione unica', 'cu'],
    ['tv licence', 'canone rai', 'canone tv', 'tv licence exemption'],
    ['tax refund', 'rimborso fiscale', 'rimborsi agenzia entrate'],
    ['voluntary regularisation', 'ravvedimento operoso', 'late tax payment'],
    ['tax audit', 'bank account audit', 'controlli bancari'],
    ['pension', 'old age pension', 'early retirement', 'pensione', 'pensione vecchiaia', 'pensione anticipata'],
    ['ape sociale', 'bridge allowance'],
    ['contribution record', 'contribution statement', 'estratto contributivo', 'estratto conto contributivo', 'fascicolo previdenziale'],
    ['pension recalculation', 'ricostituzione pensione', 'ricostituzione'],
    ['degree buyback', 'university buyback', 'riscatto laurea'],
    ['pension payslip', 'thirteenth month', 'cedolino pensione', 'tredicesima'],
    ['inps delegation', 'delega inps'],
    ['tax bill', 'tax collection', 'cartella esattoriale', 'cartelle', 'ader', 'agenzia entrate riscossione', 'equiclick'],
    ['debt cancellation', 'tax cancellation', 'sgravio', 'autotutela'],
    ['tax settlement', 'rottamazione', 'rottamazione quater', 'rottamazione quinquies', 'definizione agevolata'],
    ['vat number', 'self employed', 'freelancer', 'partita iva', 'aa9 12', 'comunica', 'comunicazione unica'],
    ['flat tax', 'forfettario', 'regime forfetario', 'regime forfettario'],
    ['gestione separata', 'inps separate management'],
    ['f24', 'modello f24'],
    ['electronic invoicing', 'e invoicing', 'fatturazione elettronica', 'rf21'],
    ['cadastre', 'land registry', 'visura catastale', 'catasto', 'rendita catastale', 'planimetria'],
    ['property tax', 'municipal property tax', 'imu', 'imposta municipale'],
    ['inheritance', 'succession', 'dichiarazione di successione', 'successione'],
    ['cadastral transfer', 'voltura catastale', 'voltura web'],
    ['learning path', 'guided pathways', 'percorso', 'percorsi'],
    ['schools', 'lesson plans', 'scuole', 'parents guide'],
    ['electricity calculator', 'kwh calculator', 'calcolo consumo elettrico'],
    ['glossary', 'glossario'],
    ['life hacks', 'life hack', 'tips', 'trucchi', 'consigli pratici'],
    ['consumer rights', 'warranty', 'guarantee', 'refund', 'garanzia', 'recesso', 'rimborso', 'consumatori'],
    ['traffic fine', 'speeding ticket', 'multa', 'verbale', 'contravvenzione'],
    ['car tax', 'vehicle tax', 'bollo auto', 'tassa automobilistica'],
    ['driving licence', 'driving license', 'patente', 'patente di guida'],
    ['construction licence', 'construction site safety', 'patente a crediti', 'sicurezza cantieri'],
    ['university', 'universita', 'scholarship', 'borse di studio', 'tuition fees', 'tasse universitarie'],
    ['post office', 'poste italiane', 'ufficio postale', 'libretto postale', 'conto postale'],
    ['public competition', 'public sector job', 'concorso pubblico', 'concorsi pubblici', 'inpa'],
    ['italians abroad', 'aire', 'italiani all estero', 'vote from abroad', 'voto dall estero'],
    ['legal aid', 'mediation', 'patrocinio a spese dello stato', 'gratuito patrocinio', 'mediazione'],
    ['business register', 'visura camerale', 'registro imprese', 'camera di commercio', 'sole trader'],
    ['pets', 'animali domestici', 'microchip', 'veterinario', 'pet passport'],
    ['caregiver', 'older adults', 'anziani', 'badante', 'assistenza anziani'],
    ['disability', 'legge 104', 'invalidita civile', 'disabilita'],
]

export type IndexedItem = SearchItem & {
    _title: string
    _summary: string
    _keywords: string
    _category: string
}

export function normalize(value: string) {
    return value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
}

function normalizeForMatch(value: string) {
    return normalize(value).replace(/['’\-]/g, ' ').replace(/\s+/g, ' ').trim()
}

export function indexItem(item: SearchItem): IndexedItem {
    return {
        ...item,
        _title: normalizeForMatch(item.title),
        _summary: normalizeForMatch(item.summary),
        _keywords: normalizeForMatch(`${item.keywords ?? ''} ${item.meta ?? ''}`),
        _category: normalizeForMatch(item.category ?? ''),
    }
}

export function tokenize(query: string, locale: Locale = 'it') {
    const stopwords = locale === 'en' ? EN_STOPWORDS : IT_STOPWORDS
    const rawTokens = normalizeForMatch(query).split(/\s+/).filter(Boolean)
    const meaningful = rawTokens.filter((token) => token.length >= 3 && !stopwords.has(token))
    return meaningful.length > 0 ? meaningful : rawTokens
}

export function searchItems(
    items: IndexedItem[],
    query: string,
    filter: 'all' | SearchItemType = 'all',
    limit = 40,
    locale: Locale = 'it',
): IndexedItem[] {
    const normalizedQuery = normalizeForMatch(query)
    const tokens = tokenize(query, locale)
    if (tokens.length === 0) return []

    const matchedSynonymGroups =
        locale === 'en'
            ? EN_IT_SYNONYMS.filter((group) =>
                  group.some((alias) => normalizedQuery.includes(alias)),
              )
            : []

    const scored: { item: IndexedItem; score: number; matched: number }[] = []

    for (const item of items) {
        if (filter !== 'all' && item.type !== filter) continue

        let score = 0
        let matched = 0

        for (const token of tokens) {
            let tokenScore = 0

            if (item._title === token) tokenScore = 120
            else if (item._title.startsWith(token)) tokenScore = 80
            else if (item._title.includes(token)) tokenScore = 55

            if (item._keywords.includes(token)) tokenScore = Math.max(tokenScore, 35)
            if (item._category.includes(token)) tokenScore = Math.max(tokenScore, 22)
            if (item._summary.includes(token)) tokenScore = Math.max(tokenScore, 15)

            if (tokenScore > 0) {
                matched += 1
                score += tokenScore
            }
        }

        if (matchedSynonymGroups.length > 0) {
            const haystack = `${item._title} ${item._keywords} ${item._category} ${item._summary}`
            for (const group of matchedSynonymGroups) {
                if (group.some((alias) => haystack.includes(alias))) {
                    matched += 1
                    score += item._title && group.some((a) => item._title.includes(a)) ? 75 : 48
                }
            }
        }

        if (matched === 0) continue

        // Un risultato che copre più parole della query vale più di uno che ne copre una sola.
        scored.push({ item, score: score + matched * 60 + TYPE_BOOST[item.type], matched })
    }

    scored.sort(
        (a, b) =>
            b.matched - a.matched ||
            b.score - a.score ||
            a.item.title.localeCompare(b.item.title, locale),
    )

    return scored.slice(0, limit).map((entry) => entry.item)
}
