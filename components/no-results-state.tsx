"use client"

import React from "react"
import { SearchX, ArrowRight, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NoResultsStateProps {
  query: string
  onSelectSuggestion: (query: string) => void
  onResetSearch: () => void
}

export function NoResultsState({
  query,
  onSelectSuggestion,
  onResetSearch,
}: NoResultsStateProps) {
  const suggestions = [
    "Best laptop for programming and AI development",
    "Wireless headphones for long flights",
    "Best phone for photography under $600",
    "Tablet for students and note-taking",
  ]

  return (
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 text-center shadow-xs max-w-2xl mx-auto space-y-6">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary border border-border text-muted-foreground">
        <SearchX className="h-7 w-7" />
      </div>

      <div className="space-y-1.5">
        <h3 className="text-lg sm:text-xl font-bold text-foreground">
          No direct matches found
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
          We couldn't match catalog items to <span className="text-foreground font-semibold">"{query}"</span>. Try broadening your terms, adjusting price limits, or exploring popular requests below.
        </p>
      </div>

      {/* Actionable Suggestions */}
      <div className="space-y-2 pt-1">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Suggested requests:
        </div>
        <div className="flex flex-col gap-2 max-w-md mx-auto">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => onSelectSuggestion(suggestion)}
              className="flex items-center justify-between p-3 rounded-xl bg-secondary/70 hover:bg-secondary text-foreground border border-border transition-all text-xs font-medium text-left group cursor-pointer"
            >
              <span>{suggestion}</span>
              <ArrowRight className="h-3.5 w-3.5 text-primary shrink-0 ml-2 group-hover:translate-x-0.5 transition-transform" />
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2">
        <Button
          variant="outline"
          onClick={onResetSearch}
          className="border-border text-foreground hover:bg-secondary rounded-xl text-xs gap-1.5 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Search</span>
        </Button>
      </div>
    </div>
  )
}
