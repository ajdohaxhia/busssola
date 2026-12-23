import type { StaticRouteKey } from '../routes'

export interface NavItemSpec {
    routeKey: StaticRouteKey
    label: string
}

/** Link del footer: una pagina con chiave di rotta oppure un indirizzo italiano. */
export interface FooterLinkSpec {
    routeKey?: StaticRouteKey
    itPath?: string
    label: string
}

export interface Dictionary {
    brand: {
        name: string
        tagline: string
        homeAriaLabel: string
        skipToContent: string
    }
    header: {
        navAriaLabel: string
        mobileMenuAriaLabel: string
        openMenu: string
        closeMenu: string
        searchLabel: string
        searchShort: string
        sosLabel: string
        sosMobileCta: string
        italianOnlyBadge: string
        italianOnlyHint: string
        /** Le 4 voci principali, sempre visibili */
        navItems: NavItemSpec[]
        moreLabel: string
        /** Sezioni secondarie: menu «Altro» su computer, elenco nel menu su telefono */
        moreItems: NavItemSpec[]
        menuTopicsHeading: string
        menuMoreHeading: string
        menuSettingsHeading: string
        allTopicsLabel: string
    }
    languageSwitcher: {
        groupAriaLabel: string
        itLabel: string
        enLabel: string
        switchToItTitle: string
        switchToEnTitle: string
        fallbackToEnHomeTitle: string
        fallbackMobileNote: string
        fallbackBannerTitle: string
        fallbackBannerBody: string
        fallbackBannerDismiss: string
    }
    theme: {
        activateLight: string
        activateDark: string
    }
    footer: {
        summarySuffix: string
        legalNotice: string
        topicsHeading: string
        /** Colonne di link dopo quella degli argomenti */
        columns: { heading: string; links: FooterLinkSpec[] }[]
        legalLinks: FooterLinkSpec[]
    }
    festive: {
        footerPrefix: string
        decemberLinkLabel: string
        hideLabel: string
        showLabel: string
    }
    sosButton: {
        fabAriaLabel: string
        closeLabel: string
        dangerTitle: string
        dangerBody: string
        call112: string
        otherNumbersLabel: string
        line1522Title: string
        line1522Subtitle: string
        chat1522Label: string
        centers1522Label: string
        line114Subtitle: string
        allProtocolsCta: string
    }
    imminentDanger: {
        title: string
        body: string
        call112: string
        callout: string
    }
    search: {
        inputPlaceholder: string
        inputAriaLabel: string
        submitLabel: string
        helpText: string
        filterGroupAriaLabel: string
        loadingLabel: string
        errorLabel: string
        errorFallbackBefore: string
        errorCatalogLink: string
        errorFallbackMiddle: string
        errorSitemapLink: string
        errorFallbackAfter: string
        frequentTitle: string
        noResults: string
        resultSingular: string
        resultPlural: string
        forQuery: string
        emptyPrompt: string
        suggestions: string[]
        typeLabels: Record<
            'guida' | 'lezione' | 'trucco' | 'modello' | 'novita' | 'percorso' | 'strumento' | 'sezione',
            string
        >
        filters: {
            value: 'all' | 'guida' | 'modello' | 'trucco' | 'novita' | 'strumento'
            label: string
        }[]
    }
    film: {
        kickerPrefix: string
        directorPrefix: string
        directorSuffix: string
        dangerPrefix: string
        danger112Text: string
        dangerMiddle: string
        dangerEnd: string
        watchFilmCta: string
        discoverFilmCta: string
        newTabSr: string
        guidesCta: string
        iframeTitleSuffix: string
        playButtonAriaPrefix: string
        badgePrefix: string
        privacyCaption: string
        privacyLink: string
        watchOnYoutube: string
    }
    notFound: {
        title: string
        description: string
        homeLabel: string
        guidesLabel: string
        checklistsLabel: string
        tipsLabel: string
        emergencyEyebrow: string
        sosLabel: string
        italianPageNotice?: string
    }
    courtesyNotice: {
        officialSourcesInItalian: string
        courtesyTranslation: string
    }
}
