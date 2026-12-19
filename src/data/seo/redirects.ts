/**
 * Redirect 301 per le pagine tolte dal sito e per i vecchi indirizzi che oggi
 * darebbero 404. scripts/build-site-artifacts.ts li scrive in public/_redirects,
 * con e senza slash finale, dopo quelli delle lezioni.
 */
export interface PageRedirect {
    from: string
    to: string
}

export const RETIRED_PAGE_REDIRECTS: readonly PageRedirect[] = [
    // Audit dicembre 2026, fase 1: notizie di cronaca e politica tolte dal sito.
    { from: '/novita/manifestazioni-milano-italia-in-piazza-ottobre-2026/', to: '/novita/' },
    { from: '/novita/comuni-area-b-area-c-milano-divieti-ottobre-2026/', to: '/novita/' },
    { from: '/novita/lodi-rissa-minorenni-terminal-bus-2026/', to: '/novita/' },
    { from: '/novita/omicidi-2025-gang-giovanili-dati-viminale/', to: '/novita/' },
    { from: '/novita/sciopero-generale-31-ottobre-2026-scuola-servizi-pubblici/', to: '/novita/' },
    { from: '/novita/manifestazioni-ottobre-2026-viminale/', to: '/novita/' },
    { from: '/novita/falsi-allarmi-bomba-scuole-11-novembre-2026-polizia-postale-mim/', to: '/novita/' },
    { from: '/novita/lodi-daspo-willy-rissa-valera-fratta-2026/', to: '/novita/' },
    { from: '/novita/milano-zone-rosse-controlli-locali-2026/', to: '/novita/' },
    { from: '/novita/mobilitazioni-scioperi-fine-ottobre-2026-trasporti-scuola/', to: '/novita/' },
    { from: '/novita/scuola-governo-ritira-tagli-organico-docenti-ata-manovra-2027/', to: '/novita/' },
    { from: '/novita/violenze-milano-ottobre-2026-prefetture-lombarde/', to: '/novita/' },
    { from: '/en/news/milan-demonstrations-17-18-october-2026/', to: '/en/news/' },
    { from: '/en/news/milan-area-b-area-c-restrictions-october-2026/', to: '/en/news/' },
    { from: '/en/news/lodi-minors-fight-bus-terminal-2026/', to: '/en/news/' },
    { from: '/en/news/homicides-2025-youth-gangs-interior-ministry-data/', to: '/en/news/' },
    { from: '/en/news/strike-31-october-2026-schools-public-services/', to: '/en/news/' },
    { from: '/en/news/october-2026-demonstrations-interior-ministry/', to: '/en/news/' },
    { from: '/en/news/false-bomb-threats-schools-11-november-2026/', to: '/en/news/' },
    { from: '/en/news/lodi-daspo-willy-bar-fight-valera-fratta-2026/', to: '/en/news/' },
    { from: '/en/news/milan-red-zones-venue-checks-2026/', to: '/en/news/' },
    { from: '/en/news/strikes-late-october-2026-transport-schools/', to: '/en/news/' },
    { from: '/en/news/schools-government-withdraws-staff-cuts-2027-budget/', to: '/en/news/' },
    { from: '/en/news/milan-violence-october-2026-lombardy-prefectures/', to: '/en/news/' },

    // Vecchi indirizzi con impressioni su Google che oggi danno 404.
    // «Computer, browser e aggiornamenti», modulo tolto a maggio 2026.
    { from: '/moduli/modulo-06-computer/', to: '/moduli/modulo-15-sicurezza-avanzata/' },
    // «SOS Facebook hackerato» e «SOS TikTok hackerato», lezioni tolte a maggio 2026.
    { from: '/moduli/modulo-01-primo-soccorso/lezione/7/', to: '/moduli/modulo-01-primo-soccorso/cosa-fare-primi-10-minuti-account-rubato/' },
    { from: '/moduli/modulo-01-primo-soccorso/lezione/8/', to: '/moduli/modulo-01-primo-soccorso/cosa-fare-primi-10-minuti-account-rubato/' },
    // «Privacy digitale di base», modulo sostituito a marzo 2026.
    { from: '/moduli/modulo-02-privacy-digitale/lezione/11/', to: '/moduli/categoria/privacy/' },
    // Strumento di verifica delle truffe, tolto il 22 ottobre 2026.
    { from: '/verifica-truffe/', to: '/confronti/truffe-come-riconoscerle/' },
]
