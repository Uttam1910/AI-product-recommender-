"use client"

import React, { useState, useRef, useEffect } from "react"
import { Search, X, ArrowRight, History } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SearchAutocomplete } from "./search-autocomplete"
import { getAllCategories } from "@/lib/products"

interface HeroSearchProps {
  query: string
  onQueryChange: (query: string) => void
  onSearch: (searchQuery?: string) => void
  loading: boolean
  recentSearches: string[]
  onClearRecent: () => void
  onSelectRecent: (searchQuery: string) => void
}

const SMART_SUGGESTIONS = [
  "Gaming laptop under $2000",
  "Wireless headphones for long flights",
  "Best phone for photography under $600",
  "Tablet for students and note-taking",
  "Laptop for programming and AI development",
  "Best drone for aerial photography",
]

export function HeroSearch({
  query,
  onQueryChange,
  onSearch,
  loading,
  recentSearches,
  onClearRecent,
  onSelectRecent,
}: HeroSearchProps) {
  const [isFocused, setIsFocused] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const categories = getAllCategories()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim() || loading || isSubmitting) return

    setIsSubmitting(true)
    setIsFocused(false)
    onSearch(query.trim())
    setTimeout(() => setIsSubmitting(false), 500)
  }

  const handleSuggestionClick = (suggestion: string) => {
    onQueryChange(suggestion)
    setIsFocused(false)
    onSearch(suggestion)
  }

  // Close autocomplete when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="relative mx-auto max-w-3xl px-4 py-8 sm:py-12 text-center space-y-6">
      {/* Editorial Headline & Tagline */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent text-accent-foreground border border-primary/20">
          <span>Specification-Grounded Shopping Intelligence</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
          Find what fits.
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Describe your budget, workflow, or hardware constraints in plain words. SmartFinder evaluates verified specifications and explains exactly why each product matches.
        </p>
      </div>

      {/* Search Input Container with Autocomplete */}
      <div ref={containerRef} className="relative max-w-2xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="relative flex items-center rounded-2xl bg-card border border-border shadow-md focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all overflow-visible"
        >
          <div className="pl-4 text-muted-foreground">
            <Search className="h-5 w-5" />
          </div>

          <Input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            placeholder="e.g. 'Laptop for coding under $1500' or 'Headphones for flights'"
            disabled={loading}
            className="h-14 border-0 bg-transparent text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 px-3.5 pr-28 rounded-2xl"
          />

          <div className="absolute right-2 flex items-center gap-1.5">
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                title="Clear query"
                aria-label="Clear query text"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            <Button
              type="submit"
              disabled={!query.trim() || loading || isSubmitting}
              className="h-10 px-4 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-xs sm:text-sm font-bold shadow-xs cursor-pointer disabled:opacity-50"
            >
              <span>Find Matches</span>
            </Button>
          </div>
        </form>

        {/* Local Autocomplete Suggestions */}
        <SearchAutocomplete
          query={query}
          isOpen={isFocused && query.trim().length > 1}
          onSelect={handleSuggestionClick}
          recentSearches={recentSearches}
          categories={categories}
        />
      </div>

      {/* Suggested Query Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto pt-1">
        <span className="text-xs font-semibold text-muted-foreground mr-1">
          Try asking:
        </span>
        {SMART_SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => handleSuggestionClick(suggestion)}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-medium bg-card hover:bg-secondary text-foreground border border-border hover:border-primary/40 transition-all cursor-pointer shadow-2xs"
          >
            <span>{suggestion}</span>
            <ArrowRight className="h-3 w-3 text-muted-foreground opacity-60" />
          </button>
        ))}
      </div>

      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-muted-foreground max-w-xl mx-auto">
          <div className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider">
            <History className="h-3 w-3" />
            <span>Recent:</span>
          </div>
          {recentSearches.slice(0, 3).map((recent) => (
            <button
              key={recent}
              type="button"
              onClick={() => onSelectRecent(recent)}
              className="px-2.5 py-1 rounded-lg bg-secondary/80 hover:bg-secondary text-foreground text-xs truncate max-w-[180px] border border-border/60 transition-colors"
            >
              {recent}
            </button>
          ))}
          <button
            type="button"
            onClick={onClearRecent}
            className="text-[11px] text-muted-foreground hover:text-destructive underline ml-1 cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  )
}
