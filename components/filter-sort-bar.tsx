"use client"

import React from "react"
import { ArrowUpDown, X } from "lucide-react"
import { SortOption, FilterState } from "@/lib/types"

interface FilterSortBarProps {
  categories: string[]
  filterState: FilterState
  onFilterChange: (newFilters: Partial<FilterState>) => void
  onResetFilters: () => void
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
  isFiltered: boolean
}

export function FilterSortBar({
  categories,
  filterState,
  onFilterChange,
  onResetFilters,
  sortBy,
  onSortChange,
  isFiltered,
}: FilterSortBarProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-2 border-b border-border">
      {/* Category Filter Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
        <button
          type="button"
          onClick={() => onFilterChange({ category: "All" })}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            filterState.category === "All"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-card border border-border/80"
          }`}
        >
          All Categories
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onFilterChange({ category: cat })}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              filterState.category === cat
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-card border border-border/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sort & Quick Controls */}
      <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
        {/* Reset Filter Button */}
        {isFiltered && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-xs text-primary hover:underline transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
            <span>Reset filters</span>
          </button>
        )}

        {/* Max Price Filter Dropdown */}
        <div className="flex items-center gap-1.5">
          <label htmlFor="price-filter" className="text-xs text-muted-foreground font-medium hidden sm:inline">
            Max Price:
          </label>
          <select
            id="price-filter"
            value={filterState.maxPrice}
            onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
            className="bg-card border border-border text-foreground text-xs rounded-xl px-3 py-1.5 focus:border-primary focus:outline-none cursor-pointer"
          >
            <option value={10000}>Any Price</option>
            <option value={500}>Under $500</option>
            <option value={1000}>Under $1,000</option>
            <option value={1500}>Under $1,500</option>
            <option value={2500}>Under $2,500</option>
          </select>
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-1.5">
          <label htmlFor="sort-by" className="text-xs text-muted-foreground font-medium flex items-center gap-1">
            <ArrowUpDown className="h-3 w-3" />
            <span className="hidden sm:inline">Sort:</span>
          </label>
          <select
            id="sort-by"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="bg-card border border-border text-foreground text-xs rounded-xl px-3 py-1.5 focus:border-primary focus:outline-none cursor-pointer"
          >
            <option value="best-match">Top Decision Fit</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Highest Rated</option>
          </select>
        </div>
      </div>
    </div>
  )
}
