'use client'

import { Compass, Github, Mail } from 'lucide-react'
import { Container } from './Container'
import { siteStats } from '@/config/siteStats'
import { FestiveFooterNote } from './Festive'
import { LocalizedLink } from './LocalizedLink'
import { useDictionary, useLocale } from '@/i18n/LocaleContext'

export function Footer() {
    const currentYear = new Date().getFullYear()
    const locale = useLocale()
    const dict = useDictionary()

    return (
        <footer className="bg-ink text-ink-foreground py-16 print:hidden border-t-2 border-accent">
            <Container size="lg">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
                    <div className="space-y-4 lg:col-span-1">
                        <LocalizedLink routeKey="home" className="flex items-center gap-2" aria-label={dict.brand.homeAriaLabel}>
                            <span className="w-9 h-9 flex items-center justify-center bg-background text-foreground rounded-md">
                                <Compass className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <span className="font-display text-xl font-semibold">{dict.brand.name}</span>
                        </LocalizedLink>
                        <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                            {locale === 'en'
                                ? `${siteStats.guidesCount} Italian civic guides, ${siteStats.templatesCount} templates & ${siteStats.newsCount} verified updates (currently being translated into English). ${dict.footer.summarySuffix}`
                                : `${siteStats.guidesCount} guide, ${siteStats.templatesCount} modelli e ${siteStats.newsCount} novità verificate. ${dict.footer.summarySuffix}`}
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
                    <div className="space-y-3">
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-accent-light">{dict.footer.toolsHeading}</h4>
                        <nav className="grid gap-2 text-sm text-white/70">
                            {dict.footer.toolsLinks.map((link) => (
                                <LocalizedLink
                                    key={link.routeKey}
                                    routeKey={link.routeKey}
                                    badgeClassName="ml-1.5 inline-flex items-center rounded border border-white/20 px-1 py-0 text-[9px] font-semibold uppercase tracking-wider text-white/60"
                                >
                                    {link.label}
                                </LocalizedLink>
                            ))}
                        </nav>
                    </div>
                    <div className="space-y-3">
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-accent-light">{dict.footer.areasHeading}</h4>
                        <nav className="grid gap-2 text-sm text-white/70">
                            {dict.footer.areaLinks.map((link) =>
                                link.routeKey ? (
                                    <LocalizedLink
                                        key={link.routeKey}
                                        routeKey={link.routeKey}
                                        badgeClassName="ml-1.5 inline-flex items-center rounded border border-white/20 px-1 py-0 text-[9px] font-semibold uppercase tracking-wider text-white/60"
                                    >
                                        {link.label}
                                    </LocalizedLink>
                                ) : (
                                    <LocalizedLink
                                        key={link.itPath}
                                        href={link.itPath}
                                        badgeClassName="ml-1.5 inline-flex items-center rounded border border-white/20 px-1 py-0 text-[9px] font-semibold uppercase tracking-wider text-white/60"
                                    >
                                        {link.label}
                                    </LocalizedLink>
                                ),
                            )}
                        </nav>
                    </div>
                    <div className="space-y-3">
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-accent-light">{dict.footer.projectHeading}</h4>
                        <nav className="grid gap-2 text-sm text-white/70">
                            {dict.footer.projectLinks.map((link) => (
                                <LocalizedLink
                                    key={link.routeKey}
                                    routeKey={link.routeKey}
                                    badgeClassName="ml-1.5 inline-flex items-center rounded border border-white/20 px-1 py-0 text-[9px] font-semibold uppercase tracking-wider text-white/60"
                                >
                                    {link.label}
                                </LocalizedLink>
                            ))}
                        </nav>
                    </div>
                    <div className="space-y-3">
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-accent-light">{dict.footer.supportHeading}</h4>
                        <nav className="grid gap-2 text-sm text-white/70">
                            {dict.footer.supportLinks.map((link) => (
                                <LocalizedLink
                                    key={link.routeKey}
                                    routeKey={link.routeKey}
                                    badgeClassName="ml-1.5 inline-flex items-center rounded border border-white/20 px-1 py-0 text-[9px] font-semibold uppercase tracking-wider text-white/60"
                                >
                                    {link.label}
                                </LocalizedLink>
                            ))}
                        </nav>
                    </div>
                </div>
                <FestiveFooterNote />
                <p className="mt-12 pt-6 border-t border-white/10 text-xs text-white/40">
                    © {currentYear} {dict.brand.name} · {dict.footer.legalNotice} · {siteStats.officialDomain}
                </p>
            </Container>
        </footer>
    )
}
