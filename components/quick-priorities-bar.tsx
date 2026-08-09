"use client"

import React from "react"
import { Battery, Zap, Feather, DollarSign, Camera, Headphones } from "lucide-react"

interface QuickPrioritiesBarProps {
  onSelectPriority: (priorityText: string) => void
  disabled?: boolean
}

const PRIORITIES = [
  { id: "battery", label: "Long Battery Life", icon: Battery, query: "Prioritize maximum battery longevity" },
  { id: "performance", label: "High Performance", icon: Zap, query: "Prioritize highest CPU and GPU performance" },
  { id: "portable", label: "Light & Portable", icon: Feather, query: "Prioritize lightweight ultra-portable design" },
  { id: "budget", label: "Best Value / Budget", icon: DollarSign, query: "Focus on best value and lower price" },
  { id: "camera", label: "Pro Camera & Optics", icon: Camera, query: "Prioritize top tier camera and video quality" },
  { id: "comfort", label: "All-Day Comfort", icon: Headphones, query: "Prioritize plush ergonomic comfort" },
]

export function QuickPrioritiesBar({
  onSelectPriority,
  disabled,
}: QuickPrioritiesBarProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto py-1 text-xs no-scrollbar">
      <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground shrink-0 pr-1">
        Best for me:
      </span>
      {PRIORITIES.map((p) => {
        const Icon = p.icon
        return (
          <button
            key={p.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelectPriority(p.query)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card hover:bg-accent/60 text-foreground border border-border hover:border-primary/40 font-medium shrink-0 transition-all cursor-pointer disabled:opacity-50 text-xs shadow-2xs"
          >
            <Icon className="h-3 w-3 text-primary" />
            <span>{p.label}</span>
          </button>
        )
      })}
    </div>
  )
}
