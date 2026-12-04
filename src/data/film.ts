/**
 * IL POSTO VUOTO — cortometraggio di Adelajdo Haxhiaj, creatore di Busssola.
 * Dati presi dalla pagina YouTube del trailer (titolo, data di caricamento, durata).
 * Non aggiungere trama, cast o dettagli non pubblicati lì o su adelajdo.com/il-posto-vuoto.
 */
export const IL_POSTO_VUOTO = {
    title: 'IL POSTO VUOTO',
    releaseDate: '2026-12-10',
    releaseLabel: 'dal 10 dicembre 2026, ore 19:38',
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
        youtubeId: 'TCttRAjvgtY',
        name: 'IL POSTO VUOTO | Trailer Ufficiale – Dal 10 dicembre',
        watchUrl: 'https://www.youtube.com/watch?v=TCttRAjvgtY',
        embedUrl: 'https://www.youtube.com/embed/TCttRAjvgtY',
        playerUrl: 'https://www.youtube-nocookie.com/embed/TCttRAjvgtY',
        uploadDate: '2026-12-01T13:05:29-08:00',
        duration: 'PT1M1S',
        durationLabel: '1:01',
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
        description: `Trailer ufficiale di ${f.title}, cortometraggio di Adelajdo Haxhiaj sul femminicidio e sulla violenza contro le donne, ${f.releaseLabel}. ${f.summary}`,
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
            inLanguage: 'it-IT',
            image: `${siteUrl}${f.poster.src}`,
            director: { '@id': creatorId },
            producer: { '@id': creatorId },
            musicBy: { '@id': creatorId },
        },
    }
}
