import type { NewsItem } from '@/types'
import { CIVIC_NEWS } from '@/data/news'
import { NEWS_EN_SLUGS } from './routeConfig'
import type { EnglishNewsTranslation } from './types'
import { EN_NEWS_PART1 } from './part1'
import { EN_NEWS_PART2 } from './part2'
import { EN_NEWS_PART3 } from './part3'
import { EN_NEWS_PART4 } from './part4'
import { EN_NEWS_PART5 } from './part5'
import { EN_NEWS_PART6 } from './part6'
import { EN_NEWS_PART7 } from './part7'
import { EN_NEWS_PART8 } from './part8'

export const EN_NEWS_MAP: Record<string, EnglishNewsTranslation> = {
    ...EN_NEWS_PART1,
    ...EN_NEWS_PART2,
    ...EN_NEWS_PART3,
    ...EN_NEWS_PART4,
    ...EN_NEWS_PART5,
    ...EN_NEWS_PART6,
    ...EN_NEWS_PART7,
    ...EN_NEWS_PART8,
}

/** English updates, newest first. `slug` is the English slug; facts and sources come from the Italian item. */
export function getPublishedEnglishNews(): NewsItem[] {
    return CIVIC_NEWS.flatMap((item) => {
        const overlay = EN_NEWS_MAP[item.slug]
        const slug = NEWS_EN_SLUGS[item.slug]
        return overlay && slug ? [{ ...item, ...overlay, slug }] : []
    }).sort((a, b) => b.date.localeCompare(a.date))
}

export function getEnglishNewsByEnSlug(enSlug: string): NewsItem | undefined {
    return getPublishedEnglishNews().find((item) => item.slug === enSlug)
}
