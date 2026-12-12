/**
 * Controllo qualità editoriale: completezza di moduli e lezioni, coerenza dei link interni.
 * Uso: npx tsx scripts/audit-quality.ts [--json]
 * Non blocca la build: stampa un report. I controlli bloccanti restano in validate-content.ts.
 */
import fs from 'node:fs'
import path from 'node:path'
import { ALL_MODULES } from '../src/data/modules/index'
import { MODULES_MAP as MODULES_META } from '../src/data/modules-meta'
import { LEARNING_PATHS } from '../src/data/paths'
import { CIVIC_TEMPLATES } from '../src/data/templates'
import { CIVIC_NEWS } from '../src/data/news'
import { LIFE_HACKS } from '../src/data/life-hacks'
import { lessonPath } from '../src/lib/lessonPath'
import { TEACHER_PLANS, PARENT_AGE_GUIDES, PARENT_SITUATIONS, PARENT_SCHOOL_PRACTICAL } from '../src/data/education'

type Issue = { scope: string; field: string; detail: string }
const issues: Issue[] = []
const add = (scope: string, field: string, detail: string) => issues.push({ scope, field, detail })
const len = (v: unknown) => (Array.isArray(v) ? v.length : typeof v === 'string' ? v.trim().length : 0)

// ---- Rotte valide (dal filesystem dell'app + rotte dinamiche dai dati)
const appDir = path.join(process.cwd(), 'src/app')
const staticRoutes = new Set<string>(['/'])
function walk(dir: string, route: string) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (!e.isDirectory()) continue
        if (e.name.startsWith('[') || e.name.startsWith('_')) continue
        const nextRoute = e.name.startsWith('(') ? route : `${route}/${e.name}`
        if (fs.existsSync(path.join(dir, e.name, 'page.tsx'))) {
            staticRoutes.add(nextRoute || '/')
        }
        walk(path.join(dir, e.name), nextRoute)
    }
}
walk(appDir, '')
const dynamic = new Set<string>()
for (const m of ALL_MODULES) {
    dynamic.add(`/moduli/${m.id}`)
    for (const l of m.lessons) dynamic.add(lessonPath(m.id, l).replace(/\/$/, ''))
}
for (const p of LEARNING_PATHS) dynamic.add(`/percorsi/${p.id}`)
for (const t of CIVIC_TEMPLATES) dynamic.add(`/modelli/${t.slug}`)
for (const n of CIVIC_NEWS) dynamic.add(`/novita/${n.slug}`)
for (const h of LIFE_HACKS) dynamic.add(`/tips/${h.slug}`)
const catDir = path.join(appDir, '(it)/moduli/categoria')
const knownPrefixes = ['/moduli/categoria/', '/guide/', '/confronti/', '/tool/', '/glossario']
export function routeExists(href: string) {
    const clean = href.split('#')[0].split('?')[0].replace(/\/$/, '') || '/'
    if (staticRoutes.has(clean) || dynamic.has(clean)) return true
    return knownPrefixes.some((p) => clean.startsWith(p) && fs.existsSync(path.join(appDir, '(it)', clean.replace(/^\//, ''))))
        || (clean.startsWith('/moduli/categoria/') && fs.existsSync(catDir))
}

// ---- Moduli
const metaById = new Map(MODULES_META.map((m: { id: string }) => [m.id, m]))
const lessonIndex = new Map<string, string>()
for (const m of ALL_MODULES) for (const l of m.lessons) { lessonIndex.set(l.id, m.id); if (l.slug) lessonIndex.set(l.slug, m.id) }

for (const m of ALL_MODULES) {
    const scope = m.id
    const meta = metaById.get(m.id) as { lessonCount?: number } | undefined
    if (!meta) add(scope, 'meta', 'modulo senza voce in modules-meta')
    else if (meta.lessonCount !== m.lessons.length) add(scope, 'lessonCount', `meta ${meta.lessonCount} ≠ lezioni reali ${m.lessons.length}`)
    if (len(m.description) < 60) add(scope, 'description', `descrizione corta (${len(m.description)} caratteri)`)
    if (m.lessons.length < 3) add(scope, 'lessons', `solo ${m.lessons.length} lezioni`)

    for (const l of m.lessons) {
        const s = `${m.id} › ${l.slug || l.id}`
        if (l.status !== 'published') add(s, 'status', l.status)
        if (!l.qualityGatePassed) add(s, 'qualityGate', 'false')
        if (len(l.summary) < 60) add(s, 'summary', `${len(l.summary)} caratteri`)
        const steps = Math.max(len(l.doNow), len(l.steps))
        if (steps < 3) add(s, 'passi', `${steps} passi operativi`)
        if (len(l.dontDo) + len(l.commonErrors) < 2) add(s, 'errori', 'manca «Cosa non fare / errori comuni»')
        if (len(l.faqs) < 2) add(s, 'faqs', `${len(l.faqs)} FAQ`)
        if (len(l.sources) < 1) add(s, 'sources', 'nessuna fonte')
        if (len(l.checklist) < 3) add(s, 'checklist', `${len(l.checklist)} voci`)
        if (len(l.whoCanHelp) + len(l.askHelpWhen) + len(l.ifYouHaveProblems) < 1 && !l.mainEntity && !len(l.sources)) add(s, 'aiuto', 'manca «a chi chiedere aiuto» e nessun ente di riferimento')
        if (!l.synthesis && !l.scenario && !l.whatIsHappening && !l.whenToDo && !l.whereToDo && !l.timeToComplete) add(s, 'risposta-rapida', 'nessun contenuto per «In breve»')
        for (const r of l.relatedLessons ?? []) if (!lessonIndex.has(r)) add(s, 'relatedLessons', `riferimento rotto: ${r}`)
        const blob = JSON.stringify(l)
        if (/lorem ipsum|\bTODO\b|\bTBD\b|\[inserire|XXX/.test(blob)) add(s, 'placeholder', 'testo segnaposto')
    }
}

// ---- Materiali per docenti e genitori
const refOk = (r: { moduleId: string; lessonId: string }) => ALL_MODULES.some((m) => m.id === r.moduleId && m.lessons.some((l) => l.id === r.lessonId))
for (const plan of TEACHER_PLANS) {
    const scope = `scuole › ${plan.slug}`
    const total = plan.phases.reduce((n, ph) => n + ph.minutes, 0)
    if (total !== plan.duration) add(scope, 'durata', `fasi ${total} min ≠ durata ${plan.duration} min`)
    for (const [k, min] of [['objectives', 3], ['materials', 2], ['phases', 4], ['discussion', 2], ['assessment', 1], ['inclusion', 1], ['lessons', 2]] as const)
        if (len(plan[k]) < min) add(scope, k, `${len(plan[k])} voci (minimo ${min})`)
    for (const r of plan.lessons) if (!refOk(r)) add(scope, 'lezione', `${r.moduleId}/${r.lessonId} non trovata`)
    dynamic.add(`/scuole/piani/${plan.slug}`)
}
for (const g of [...PARENT_AGE_GUIDES, ...PARENT_SITUATIONS]) for (const r of g.lessons) if (!refOk(r)) add(`genitori › ${g.id}`, 'lezione', `${r.moduleId}/${r.lessonId} non trovata`)
for (const r of PARENT_SCHOOL_PRACTICAL) if (!refOk(r)) add('genitori › scuola', 'lezione', `${r.moduleId}/${r.lessonId} non trovata`)

// ---- Link interni in dati e pagine
const hrefRe = /(?:href=|moduleLink:|link:|guideLink:|modelLink:|newsLink:)\s*["'`{]*\s*["'`](\/[a-z0-9\-/#?=]*)["'`]/gi
const relRe = /['"](\/(?:moduli|modelli|novita|tips|percorsi|guide|confronti|tool|scadenze|sos|checklist|fonti|glossario)[a-z0-9\-/]*)['"]/gi
function scanFile(file: string) {
    const text = fs.readFileSync(file, 'utf8')
    const found = new Set<string>()
    for (const re of [hrefRe, relRe]) for (const mm of text.matchAll(re)) found.add(mm[1])
    for (const href of found) if (!href.includes('${') && !routeExists(href)) add(path.relative(process.cwd(), file), 'link', href)
}
function scanDir(dir: string) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name)
        if (e.isDirectory()) scanDir(p)
        else if (/\.(ts|tsx)$/.test(e.name)) scanFile(p)
    }
}
scanDir(path.join(process.cwd(), 'src'))

// ---- Report
if (process.argv.includes('--json')) {
    console.log(JSON.stringify(issues, null, 2))
} else {
    const byField = new Map<string, number>()
    for (const i of issues) byField.set(i.field, (byField.get(i.field) ?? 0) + 1)
    const total = ALL_MODULES.reduce((n, m) => n + m.lessons.length, 0)
    console.log(`Moduli: ${ALL_MODULES.length} · Lezioni: ${total} · Problemi: ${issues.length}`)
    for (const [f, n] of [...byField].sort((a, b) => b[1] - a[1])) console.log(`  ${f.padEnd(16)} ${n}`)
}
