import Link from 'next/link'
import { ArrowLeft, Heart, MessageCircle, Settings, ShieldAlert, Phone } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { JsonLd } from '@/components/seo/JsonLd'
import { PrintButton } from '@/components/education/PrintButton'
import { LessonRefList } from '@/components/education/LessonRefList'
import {
    EDUCATION_REVIEWED_AT,
    PARENT_AGE_GUIDES,
    PARENT_CONTACTS,
    PARENT_SCHOOL_PRACTICAL,
    PARENT_SITUATIONS,
} from '@/data/education'
import { buildSeoMetadata, faqPageStructuredData } from '@/lib/seo'
import { breadcrumbStructuredData } from '@/lib/seo-core'

const PAGE_TITLE = 'Guida per genitori: figli, smartphone e sicurezza online per età'

const baseMetadata = buildSeoMetadata({
    title: PAGE_TITLE,
    description: 'Cosa fare a 6–10, 11–13 e 14–17 anni: impostazioni, conversazioni, segnali di allarme e cosa fare subito in caso di cyberbullismo, ricatti, adescamento o spese impreviste. Gratuita e stampabile.',
    path: '/scuole/genitori/',
    keywords: ['guida genitori', 'primo smartphone', 'parental control', 'cyberbullismo genitori', 'sicurezza online figli'],
    modifiedTime: EDUCATION_REVIEWED_AT,
    section: 'Scuole',
})

// Il layout di /scuole fissa un titolo proprio: qui il brand va aggiunto esplicitamente.
export const metadata = { ...baseMetadata, title: { absolute: `${PAGE_TITLE} | Busssola` } }

function List({ items }: { items: string[] }) {
    return (
        <ul className="m-0 list-disc space-y-2 pl-5 text-secondary leading-relaxed">
            {items.map((x, i) => <li key={i}>{x}</li>)}
        </ul>
    )
}

