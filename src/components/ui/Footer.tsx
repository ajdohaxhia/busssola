'use client'

import { Compass, Github, Mail } from 'lucide-react'
import { siteStats } from '@/config/siteStats'
import { FestiveFooterNote } from './Festive'
import { LocalizedLink } from './LocalizedLink'
import { TOPICS } from '@/data/topics'
import type { FooterLinkSpec } from '@/i18n/dictionaries/types'
import { useDictionary, useLocale } from '@/i18n/LocaleContext'

const BADGE =
    'ml-1.5 inline-flex items-center rounded border border-white/20 px-1 py-0 text-[9px] font-semibold uppercase tracking-wider text-white/60'
const LINK = 'hover:text-white hover:underline underline-offset-4'

function FooterLink({ link }: { link: FooterLinkSpec }) {
    return link.routeKey ? (
        <LocalizedLink routeKey={link.routeKey} badgeClassName={BADGE} className={LINK}>
            {link.label}
        </LocalizedLink>
    ) : (
        <LocalizedLink href={link.itPath} badgeClassName={BADGE} className={LINK}>
            {link.label}
        </LocalizedLink>
    )
}

export function Footer() {
    const currentYear = new Date().getFullYear()
    const locale = useLocale()
    const dict = useDictionary()

    return (
        <footer className="bg-ink text-ink-foreground pt-14 pb-10 print:hidden border-t-2 border-accent">
            <div className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.3fr_1.2fr_1fr_1fr_1fr]">
                    <div className="col-span-2 md:col-span-3 lg:col-span-1 space-y-4">
                        <LocalizedLink routeKey="home" className="inline-flex items-center gap-2" aria-label={dict.brand.homeAriaLabel}>
                            <span className="w-9 h-9 flex items-center justify-center bg-background text-foreground rounded-md">
                                <Compass className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <span className="font-display text-xl font-semibold">{dict.brand.name}</span>
                        </LocalizedLink>
                        <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                            {locale === 'en'
                                ? `${siteStats.guidesCount} Italian civic guides, ${siteStats.templatesCount} templates and news updates with official sources. ${dict.footer.summarySuffix}`
                                : `${siteStats.guidesCount} guide, ${siteStats.templatesCount} modelli e ${siteStats.newsCount} novità con le fonti ufficiali. ${dict.footer.summarySuffix}`}
                        </p>
                        <div className="flex gap-3">
                            <a href={siteStats.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2 rounded-md border border-white/10 hover:bg-white/10">
                                <Github className="w-4 h-4" />
                            </a>
                            <a href={`mailto:${siteStats.contactEmail}`} aria-label="Email" className="p-2 rounded-md border border-white/10 hover:bg-white/10">
                                <Mail className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <nav aria-labelledby="footer-argomenti" className="space-y-3">
                        <h4 id="footer-argomenti" className="text-xs font-semibold uppercase tracking-widest text-accent-light">
                            {dict.footer.topicsHeading}
                        </h4>
                        <ul className="grid gap-2 text-sm text-white/70">
                            {TOPICS.map((topic) => (
                                <li key={topic.id}>
                                    <LocalizedLink href={topic.href} badgeClassName={BADGE} className={LINK}>
                                        {topic.label[locale]}
                                    </LocalizedLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {dict.footer.columns.map((column, idx) => (
                        <nav key={column.heading} aria-labelledby={`footer-col-${idx}`} className="space-y-3">
                            <h4 id={`footer-col-${idx}`} className="text-xs font-semibold uppercase tracking-widest text-accent-light">
                                {column.heading}
                            </h4>
                            <ul className="grid gap-2 text-sm text-white/70">
                                {column.links.map((link) => (
                                    <li key={link.routeKey ?? link.itPath}>
                                        <FooterLink link={link} />
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                <FestiveFooterNote />

                <div className="mt-10 pt-6 border-t border-white/10 flex flex-col gap-3 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
                    <p>
                        © {currentYear} {dict.brand.name} · {dict.footer.legalNotice} · {siteStats.officialDomain}
                    </p>
                    <ul className="flex flex-wrap gap-x-5 gap-y-2">
                        {dict.footer.legalLinks.map((link) => (
                            <li key={link.routeKey ?? link.itPath}>
                                <FooterLink link={link} />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    )
}
