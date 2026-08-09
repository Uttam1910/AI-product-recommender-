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
    <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5 sm:p-6 backdrop-blur-md space-y-4">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-violet-600/20 text-violet-400">
          <Sparkles className="h-4 w-4" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-white">Refine your search</h4>
          <p className="text-xs text-slate-400">
            Tell SmartFinder how to adjust recommendations (e.g. adjust budget, battery, or portability).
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
          className="bg-slate-950/80 border-slate-700/80 text-white placeholder:text-slate-500 text-sm h-11 focus:border-violet-500 rounded-xl"
        />

        <Button
          type="submit"
          disabled={loading || !refinementInput.trim()}
          className="h-11 px-5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs gap-1.5 shrink-0"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Refine</span>
          <CornerDownLeft className="h-3.5 w-3.5 opacity-60 hidden sm:inline" />
        </Button>
      </form>

      {/* Quick Suggestion Chips */}
      <div className="flex items-center gap-1.5 flex-wrap pt-1">
        <span className="text-[11px] text-slate-400 font-medium mr-1">Quick tweaks:</span>
        {QUICK_REFINEMENTS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => onRefine(chip)}
            disabled={loading}
            className="text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 hover:border-violet-500/40 transition-colors disabled:opacity-50"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  )
}
