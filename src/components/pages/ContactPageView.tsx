'use client'

import { motion } from 'framer-motion'
import { Mail, Send, MapPin, Phone, Clock } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import type { Locale } from '@/i18n/locales'
import { EN_TRUST_PAGES } from '@/data/en/pages/trust'
import { LocalizedLink } from '@/components/ui/LocalizedLink'

const CARD_STYLE = [
    { icon: Mail, color: 'text-primary', bg: 'bg-primary/10' },
    { icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
    { icon: MapPin, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { icon: Phone, color: 'text-sos', bg: 'bg-sos-bg' },
]

const IT_CARDS = [
    { title: 'Email', value: 'info@adelajdo.com' },
    { title: 'Tempo di risposta', value: 'Entro 2-3 giorni lavorativi' },
    { title: 'Sede Principale', value: 'Milano, Italia' },
    { title: 'Emergenze', value: 'Consulta la sezione SOS' },
]

const IT_CHANNELS = [
    {
        subject: 'Richiesta%20Materiali%20Scuole',
        title: 'Educatori e Scuole',
        hover: 'hover:border-primary/50 hover:bg-primary/5',
        textHover: 'group-hover:text-primary',
    },
    {
        subject: 'Richiesta%20Trasparenza',
        title: 'Privacy e Dati',
        hover: 'hover:border-emerald-500/50 hover:bg-emerald-50',
        textHover: 'group-hover:text-emerald-600',
    },
    {
        subject: 'Informazioni%20Generali',
        title: 'Informazioni Generali',
        hover: 'hover:border-purple-500/50 hover:bg-purple-50',
        textHover: 'group-hover:text-purple-600',
    },
]

const TONE_MAP = {
    primary: { hover: 'hover:border-primary/50 hover:bg-primary/5', textHover: 'group-hover:text-primary' },
    emerald: { hover: 'hover:border-emerald-500/50 hover:bg-emerald-50', textHover: 'group-hover:text-emerald-600' },
    purple: { hover: 'hover:border-purple-500/50 hover:bg-purple-50', textHover: 'group-hover:text-purple-600' },
}

export function ContactPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const en = EN_TRUST_PAGES.contact
    const cards = (isEn ? en.cards : IT_CARDS).map((c, idx) => ({ ...c, ...CARD_STYLE[idx] }))
    const channels = isEn
        ? en.channels.map((ch) => ({ ...ch, ...TONE_MAP[ch.tone] }))
        : IT_CHANNELS

    return (
        <Container size="md" className="py-16 md:py-24 space-y-16">
            {/* Hero */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center space-y-6 max-w-2xl mx-auto"
            >
                <h1 className="text-5xl md:text-6xl font-display font-semibold text-foreground tracking-tight leading-tight">
                    {isEn ? en.title : 'Contattaci'}
                </h1>
                <p className="text-lg text-secondary leading-relaxed">
                    {isEn
                        ? en.subtitle
                        : 'Hai domande, suggerimenti o vuoi collaborare? Siamo qui per ascoltarti. Scegli il canale email più adatto qui sotto: rispondiamo personalmente.'}
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:col-span-2 space-y-6"
                >
                    {cards.map((info, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className="p-6 flex items-start gap-5 rounded-2xl border border-border bg-surface shadow-sm hover:border-primary/30 transition-all">
                                <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${info.bg} ${info.color}`}>
                                    <info.icon className="w-6 h-6" strokeWidth={2.5} />
                                </div>
                                <div className="space-y-1">
                                    <div className="text-xs font-semibold text-secondary uppercase tracking-wider">{info.title}</div>
                                    <div className="text-base font-medium text-foreground">{info.value}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Contact Options - Honest Static Implementation */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:col-span-3 space-y-6"
                >
                    <div className="p-8 md:p-10 rounded-3xl border border-border bg-surface shadow-sm hover:shadow-md transition-shadow">
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold tracking-tight text-foreground">
                                    {isEn ? en.boxTitle : "Inviaci un'email"}
                                </h3>
                                <p className="text-secondary leading-relaxed">
                                    {isEn
                                        ? en.boxBody
                                        : 'Al momento non utilizziamo un modulo di contatto automatico per garantire la massima privacy e sicurezza ed evitare lo stoccaggio di dati personali sui server.'}
                                </p>
                            </div>

                            <div className="pt-4 space-y-4">
                                {channels.map((ch) => (
                                    <a
                                        key={ch.subject}
                                        href={`mailto:info@adelajdo.com?subject=${ch.subject}`}
                                        className={`flex items-center justify-between p-5 rounded-2xl border border-border ${ch.hover} transition-all group`}
                                    >
                                        <div>
                                            <div className={`font-semibold text-foreground ${ch.textHover} transition-colors`}>{ch.title}</div>
                                            <div className="text-sm text-secondary">info@adelajdo.com</div>
                                        </div>
                                        <Send className={`w-5 h-5 text-secondary ${ch.textHover} transition-colors`} />
                                    </a>
                                ))}
                            </div>

                            <div className="pt-6 border-t border-border/50">
                                <p className="text-sm text-secondary flex items-start gap-2">
                                    <Phone className="w-4 h-4 shrink-0 mt-0.5" />
                                    {isEn ? (
                                        <span>
                                            {en.emergencyPrefix}{' '}
                                            <LocalizedLink routeKey="sos" locale="en" className="font-semibold text-sos underline">
                                                {en.emergencyLinkLabel}
                                            </LocalizedLink>{' '}
                                            {en.emergencySuffix}
                                        </span>
                                    ) : (
                                        <span>
                                            Se ci stai contattando per un&apos;emergenza in corso, non usare l&apos;email. Visita la <strong>pagina SOS</strong> per trovare i numeri diretti delle Forze dell&apos;Ordine.
                                        </span>
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </Container>
    )
}
