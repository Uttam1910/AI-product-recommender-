"use client"

import React from "react"
import { Sparkles, ShieldCheck, Database, ArrowUpRight } from "lucide-react"

interface FooterProps {
  onSelectCategory?: (category: string) => void
}

export function Footer({ onSelectCategory }: FooterProps) {
  const categories = [
    "Laptops",
    "Smartphones",
    "Headphones",
    "Tablets",
    "Smartwatches",
    "Cameras",
    "Drones",
    "Gaming",
  ]

  return (
    <footer className="mt-20 border-t border-border bg-card/50 text-foreground transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs font-bold">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-foreground">
                SmartFinder
              </span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed">
              Find what fits your budget, workflow, and hardware priorities. Specification-grounded shopping intelligence with zero hallucinated products and transparent comparisons.
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                <span>Verified Specifications</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Database className="h-3.5 w-3.5 text-primary" />
                <span>Catalog-Grounded</span>
              </span>
            </div>
          </div>

          {/* Departments */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Departments
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory && onSelectCategory(cat.slice(0, -1))}
                    className="hover:text-primary transition-colors text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Transparency & Standards */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Transparency
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>Specification Grounding</li>
              <li>Decision Matrix Standards</li>
              <li>Price Snapshot Policy</li>
              <li>Privacy & Local Storage</li>
            </ul>
          </div>
        </div>

        {/* Bottom Sourcing Notice */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} SmartFinder Intelligence. Prices and specifications are verified catalog snapshots.
          </p>
          <p className="text-[11px]">
            Engineered for specification-grounded discovery.
          </p>
        </div>
      </div>
    </footer>
  )
}
