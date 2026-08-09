"use client"

import React, { useRef } from "react"
import { Search, Sparkles, X, History, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface HeroSearchProps {
  query: string
  onQueryChange: (query: string) => void
  onSearch: (customQuery?: string) => void
  loading: boolean
  recentSearches: string[]
  onSelectRecentSearch: (query: string) => void
  onClearRecentSearches: () => void
  isResultsView?: boolean
}

const SMART_EXAMPLES = [
  "Gaming laptop under $2000",
  "Wireless headphones for long flights",
  "Best phone for photography under $600",
  "Tablet for students and note-taking",
  "Laptop for programming and AI development",
]

export function HeroSearch({
  query,
  onQueryChange,
  onSearch,
  loading,
  recentSearches,
  onSelectRecentSearch,
  onClearRecentSearches,
  isResultsView = false,
}: HeroSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim() || loading) return
    onSearch()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (query.trim() && !loading) {
        onSearch()
      }
    }
  }

  const handleClear = () => {
    onQueryChange("")
    inputRef.current?.focus()
  }

  return (
    <section
      className={`w-full transition-all duration-300 ${
        isResultsView ? "pt-4 pb-2" : "pt-10 pb-8 sm:pt-14 sm:pb-12"
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
        {/* Hero Headings (Full on discover view, minimal on results) */}
        {!isResultsView ? (
          <div className="space-y-3.5 mb-8 animate-in fade-in duration-500">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-violet-400" />
              <span>Specification-Grounded Product Discovery</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Tell us what you need. <br className="hidden sm:inline" />
              <span className="bg-linear-to-r from-violet-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                We'll find the products that fit.
              </span>
            </h1>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto font-normal leading-relaxed">
              Describe your budget, workflow, or constraints in natural language. We evaluate real hardware specifications and explain exactly why each product matches.
            </p>
          </div>
        ) : (
          <div className="mb-3 text-left">
            <label
              htmlFor="search-input"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1"
            >
              Search or adjust your requirements
            </label>
          </div>
        )}

        {/* Primary AI Search Box */}
        <form onSubmit={handleSubmit} className="relative group">
          <div className="relative flex items-center rounded-2xl bg-slate-900/90 border-2 border-slate-700/80 p-1.5 sm:p-2 shadow-2xl shadow-violet-950/25 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-500/20 transition-all">
            <div className="pl-3 pr-2 text-slate-400">
              <Search className="h-5 w-5 group-focus-within:text-violet-400 transition-colors" />
            </div>

            <Input
              ref={inputRef}
              id="search-input"
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              placeholder="e.g. 'Gaming laptop under $2000 for competitive gaming' or 'Headphones for long flights'"
              className="border-0 bg-transparent text-white placeholder:text-slate-500 text-sm sm:text-base h-11 sm:h-12 focus-visible:ring-0 focus-visible:ring-offset-0 px-2 flex-1 shadow-none"
              aria-label="Search query for product discovery"
            />

            {/* Clear Button */}
            {query.trim().length > 0 && !loading && (
              <button
                type="button"
                onClick={handleClear}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors mr-1"
                aria-label="Clear search input"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Find Matches Button */}
            <Button
              type="submit"
              disabled={loading || !query.trim()}
              size="lg"
              className="h-10 sm:h-12 px-5 sm:px-8 rounded-xl font-semibold bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none gap-2 shrink-0 text-xs sm:text-sm"
            >
              <Sparkles className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">{loading ? "Analyzing..." : "Find Matches"}</span>
              <span className="sm:hidden">{loading ? "..." : "Find"}</span>
            </Button>
          </div>
        </form>

        {/* Smart Example Suggestion Chips */}
        <div className="mt-3.5 space-y-2.5">
          <div className="flex items-center justify-center flex-wrap gap-1.5 pt-0.5">
            <span className="text-xs font-medium text-slate-400 mr-1 hidden sm:inline">
              Try asking:
            </span>
            {SMART_EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => {
                  onQueryChange(example)
                  onSearch(example)
                }}
                disabled={loading}
                className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-violet-500/40 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 text-left"
              >
                <span>{example}</span>
                <ArrowRight className="h-2.5 w-2.5 opacity-50" />
              </button>
            ))}
          </div>

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="flex items-center justify-center flex-wrap gap-2 pt-2 border-t border-slate-800/60 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1 font-medium text-slate-400">
                <History className="h-3 w-3 text-slate-400" />
                Recent:
              </span>
              {recentSearches.slice(0, 4).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onSelectRecentSearch(item)}
                  disabled={loading}
                  className="px-2.5 py-1 rounded-md bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800/80 transition-colors"
                >
                  {item}
                </button>
              ))}
              <button
                type="button"
                onClick={onClearRecentSearches}
                className="text-slate-400 hover:text-slate-200 underline decoration-slate-600 ml-1"
                aria-label="Clear recent searches"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
