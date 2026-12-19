'use client'

import React from 'react'
import { Info, AlertTriangle, Zap, CheckCircle2, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BoxProps {
    title: string
    children: React.ReactNode
    className?: string
}

const TONES = {
    info: { box: 'bg-info-bg border-info/20', title: 'text-info', icon: Info },
    warning: { box: 'bg-warning-bg border-warning/25', title: 'text-warning', icon: AlertTriangle },
    danger: { box: 'bg-danger-bg border-danger/20', title: 'text-danger', icon: Zap },
    success: { box: 'bg-success-bg border-success/20', title: 'text-success', icon: CheckCircle2 },
} satisfies Record<string, { box: string; title: string; icon: LucideIcon }>

/** Riquadro leggero: titolo con piccola icona e testo, senza ombre né maiuscole. */
function Box({ tone, title, children, className }: BoxProps & { tone: keyof typeof TONES }) {
    const { box, title: titleClass, icon: Icon } = TONES[tone]
    return (
        <div className={cn('rounded-xl border p-4 md:p-5', box, className)}>
            <h4 className={cn('flex items-center gap-2 text-sm font-semibold', titleClass)}>
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {title}
            </h4>
            <div className="mt-2 text-secondary leading-relaxed">{children}</div>
        </div>
    )
}

export function InfoBox(props: BoxProps) {
    return <Box tone="info" {...props} />
}

export function WarningBox(props: BoxProps) {
    return <Box tone="warning" {...props} />
}

export function DontDoBox(props: BoxProps) {
    return <Box tone="danger" {...props} />
}

export function SuccessBox(props: BoxProps) {
    return <Box tone="success" {...props} />
}
