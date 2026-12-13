import type { LifeHack } from '@/types'
import { LIFE_HACKS } from '@/data/life-hacks'
import type { EnglishTipTranslation } from '../types'
import { mergeTipWithEnglish } from '../types'
import { TIP_ROUTE_CONFIG } from './routeConfig'
import { EN_TIPS_DOCUMENTS } from './documents'
import { EN_TIPS_SECURITY } from './security'
import { EN_TIPS_MONEY } from './money'
import { EN_TIPS_HOME } from './home'

export const EN_TIPS_MAP: Record<string, EnglishTipTranslation> = {
    ...EN_TIPS_DOCUMENTS,
    ...EN_TIPS_SECURITY,
    ...EN_TIPS_MONEY,
    ...EN_TIPS_HOME,
}

export function getEnglishTip(itSlug: string): EnglishTipTranslation | undefined {
    return EN_TIPS_MAP[itSlug]
}

export function getPublishedEnglishTips(): LifeHack[] {
    return LIFE_HACKS.flatMap((hack) => {
        const overlay = EN_TIPS_MAP[hack.slug]
        const config = TIP_ROUTE_CONFIG[hack.slug]
        if (!overlay || !config?.publishedEn) return []
        return [mergeTipWithEnglish(hack, overlay)]
    })
}

export function getEnglishTipByEnSlug(enSlug: string): LifeHack | undefined {
    const itSlug = Object.keys(TIP_ROUTE_CONFIG).find(
        (slug) => TIP_ROUTE_CONFIG[slug].publishedEn && TIP_ROUTE_CONFIG[slug].enSlug === enSlug,
    )
    if (!itSlug) return undefined
    const base = LIFE_HACKS.find((hack) => hack.slug === itSlug)
    const overlay = EN_TIPS_MAP[itSlug]
    if (!base || !overlay) return undefined
    return mergeTipWithEnglish(base, overlay)
}

export function getItalianOnlyTips(): { slug: string; title: string }[] {
    return LIFE_HACKS.filter((hack) => !EN_TIPS_MAP[hack.slug] || !TIP_ROUTE_CONFIG[hack.slug]?.publishedEn).map((hack) => ({
        slug: hack.slug,
        title: hack.title,
    }))
}
