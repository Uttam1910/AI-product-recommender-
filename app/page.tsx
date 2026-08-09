"use client"

import React, { useState, useEffect, useMemo, useCallback } from "react"
import { Header } from "@/components/header"
import { HeroSearch } from "@/components/hero-search"
import { UnderstoodCriteriaBar } from "@/components/understood-criteria-bar"
import { QuickPrioritiesBar } from "@/components/quick-priorities-bar"
import { FilterSortBar } from "@/components/filter-sort-bar"
import { ProductCard } from "@/components/product-card"
import { ProductDetailsModal } from "@/components/product-details-modal"
import { ProductComparisonModal, FloatingCompareBar } from "@/components/product-comparison-modal"
import { SavedDrawer } from "@/components/saved-drawer"
import { QueryRefinement } from "@/components/query-refinement"
import { LoadingState } from "@/components/loading-state"
import { NoResultsState } from "@/components/no-results-state"
import { ErrorState } from "@/components/error-state"
import { CategoryExplorer } from "@/components/category-explorer"
import { RecentlyViewed } from "@/components/recently-viewed"
import { Footer } from "@/components/footer"
import {
  Product,
  RecommendedProduct,
  InterpretedQuery,
  InterpretedCriteriaItem,
  FilterState,
  SortOption,
  RecommendationResponse,
} from "@/lib/types"
import { getAllCategories } from "@/lib/products"

const SAVED_STORAGE_KEY = "smartfinder_saved_v3"
const RECENT_STORAGE_KEY = "smartfinder_recent_v3"
const VIEWED_STORAGE_KEY = "smartfinder_viewed_v3"

