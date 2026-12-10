'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Phone, Play } from 'lucide-react'
import { IL_POSTO_VUOTO } from '@/data/film'

/**
 * Cortometraggio completo «click-to-load»: finché non si preme play si vede solo la locandina locale,
 * quindi nessuna richiesta (né cookie) verso YouTube al caricamento della pagina.
 * Al click parte il player youtube-nocookie.com. Stesso schema usato su adelajdo.com.
 */
export function FilmTrailer() {
    const [playing, setPlaying] = useState(false)
    const { title, trailer, video, poster, summary, releaseLabel, runtimeShort, filmPageUrl, helpline } = IL_POSTO_VUOTO

    return (
        <section aria-labelledby="trailer-il-posto-vuoto" className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Cortometraggio no profit · {runtimeShort}</p>
                <h2 id="trailer-il-posto-vuoto" className="font-display text-3xl md:text-4xl font-semibold">
                    {title}
                </h2>
                <p className="text-secondary leading-relaxed">
                    {summary} Il film è di Adelajdo Haxhiaj, il creatore di Busssola, che ne firma produzione, regia e colonna sonora:{' '}
                    <strong className="text-foreground">{releaseLabel}</strong>. È un progetto no profit, realizzato senza scopo di lucro
                    per sensibilizzare sulla violenza contro le donne.
                </p>
                <p className="rounded-lg border border-sos-border bg-sos-bg px-4 py-3 text-sm text-foreground">
                    <Phone className="mr-1.5 inline h-4 w-4 text-sos" aria-hidden="true" />
                    Se tu o una persona vicina siete in pericolo, chiama il <a href="tel:112" className="font-semibold underline">112</a>. Per violenza e
                    stalking c’è il <a href={`tel:${helpline.number}`} className="font-semibold underline">{helpline.number}</a>, gratuito e attivo
                    24 ore su 24, anche in chat su{' '}
                    <a href={helpline.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline">1522.eu</a>.
                </p>
                <div className="flex flex-wrap gap-3 text-sm">
                    <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-4 py-2 font-semibold text-background hover:bg-primary-hover"
                    >
                        <Play className="h-4 w-4" fill="currentColor" aria-hidden="true" /> Guarda il cortometraggio
                    </button>
                    <a
                        href={filmPageUrl}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2 font-semibold text-foreground hover:border-foreground/40"
                    >
                        Scopri il film <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">(si apre in una nuova scheda)</span>
                    </a>
                    <Link
                        href="/moduli/modulo-06-stalking-doxxing/"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2 font-semibold text-foreground hover:border-foreground/40"
                    >
                        Guide su stalking e violenza
                    </Link>
                </div>
            </div>

            <figure className="space-y-2">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-foreground">
                    {playing ? (
                        <iframe
                            src={`${video.playerUrl}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                            title={`${title} — cortometraggio completo`}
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
                            aria-label={`Guarda il cortometraggio ${title} (${video.durationLabel})`}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={poster.src}
                                srcSet={`${poster.small} 640w, ${poster.src} ${poster.width}w`}
                                sizes="(max-width: 1024px) 100vw, 60vw"
                                width={poster.width}
                                height={poster.height}
                                alt={poster.alt}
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
                                Cortometraggio · {video.durationLabel}
                            </span>
                        </button>
                    )}
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                    <span>Il player di YouTube si carica solo quando premi play.</span>
                    <span className="inline-flex flex-wrap items-center gap-3">
                        <a href={trailer.watchUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground hover:underline">
                            Trailer ({trailer.durationLabel})
                            <span className="sr-only"> (si apre in una nuova scheda)</span>
                        </a>
                        <a href={video.watchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-foreground hover:underline">
                            Guarda su YouTube <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="sr-only">(si apre in una nuova scheda)</span>
                        </a>
                    </span>
                </figcaption>
            </figure>
        </section>
    )
}
