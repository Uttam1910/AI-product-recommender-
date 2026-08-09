"use client"

import React, { useState, useEffect, useMemo, useCallback } from "react"
import { Header } from "@/components/header"
import { HeroSearch } from "@/components/hero-search"
import { LoadingState } from "@/components/loading-state"
import { QuerySummary } from "@/components/query-summary"
import { FilterSortBar } from "@/components/filter-sort-bar"
import { ProductCard } from "@/components/product-card"
import { ProductDetailsModal } from "@/components/product-details-modal"
import { ProductComparisonModal, FloatingCompareBar } from "@/components/product-comparison-modal"
import { QueryRefinement } from "@/components/query-refinement"
import { SavedDrawer } from "@/components/saved-drawer"
import { NoResultsState } from "@/components/no-results-state"
import { ErrorState } from "@/components/error-state"
import { getAllCategories } from "@/lib/products"
import {
  RecommendedProduct,
  InterpretedQuery,
  RecommendationResponse,
  FilterState,
  SortOption,
} from "@/lib/types"
import { Sparkles, ShieldCheck, Zap, Layers, RefreshCw } from "lucide-react"

const LOCAL_STORAGE_RECENT = "smartfinder_recent_searches_v2"
const LOCAL_STORAGE_SAVED = "smartfinder_saved_products_v2"

const INITIAL_FILTERS: FilterState = {
  category: "All",
  minPrice: 0,
  maxPrice: 10000,
  minRating: 0,
  minMatchScore: 0,
}

