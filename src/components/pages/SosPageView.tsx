'use client'

import { useEffect, useState } from 'react'
import {
    ArrowRight, CheckCircle2, Clock, Copy, Database,
    ExternalLink, Info, MapPin, MessageSquare, Phone, Printer, ShieldAlert, XCircle,
} from 'lucide-react'
import { toast } from 'sonner'
import { Container } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ImminentDangerBanner, PhysicalDangerCallout } from '@/components/sos/ImminentDangerBanner'
import { SecurityAlertBanner } from '@/components/ui/SecurityAlertBanner'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { SOS_CASES, type SosCase } from '@/data/sos-cases'
import { SOS_CASES_EN } from '@/data/en/sos-cases'
import type { Locale } from '@/i18n/locales'
import { STATIC_ROUTES } from '@/i18n/routes'
import { cn } from '@/lib/utils'

const SOS_COPY = {
    it: {
        eyebrow: 'Centro SOS',
        title: "Prima le forze dell'ordine. Poi i protocolli.",
        intro: "Busssola non è Polizia, Carabinieri o Pronto Soccorso. Se c'è pericolo per una persona, l'unica cosa da fare è chiamare il 112. I protocolli sotto servono solo quando non c'è un'emergenza in corso.",
        courtesyNote: null,
        n1522RegionLabel: 'Rete nazionale 1522 e risorse antiviolenza',
        n1522Eyebrow: 'Rete Nazionale Antiviolenza e Stalking · 1522',
        n1522Title: 'Supporto gratuito h24, chat anonima e tutele concrete',
        n1522Desc: 'Il 1522 del Dipartimento per le Pari Opportunità è gratuito, attivo 24 ore su 24 da telefono fisso o cellulare (italiano, inglese, francese, spagnolo, arabo, tedesco e altre lingue su appuntamento). Se non puoi parlare a voce, usa la chat anonima su 1522.eu.',
        call1522: 'Chiama 1522',
        chatTitle: 'Chat anonima 1522.eu',
        chatDesc: 'Chat riservata h24 con operatrici specializzate e pulsante di uscita rapida dal sito.',
        mapTitle: 'Mappa Centri & Case Rifugio',
        mapDesc: 'Mappatura ufficiale dei Centri Antiviolenza accreditati, consultabile anche su direcontrolaviolenza.it.',
        freedomTitle: 'Reddito di Libertà & Congedo 90 gg',
        freedomDesc: 'Contributi INPS, Microcredito di Libertà (DPO/ABI), ISEE escluso e congedo retribuito art. 24 D.Lgs. 80/2015.',
        legalTitle: 'Avvocato gratuito & Ammonimento',
        legalDesc: 'Patrocinio a spese dello Stato in deroga ai limiti di reddito (art. 76 co. 4-ter) e ammonimento del Questore / app YouPol.',
        physicalHeading: "Pericolo per l'incolumità",
        physicalSub: 'Nessuna guida: solo 112.',
        call112: 'Chiama 112',
        mixedHeading: 'Urgenze miste',
        mixedSub: 'Se diventa fisico, chiudi e chiama il 112. Altrimenti segui il protocollo.',
        digitalHeading: 'Emergenze digitali',
        digitalSub: "Protocolli operativi. Restano subordinati al 112 se c'è pericolo fisico.",
        openProtocol: 'Apri protocollo',
        backAll: '← Tutti i casi SOS',
        print: 'Stampa',
        policeOnlyBadge: 'Solo forze dell’ordine',
        sosBadge: 'Protocollo SOS',
        physicalNote: 'Non ci sono altre azioni primarie. Non aprire guide, modelli o checklist finché non sei al sicuro.',
        firstMin: 'Primi minuti',
        ifAsked: 'Se l’operatore te lo chiede',
        doNot: 'Cosa non fare',
        thenDo: 'Poi',
        saveEvidence: 'Salva le prove',
        whoContact: 'Chi contattare',
        when112Label: 'Quando il 112:',
        sourcesHeading: 'Fonti ufficiali',
        relatedGuide: 'Guida collegata',
        copyReminder: 'Copia quando chiamare il 112',
        copiedToast: 'Promemoria copiato',
        disclaimer: "Busssola è informativo. Non sostituisce forze dell'ordine, 112, 118, 1522 o 114.",
    },
    en: {
        eyebrow: 'SOS Centre',
        title: 'Emergency services first. Digital protocols second.',
        intro: 'Busssola is not the police, Carabinieri or emergency medical services. If someone is in immediate danger in Italy, the only thing to do is call 112. The protocols below are for situations where there is no immediate physical danger.',
        courtesyNote: 'This is a courtesy translation. The official Italian sources prevail. Emergency numbers 112, 1522 and 114 work across Italy.',
        n1522RegionLabel: 'National 1522 helpline and anti-violence support',
        n1522Eyebrow: 'National Anti-Violence & Stalking Helpline · 1522',
        n1522Title: 'Free 24/7 support (including English), anonymous chat & legal protections',
        n1522Desc: '1522, run by Italy’s Department for Equal Opportunities, is free 24/7 from landlines and mobiles (Italian, English, French, Spanish, Arabic, German and other languages by appointment). If speaking is unsafe, use the anonymous chat at 1522.eu.',
        call1522: 'Call 1522',
        chatTitle: 'Anonymous chat at 1522.eu (in Italian / multilingual)',
        chatDesc: 'Confidential 24/7 chat with trained operators and a quick-exit button.',
        mapTitle: 'Anti-Violence Centres & Shelters Map (in Italian)',
        mapDesc: 'Official directory of accredited Centri Antiviolenza (anti-violence centres), also searchable via direcontrolaviolenza.it.',
        freedomTitle: 'Reddito di Libertà & 90-day paid leave',
        freedomDesc: 'INPS grants, Microcredito di Libertà, ISEE exemption and paid leave under Art. 24 D.Lgs. 80/2015.',
        legalTitle: 'Free legal aid & Police warning',
        legalDesc: 'State-funded legal aid with no income cap (Art. 76(4-ter)) and Questore formal warning / YouPol app.',
        physicalHeading: 'Immediate threat to life or safety',
        physicalSub: 'Do not read a guide: only call 112.',
        call112: 'Call 112',
        mixedHeading: 'Mixed emergencies (online & offline)',
        mixedSub: 'If it turns physical, stop and call 112. Otherwise follow the protocol below.',
        digitalHeading: 'Digital emergencies',
        digitalSub: 'Actionable steps. Always secondary to 112 if there is any physical risk.',
        openProtocol: 'Open protocol',
        backAll: '← All SOS protocols',
        print: 'Print',
        policeOnlyBadge: 'Emergency services only',
        sosBadge: 'SOS Protocol',
        physicalNote: 'There are no other primary actions. Do not open guides, templates or checklists until you are safe.',
        firstMin: 'First minutes',
        ifAsked: 'If the 112 operator asks',
        doNot: 'What NOT to do',
        thenDo: 'Next steps',
        saveEvidence: 'Preserve evidence',
        whoContact: 'Who to contact',
        when112Label: 'When to call 112:',
        sourcesHeading: 'Official sources',
        relatedGuide: 'Related guide',
        copyReminder: 'Copy when to call 112',
        copiedToast: 'Reminder copied to clipboard',
        disclaimer: 'Busssola is purely informational. It does not replace the police, 112, 118, 1522 or 114.',
    },
} as const