export default function ParentGuidePage() {
    const faq = faqPageStructuredData(
        PARENT_SITUATIONS.map((s) => ({ q: `${s.title}: cosa fare?`, a: s.firstSteps.join(' ') })),
    )
    const breadcrumb = breadcrumbStructuredData([
        { name: 'Home', path: '/' },
        { name: 'Scuole', path: '/scuole/' },
        { name: 'Guida per genitori', path: '/scuole/genitori/' },
    ])

    return (
        <Container size="md" className="py-12 space-y-14 text-left">
            <JsonLd data={faq} />
            <JsonLd data={breadcrumb} />
            <nav aria-label="Percorso" className="print:hidden">
                <Link href="/scuole/" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Hub scuole e famiglie
                </Link>
            </nav>

            <header className="space-y-5">
                <p className="text-sm font-medium text-primary">Per genitori e familiari</p>
                <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-tight">
                    Figli e vita digitale: una bussola per genitori
                </h1>
                <p className="text-lg text-secondary leading-relaxed">
                    Non serve essere esperti di tecnologia. Servono poche regole chiare, le impostazioni giuste e,
                    soprattutto, essere la persona a cui tuo figlio o tua figlia si rivolge quando qualcosa va storto.
                    Qui trovi cosa fare per età e cosa fare subito nelle situazioni più difficili.
                </p>
                <nav aria-label="In questa pagina" className="flex flex-wrap gap-2 text-sm print:hidden">
                    {PARENT_AGE_GUIDES.map((g) => (
                        <a key={g.id} href={`#${g.id}`} className="rounded-full border border-border bg-surface px-3 py-1.5 font-semibold hover:border-primary">{g.age}</a>
                    ))}
                    <a href="#se-succede" className="rounded-full border border-border bg-surface px-3 py-1.5 font-semibold hover:border-primary">Se succede</a>
                    <a href="#scuola" className="rounded-full border border-border bg-surface px-3 py-1.5 font-semibold hover:border-primary">Pratiche scolastiche</a>
                    <a href="#contatti" className="rounded-full border border-border bg-surface px-3 py-1.5 font-semibold hover:border-primary">Contatti utili</a>
                </nav>
                <PrintButton label="Stampa la guida" />
            </header>

            {PARENT_AGE_GUIDES.map((g) => (
                <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="space-y-6 scroll-mt-24 break-inside-avoid">
                    <div className="space-y-2">
                        <p className="text-sm font-semibold text-primary">{g.age}</p>
                        <h2 id={`${g.id}-title`} className="text-3xl font-display font-semibold">{g.title}</h2>
                        <p className="text-secondary leading-relaxed">{g.intro}</p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 print:grid-cols-1">
                        <div className="space-y-3 rounded-2xl border border-border bg-surface p-5">
                            <h3 className="flex items-center gap-2 text-lg font-semibold"><Heart className="h-5 w-5 text-primary" aria-hidden="true" /> Le priorità</h3>
                            <List items={g.priorities} />
                        </div>
                        <div className="space-y-3 rounded-2xl border border-border bg-surface p-5">
                            <h3 className="flex items-center gap-2 text-lg font-semibold"><Settings className="h-5 w-5 text-primary" aria-hidden="true" /> Impostazioni da fare insieme</h3>
                            <List items={g.settings} />
                        </div>
                        <div className="space-y-3 rounded-2xl border border-border bg-surface p-5">
                            <h3 className="flex items-center gap-2 text-lg font-semibold"><MessageCircle className="h-5 w-5 text-primary" aria-hidden="true" /> Frasi per aprire il dialogo</h3>
                            <List items={g.conversations} />
                        </div>
                        <div className="space-y-3 rounded-2xl border border-warning/30 bg-warning-bg p-5">
                            <h3 className="flex items-center gap-2 text-lg font-semibold"><ShieldAlert className="h-5 w-5 text-warning" aria-hidden="true" /> Segnali a cui fare attenzione</h3>
                            <List items={g.redFlags} />
                        </div>
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold">Guide per approfondire</h3>
                        <LessonRefList refs={g.lessons} />
                    </div>
                </section>
            ))}

            <section id="se-succede" aria-labelledby="se-succede-title" className="space-y-6 scroll-mt-24">
                <h2 id="se-succede-title" className="text-3xl font-display font-semibold">Se succede: cosa fare subito</h2>
                <p className="text-secondary">
                    In caso di pericolo immediato chiama il <a href="tel:112" className="font-semibold underline">112</a>.
                </p>
                <div className="space-y-6">
                    {PARENT_SITUATIONS.map((s) => (
                        <article key={s.id} className="space-y-4 rounded-2xl border border-border bg-surface p-6 break-inside-avoid">
                            <h3 className="text-xl font-semibold">{s.title}</h3>
                            <ol className="m-0 list-decimal space-y-2 pl-5 text-secondary leading-relaxed">
                                {s.firstSteps.map((x, i) => <li key={i}>{x}</li>)}
                            </ol>
                            <div className="rounded-xl border border-danger/20 bg-danger-bg p-4">
                                <p className="m-0 mb-2 text-sm font-bold uppercase tracking-widest text-danger">Da evitare</p>
                                <List items={s.dontDo} />
                            </div>
                            <LessonRefList refs={s.lessons} />
                        </article>
                    ))}
                </div>
            </section>

            <section id="scuola" aria-labelledby="scuola-title" className="space-y-4 scroll-mt-24">
                <h2 id="scuola-title" className="text-3xl font-display font-semibold">Pratiche scolastiche</h2>
                <p className="text-secondary">Iscrizioni, pagamenti, libri, mensa e percorsi per DSA e BES, spiegati passo per passo.</p>
                <LessonRefList refs={PARENT_SCHOOL_PRACTICAL} />
            </section>

            <section id="contatti" aria-labelledby="contatti-title" className="space-y-4 scroll-mt-24 break-inside-avoid">
                <h2 id="contatti-title" className="flex items-center gap-2 text-3xl font-display font-semibold"><Phone className="h-6 w-6 text-primary" aria-hidden="true" /> Contatti utili</h2>
                <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
                    {PARENT_CONTACTS.map((c) => {
                        const external = c.href.startsWith('http')
                        return (
                            <li key={c.name} className="rounded-2xl border border-border bg-surface p-4">
                                <a
                                    href={c.href}
                                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    className="font-semibold text-foreground hover:text-primary hover:underline"
                                >
                                    {c.name}
                                    {external && <span className="sr-only"> (si apre in una nuova scheda)</span>}
                                </a>
                                <p className="m-0 mt-1 text-sm text-secondary">{c.detail}</p>
                            </li>
                        )
                    })}
                </ul>
            </section>

            <footer className="border-t border-border pt-6 text-sm text-muted">
                Contenuto informativo e divulgativo, aggiornato al 6 dicembre 2026. Non sostituisce il parere di pediatri,
                psicologi o forze dell’ordine. In caso di sofferenza psicologica acuta o emergenze, contatta il 112, il Telefono Amico (02 2327 2327) o il numero verde nazionale 199 284 284.
            </footer>
        </Container>
    )
}
