"use client"

import React from "react"
import Image from "next/image"
import { Bookmark, Scale, Star, ArrowUpRight, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RecommendedProduct } from "@/lib/types"
import { getCategoryKeySpecs } from "@/lib/products"

interface ProductCardProps {
  product: RecommendedProduct
  onSelect: (product: RecommendedProduct) => void
  onToggleSaved: (product: RecommendedProduct) => void
  onToggleCompare: (product: RecommendedProduct) => void
  isSaved: boolean
  isComparing: boolean
}

export function ProductCard({
  product,
  onSelect,
  onToggleSaved,
  onToggleCompare,
  isSaved,
  isComparing,
}: ProductCardProps) {
  const matchScore = product.matchScore || 85
  const dynamicSpecs = getCategoryKeySpecs(product)
  const isAboveBudget = product.budgetStatus === "above-budget"

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl bg-card border border-border hover:border-primary/50 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden text-left">
      {/* Top Media & Header */}
      <div>
        <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-secondary">
          <Image
            src={product.image || "/placeholder.jpg"}
            alt={`${product.name} - ${product.category}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Top Overlay Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
            {/* Category / Editorial Badge */}
            <div className="flex flex-col gap-1.5 pointer-events-auto">
              <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-black/75 text-white backdrop-blur-md shadow-xs">
                {product.category}
              </span>
              {product.editorialBadge && (
                <span className="px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider bg-primary text-primary-foreground shadow-xs">
                  {product.editorialBadge}
                </span>
              )}
            </div>

            {/* Save / Bookmark Button */}
            <button
              onClick={() => onToggleSaved(product)}
              className={`p-2 rounded-xl backdrop-blur-md transition-all pointer-events-auto shadow-xs ${
                isSaved
                  ? "bg-primary text-primary-foreground"
                  : "bg-black/60 text-white/90 hover:bg-black/85 hover:text-white"
              }`}
              title={isSaved ? "Remove from saved" : "Save product"}
              aria-label={isSaved ? "Saved product" : "Save product"}
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
            </button>
          </div>

          {/* Bottom Match & Budget Pill */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/80 text-white backdrop-blur-md text-xs font-bold shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>{matchScore}% Fit</span>
              {product.decisionScoreLabel && (
                <span className="text-[10px] text-white/70 font-medium">
                  · {product.decisionScoreLabel}
                </span>
              )}
            </div>

            {isAboveBudget && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/90 text-black backdrop-blur-md flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                <span>+${product.budgetDifference?.toLocaleString()}</span>
              </span>
            )}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4 sm:p-5 space-y-4">
          {/* Title & Reviews */}
          <div>
            <h3
              onClick={() => onSelect(product)}
              className="text-base sm:text-lg font-bold text-foreground hover:text-primary transition-colors cursor-pointer line-clamp-1"
            >
              {product.name}
            </h3>

            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                <span>{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                ({product.reviewCount.toLocaleString()} verified reviews)
              </span>
            </div>
          </div>

          {/* Category-Aware Dynamic Specs Row */}
          <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-secondary/70 border border-border/60 text-xs">
            {dynamicSpecs.slice(0, 4).map((spec, idx) => (
              <div key={idx} className="space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block truncate">
                  {spec.label}
                </span>
                <span className="font-semibold text-foreground truncate block">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          {/* "Why This One?" Rationale */}
          <div className="rounded-xl p-3 bg-accent/40 border border-primary/20 space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-accent-foreground block">
              Why this fits your request
            </span>
            <p className="text-xs text-foreground/90 leading-relaxed line-clamp-2 italic">
              "{product.reason}"
            </p>

            {/* Strengths checkmarks */}
            {product.strengths && product.strengths.length > 0 && (
              <div className="pt-1 space-y-1">
                {product.strengths.slice(0, 2).map((st, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-[11px] text-foreground font-medium">
                    <Check className="h-3 w-3 text-primary shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{st}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer: Price & Actions */}
      <div className="p-4 sm:p-5 pt-0">
        <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
          <div>
            <span className="text-xl sm:text-2xl font-extrabold text-foreground">
              ${product.price.toLocaleString()}
            </span>
            {product.merchantName && (
              <span className="block text-[10px] text-muted-foreground truncate max-w-[120px]">
                via {product.merchantName}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {/* Compare Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onToggleCompare(product)}
              className={`h-9 px-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isComparing
                  ? "bg-accent text-accent-foreground border-primary/40"
                  : "bg-card text-muted-foreground hover:text-foreground border-border"
              }`}
              title={isComparing ? "Remove from comparison" : "Add to comparison"}
            >
              <Scale className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{isComparing ? "Comparing" : "Compare"}</span>
            </Button>

            {/* View Details Primary */}
            <Button
              size="sm"
              onClick={() => onSelect(product)}
              className="h-9 px-3.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold shadow-xs cursor-pointer gap-1"
            >
              <span>Details</span>
              <ArrowUpRight className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
