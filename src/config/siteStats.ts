import { siteStats as generated } from '@/data/siteStats'

/**
 * Identità pubblica e conteggi. I numeri arrivano dal file generato a ogni build
 * (`npm run update-stats`): questo modulo finisce nel footer di tutte le pagine,
 * quindi non deve mai importare guide, modelli o novità.
 */
export const siteStats = {
    modulesCount: generated.totalModules,
    guidesCount: generated.totalLessons,
    categoriesCount: generated.categories,
    templatesCount: generated.totalTemplates,
    newsCount: generated.totalNews,
    lastContentUpdate: generated.lastUpdatedAt,
    lastUpdatedAt: generated.lastUpdatedAt,
    lastEditorialReview: generated.lastUpdatedAt,
    githubUrl: 'https://github.com/ajdohaxhia/busssola',
    contactEmail: 'info@adelajdo.com',
    officialDomain: 'https://busssola.com',
    shortDescription: 'Guide, modelli stampabili e novità per documenti, bonus, lavoro, casa e urgenze in Italia. Se sei in pericolo, chiama il 112.',
    longDescription: 'Busssola è una risorsa civica gratuita e indipendente: traduce procedure pubbliche in passi chiari, con fonti ufficiali. Non è un servizio di emergenza e non sostituisce INPS, Agenzia delle Entrate o le forze dell’ordine.',
}
