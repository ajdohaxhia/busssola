import { Clock, Mail, Phone, Send, UserRound } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { RichText } from '@/components/ui/RichText'
import type { Locale } from '@/i18n/locales'
import { EN_TRUST_PAGES } from '@/data/en/pages/trust'
import { CONTACT_EMAIL } from '@/lib/seo-core'

const CARD_STYLE = [
    { icon: Mail, tone: 'text-primary bg-primary/10' },
    { icon: Clock, tone: 'text-purple-600 bg-purple-50' },
    { icon: UserRound, tone: 'text-emerald-600 bg-emerald-50' },
    { icon: Phone, tone: 'text-sos bg-sos-bg' },
]

const TONE_MAP = {
    primary: { hover: 'hover:border-primary/50 hover:bg-primary/5', textHover: 'group-hover:text-primary' },
    emerald: { hover: 'hover:border-emerald-500/50 hover:bg-emerald-50', textHover: 'group-hover:text-emerald-600' },
    purple: { hover: 'hover:border-purple-500/50 hover:bg-purple-50', textHover: 'group-hover:text-purple-600' },
}

const IT_CONTACT: typeof EN_TRUST_PAGES.contact = {
    title: 'Contattaci',
    subtitle:
        'Hai domande, suggerimenti o vuoi collaborare? Siamo qui per ascoltarti. Scegli il canale email più adatto qui sotto: rispondiamo personalmente.',
    cards: [
        { title: 'Email', value: CONTACT_EMAIL },
        { title: 'Tempo di risposta', value: 'Entro 2-3 giorni lavorativi' },
        { title: 'Responsabile', value: 'Adelajdo Haxhiaj, Milano' },
        { title: 'Emergenze', value: 'Consulta la sezione SOS' },
    ],
    boxTitle: 'Inviaci un’email',
    boxBody:
        'Non c’è un modulo da compilare: scrivici direttamente. Usiamo il tuo indirizzo solo per risponderti, come spiega l’[informativa sulla privacy](/privacy/).',
    channels: [
        { subject: 'Richiesta%20Materiali%20Scuole', title: 'Educatori e Scuole', tone: 'primary' },
        { subject: 'Privacy%20e%20Dati', title: 'Privacy e Dati', tone: 'emerald' },
        { subject: 'Informazioni%20Generali', title: 'Informazioni Generali', tone: 'purple' },
    ],
    emergencyPrefix: 'Se c’è un’emergenza in corso non usare l’email. Vai alla',
    emergencyLinkLabel: 'pagina SOS',
    emergencySuffix: 'per i numeri da chiamare.',
}

export function ContactPageView({ locale = 'it' }: { locale?: Locale }) {
    const t = locale === 'en' ? EN_TRUST_PAGES.contact : IT_CONTACT
    return (
        <Container size="md" className="py-8 md:py-10 space-y-12">
            <header className="text-center space-y-6 max-w-2xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-display font-semibold text-foreground tracking-tight leading-tight">
                    {t.title}
                </h1>
                <p className="text-lg text-secondary leading-relaxed">{t.subtitle}</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                <div className="lg:col-span-2 space-y-6">
                    {t.cards.map((card, i) => {
                        const { icon: Icon, tone } = CARD_STYLE[i]
                        return (
                            <div key={card.title} className="p-6 flex items-start gap-5 rounded-2xl border border-border bg-surface shadow-sm">
                                <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${tone}`}>
                                    <Icon className="w-6 h-6" strokeWidth={2.5} aria-hidden="true" />
                                </div>
                                <div className="space-y-1">
                                    <div className="text-xs font-semibold text-secondary uppercase tracking-wider">{card.title}</div>
                                    <div className="text-base font-medium text-foreground">{card.value}</div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="lg:col-span-3 space-y-6 p-8 md:p-10 rounded-3xl border border-border bg-surface shadow-sm">
                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold tracking-tight text-foreground">{t.boxTitle}</h2>
                        <p className="text-secondary leading-relaxed">
                            <RichText text={t.boxBody} />
                        </p>
                    </div>

                    <div className="pt-4 space-y-4">
                        {t.channels.map((channel) => {
                            const tone = TONE_MAP[channel.tone]
                            return (
                                <a
                                    key={channel.subject}
                                    href={`mailto:${CONTACT_EMAIL}?subject=${channel.subject}`}
                                    className={`flex items-center justify-between p-5 rounded-2xl border border-border ${tone.hover} transition-all group`}
                                >
                                    <div>
                                        <div className={`font-semibold text-foreground ${tone.textHover} transition-colors`}>{channel.title}</div>
                                        <div className="text-sm text-secondary">{CONTACT_EMAIL}</div>
                                    </div>
                                    <Send className={`w-5 h-5 text-secondary ${tone.textHover} transition-colors`} aria-hidden="true" />
                                </a>
                            )
                        })}
                    </div>

                    <p className="pt-6 border-t border-border/50 text-sm text-secondary flex items-start gap-2">
                        <Phone className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                            {t.emergencyPrefix}{' '}
                            <LocalizedLink routeKey="sos" locale={locale} className="font-semibold text-sos underline">
                                {t.emergencyLinkLabel}
                            </LocalizedLink>{' '}
                            {t.emergencySuffix}
                        </span>
                    </p>
                </div>
            </div>
        </Container>
    )
}
