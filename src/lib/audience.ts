/** Etichette leggibili per il pubblico di una guida (i dati mescolano chiavi italiane e inglesi). */
const AUDIENCE_LABELS: Record<string, { it: string; en: string }> = {
    adults: { it: 'adulti', en: 'adults' },
    minors: { it: 'minori', en: 'minors' },
    parents: { it: 'genitori', en: 'parents' },
    teachers: { it: 'insegnanti', en: 'teachers' },
    victims: { it: 'vittime', en: 'victims' },
    prevention: { it: 'prevenzione', en: 'prevention' },
    school: { it: 'scuola', en: 'schools' },
    cittadini: { it: 'cittadini', en: 'citizens' },
    lavoratori: { it: 'lavoratori', en: 'workers' },
    famiglie: { it: 'famiglie', en: 'families' },
    studenti: { it: 'studenti', en: 'students' },
    avanzata: { it: 'livello avanzato', en: 'advanced' },
    stranieri: { it: 'stranieri', en: 'foreign residents' },
    anziani: { it: 'anziani', en: 'older people' },
    disabili: { it: 'persone con disabilità', en: 'people with disabilities' },
    caregiver: { it: 'caregiver', en: 'caregivers' },
}

export function formatAudience(audience: readonly string[], locale: 'it' | 'en'): string {
    const labels = audience.map((key) => AUDIENCE_LABELS[key]?.[locale] ?? key)
    return [...new Set(labels)].join(', ')
}
