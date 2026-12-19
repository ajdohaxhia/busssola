/**
 * Titolo di un modulo da mostrare: senza il prefisso interno «Modulo 4b:».
 * Il prefisso serve solo all'ordinamento redazionale e confonde chi legge.
 */
export function displayModuleTitle(title: string): string {
    return title.replace(/^Modulo\s+\d+[a-z]?\s*:\s*/i, '').trim()
}