export function SosPageView({ locale = 'it' }: { locale?: Locale }) {
    const [selected, setSelected] = useState<SosCase | null>(null)
    const cases = locale === 'en' ? SOS_CASES_EN : SOS_CASES
    const copy = SOS_COPY[locale]
    const baseHref = locale === 'en' ? STATIC_ROUTES.sos.en.replace(/\/$/, '') : '/sos'

    useEffect(() => {
        const applyHash = () => {
            const hash = window.location.hash.replace('#', '')
            if (!hash) {
                setSelected(null)
                return
            }
            const found = cases.find((s) => s.id === hash)
            if (found) setSelected(found)
        }
        applyHash()
        window.addEventListener('hashchange', applyHash)
        return () => window.removeEventListener('hashchange', applyHash)
    }, [cases])

    const openCase = (item: SosCase) => {
        setSelected(item)
        window.location.hash = item.id
    }

    const closeCase = () => {
        setSelected(null)
        window.history.pushState(null, '', baseHref)
    }

    const physical = cases.filter((c) => c.kind === 'physical')
    const mixed = cases.filter((c) => c.kind === 'mixed')
    const digital = cases.filter((c) => c.kind === 'digital')

    return (
        <Container size="lg" className="py-8 min-h-screen space-y-10">
            <ImminentDangerBanner locale={locale} />

            <header className="space-y-4 max-w-3xl print:hidden">
                <p className="text-xs font-semibold uppercase tracking-widest text-sos">{copy.eyebrow}</p>
                <h1 className="text-4xl md:text-6xl font-display font-semibold tracking-tight text-foreground">
                    {copy.title}
                </h1>
                <p className="text-lg text-secondary leading-relaxed">{copy.intro}</p>
                {copy.courtesyNote && (
                    <p className="text-xs font-medium text-muted border border-border bg-surface rounded-lg px-3 py-2 inline-block">
                        {copy.courtesyNote}
                    </p>
                )}
            </header>

            <SecurityAlertBanner variant="sos" locale={locale} />

            {!selected && (
                <section
                    aria-label={copy.n1522RegionLabel}
                    className="rounded-3xl border border-sos/30 bg-surface p-6 md:p-8 space-y-5 print:hidden"
                >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1">
                            <span className="text-[11px] font-bold uppercase tracking-widest text-sos">
                                {copy.n1522Eyebrow}
                            </span>
                            <h2 className="text-2xl font-display font-semibold text-foreground">
                                {copy.n1522Title}
                            </h2>
                            <p className="text-sm text-secondary max-w-3xl leading-relaxed">
                                {copy.n1522Desc}
                            </p>
                        </div>
                        <a
                            href="tel:1522"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-sos text-white font-semibold px-5 py-3 text-sm shrink-0 hover:bg-sos/90"
                        >
                            <Phone className="w-4 h-4" /> {copy.call1522}
                        </a>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <a
                            href="https://www.1522.eu/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 rounded-2xl border border-border bg-surface-muted hover:border-sos/50 transition-all space-y-1.5"
                        >
                            <p className="font-semibold text-sm text-foreground inline-flex items-center gap-1.5">
                                <MessageSquare className="w-4 h-4 text-sos" /> {copy.chatTitle} <ExternalLink className="w-3 h-3 text-muted" />
                            </p>
                            <p className="text-xs text-secondary leading-relaxed">{copy.chatDesc}</p>
                        </a>
                        <a
                            href="https://www.1522.eu/centri-antiviolenza/mappa.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 rounded-2xl border border-border bg-surface-muted hover:border-sos/50 transition-all space-y-1.5"
                        >
                            <p className="font-semibold text-sm text-foreground inline-flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-sos" /> {copy.mapTitle} <ExternalLink className="w-3 h-3 text-muted" />
                            </p>
                            <p className="text-xs text-secondary leading-relaxed">{copy.mapDesc}</p>
                        </a>
                        <LocalizedLink
                            href="/moduli/modulo-06-stalking-doxxing/1522-centri-antiviolenza-reddito-liberta-tutele"
                            locale={locale}
                            className="p-4 rounded-2xl border border-border bg-surface-muted hover:border-primary/50 transition-all space-y-1.5"
                        >
                            <p className="font-semibold text-sm text-foreground inline-flex items-center gap-1.5">
                                {copy.freedomTitle} <ArrowRight className="w-3.5 h-3.5 text-primary" />
                            </p>
                            <p className="text-xs text-secondary leading-relaxed">{copy.freedomDesc}</p>
                        </LocalizedLink>
                        <LocalizedLink
                            href="/moduli/modulo-35-giustizia-cittadino/patrocinio-a-spese-dello-stato-come-chiederlo"
                            locale={locale}
                            className="p-4 rounded-2xl border border-border bg-surface-muted hover:border-primary/50 transition-all space-y-1.5"
                        >
                            <p className="font-semibold text-sm text-foreground inline-flex items-center gap-1.5">
                                {copy.legalTitle} <ArrowRight className="w-3.5 h-3.5 text-primary" />
                            </p>
                            <p className="text-xs text-secondary leading-relaxed">{copy.legalDesc}</p>
                        </LocalizedLink>
                    </div>
                </section>
            )}

            {!selected ? (
                <div className="space-y-12 print:hidden">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-display font-semibold">{copy.physicalHeading}</h2>
                        <p className="text-secondary">{copy.physicalSub}</p>
                        <div className="grid md:grid-cols-3 gap-4">
                            {physical.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => openCase(item)}
                                    className="text-left p-6 rounded-2xl border-2 border-sos bg-sos-bg hover:bg-sos/10"
                                >
                                    <ShieldAlert className="w-6 h-6 text-sos mb-3" />
                                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                                    <p className="text-sm text-secondary mt-2">{item.summary}</p>
                                    <span className="mt-4 inline-flex items-center gap-2 text-sos font-semibold text-sm">
                                        {copy.call112} <Phone className="w-4 h-4" />
                                    </span>
                                </button>
                            ))}
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-display font-semibold">{copy.mixedHeading}</h2>
                        <p className="text-secondary">{copy.mixedSub}</p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {mixed.map((item) => (
                                <CaseCard key={item.id} item={item} openLabel={copy.openProtocol} onOpen={openCase} />
                            ))}
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-display font-semibold">{copy.digitalHeading}</h2>
                        <p className="text-secondary">{copy.digitalSub}</p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {digital.map((item) => (
                                <CaseCard key={item.id} item={item} openLabel={copy.openProtocol} onOpen={openCase} />
                            ))}
                        </div>
                    </section>
                </div>
            ) : (
                <CaseDetail item={selected} locale={locale} copy={copy} onBack={closeCase} />
            )}
        </Container>
    )
}

