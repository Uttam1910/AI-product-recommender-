"use client"

import React from "react"
import Image from "next/image"
import { X, Scale, Star, Sparkles, Check, AlertCircle, Trash2 } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { RecommendedProduct } from "@/lib/types"

interface ProductComparisonProps {
  compareList: RecommendedProduct[]
  isOpen: boolean
  onClose: () => void
  onRemoveFromCompare: (productId: number) => void
  onClearCompare: () => void
  onViewDetails: (product: RecommendedProduct) => void
}

export function ProductComparisonModal({
  compareList,
  isOpen,
  onClose,
  onRemoveFromCompare,
  onClearCompare,
  onViewDetails,
}: ProductComparisonProps) {
  if (compareList.length === 0) return null

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-5xl w-full max-h-[92vh] overflow-y-auto bg-slate-950 border border-slate-800 text-white p-6 rounded-2xl shadow-2xl"
      >
        <DialogHeader className="flex flex-row items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-violet-400 text-xs font-semibold uppercase tracking-wider">
              <Scale className="h-4 w-4" />
              <span>Smart Comparison Matrix</span>
            </div>
            <DialogTitle className="text-xl sm:text-2xl font-bold text-white mt-1">
              Comparing {compareList.length} {compareList.length === 1 ? "Product" : "Products"}
            </DialogTitle>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearCompare}
              className="text-xs text-slate-400 hover:text-red-400 hover:bg-red-500/10 gap-1"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear all
            </Button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </DialogHeader>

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
                  className="rounded-xl bg-slate-900/60 border border-slate-800 p-4 flex flex-col justify-between space-y-4"
                >
                  {/* Top Card Header */}
                  <div>
                    <div className="relative h-36 w-full rounded-lg overflow-hidden bg-slate-950 mb-3">
                      <Image
                        src={product.image || "/placeholder.jpg"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                      <button
                        onClick={() => onRemoveFromCompare(product.id)}
                        className="absolute top-2 right-2 p-1 rounded-full bg-slate-900/80 hover:bg-red-900/80 text-slate-400 hover:text-red-200 backdrop-blur-md transition-colors"
                        title="Remove product"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider text-violet-400">
                      {product.category}
                    </span>
                    <h4 className="font-bold text-white text-base line-clamp-1 mt-0.5">{product.name}</h4>

                    {/* Price & Rating */}
                    <div className="flex items-baseline justify-between mt-2 pt-2 border-t border-slate-800/80">
                      <span className="text-xl font-extrabold text-white">
                        ${product.price.toLocaleString()}
                      </span>
                      <div className="flex items-center gap-1 text-amber-400 text-xs font-semibold">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span>{product.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    {/* Match Score Badge */}
                    <div className="mt-2.5 flex items-center gap-1 px-2.5 py-1 rounded-md bg-violet-950/60 border border-violet-500/30 text-violet-300 text-xs font-bold w-fit">
                      <Sparkles className="h-3 w-3 text-violet-400" />
                      <span>{matchScore}% Match Score</span>
                    </div>

                    {/* Best For Tag */}
                    {product.bestFor && (
                      <div className="mt-2 p-2 rounded-lg bg-slate-950/70 border border-slate-800 text-[11px] text-slate-300">
                        <span className="font-semibold text-violet-300">Best for: </span>
                        {product.bestFor}
                      </div>
                    )}

                    {/* Specs breakdown */}
                    <div className="mt-4 space-y-2 text-xs">
                      <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">
                        Key Specifications
                      </div>
                      {specs.display && (
                        <div className="p-2 rounded bg-slate-950/40 border border-slate-800/60">
                          <span className="text-slate-400 block text-[10px]">Display:</span>
                          <span className="text-slate-200">{specs.display}</span>
                        </div>
                      )}
                      {specs.processor && (
                        <div className="p-2 rounded bg-slate-950/40 border border-slate-800/60">
                          <span className="text-slate-400 block text-[10px]">Processor:</span>
                          <span className="text-slate-200">{specs.processor}</span>
                        </div>
                      )}
                      {specs.battery && (
                        <div className="p-2 rounded bg-slate-950/40 border border-slate-800/60">
                          <span className="text-slate-400 block text-[10px]">Battery:</span>
                          <span className="text-slate-200">{specs.battery}</span>
                        </div>
                      )}
                      {specs.weight && (
                        <div className="p-2 rounded bg-slate-950/40 border border-slate-800/60">
                          <span className="text-slate-400 block text-[10px]">Weight:</span>
                          <span className="text-slate-200">{specs.weight}</span>
                        </div>
                      )}
                    </div>

                    {/* Strengths */}
                    <div className="mt-4 space-y-1.5 text-xs">
                      <div className="font-bold text-emerald-400 uppercase tracking-wider text-[10px] flex items-center gap-1">
                        <Check className="h-3 w-3" />
                        <span>Highlights</span>
                      </div>
                      {(product.strengths || product.highlights || []).slice(0, 2).map((st, i) => (
                        <div key={i} className="text-slate-300 text-[11px] leading-tight">
                          • {st}
                        </div>
                      ))}
                    </div>

                    {/* Limitations */}
                    <div className="mt-3 space-y-1.5 text-xs">
                      <div className="font-bold text-amber-400 uppercase tracking-wider text-[10px] flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        <span>Consideration</span>
                      </div>
                      {(product.considerations || []).slice(0, 1).map((con, i) => (
                        <div key={i} className="text-slate-400 text-[11px] leading-tight">
                          • {con}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action */}
                  <Button
                    size="sm"
                    onClick={() => {
                      onClose()
                      onViewDetails(product)
                    }}
                    className="w-full bg-slate-800 hover:bg-violet-600 text-white text-xs font-semibold rounded-lg transition-colors"
                  >
                    View Details
                  </Button>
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
      <div className="flex items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl bg-slate-900/95 border border-violet-500/40 shadow-2xl shadow-violet-950/40 backdrop-blur-xl">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto">
          <div className="flex items-center gap-1.5 shrink-0">
            <Scale className="h-4 w-4 text-violet-400" />
            <span className="text-xs font-bold text-white hidden sm:inline">Compare ({compareList.length}/3):</span>
          </div>

          <div className="flex items-center gap-2">
            {compareList.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-slate-200"
              >
                <span className="max-w-[100px] truncate font-medium">{p.name}</span>
                <button
                  onClick={() => onRemoveFromCompare(p.id)}
                  className="text-slate-400 hover:text-white"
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
            className="bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-xl shadow-md shadow-violet-600/30 px-4"
          >
            Compare Now
          </Button>
          <button
            onClick={onClearCompare}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors"
            title="Clear comparison"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
