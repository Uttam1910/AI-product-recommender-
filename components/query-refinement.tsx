"use client"

import React, { useState } from "react"
import { Sparkles, ArrowRight, CornerDownLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface QueryRefinementProps {
  currentQuery: string
  onRefine: (refinementText: string) => void
  loading: boolean
}

const QUICK_REFINEMENTS = [
  "Prioritize longer battery life",
  "Focus on budget under $1000",
  "Make it more portable / lighter",
  "Highest rated options only",
  "Best for students & note-taking",
]

export function QueryRefinement({
  currentQuery,
  onRefine,
  loading,
}: QueryRefinementProps) {
  const [refinementInput, setRefinementInput] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!refinementInput.trim() || loading) return
    onRefine(refinementInput.trim())
    setRefinementInput("")
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs space-y-4 text-left">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-accent text-primary">
          <Sparkles className="h-4 w-4" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-foreground">
            Refine your recommendations
          </h4>
          <p className="text-xs text-muted-foreground">
            Tell SmartFinder how to adjust your criteria (e.g. adjust price limit, weight, or priorities).
          </p>
        </div>
      </div>

      {/* Input Box */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          type="text"
          value={refinementInput}
          onChange={(e) => setRefinementInput(e.target.value)}
          disabled={loading}
          placeholder="e.g. 'Make it lighter and prioritize battery life' or 'Under $1200 instead'"
          className="bg-secondary/60 border-border text-foreground placeholder:text-muted-foreground text-sm h-11 focus-visible:ring-primary rounded-xl"
        />

        <Button
          type="submit"
          disabled={!refinementInput.trim() || loading}
          className="h-11 px-4 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold shrink-0 cursor-pointer disabled:opacity-50"
        >
          <span className="hidden sm:inline">Apply</span>
          <CornerDownLeft className="h-4 w-4 sm:ml-1" />
        </Button>
      </form>

      {/* Quick refinement pill suggestions */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <span className="text-[11px] font-semibold text-muted-foreground mr-1">
          Quick tweaks:
        </span>
        {QUICK_REFINEMENTS.map((tweak) => (
          <button
            key={tweak}
            type="button"
            disabled={loading}
            onClick={() => onRefine(tweak)}
            className="px-2.5 py-1 rounded-lg bg-secondary hover:bg-accent/80 text-muted-foreground hover:text-foreground text-xs border border-border/60 transition-colors cursor-pointer"
          >
            {tweak}
          </button>
        ))}
      </div>
    </div>
  )
}