function CaseCard({
    item,
    openLabel,
    onOpen,
}: {
    item: SosCase
    openLabel: string
    onOpen: (item: SosCase) => void
}) {
    return (
        <button
            type="button"
            onClick={() => onOpen(item)}
            className="text-left p-6 rounded-2xl border border-border bg-surface hover:border-sos/40"
        >
            <h3 className="font-semibold text-foreground">{item.title}</h3>
            <p className="text-sm text-secondary mt-2 line-clamp-3">{item.summary}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                {openLabel} <ArrowRight className="w-4 h-4" />
            </span>
        </button>
    )
}

function CaseDetail({
    item,
    locale,
    copy,
    onBack,
}: {
    item: SosCase
    locale: Locale
    copy: (typeof SOS_COPY)['it'] | (typeof SOS_COPY)['en']
    onBack: () => void
}) {
    const isPhysical = item.kind === 'physical'

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between print:hidden">
                <button type="button" onClick={onBack} className="text-sm font-semibold text-primary">
                    {copy.backAll}
                </button>
                <Button onClick={() => window.print()} variant="outline" size="sm">
                    <Printer className="w-4 h-4 mr-2" /> {copy.print}
                </Button>
            </div>

            <Card className={cn('p-8 md:p-10 space-y-8', isPhysical && 'border-2 border-sos')}>
                <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-widest text-sos">
                        {isPhysical ? copy.policeOnlyBadge : copy.sosBadge}
                    </p>
                    <h2 className="text-3xl md:text-4xl font-display font-semibold">{item.title}</h2>
                    <p className="text-secondary text-lg">{item.summary}</p>
                </div>

                {isPhysical ? (
                    <div className="space-y-4">
                        <a
                            href="tel:112"
                            className="flex items-center justify-center gap-3 w-full py-5 rounded-2xl bg-sos text-white text-xl font-semibold"
                        >
                            <Phone className="w-6 h-6" /> {copy.call112}
                        </a>
                        <p className="text-sm text-secondary">{copy.physicalNote}</p>
                    </div>
                ) : (
                    <>
                        <PhysicalDangerCallout locale={locale} />
                        <a
                            href={item.primaryAction.href}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-sos text-white font-semibold px-6 py-3"
                        >
                            <Phone className="w-4 h-4" /> {item.primaryAction.label}
                        </a>
                    </>
                )}

                {!isPhysical && (
                    <div className="grid md:grid-cols-2 gap-6">
                        <ProtocolList title={copy.firstMin} icon={Clock} tone="success" items={item.first10Min} />
                        <ProtocolList title={copy.doNot} icon={XCircle} tone="danger" items={item.doNot} />
                        <ProtocolList title={copy.thenDo} icon={CheckCircle2} tone="info" items={item.doNow} />
                        <ProtocolList title={copy.saveEvidence} icon={Database} tone="warning" items={item.saveEvidence} />
                    </div>
                )}

                {isPhysical && (
                    <ProtocolList title={copy.ifAsked} icon={Clock} tone="danger" items={item.first10Min} />
                )}

                <section className="space-y-3">
                    <h3 className="font-semibold flex items-center gap-2"><Phone className="w-4 h-4" /> {copy.whoContact}</h3>
                    <ul className="space-y-2">
                        {item.whoToContact.map((c) => (
                            <li key={c} className="text-secondary">{c}</li>
                        ))}
                    </ul>
                    <p className="text-sm bg-sos-bg border border-sos/20 rounded-xl p-4">
                        <strong>{copy.when112Label}</strong> {item.whenToCall112}
                    </p>
                </section>

                <section className="space-y-2 text-sm">
                    <h3 className="font-semibold">{copy.sourcesHeading}</h3>
                    <ul className="space-y-1">
                        {item.sources.map((s) => (
                            <li key={s.url}>
                                {s.url.startsWith('tel:') ? (
                                    <a href={s.url} className="text-primary underline">{s.title} — {s.organization}</a>
                                ) : (
                                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary underline inline-flex items-center gap-1">
                                        {s.title} — {s.organization} <ExternalLink className="w-3 h-3" />
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </section>

                {!isPhysical && (
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-border print:hidden">
                        <Button asChild variant="outline">
                            <LocalizedLink href={item.moduleLink} locale={locale}>
                                {copy.relatedGuide}
                            </LocalizedLink>
                        </Button>
                        <Button
                            variant="ghost"
                            onClick={() => {
                                navigator.clipboard.writeText(`${item.title}: ${item.whenToCall112}`)
                                toast.success(copy.copiedToast)
                            }}
                        >
                            <Copy className="w-4 h-4 mr-2" /> {copy.copyReminder}
                        </Button>
                    </div>
                )}

                <p className="text-xs text-muted flex items-start gap-2">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    {copy.disclaimer}
                </p>
            </Card>
        </div>
    )
}

function ProtocolList({
    title,
    icon: Icon,
    items,
    tone,
}: {
    title: string
    icon: typeof Clock
    items: string[]
    tone: 'success' | 'danger' | 'info' | 'warning'
}) {
    const tones = {
        success: 'bg-success-bg border-success/20',
        danger: 'bg-sos-bg border-sos/20',
        info: 'bg-info-bg border-info/20',
        warning: 'bg-warning-bg border-warning/20',
    }
    return (
        <section className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
                <Icon className="w-4 h-4" /> {title}
            </h3>
            <ul className="space-y-2">
                {items.map((step) => (
                    <li key={step} className={cn('p-3 rounded-xl border text-sm text-secondary', tones[tone])}>
                        {step}
                    </li>
                ))}
            </ul>
        </section>
    )
}