export default function Home() {
  const [query, setQuery] = useState("")
  const [activeSearchQuery, setActiveSearchQuery] = useState("")
  const [recommendations, setRecommendations] = useState<RecommendedProduct[]>([])
  const [interpretedQuery, setInterpretedQuery] = useState<InterpretedQuery | undefined>(undefined)
  const [activeCriteriaChips, setActiveCriteriaChips] = useState<InterpretedCriteriaItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Local storage state
  const [savedProducts, setSavedProducts] = useState<RecommendedProduct[]>([])
  const [compareList, setCompareList] = useState<RecommendedProduct[]>([])
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([])

  // Modal / Drawer state
  const [selectedProduct, setSelectedProduct] = useState<RecommendedProduct | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false)
  const [isCompareOpen, setIsCompareOpen] = useState(false)

  // Filter & Sort state
  const [filterState, setFilterState] = useState<FilterState>({
    category: "All",
    minPrice: 0,
    maxPrice: 10000,
    minRating: 0,
    minMatchScore: 0,
  })
  const [sortBy, setSortBy] = useState<SortOption>("best-match")

  const categories = useMemo(() => getAllCategories(), [])

  // Load from local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(SAVED_STORAGE_KEY)
      if (saved) setSavedProducts(JSON.parse(saved))

      const recents = localStorage.getItem(RECENT_STORAGE_KEY)
      if (recents) setRecentSearches(JSON.parse(recents))

      const viewed = localStorage.getItem(VIEWED_STORAGE_KEY)
      if (viewed) setRecentlyViewed(JSON.parse(viewed))
    } catch (e) {
      console.error("Failed to load local storage state:", e)
    }
  }, [])

  // Save to local storage on changes
  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedProducts))
    } catch (e) {}
  }, [savedProducts])

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentSearches))
    } catch (e) {}
  }, [recentSearches])

  useEffect(() => {
    try {
      localStorage.setItem(VIEWED_STORAGE_KEY, JSON.stringify(recentlyViewed))
    } catch (e) {}
  }, [recentlyViewed])

  // Track recently viewed products
  const handleTrackViewed = useCallback((prod: Product) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== prod.id)
      return [prod, ...filtered].slice(0, 10)
    })
  }, [])

  const handleClearViewed = () => {
    setRecentlyViewed([])
  }

  // Primary search handler
  const handleSearch = async (overrideQuery?: string, refinement?: string) => {
    const targetQuery = (overrideQuery !== undefined ? overrideQuery : query).trim()
    if (!targetQuery) return

    setLoading(true)
    setError(null)

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: targetQuery,
          refinement,
          previousQuery: activeSearchQuery,
        }),
      })

      if (!res.ok) {
        throw new Error(`Server returned error status ${res.status}`)
      }

      const data: RecommendationResponse = await res.json()

      setActiveSearchQuery(targetQuery)
      setRecommendations(data.recommendations || [])
      setInterpretedQuery(data.interpretedQuery)
      setActiveCriteriaChips(data.interpretedQuery?.criteriaItems || [])

      // Save to recent searches
      setRecentSearches((prev) => {
        const filtered = prev.filter((item) => item.toLowerCase() !== targetQuery.toLowerCase())
        return [targetQuery, ...filtered].slice(0, 8)
      })

      // Reset filters to default on new search
      setFilterState({
        category: "All",
        minPrice: 0,
        maxPrice: 10000,
        minRating: 0,
        minMatchScore: 0,
      })
    } catch (err: any) {
      console.error("Search failed:", err)
      setError(err?.message || "Failed to retrieve recommendations. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  // Handle refinement
  const handleRefine = (refinementText: string) => {
    handleSearch(activeSearchQuery || query, refinementText)
  }

  // Handle criteria chip removal
  const handleRemoveCriteriaChip = (chipId: string) => {
    const remaining = activeCriteriaChips.filter((c) => c.id !== chipId)
    setActiveCriteriaChips(remaining)

    const removed = activeCriteriaChips.find((c) => c.id === chipId)
    if (removed) {
      if (removed.type === "budget") {
        setFilterState((prev) => ({ ...prev, maxPrice: 10000 }))
      }
      if (removed.type === "category") {
        setFilterState((prev) => ({ ...prev, category: "All" }))
      }
    }
  }

  const handleResetAllCriteria = () => {
    setActiveCriteriaChips([])
    setFilterState({
      category: "All",
      minPrice: 0,
      maxPrice: 10000,
      minRating: 0,
      minMatchScore: 0,
    })
  }

  // Save toggle
  const handleToggleSaved = (product: RecommendedProduct) => {
    setSavedProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id)
      if (exists) {
        return prev.filter((p) => p.id !== product.id)
      } else {
        return [product, ...prev]
      }
    })
  }

  // Compare toggle
  const handleToggleCompare = (product: RecommendedProduct) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p.id === product.id)
      if (exists) {
        return prev.filter((p) => p.id !== product.id)
      } else {
        if (prev.length >= 3) {
          return [prev[1], prev[2], product]
        }
        return [...prev, product]
      }
    })
  }

  const handleRemoveFromCompare = (productId: number) => {
    setCompareList((prev) => prev.filter((p) => p.id !== productId))
  }

  const handleClearCompare = () => {
    setCompareList([])
  }

  // Details Modal handler
  const handleOpenDetails = (product: RecommendedProduct) => {
    setSelectedProduct(product)
    setIsDetailsOpen(true)
    handleTrackViewed(product)
  }

  // Filter & Sort memoization
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...recommendations]

    // Category filter
    if (filterState.category !== "All") {
      result = result.filter((p) => p.category.toLowerCase() === filterState.category.toLowerCase())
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
    setActiveCriteriaChips([])
    setError(null)
  }

  const handleSelectCategoryExplore = (catName: string, popularQuery: string) => {
    setQuery(popularQuery)
    handleSearch(popularQuery)
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-background text-foreground transition-colors duration-200">
      <div>
        {/* Header */}
        <Header
          savedCount={savedProducts.length}
          compareCount={compareList.length}
          onOpenSaved={() => setIsSavedDrawerOpen(true)}
          onOpenCompare={() => setIsCompareOpen(true)}
          onResetToDiscover={handleResetToDiscover}
        />

        {/* Main Content Area */}
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-8">
          {/* Primary Search Hero */}
          <HeroSearch
            query={query}
            onQueryChange={setQuery}
            onSearch={(q) => handleSearch(q)}
            loading={loading}
            recentSearches={recentSearches}
            onClearRecent={() => setRecentSearches([])}
            onSelectRecent={(recentQuery) => {
              setQuery(recentQuery)
              handleSearch(recentQuery)
            }}
          />

          {/* Loading State */}
          {loading && <LoadingState />}

          {/* Error State */}
          {error && !loading && (
            <ErrorState message={error} onRetry={() => handleSearch(activeSearchQuery || query)} />
          )}

          {/* Search Results View */}
          {!loading && !error && hasResults && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {/* What I Understood Criteria Bar */}
              <UnderstoodCriteriaBar
                interpretedQuery={interpretedQuery}
                activeChips={activeCriteriaChips}
                onRemoveChip={handleRemoveCriteriaChip}
                onResetAll={handleResetAllCriteria}
              />

              {/* Quick Priorities Toggles ("Best For Me") */}
              <QuickPrioritiesBar
                onSelectPriority={(priorityText) => handleRefine(priorityText)}
                disabled={loading}
              />

              {/* Filter and Sort Bar */}
              <FilterSortBar
                categories={categories}
                filterState={filterState}
                onFilterChange={(newFilters) => setFilterState((prev) => ({ ...prev, ...newFilters }))}
                onResetFilters={() =>
                  setFilterState({
                    category: "All",
                    minPrice: 0,
                    maxPrice: 10000,
                    minRating: 0,
                    minMatchScore: 0,
                  })
                }
                sortBy={sortBy}
                onSortChange={setSortBy}
                isFiltered={filterState.category !== "All" || filterState.maxPrice < 10000}
              />

              {/* Results Grid */}
              {filteredAndSortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredAndSortedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelect={handleOpenDetails}
                      onToggleSaved={handleToggleSaved}
                      onToggleCompare={handleToggleCompare}
                      isSaved={isSavedProduct(product.id)}
                      isComparing={isComparingProduct(product.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center rounded-2xl bg-card border border-border space-y-3">
                  <h4 className="text-base font-bold text-foreground">No matches for active filters</h4>
                  <p className="text-xs text-muted-foreground">
                    Try relaxing your price threshold or selecting "All Categories".
                  </p>
                  <button
                    onClick={() =>
                      setFilterState({
                        category: "All",
                        minPrice: 0,
                        maxPrice: 10000,
                        minRating: 0,
                        minMatchScore: 0,
                      })
                    }
                    className="text-xs font-semibold text-primary underline cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              )}

              {/* Query Refinement Component */}
              <div className="pt-4">
                <QueryRefinement
                  currentQuery={activeSearchQuery}
                  onRefine={handleRefine}
                  loading={loading}
                />
              </div>
            </div>
          )}

          {/* No Results State */}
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

          {/* Discovery Hub on Home (When No Active Search) */}
          {!loading && !activeSearchQuery && (
            <div className="space-y-10 pt-4 animate-in fade-in duration-300">
              {/* Category Explorer */}
              <CategoryExplorer onSelectCategory={handleSelectCategoryExplore} />

              {/* Recently Viewed Products */}
              <RecentlyViewed
                products={recentlyViewed}
                onSelectProduct={(p) => {
                  handleOpenDetails({
                    ...p,
                    matchScore: 90,
                    reason: `Verified ${p.category} selection from your viewing history.`,
                    strengths: p.highlights.slice(0, 3),
                    considerations: p.considerations.slice(0, 2),
                    bestForBadge: p.bestFor,
                  })
                }}
                onClear={handleClearViewed}
              />
            </div>
          )}
        </main>
      </div>

      {/* Floating Bottom Comparison Tray */}
      <FloatingCompareBar
        compareList={compareList}
        onOpenCompare={() => setIsCompareOpen(true)}
        onClearCompare={handleClearCompare}
        onRemoveFromCompare={handleRemoveFromCompare}
      />

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        onToggleSaved={handleToggleSaved}
        onToggleCompare={handleToggleCompare}
        isSaved={selectedProduct ? isSavedProduct(selectedProduct.id) : false}
        isComparing={selectedProduct ? isComparingProduct(selectedProduct.id) : false}
      />

      {/* Product Comparison & Decision Modal */}
      <ProductComparisonModal
        compareList={compareList}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onRemoveFromCompare={handleRemoveFromCompare}
        onClearCompare={handleClearCompare}
      />

      {/* Saved Drawer */}
      <SavedDrawer
        savedProducts={savedProducts}
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        onRemoveSaved={(id) => setSavedProducts((prev) => prev.filter((p) => p.id !== id))}
        onClearAllSaved={() => setSavedProducts([])}
        onViewDetails={handleOpenDetails}
        onToggleCompare={handleToggleCompare}
        isComparing={isComparingProduct}
      />

      {/* Commercial Footer */}
      <Footer onSelectCategory={(cat) => handleSelectCategoryExplore(cat, `Best ${cat.toLowerCase()}`)} />
    </div>
  )
}
