"use client"

import React from "react"
import { Sparkles, DollarSign, Tag, CheckCircle, SlidersHorizontal } from "lucide-react"
import { InterpretedQuery } from "@/lib/types"

interface QuerySummaryProps {
  query: string
  interpretedQuery?: InterpretedQuery
  totalResults: number
  fallbackUsed?: boolean
}

export function QuerySummary({
  query,
  interpretedQuery,
  totalResults,
  fallbackUsed,
}: QuerySummaryProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-linear-to-b from-slate-900/90 to-slate-950/80 p-5 sm:p-6 backdrop-blur-md shadow-lg shadow-black/20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left: Query & Headline */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-violet-400 uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Match Analysis</span>
            {fallbackUsed && (
              <span className="ml-1 text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full normal-case font-normal border border-slate-700">
                Direct Catalog Grounding
              </span>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Best matches for: <span className="text-violet-300 font-semibold">"{query}"</span>
          </h2>
          {interpretedQuery?.summaryText && (
            <p className="text-xs sm:text-sm text-slate-400 pt-0.5">
              {interpretedQuery.summaryText}
            </p>
          )}
        </div>

        {/* Right: Results Count */}
        <div className="shrink-0 flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700/60">
            {totalResults} {totalResults === 1 ? "Product" : "Products"} Found
          </span>
        </div>
      </div>

      {/* Interpreted Constraints / Intent Tags */}
      {interpretedQuery && (
        <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400 font-medium mr-1 flex items-center gap-1">
            <SlidersHorizontal className="h-3 w-3" />
            Detected constraints:
          </span>

          {interpretedQuery.detectedCategory && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-950/50 text-violet-300 border border-violet-800/40">
              <Tag className="h-3 w-3 text-violet-400" />
              Category: {interpretedQuery.detectedCategory}
            </span>
          )}

          {interpretedQuery.detectedBudget && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-950/50 text-emerald-300 border border-emerald-800/40">
              <DollarSign className="h-3 w-3 text-emerald-400" />
              Budget: ≤ ${interpretedQuery.detectedBudget.toLocaleString()}
            </span>
          )}

          {interpretedQuery.detectedPriorities &&
            interpretedQuery.detectedPriorities.map((priority) => (
              <span
                key={priority}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-950/40 text-indigo-300 border border-indigo-800/30"
              >
                <CheckCircle className="h-3 w-3 text-indigo-400" />
                {priority}
              </span>
            ))}
        </div>
      )}
    </div>
  )
}
