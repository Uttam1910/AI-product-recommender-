"use client"

import React from "react"
import {
  Laptop,
  Smartphone,
  Headphones,
  Tablet,
  Watch,
  Camera,
  Compass,
  Gamepad2,
  ArrowRight,
} from "lucide-react"
import { getCategorySummaries, CategorySummary } from "@/lib/products"

interface CategoryExplorerProps {
  onSelectCategory: (categoryName: string, popularQuery: string) => void
}

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Laptop,
  Smartphone,
  Headphones,
  Tablet,
  Smartwatch: Watch,
  Camera,
  Drone: Compass,
  Gaming: Gamepad2,
}

export function CategoryExplorer({ onSelectCategory }: CategoryExplorerProps) {
  const summaries = getCategorySummaries()

  return (
    <div className="space-y-4 text-left">
      <div className="flex items-baseline justify-between">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-foreground">
            Explore by Category
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Select a verified catalog department to discover top-rated hardware.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {summaries.map((cat: CategorySummary) => {
          const Icon = CATEGORY_ICONS[cat.name] || Laptop
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => onSelectCategory(cat.name, cat.popularQuery)}
              className="group p-4 rounded-2xl bg-card border border-border hover:border-primary/50 text-left transition-all hover:shadow-md cursor-pointer flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-accent/80 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                  {cat.count} items
                </span>
              </div>

              <div>
                <div className="font-bold text-sm text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                  <span>{cat.name}s</span>
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-primary" />
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">
                  {cat.description}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
