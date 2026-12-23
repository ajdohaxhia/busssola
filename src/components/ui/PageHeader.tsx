import React from 'react'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
    badge?: string
    title: string
    description?: string
    icon?: LucideIcon
    className?: string
    centered?: boolean
    /** Riga di servizio sotto la descrizione, per esempio l’avviso `AiNote`. */
    children?: React.ReactNode
}

export function PageHeader({ badge, title, description, icon: Icon, className, centered = false, children }: PageHeaderProps) {
    return (
        <header className={cn(
            "space-y-4 pb-4",
            centered ? "text-center max-w-3xl mx-auto" : "max-w-4xl text-left",
            className
        )}>
            {badge && (
                <div className={cn(
                    "inline-flex items-center gap-1.5 text-sm font-semibold text-accent",
                    centered && "mx-auto"
                )}>
                    {Icon && <Icon className="w-4 h-4" aria-hidden="true" />} {badge}
                </div>
            )}
            <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight text-foreground leading-[1.1] text-balance">
                {title}
            </h1>
            {description && (
                <p className="text-lg text-secondary leading-relaxed max-w-[42rem]">
                    {description}
                </p>
            )}
            {children}
        </header>
    )
}
