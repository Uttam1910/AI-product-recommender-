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
    "Laptops for programming and productivity",
    "Top rated wireless headphones for travel",
    "Flagship smartphones with great camera",
    "Tablets for students and note-taking",
  ]

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-10 text-center backdrop-blur-md max-w-2xl mx-auto space-y-6">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800/80 border border-slate-700 text-slate-400">
        <SearchX className="h-7 w-7 text-slate-400" />
      </div>

      <div className="space-y-1.5">
        <h3 className="text-lg sm:text-xl font-bold text-white">No direct matches found</h3>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
          We couldn't match products to <span className="text-slate-200 font-medium">"{query}"</span>. Try broadening your terms, adjusting price limits, or exploring popular categories below.
        </p>
      </div>

      {/* Actionable Suggestions */}
      <div className="space-y-2 pt-1">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Suggested queries:
        </div>
        <div className="flex flex-col gap-2 max-w-md mx-auto">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => onSelectSuggestion(suggestion)}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-all text-xs font-medium text-left group"
            >
              <span>{suggestion}</span>
              <ArrowRight className="h-3.5 w-3.5 text-violet-400 shrink-0 ml-2 group-hover:translate-x-0.5 transition-transform" />
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2">
        <Button
          variant="outline"
          onClick={onResetSearch}
          className="border-slate-700 text-slate-300 hover:text-white bg-slate-900 rounded-xl text-xs gap-1.5"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Search</span>
        </Button>
      </div>
    </div>
  )
}
