"use client"

import React from "react"
import { Sparkles, X, Check, DollarSign, Tag, SlidersHorizontal } from "lucide-react"
import { InterpretedQuery, InterpretedCriteriaItem } from "@/lib/types"

interface CriteriaBarProps {
  interpretedQuery?: InterpretedQuery
  activeChips: InterpretedCriteriaItem[]
  onRemoveChip: (chipId: string) => void
  onResetAll: () => void
}

export function UnderstoodCriteriaBar({
  interpretedQuery,
  activeChips,
  onRemoveChip,
  onResetAll,
}: CriteriaBarProps) {
  if (!interpretedQuery || activeChips.length === 0) return null

  return (
    <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-xs text-left animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border/80">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-lg bg-accent text-accent-foreground">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-foreground">
              What SmartFinder Understood
            </h3>
            <p className="text-[11px] sm:text-xs text-muted-foreground">
              Click any criterion to relax constraints or adjust recommendations.
            </p>
          </div>
        </div>

        {activeChips.length > 1 && (
          <button
            onClick={onResetAll}
            className="text-[11px] text-muted-foreground hover:text-foreground font-medium self-start sm:self-auto transition-colors"
          >
            Reset criteria
          </button>
        )}
      </div>

      {/* Interactive Criteria Chips */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {activeChips.map((chip) => {
          const isCategory = chip.type === "category"
          const isBudget = chip.type === "budget"
          const isInferred = chip.type === "inferred"

          return (
            <span
              key={chip.id}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                isCategory
                  ? "bg-accent/70 border-primary/30 text-accent-foreground font-semibold"
                  : isBudget
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-semibold"
                  : isInferred
                  ? "bg-secondary border-border text-muted-foreground italic"
                  : "bg-secondary/90 border-border text-foreground font-medium"
              }`}
            >
              {isCategory && <Tag className="h-3 w-3 text-primary" />}
              {isBudget && <DollarSign className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />}
              {!isCategory && !isBudget && <Check className="h-3 w-3 text-primary" />}
              
              <span>{chip.label}</span>

              <button
                type="button"
                onClick={() => onRemoveChip(chip.id)}
                className="ml-0.5 p-0.5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 text-muted-foreground hover:text-foreground transition-colors"
                title={`Remove "${chip.label}"`}
                aria-label={`Remove criterion ${chip.label}`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )
        })}
      </div>
    </div>
  )
}
