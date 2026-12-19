'use client'

import React from 'react'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SearchBoxProps {
    value: string
    onChange: (value: string) => void
    placeholder?: string
    className?: string
}

export function SearchBox({ value, onChange, placeholder = "Cerca...", className }: SearchBoxProps) {
    return (
        <div className={cn("relative group w-full", className)}>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted transition-colors group-focus-within:text-foreground" aria-hidden="true" />
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                aria-label={placeholder}
                className="w-full bg-surface border border-border rounded-xl h-12 pl-12 pr-4 text-base text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/40 transition-colors"
            />
        </div>
    )
}
