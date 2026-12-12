'use client'

import { useEffect, useState } from 'react'
import { Snowflake, Sparkles } from 'lucide-react'
import { LocalizedLink } from './LocalizedLink'
import { useDictionary } from '@/i18n/LocaleContext'

/**
 * Decorazioni natalizie stagionali.
 * - Attive solo tra il 25 novembre e il 7 gennaio (controllo lato client, niente mismatch di idratazione).
 * - Puramente decorative: aria-hidden, pointer-events disattivati, nessun impatto su contrasto e lettura.
 * - Rispettano `prefers-reduced-motion` (niente neve né luci intermittenti) e si possono spegnere,
 *   con preferenza salvata in localStorage.
 */

const STORAGE_KEY = 'busssola:decorazioni-natalizie'
const CHANGE_EVENT = 'busssola:festive-change'

export function isChristmasSeason(date = new Date()) {
    const month = date.getMonth() // 0 = gennaio
    const day = date.getDate()
    return (month === 10 && day >= 25) || month === 11 || (month === 0 && day <= 7)
}

function readEnabled() {
    if (!isChristmasSeason()) return false
    try {
        return window.localStorage.getItem(STORAGE_KEY) !== 'off'
    } catch {
        return true
    }
}

/** Restituisce `{ inSeason, enabled }`; entrambi `false` durante il render statico. */
export function useFestive() {
    const [state, setState] = useState({ inSeason: false, enabled: false })

    useEffect(() => {
        const sync = () => setState({ inSeason: isChristmasSeason(), enabled: readEnabled() })
        sync()
        window.addEventListener(CHANGE_EVENT, sync)
        window.addEventListener('storage', sync)
        return () => {
            window.removeEventListener(CHANGE_EVENT, sync)
            window.removeEventListener('storage', sync)
        }
    }, [])

    return state
}

function setEnabled(enabled: boolean) {
    try {
        window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off')
    } catch {
        /* storage non disponibile: la preferenza vale solo per questa visita */
    }
    window.dispatchEvent(new Event(CHANGE_EVENT))
}

const BULB_COLORS = ['#B91C1C', '#047857', '#D4A017', '#0A6F78']

/** Ghirlanda di lucine appesa sotto la barra di navigazione. */
export function FestiveGarland() {
    const { enabled } = useFestive()
    if (!enabled) return null

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-full h-6 overflow-hidden print:hidden"
        >
            <div className="flex w-max">
                {Array.from({ length: 48 }, (_, i) => (
                    <svg key={i} width="56" height="22" viewBox="0 0 56 22" className="shrink-0">
                        <path d="M0 2 Q28 12 56 2" fill="none" stroke="#3F3F46" strokeOpacity="0.45" strokeWidth="1.25" />
                        <rect x="25.5" y="6" width="5" height="3" rx="0.8" fill="#52525B" />
                        <ellipse
                            cx="28"
                            cy="13.5"
                            rx="3.6"
                            ry="5"
                            fill={BULB_COLORS[i % BULB_COLORS.length]}
                            className="bsl-bulb"
                            style={{ animationDelay: `${(i % 7) * 0.35}s` }}
                        />
                    </svg>
                ))}
            </div>
        </div>
    )
}

/** Cappellino natalizio da posare sul logo bussola. */
export function FestiveHat() {
    const { enabled } = useFestive()
    if (!enabled) return null

    return (
        <svg
            aria-hidden="true"
            width="22"
            height="18"
            viewBox="0 0 22 18"
            className="pointer-events-none absolute -top-2.5 -right-2 rotate-[18deg] drop-shadow-sm"
        >
            <path d="M2 14 C5 6 10 1 17 3 C15 6 15 9 18 14 Z" fill="#B91C1C" />
            <rect x="0.5" y="12.5" width="19" height="4.5" rx="2.25" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="0.6" />
            <circle cx="18" cy="3.5" r="2.6" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="0.6" />
        </svg>
    )
}

/** Posizioni deterministiche: stesse ad ogni render, nessun Math.random. */
const FLAKES = Array.from({ length: 18 }, (_, i) => ({
    left: (i * 37 + 11) % 100,
    size: 4 + ((i * 5) % 5),
    duration: 11 + ((i * 7) % 9),
    delay: -((i * 13) % 17),
    drift: ((i % 2 === 0 ? 1 : -1) * (10 + ((i * 3) % 20))),
}))

/** Nevicata leggera e rada. Nascosta con prefers-reduced-motion. */
export function FestiveSnow() {
    const { enabled } = useFestive()
    if (!enabled) return null

    return (
        <div aria-hidden="true" className="bsl-snow pointer-events-none fixed inset-0 z-40 overflow-hidden print:hidden">
            {FLAKES.map((f, i) => (
                <span
                    key={i}
                    className="bsl-flake"
                    style={{
                        left: `${f.left}%`,
                        width: f.size,
                        height: f.size,
                        animationDuration: `${f.duration}s`,
                        animationDelay: `${f.delay}s`,
                        ['--bsl-drift' as string]: `${f.drift}px`,
                    }}
                />
            ))}
        </div>
    )
}

/** Auguri nel footer + interruttore per spegnere/riaccendere le decorazioni. */
export function FestiveFooterNote() {
    const { inSeason, enabled } = useFestive()
    const dict = useDictionary()
    if (!inSeason) return null

    return (
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm">
            <p className="flex items-center gap-2 text-white/80">
                <Sparkles className="h-4 w-4 text-[#E8C547]" aria-hidden="true" />
                {dict.festive.footerPrefix}{' '}
                <LocalizedLink
                    href="/novita/calendario-civico-dicembre-2026-pensioni-adi-imu-rottamazioni"
                    badgeClassName="ml-1 inline-flex items-center rounded border border-white/20 px-1 py-0 text-[9px] font-semibold uppercase text-white/70"
                    className="font-semibold text-white underline underline-offset-4 hover:text-accent-light"
                >
                    {dict.festive.decemberLinkLabel}
                </LocalizedLink>
            </p>
            <button
                type="button"
                onClick={() => setEnabled(!enabled)}
                aria-pressed={enabled}
                className="inline-flex items-center gap-2 rounded-md border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
            >
                <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                {enabled ? dict.festive.hideLabel : dict.festive.showLabel}
            </button>
        </div>
    )
}
