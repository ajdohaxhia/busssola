import type { ReactNode } from 'react'
import { Inter, Fraunces } from 'next/font/google'
import { themeInitScript } from '@/lib/theme'
import { cn } from '@/lib/utils'
import { AppShell } from '@/components/layout/AppShell'
import { JsonLd } from '@/components/seo/JsonLd'
import { CREATOR_NAME, DEFAULT_OG_IMAGE, getSiteStructuredData, SITE_URL } from '@/lib/seo'
import { LOCALE_CONFIG, type Locale } from '@/i18n/locales'
import { getDictionary } from '@/i18n/dictionaries'
import { LocaleProvider } from '@/i18n/LocaleContext'

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-sans',
    display: 'swap',
})

const fraunces = Fraunces({
    subsets: ['latin'],
    variable: '--font-display',
    display: 'swap',
})

export function RootDocument({
    locale,
    children,
}: {
    locale: Locale
    children: ReactNode
}) {
    const cfg = LOCALE_CONFIG[locale]
    const dict = getDictionary(locale)
    const feedPath = locale === 'en' ? '/en/feed.xml' : '/feed.xml'
    const feedTitle =
        locale === 'en'
            ? 'Busssola — Verified Italian civic updates'
            : 'Busssola — Novità civiche verificate'

    return (
        <html lang={cfg.htmlLang} className={cn(inter.variable, fraunces.variable, 'scroll-smooth')} suppressHydrationWarning>
            {/* eslint-disable-next-line @next/next/no-head-element */}
            <head>
                {/* Applica il tema prima del rendering, senza flash */}
                <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta name="mobile-web-app-capable" content="yes" />
                <meta name="author" content={CREATOR_NAME} />
                <meta name="image" content={`${SITE_URL}${DEFAULT_OG_IMAGE}`} />
                <meta name="geo.region" content="IT" />
                <meta name="geo.placename" content={locale === 'en' ? 'Italy' : 'Italia'} />
                <meta name="language" content={cfg.metaLanguage} />
                <meta name="format-detection" content="telephone=no, address=no, email=no" />
                <link
                    rel="alternate"
                    type="application/rss+xml"
                    title={feedTitle}
                    href={`${SITE_URL}${feedPath}`}
                />
                <JsonLd data={getSiteStructuredData(locale)} />
            </head>
            <body className="bg-background text-foreground min-h-screen flex flex-col font-sans antialiased selection:bg-foreground selection:text-background">
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-foreground focus:text-background focus:rounded-lg focus:font-semibold"
                >
                    {dict.brand.skipToContent}
                </a>
                <LocaleProvider locale={locale}>
                    <AppShell>
                        <div id="main-content" className="flex-1 flex flex-col outline-none" tabIndex={-1}>
                            {children}
                        </div>
                    </AppShell>
                </LocaleProvider>
            </body>
        </html>
    )
}
