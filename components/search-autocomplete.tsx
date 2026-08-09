"use client"

import React from "react"
import { Search, Tag, History, ArrowRight } from "lucide-react"

interface AutocompleteProps {
  query: string
  isOpen: boolean
  onSelect: (selectedText: string) => void
  recentSearches: string[]
  categories: string[]
}

const POPULAR_PATTERNS = [
  "Gaming laptop under $2000",
  "Wireless headphones for long flights",
  "Best phone for photography under $600",
  "Tablet for students and note-taking",
  "Laptop for programming and AI development",
  "Action camera for outdoor sports",
  "Best drone for aerial landscape photography",
  "Smartwatch for fitness tracking and running",
]

export function SearchAutocomplete({
  query,
  isOpen,
  onSelect,
  recentSearches,
  categories,
}: AutocompleteProps) {
  if (!isOpen) return null

  const trimmed = query.trim().toLowerCase()

  // Match categories
  const matchedCategories = categories.filter((c) =>
    c.toLowerCase().includes(trimmed)
  )

  // Match popular queries
  const matchedQueries = POPULAR_PATTERNS.filter(
    (p) => p.toLowerCase().includes(trimmed) && p.toLowerCase() !== trimmed
  ).slice(0, 4)

  // Match recent
  const matchedRecent = recentSearches
    .filter((r) => r.toLowerCase().includes(trimmed) && r.toLowerCase() !== trimmed)
    .slice(0, 2)

  const hasSuggestions =
    matchedCategories.length > 0 || matchedQueries.length > 0 || matchedRecent.length > 0

  if (!hasSuggestions) return null

  return (
    <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl bg-card border border-border shadow-xl shadow-black/10 z-50 overflow-hidden text-left animate-in fade-in slide-in-from-top-2 duration-150">
      <div className="p-2 divide-y divide-border/60">
        {/* Category suggestions */}
        {matchedCategories.length > 0 && (
          <div className="p-1 space-y-0.5">
            <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Categories
            </div>
            {matchedCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onMouseDown={() => onSelect(`Best ${cat.toLowerCase()}`)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-foreground hover:bg-secondary transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Tag className="h-3.5 w-3.5 text-primary" />
                  <span className="font-medium">Browse all {cat}s</span>
                </div>
                <ArrowRight className="h-3 w-3 text-muted-foreground" />
              </button>
            ))}
          </div>
        )}

        {/* Query Suggestions */}
        {matchedQueries.length > 0 && (
          <div className="p-1 space-y-0.5">
            <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Suggested Requests
            </div>
            {matchedQueries.map((item) => (
              <button
                key={item}
                type="button"
                onMouseDown={() => onSelect(item)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-foreground hover:bg-secondary transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Search className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>{item}</span>
                </div>
                <ArrowRight className="h-3 w-3 text-muted-foreground opacity-50" />
              </button>
            ))}
          </div>
        )}

        {/* Recent Matches */}
        {matchedRecent.length > 0 && (
          <div className="p-1 space-y-0.5">
            <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Recent
            </div>
            {matchedRecent.map((item) => (
              <button
                key={item}
                type="button"
                onMouseDown={() => onSelect(item)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <div className="flex items-center gap-2">
                  <History className="h-3.5 w-3.5" />
                  <span>{item}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
