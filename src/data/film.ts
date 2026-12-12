/**
 * IL POSTO VUOTO — cortometraggio di Adelajdo Haxhiaj, creatore di Busssola.
 * Dati presi dalla pagina YouTube del film (titolo, data di caricamento, durata).
 * Non aggiungere trama, cast o dettagli non pubblicati lì o su adelajdo.com/il-posto-vuoto.
 */
export const IL_POSTO_VUOTO = {
    title: 'IL POSTO VUOTO',
    releaseDate: '2026-12-10',
    releaseLabel: 'uscito il 10 dicembre 2026 e visibile gratis',
    /** Durata del cortometraggio. */
    runtime: 'PT12M28S',
    runtimeLabel: '12 minuti e 28 secondi',
    runtimeShort: '12 min 28 s',
    nonProfit: 'Progetto no profit: realizzato senza scopo di lucro, per sensibilizzare sulla violenza contro le donne.',
    filmPageUrl: 'https://adelajdo.com/il-posto-vuoto',
    summary:
        'Un cortometraggio sul femminicidio e sulla violenza contro le donne. Sono le 18:32: Nina esce di casa e promette di tornare per cena.',
    poster: {
        src: '/film/il-posto-vuoto-film.webp',
        small: '/film/il-posto-vuoto-film-640.webp',
        width: 1280,
        height: 720,
        alt: 'Locandina di IL POSTO VUOTO: una ragazza di notte in strada sotto un lampione, con le scritte 19:38 e film completo',
    },
    /** Il cortometraggio completo su YouTube (uscito con la premiere del 10 dicembre 2026). */
    video: {
        youtubeId: 'zzhBDNrwxpM',
        name: 'IL POSTO VUOTO | Cortometraggio contro il femminicidio',
        watchUrl: 'https://www.youtube.com/watch?v=zzhBDNrwxpM',
        embedUrl: 'https://www.youtube.com/embed/zzhBDNrwxpM',
        playerUrl: 'https://www.youtube-nocookie.com/embed/zzhBDNrwxpM',
        uploadDate: '2026-12-10T19:36:09+01:00',
        duration: 'PT12M28S',
        durationLabel: '12:28',
        durationSeconds: 748,
    },
    channel: { name: 'ademusic', url: 'https://www.youtube.com/@ademusicVEVO' },
    helpline: { number: '1522', url: 'https://www.1522.eu/' },
} as const

/** Dati strutturati schema.org VideoObject per il cortometraggio completo (home page). */
export function filmStructuredData(siteUrl: string, creatorId: string) {
    const f = IL_POSTO_VUOTO
    return {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        '@id': `${siteUrl}/#film-il-posto-vuoto`,
        name: f.video.name,
        description: `${f.title}, cortometraggio no profit di Adelajdo Haxhiaj sul femminicidio e sulla violenza contro le donne (durata ${f.runtimeLabel}), da guardare gratis. ${f.summary}`,
        thumbnailUrl: [`${siteUrl}${f.poster.src}`, `https://i.ytimg.com/vi/${f.video.youtubeId}/maxresdefault.jpg`],
        uploadDate: f.video.uploadDate,
        duration: f.video.duration,
        embedUrl: f.video.embedUrl,
        url: f.video.watchUrl,
        isAccessibleForFree: true,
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
            potentialAction: { '@type': 'WatchAction', target: f.video.watchUrl },
        },
    }
}
