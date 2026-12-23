'use client'

import { useEffect, useMemo, useState } from 'react'
import { Download, RotateCcw, ShieldCheck, Upload, UserRound, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { EN_PROFILE_PAGE } from '@/data/en/pages/profile'
import type { Locale } from '@/i18n/locales'
import { useGameStore } from '@/store/useGameStore'

export function ProfilePageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const { modules, userId, createdAt, ensureUserId, exportProgress, importProgress, resetProgress } = useGameStore()
    const [importText, setImportText] = useState('')
    const [showImport, setShowImport] = useState(false)

    useEffect(() => {
        ensureUserId()
    }, [ensureUserId])

    const completedModulesCount = useMemo(
        () => Object.values(modules).filter((moduleProgress) => moduleProgress.completed).length,
        [modules],
    )

    const totalLessonsRead = useMemo(
        () => Object.values(modules).reduce((acc, moduleProgress) => acc + moduleProgress.lessonsViewed.length, 0),
        [modules],
    )

    const createdLabel = createdAt
        ? new Intl.DateTimeFormat(isEn ? 'en-GB' : 'it-IT', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(createdAt))
        : isEn
          ? EN_PROFILE_PAGE.defaultCreatedLabel
          : 'Profilo locale'

    const handleExport = () => {
        const data = exportProgress()
        const blob = new Blob([data], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const anchor = document.createElement('a')
        anchor.href = url
        anchor.download = `bussola-backup-${new Date().toISOString().split('T')[0]}.json`
        anchor.click()
        anchor.remove()
        URL.revokeObjectURL(url)
    }

    const handleImport = () => {
        if (!importText.trim()) return
        importProgress(importText)
        setShowImport(false)
        window.location.reload()
    }

    const handleReset = () => {
        const confirmed = confirm(
            isEn
                ? EN_PROFILE_PAGE.resetConfirm
                : 'Questo cancellerà definitivamente tutti i progressi salvati su questo dispositivo. Continuare?',
        )
        if (confirmed) resetProgress()
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 md:py-12 space-y-10 pb-32">
            <header className="space-y-4 max-w-3xl">
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    {isEn ? EN_PROFILE_PAGE.badge : 'Progressi salvati solo sul dispositivo'}
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-[1.1] text-foreground text-balance">
                    {isEn ? EN_PROFILE_PAGE.title : 'Profilo'}
                </h1>
                <p className="text-lg text-secondary leading-relaxed">
                    {isEn
                        ? EN_PROFILE_PAGE.subtitle
                        : 'Gestisci i tuoi progressi locali, crea un backup e ripristina un percorso da un altro dispositivo.'}
                </p>
            </header>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <Card className="space-y-6 p-5 md:p-6 lg:col-span-2">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent-bg text-accent">
                            <UserRound className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 space-y-0.5">
                            <p className="text-xs font-semibold text-muted">
                                {isEn ? EN_PROFILE_PAGE.localIdLabel : 'ID profilo locale'}
                            </p>
                            <p className="font-mono text-sm text-foreground truncate">
                                {userId || (isEn ? EN_PROFILE_PAGE.generatingLabel : 'Generazione in corso')}
                            </p>
                            <p className="text-sm text-muted">{createdLabel}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border border-border bg-surface-muted p-4">
                            <p className="text-sm text-secondary">
                                {isEn ? EN_PROFILE_PAGE.completedModulesLabel : 'Moduli completati'}
                            </p>
                            <p className="mt-1 text-3xl font-display font-semibold text-foreground">{completedModulesCount}</p>
                        </div>
                        <div className="rounded-lg border border-border bg-surface-muted p-4">
                            <p className="text-sm text-secondary">
                                {isEn ? EN_PROFILE_PAGE.lessonsReadLabel : 'Lezioni lette'}
                            </p>
                            <p className="mt-1 text-3xl font-display font-semibold text-foreground">{totalLessonsRead}</p>
                        </div>
                    </div>
                </Card>

                <Card className="space-y-5 p-5 md:p-6">
                    <div className="space-y-1.5">
                        <h2 className="text-xl font-display font-semibold text-foreground">
                            {isEn ? EN_PROFILE_PAGE.backupTitle : 'Dati e backup'}
                        </h2>
                        <p className="text-sm text-secondary leading-relaxed">
                            {isEn
                                ? EN_PROFILE_PAGE.backupDesc
                                : 'Busssola non usa account: esporta un file JSON se vuoi conservare o spostare i progressi.'}
                        </p>
                    </div>

                    <div className="space-y-2">
                        <Button onClick={handleExport} className="w-full justify-center">
                            <Download className="w-4 h-4 mr-2" aria-hidden="true" />
                            {isEn ? EN_PROFILE_PAGE.exportCta : 'Backup JSON'}
                        </Button>
                        <Button onClick={() => setShowImport(true)} variant="outline" className="w-full justify-center">
                            <Upload className="w-4 h-4 mr-2" aria-hidden="true" />
                            {isEn ? EN_PROFILE_PAGE.importCta : 'Importa backup'}
                        </Button>
                        <Button
                            onClick={handleReset}
                            variant="ghost"
                            className="w-full justify-center text-sos hover:text-sos hover:bg-sos/10"
                        >
                            <RotateCcw className="w-4 h-4 mr-2" aria-hidden="true" />
                            {isEn ? EN_PROFILE_PAGE.resetCta : 'Reset progressi'}
                        </Button>
                    </div>
                </Card>
            </div>

            {isEn && <p className="text-xs text-muted">{EN_PROFILE_PAGE.courtesyNotice}</p>}

            {showImport && (
                <div className="bsl-fade-in fixed inset-0 z-[100] flex items-center justify-center bg-foreground/40 backdrop-blur-sm p-4">
                    <div
                        className="bsl-pop-in w-full max-w-xl rounded-xl border border-border bg-surface shadow-lg p-5 md:p-6 space-y-5"
                        role="dialog"
                        aria-modal="true"
                        aria-label={isEn ? EN_PROFILE_PAGE.modalTitle : 'Importa progressi'}
                    >
                        <div className="flex items-start justify-between gap-6">
                            <div className="space-y-1.5">
                                <h2 className="text-xl md:text-2xl font-display font-semibold tracking-tight text-foreground">
                                    {isEn ? EN_PROFILE_PAGE.modalTitle : 'Importa progressi'}
                                </h2>
                                <p className="text-sm text-secondary leading-relaxed">
                                    {isEn ? EN_PROFILE_PAGE.modalDesc : 'Incolla il contenuto del backup JSON esportato da Busssola.'}
                                </p>
                            </div>
                            <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => setShowImport(false)}
                                aria-label={isEn ? EN_PROFILE_PAGE.modalCloseAria : 'Chiudi importazione'}
                            >
                                <X className="w-5 h-5" />
                            </Button>
                        </div>

                        <textarea
                            className="w-full h-56 bg-surface-muted border border-border rounded-lg p-4 font-mono text-xs text-foreground focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none resize-none"
                            aria-label={isEn ? EN_PROFILE_PAGE.modalPlaceholder : 'Incolla qui il JSON del backup'}
                            placeholder={isEn ? EN_PROFILE_PAGE.modalPlaceholder : 'Incolla qui il JSON del backup'}
                            value={importText}
                            onChange={(event) => setImportText(event.target.value)}
                        />

                        <div className="flex flex-col sm:flex-row gap-3">
                            <Button onClick={handleImport} disabled={!importText.trim()} className="flex-1">
                                {isEn ? EN_PROFILE_PAGE.modalImportCta : 'Importa'}
                            </Button>
                            <Button onClick={() => setShowImport(false)} variant="outline" className="flex-1">
                                {isEn ? EN_PROFILE_PAGE.modalCancelCta : 'Annulla'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
