/**
 * IL POSTO VUOTO — cortometraggio di Adelajdo Haxhiaj, creatore di Busssola.
 * Dati presi dalla pagina YouTube del trailer (titolo, data di caricamento, durata).
 * Non aggiungere trama, cast o dettagli non pubblicati lì o su adelajdo.com/il-posto-vuoto.
 */
export const IL_POSTO_VUOTO = {
    title: 'IL POSTO VUOTO',
    releaseDate: '2026-12-10',
    releaseLabel: 'dal 10 dicembre 2026, ore 19:38',
    /** Durata del cortometraggio (non del trailer). */
    runtime: 'PT12M28S',
    runtimeLabel: '12 minuti e 28 secondi',
    runtimeShort: '12 min 28 s',
    nonProfit: 'Progetto no profit: realizzato senza scopo di lucro, per sensibilizzare sulla violenza contro le donne.',
    filmPageUrl: 'https://adelajdo.com/il-posto-vuoto',
    summary:
        'Un cortometraggio sul femminicidio e sulla violenza contro le donne. Sono le 18:32: Nina esce di casa e promette di tornare per cena.',
    poster: {
        src: '/film/il-posto-vuoto-poster.webp',
        small: '/film/il-posto-vuoto-poster-640.webp',
        width: 1280,
        height: 720,
        alt: 'Locandina di IL POSTO VUOTO: una ragazza di notte in strada sotto un lampione, con la scritta 19:38, dal 10 dicembre',
    },
    trailer: {
        youtubeId: 'xHB74G65ZaQ',
        name: 'IL POSTO VUOTO | Trailer 2 | Dal 10 dicembre',
        watchUrl: 'https://www.youtube.com/watch?v=xHB74G65ZaQ',
        embedUrl: 'https://www.youtube.com/embed/xHB74G65ZaQ',
        playerUrl: 'https://www.youtube-nocookie.com/embed/xHB74G65ZaQ',
        uploadDate: '2026-12-03T10:38:39-08:00',
        duration: 'PT1M9S',
        durationLabel: '1:09',
    },
    /** Premiere su YouTube del cortometraggio completo (conto alla rovescia dalle 19:36, film alle 19:38). */
    premiere: {
        youtubeId: 'zzhBDNrwxpM',
        name: 'IL POSTO VUOTO | Cortometraggio contro il femminicidio',
        watchUrl: 'https://www.youtube.com/watch?v=zzhBDNrwxpM',
        scheduledStart: '2026-12-10T19:36:00+01:00',
    },
    channel: { name: 'ademusic', url: 'https://www.youtube.com/@ademusicVEVO' },
    helpline: { number: '1522', url: 'https://www.1522.eu/' },
} as const

/** Dati strutturati schema.org VideoObject per il trailer (home page). */
export function filmTrailerStructuredData(siteUrl: string, creatorId: string) {
    const f = IL_POSTO_VUOTO
    return {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        '@id': `${siteUrl}/#trailer-il-posto-vuoto`,
        name: f.trailer.name,
        description: `Trailer di ${f.title}, cortometraggio no profit di Adelajdo Haxhiaj sul femminicidio e sulla violenza contro le donne (durata ${f.runtimeLabel}), ${f.releaseLabel}. ${f.summary}`,
        thumbnailUrl: [`${siteUrl}${f.poster.src}`, `https://i.ytimg.com/vi/${f.trailer.youtubeId}/maxresdefault.jpg`],
        uploadDate: f.trailer.uploadDate,
        duration: f.trailer.duration,
        embedUrl: f.trailer.embedUrl,
        url: f.trailer.watchUrl,
        inLanguage: 'it-IT',
        isFamilyFriendly: true,
        creator: { '@id': creatorId },
        author: { '@id': creatorId },
        publisher: { '@type': 'Organization', name: f.channel.name, url: f.channel.url },
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: {
            '@type': 'Movie',
            name: f.title,
            url: f.filmPageUrl,
            datePublished: f.releaseDate,
            duration: f.runtime,
            description: `${f.summary} ${f.nonProfit}`,
            inLanguage: 'it-IT',
            image: `${siteUrl}${f.poster.src}`,
            director: { '@id': creatorId },
            producer: { '@id': creatorId },
            musicBy: { '@id': creatorId },
            isAccessibleForFree: true,
            potentialAction: {
                '@type': 'WatchAction',
                target: f.premiere.watchUrl,
                startTime: f.premiere.scheduledStart,
            },
        },
    }
}
