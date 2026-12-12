import type { StaticRouteKey } from '../routes'

export interface NavItemSpec {
    routeKey: StaticRouteKey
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
        sosLabel: string
        sosMobileCta: string
        italianOnlyBadge: string
        italianOnlyHint: string
        navItems: NavItemSpec[]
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
        toolsHeading: string
        areasHeading: string
        projectHeading: string
        supportHeading: string
        legalNotice: string
        toolsLinks: { routeKey: StaticRouteKey; label: string }[]
        areaLinks: { routeKey?: StaticRouteKey; itPath?: string; label: string }[]
        projectLinks: { routeKey: StaticRouteKey; label: string }[]
        supportLinks: { routeKey: StaticRouteKey; label: string }[]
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
    securityAlert: {
        regionAriaLabel: string
        activeBadge: string
        sourcesNote: string
        title: string
        matrixCta: string
        defenceGuideCta: string
        alerts: {
            itPath: string
            tag: string
            headline: string
            summary: string
            cta: string
        }[]
        verifiedFooterNote: string
        reportKitCta: string
        homeSosCta: string
        sosNewsCta: string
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