export default function SmartFinderApp() {
  // Search & Recommendations State
  const [query, setQuery] = useState("")
  const [activeSearchQuery, setActiveSearchQuery] = useState("")
  const [recommendations, setRecommendations] = useState<RecommendedProduct[]>([])
  const [interpretedQuery, setInterpretedQuery] = useState<InterpretedQuery | undefined>(undefined)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [fallbackUsed, setFallbackUsed] = useState(false)

  // Local Storage State
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [savedProducts, setSavedProducts] = useState<RecommendedProduct[]>([])

  // Interaction Modals & Drawers
  const [compareList, setCompareList] = useState<RecommendedProduct[]>([])
  const [selectedProduct, setSelectedProduct] = useState<RecommendedProduct | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [isCompareOpen, setIsCompareOpen] = useState(false)
  const [isSavedOpen, setIsSavedOpen] = useState(false)

  // Filtering & Sorting State
  const [filterState, setFilterState] = useState<FilterState>(INITIAL_FILTERS)
  const [sortBy, setSortBy] = useState<SortOption>("best-match")

  const categories = useMemo(() => getAllCategories(), [])

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const storedRecent = localStorage.getItem(LOCAL_STORAGE_RECENT)
      if (storedRecent) {
        setRecentSearches(JSON.parse(storedRecent))
      }
      const storedSaved = localStorage.getItem(LOCAL_STORAGE_SAVED)
      if (storedSaved) {
        setSavedProducts(JSON.parse(storedSaved))
      }
    } catch (e) {
      console.warn("Could not load state from localStorage:", e)
    }
  }, [])

  // Save recent searches to localStorage
  const saveRecentSearch = useCallback((newQuery: string) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== newQuery.toLowerCase())
      const updated = [newQuery, ...filtered].slice(0, 8)
      try {
        localStorage.setItem(LOCAL_STORAGE_RECENT, JSON.stringify(updated))
      } catch (e) {
        console.warn("Failed to write recent searches to localStorage", e)
      }
      return updated
    })
  }, [])

  // Save product toggle with localStorage
  const handleToggleSave = useCallback((product: RecommendedProduct) => {
    setSavedProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id)
      let updated: RecommendedProduct[]
      if (exists) {
        updated = prev.filter((p) => p.id !== product.id)
      } else {
        updated = [product, ...prev]
      }
      try {
        localStorage.setItem(LOCAL_STORAGE_SAVED, JSON.stringify(updated))
      } catch (e) {
        console.warn("Failed to write saved products to localStorage", e)
      }
      return updated
    })
  }, [])

  const handleClearAllSaved = useCallback(() => {
    setSavedProducts([])
    try {
      localStorage.removeItem(LOCAL_STORAGE_SAVED)
    } catch (e) {
      console.warn("Failed to clear saved products", e)
    }
  }, [])

  const handleClearRecentSearches = useCallback(() => {
    setRecentSearches([])
    try {
      localStorage.removeItem(LOCAL_STORAGE_RECENT)
    } catch (e) {
      console.warn("Failed to clear recent searches", e)
    }
  }, [])

  // Execute recommendation search
  const handleSearch = useCallback(
    async (targetQuery?: string, refinementText?: string) => {
      const searchQuery = (targetQuery || query).trim()
      if (!searchQuery) {
        setError("Please enter a query describing what you're looking for.")
        return
      }

      setLoading(true)
      setError("")

      try {
        const payload: { query: string; refinement?: string; previousQuery?: string } = {
          query: searchQuery,
        }

        if (refinementText) {
          payload.refinement = refinementText
          payload.previousQuery = activeSearchQuery || searchQuery
        }

        const response = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })

        if (!response.ok) {
          const errJson = await response.json().catch(() => ({}))
          throw new Error(errJson.error || `Search failed with status ${response.status}`)
        }

        const data: RecommendationResponse = await response.json()
        setRecommendations(data.recommendations || [])
        setInterpretedQuery(data.interpretedQuery)
        setFallbackUsed(Boolean(data.fallbackUsed))
        setActiveSearchQuery(searchQuery)
        saveRecentSearch(searchQuery)

        // Reset category filter on brand new search
        setFilterState(INITIAL_FILTERS)
        setSortBy("best-match")
      } catch (err: any) {
        console.error("Search failed:", err)
        setError(err?.message || "Failed to retrieve recommendations. Please try again.")
      } finally {
        setLoading(false)
      }
    },
    [query, activeSearchQuery, saveRecentSearch]
  )

  // Compare List management
  const handleToggleCompare = useCallback((product: RecommendedProduct) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p.id === product.id)
      if (exists) {
        return prev.filter((p) => p.id !== product.id)
      }
      if (prev.length >= 3) {
        // Replace oldest or cap at 3
        return [...prev.slice(1), product]
      }
      return [...prev, product]
    })
  }, [])

  const handleRemoveFromCompare = useCallback((productId: number) => {
    setCompareList((prev) => prev.filter((p) => p.id !== productId))
  }, [])

  const handleClearCompare = useCallback(() => {
    setCompareList([])
  }, [])

  // Product Details Modal
  const handleViewDetails = useCallback((product: RecommendedProduct) => {
    setSelectedProduct(product)
    setIsDetailsOpen(true)
  }, [])

  // Filter & Sort Calculation
  const isFiltered = useMemo(() => {
    return (
      filterState.category !== "All" ||
      filterState.maxPrice < 10000 ||
      filterState.minRating > 0 ||
      filterState.minMatchScore > 0
    )
  }, [filterState])

  const filteredAndSortedRecommendations = useMemo(() => {
    let result = [...recommendations]

    // Category filter
    if (filterState.category !== "All") {
      result = result.filter(
        (p) => p.category.toLowerCase() === filterState.category.toLowerCase()
      )
    }

    // Price filter
    if (filterState.maxPrice < 10000) {
      result = result.filter((p) => p.price <= filterState.maxPrice)
    }

    // Rating filter
    if (filterState.minRating > 0) {
      result = result.filter((p) => p.rating >= filterState.minRating)
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "best-match") {
        return (b.matchScore || 0) - (a.matchScore || 0) || b.rating - a.rating
      }
      if (sortBy === "match-score-desc") {
        return (b.matchScore || 0) - (a.matchScore || 0)
      }
      if (sortBy === "price-asc") {
        return a.price - b.price
      }
      if (sortBy === "price-desc") {
        return b.price - a.price
      }
      if (sortBy === "rating-desc") {
        return b.rating - a.rating
      }
      return 0
    })

    return result
  }, [recommendations, filterState, sortBy])

  const hasResults = recommendations.length > 0
  const isSavedProduct = useCallback(
    (id: number) => savedProducts.some((p) => p.id === id),
    [savedProducts]
  )
  const isComparingProduct = useCallback(
    (id: number) => compareList.some((p) => p.id === id),
    [compareList]
  )

  const handleResetToDiscover = () => {
    setQuery("")
    setActiveSearchQuery("")
    setRecommendations([])
    setInterpretedQuery(undefined)
    setError("")
    setFilterState(INITIAL_FILTERS)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-violet-500/30 selection:text-white">
      {/* Sticky Header */}
      <Header
        savedCount={savedProducts.length}
        compareCount={compareList.length}
        onOpenSaved={() => setIsSavedOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        onResetToDiscover={handleResetToDiscover}
      />

      {/* Main Content */}
      <main className="flex-1 pb-24">
        {/* Hero & Search Box Section */}
        <HeroSearch
          query={query}
          onQueryChange={setQuery}
          onSearch={(custom) => handleSearch(custom)}
          loading={loading}
          recentSearches={recentSearches}
          onSelectRecentSearch={(q) => {
            setQuery(q)
            handleSearch(q)
          }}
          onClearRecentSearches={handleClearRecentSearches}
          isResultsView={hasResults || loading}
        />

        {/* Results Container */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
          {/* Loading State */}
          {loading && <LoadingState />}

          {/* Error State */}
          {!loading && error && (
            <ErrorState error={error} onRetry={() => handleSearch()} />
          )}

          {/* No Results from Search State */}
          {!loading && !error && activeSearchQuery && recommendations.length === 0 && (
            <NoResultsState
              query={activeSearchQuery}
              onSelectSuggestion={(sug) => {
                setQuery(sug)
                handleSearch(sug)
              }}
              onResetSearch={handleResetToDiscover}
            />
          )}

          {/* Recommendation Results Presentation */}
          {!loading && !error && hasResults && (
            <div className="space-y-6 animate-in fade-in duration-500">
              {/* Query Summary & Interpreted Constraints */}
              <QuerySummary
                query={activeSearchQuery}
                interpretedQuery={interpretedQuery}
                totalResults={filteredAndSortedRecommendations.length}
                fallbackUsed={fallbackUsed}
              />

              {/* Refinement, Filter & Sort Controls */}
              <FilterSortBar
                categories={categories}
                filterState={filterState}
                onFilterChange={(newFilters) =>
                  setFilterState((prev) => ({ ...prev, ...newFilters }))
                }
                onResetFilters={() => setFilterState(INITIAL_FILTERS)}
                sortBy={sortBy}
                onSortChange={setSortBy}
                isFiltered={isFiltered}
              />

              {/* Empty filtered results */}
              {filteredAndSortedRecommendations.length === 0 ? (
                <div className="py-12 text-center rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
                  <p className="text-sm font-semibold text-slate-300">
                    No products match the selected filters.
                  </p>
                  <button
                    onClick={() => setFilterState(INITIAL_FILTERS)}
                    className="text-xs text-violet-400 hover:underline font-medium"
                  >
                    Clear active filters
                  </button>
                </div>
              ) : (
                /* Product Cards Grid */
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredAndSortedRecommendations.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onViewDetails={handleViewDetails}
                      onToggleCompare={handleToggleCompare}
                      isComparing={isComparingProduct(product.id)}
                      onToggleSave={handleToggleSave}
                      isSaved={isSavedProduct(product.id)}
                      index={index}
                    />
                  ))}
                </div>
              )}

              {/* Conversational Query Refinement Bar */}
              <div className="pt-6">
                <QueryRefinement
                  currentQuery={activeSearchQuery}
                  onRefine={(refinement) => handleSearch(activeSearchQuery, refinement)}
                  loading={loading}
                />
              </div>
            </div>
          )}

          {/* Initial Discover / Empty State with Feature Highlights */}
          {!loading && !activeSearchQuery && !error && (
            <div className="mt-8 rounded-3xl border border-slate-800/80 bg-linear-to-b from-slate-900/40 via-slate-900/20 to-slate-950 p-8 sm:p-12 text-center backdrop-blur-md">
              <div className="max-w-2xl mx-auto space-y-3">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  How SmartFinder AI Works
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  We bridge your natural shopping questions with strict, verified product specifications.
                </p>
              </div>

              {/* 3 Value Props */}
              <div className="grid sm:grid-cols-3 gap-4 mt-8 max-w-4xl mx-auto text-left">
                <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/90 space-y-2">
                  <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-400 w-fit">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-white text-sm">Transparent Match Reasoning</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Understand why each item is suggested with concise, spec-grounded rationales.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/90 space-y-2">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-white text-sm">Zero Hallucinations</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Recommendations are anchored to real hardware specs, pricing, and genuine product data.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/90 space-y-2">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 w-fit">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-white text-sm">Side-by-Side Comparison</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Compare 2–3 products side-by-side on display, battery, processor, and trade-offs.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false)
          setSelectedProduct(null)
        }}
        onToggleCompare={handleToggleCompare}
        isComparing={selectedProduct ? isComparingProduct(selectedProduct.id) : false}
        onToggleSave={handleToggleSave}
        isSaved={selectedProduct ? isSavedProduct(selectedProduct.id) : false}
      />

      {/* Product Comparison Matrix Modal */}
      <ProductComparisonModal
        compareList={compareList}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onRemoveFromCompare={handleRemoveFromCompare}
        onClearCompare={handleClearCompare}
        onViewDetails={handleViewDetails}
      />

      {/* Floating Bottom Comparison Drawer Bar */}
      <FloatingCompareBar
        compareList={compareList}
        onOpenCompare={() => setIsCompareOpen(true)}
        onClearCompare={handleClearCompare}
        onRemoveFromCompare={handleRemoveFromCompare}
      />

      {/* Saved Products Drawer */}
      <SavedDrawer
        savedProducts={savedProducts}
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        onRemoveSaved={(id) => {
          setSavedProducts((prev) => prev.filter((p) => p.id !== id))
        }}
        onClearAllSaved={handleClearAllSaved}
        onViewDetails={handleViewDetails}
        onToggleCompare={handleToggleCompare}
        isComparing={isComparingProduct}
      />
    </div>
  )
}
