"use client"

import React from "react"
import Image from "next/image"
import {
  X,
  Scale,
  Star,
  Check,
  Trash2,
  HelpCircle,
  TrendingUp,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { RecommendedProduct } from "@/lib/types"
import { generateHeadToHeadComparison } from "@/lib/products"

interface ProductComparisonModalProps {
  compareList: RecommendedProduct[]
  isOpen: boolean
  onClose: () => void
  onRemoveFromCompare: (productId: number) => void
  onClearCompare: () => void
}

export function ProductComparisonModal({
  compareList,
  isOpen,
  onClose,
  onRemoveFromCompare,
  onClearCompare,
}: ProductComparisonModalProps) {
  if (compareList.length === 0) return null

  // Head-to-head analysis when comparing 2 or more products
  const headToHead =
    compareList.length >= 2
      ? generateHeadToHeadComparison(compareList[0], compareList[1])
      : null

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="w-full max-w-5xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-card border border-border text-foreground shadow-2xl"
      >
        <DialogHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-accent text-primary">
                <Scale className="h-4 w-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Compare & Decide
              </span>
            </div>
            <DialogTitle className="text-lg sm:text-2xl font-extrabold text-foreground mt-1">
              Comparing {compareList.length} {compareList.length === 1 ? "Product" : "Products"}
            </DialogTitle>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearCompare}
              className="text-xs text-muted-foreground hover:text-destructive gap-1 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear all</span>
            </Button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-secondary hover:bg-card text-muted-foreground hover:text-foreground transition-colors cursor-pointer border border-border/60"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </DialogHeader>

        {/* "Why This One Over That?" Head-to-Head Decider Box */}
        {headToHead && (
          <div className="mt-4 p-4 rounded-2xl bg-accent/30 border border-primary/20 space-y-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Head-to-Head Decision Summary
              </h4>
            </div>

            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
              {headToHead.verdict}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {/* Product A Advantages */}
              <div className="p-3 rounded-xl bg-card border border-border text-xs space-y-1.5">
                <span className="font-bold text-foreground block truncate">
                  Why choose {compareList[0].name}:
                </span>
                {headToHead.productAAdvantage.map((adv, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-muted-foreground">
                    <Check className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{adv}</span>
                  </div>
                ))}
              </div>

              {/* Product B Advantages */}
              <div className="p-3 rounded-xl bg-card border border-border text-xs space-y-1.5">
                <span className="font-bold text-foreground block truncate">
                  Why choose {compareList[1].name}:
                </span>
                {headToHead.productBAdvantage.map((adv, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-muted-foreground">
                    <Check className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{adv}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Matrix Grid */}
        <div className="mt-4 overflow-x-auto pb-2">
          <div
            className="grid gap-4 min-w-[500px] sm:min-w-[640px]"
            style={{
              gridTemplateColumns: `repeat(${compareList.length}, minmax(220px, 1fr))`,
            }}
          >
            {compareList.map((product) => {
              const matchScore = product.matchScore || 85
              const specs = product.detailedSpecs || {}

              return (
                <div
                  key={product.id}
                  className="rounded-2xl bg-card border border-border p-4 flex flex-col justify-between space-y-4"
                >
                  {/* Card Header */}
                  <div>
                    <div className="relative h-36 w-full rounded-xl overflow-hidden bg-secondary mb-3">
                      <Image
                        src={product.image || "/placeholder.jpg"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                      <button
                        onClick={() => onRemoveFromCompare(product.id)}
                        className="absolute top-2 right-2 p-1 rounded-full bg-black/60 hover:bg-destructive text-white backdrop-blur-md transition-colors cursor-pointer"
                        title="Remove product"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      {product.category}
                    </span>
                    <h4 className="font-bold text-foreground text-sm line-clamp-1 mt-0.5">
                      {product.name}
                    </h4>

                    {/* Price & Rating */}
                    <div className="flex items-baseline justify-between mt-2 pt-2 border-t border-border">
                      <span className="text-lg font-extrabold text-foreground">
                        ${product.price.toLocaleString()}
                      </span>
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold">
                        <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                        <span>{product.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    {/* Match Score Badge */}
                    <div className="mt-2.5 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent text-accent-foreground text-xs font-bold w-fit">
                      <span>{matchScore}% Fit</span>
                      {product.editorialBadge && (
                        <span className="text-[10px] opacity-80">· {product.editorialBadge}</span>
                      )}
                    </div>
                  </div>

                  {/* Matrix Specification Rows */}
                  <div className="space-y-2 text-xs divide-y divide-border/60">
                    <div className="pt-2">
                      <span className="text-[10px] font-bold uppercase text-muted-foreground block">
                        Best For
                      </span>
                      <p className="font-semibold text-foreground mt-0.5 line-clamp-2">
                        {product.bestFor}
                      </p>
                    </div>

                    {specs.display && (
                      <div className="pt-2">
                        <span className="text-[10px] font-bold uppercase text-muted-foreground block">
                          Display
                        </span>
                        <p className="font-medium text-foreground/90 mt-0.5 line-clamp-2">
                          {specs.display}
                        </p>
                      </div>
                    )}

                    {specs.processor && (
                      <div className="pt-2">
                        <span className="text-[10px] font-bold uppercase text-muted-foreground block">
                          Processor / Chip
                        </span>
                        <p className="font-medium text-foreground/90 mt-0.5 line-clamp-2">
                          {specs.processor}
                        </p>
                      </div>
                    )}

                    {specs.gpu && (
                      <div className="pt-2">
                        <span className="text-[10px] font-bold uppercase text-muted-foreground block">
                          GPU
                        </span>
                        <p className="font-medium text-foreground/90 mt-0.5 line-clamp-2">
                          {specs.gpu}
                        </p>
                      </div>
                    )}

                    {specs.battery && (
                      <div className="pt-2">
                        <span className="text-[10px] font-bold uppercase text-muted-foreground block">
                          Battery Life
                        </span>
                        <p className="font-medium text-foreground/90 mt-0.5 line-clamp-2">
                          {specs.battery}
                        </p>
                      </div>
                    )}

                    {specs.weight && (
                      <div className="pt-2">
                        <span className="text-[10px] font-bold uppercase text-muted-foreground block">
                          Weight
                        </span>
                        <p className="font-medium text-foreground/90 mt-0.5">
                          {specs.weight}
                        </p>
                      </div>
                    )}

                    {/* Highlights */}
                    <div className="pt-2">
                      <span className="text-[10px] font-bold uppercase text-muted-foreground block mb-1">
                        Top Strength
                      </span>
                      <div className="flex items-start gap-1.5 text-xs text-foreground/90">
                        <Check className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{product.highlights[0]}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Floating Bar at bottom of screen when items are selected for comparison
interface FloatingCompareBarProps {
  compareList: RecommendedProduct[]
  onOpenCompare: () => void
  onClearCompare: () => void
  onRemoveFromCompare: (productId: number) => void
}

export function FloatingCompareBar({
  compareList,
  onOpenCompare,
  onClearCompare,
  onRemoveFromCompare,
}: FloatingCompareBarProps) {
  if (compareList.length === 0) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-2xl animate-in fade-in slide-in-from-bottom-6 duration-300">
      <div className="flex items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl bg-card/95 border border-border shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 shrink-0">
            <Scale className="h-4 w-4 text-primary" />
            <span className="text-xs font-bold text-foreground hidden sm:inline">
              Compare ({compareList.length}/3):
            </span>
          </div>

          <div className="flex items-center gap-2">
            {compareList.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-secondary text-xs text-foreground font-medium border border-border/80"
              >
                <span className="max-w-[100px] truncate">{p.name}</span>
                <button
                  onClick={() => onRemoveFromCompare(p.id)}
                  className="text-muted-foreground hover:text-foreground cursor-pointer"
                  aria-label={`Remove ${p.name}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            size="sm"
            onClick={onOpenCompare}
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold rounded-xl shadow-xs px-4 cursor-pointer"
          >
            Decide Now
          </Button>
          <button
            onClick={onClearCompare}
            className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg transition-colors cursor-pointer"
            title="Clear comparison"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
