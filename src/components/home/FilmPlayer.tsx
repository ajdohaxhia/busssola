'use client'

import { useState } from 'react'
import { ArrowUpRight, Phone, Play } from 'lucide-react'
import { IL_POSTO_VUOTO } from '@/data/film'
import { useDictionary, useLocale } from '@/i18n/LocaleContext'
import { LocalizedLink } from '@/components/ui/LocalizedLink'

/**
 * Cortometraggio completo «click-to-load»: finché non si preme play si vede solo la locandina locale,
 * quindi nessuna richiesta (né cookie) verso YouTube al caricamento della pagina.
 * Al click parte il player youtube-nocookie.com. Stesso schema usato su adelajdo.com.
 */
export function FilmPlayer() {
    const [playing, setPlaying] = useState(false)
    const locale = useLocale()
    const dict = useDictionary().film
    const { title, video, poster, summary, summaryEn, releaseLabel, releaseLabelEn, runtimeShort, aiNotice, aiNoticeEn, filmPageUrl, helpline } =
        IL_POSTO_VUOTO
    const isEn = locale === 'en'

    return (
        <section aria-labelledby="film-il-posto-vuoto" className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {dict.kickerPrefix} {runtimeShort}
                </p>
                <h2 id="film-il-posto-vuoto" className="font-display text-3xl md:text-4xl font-semibold">
                    {title}
                </h2>
                <p className="text-secondary leading-relaxed">
                    {isEn ? summaryEn : summary} {dict.directorPrefix}{' '}
                    <strong className="text-foreground">{isEn ? releaseLabelEn : releaseLabel}</strong>. {dict.directorSuffix}
                </p>
                <p className="rounded-lg border border-sos-border bg-sos-bg px-4 py-3 text-sm text-foreground">
                    <Phone className="mr-1.5 inline h-4 w-4 text-sos" aria-hidden="true" />
                    {dict.dangerPrefix}{' '}
                    <a href="tel:112" className="font-semibold underline">{dict.danger112Text}</a>.{' '}
                    {dict.dangerMiddle}{' '}
                    <a href={`tel:${helpline.number}`} className="font-semibold underline">{helpline.number}</a>,{' '}
                    {dict.dangerEnd}{' '}
                    <a href={helpline.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline">1522.eu</a>
                    {isEn ? ').' : '.'}
                </p>
                <div className="flex flex-wrap gap-3 text-sm">
                    <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-4 py-2 font-semibold text-background hover:bg-primary-hover"
                    >
                        <Play className="h-4 w-4" fill="currentColor" aria-hidden="true" /> {dict.watchFilmCta}
                    </button>
                    <a
                        href={filmPageUrl}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2 font-semibold text-foreground hover:border-foreground/40"
                    >
                        {dict.discoverFilmCta} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">{dict.newTabSr}</span>
                    </a>
                    <LocalizedLink
                        href="/moduli/modulo-06-stalking-doxxing/"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2 font-semibold text-foreground hover:border-foreground/40"
                    >
                        {dict.guidesCta}
                    </LocalizedLink>
                </div>
            </div>

            <figure className="space-y-2">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-foreground">
                    {playing ? (
                        <iframe
                            src={`${video.playerUrl}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                            title={`${title} ${dict.iframeTitleSuffix}`}
                            className="absolute inset-0 h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                    ) : (
                        <button
                            type="button"
                            onClick={() => setPlaying(true)}
                            className="group absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-accent-light"
                            aria-label={`${dict.playButtonAriaPrefix} ${title} (${video.durationLabel})`}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={poster.src}
                                srcSet={`${poster.small} 640w, ${poster.src} ${poster.width}w`}
                                sizes="(max-width: 1024px) 100vw, 60vw"
                                width={poster.width}
                                height={poster.height}
                                alt={isEn ? poster.altEn : poster.alt}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                            />
                            <span
                                aria-hidden="true"
                                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-lg transition group-hover:scale-105 motion-reduce:transition-none"
                            >
                                <Play className="ml-1 h-7 w-7" fill="currentColor" />
                            </span>
                            <span aria-hidden="true" className="absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 text-xs font-semibold text-white">
                                {dict.badgePrefix} {video.durationLabel}
                            </span>
                        </button>
                    )}
                </div>
                <figcaption className="space-y-2 text-xs text-muted">
                    <p className="text-sm text-secondary">{isEn ? aiNoticeEn : aiNotice}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span>
                            {dict.privacyCaption}{' '}
                            <LocalizedLink href="/privacy/" className="underline underline-offset-4 hover:text-foreground">
                                {dict.privacyLink}
                            </LocalizedLink>
                        </span>
                        <a href={video.watchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-foreground hover:underline">
                            {dict.watchOnYoutube} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="sr-only">{dict.newTabSr}</span>
                        </a>
                    </div>
                </figcaption>
            </figure>
        </section>
    )
}
