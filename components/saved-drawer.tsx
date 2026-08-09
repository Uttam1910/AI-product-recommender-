"use client"

import React from "react"
import Image from "next/image"
import { Bookmark, X, Star, Trash2, ArrowRight, Scale } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { RecommendedProduct } from "@/lib/types"

interface SavedDrawerProps {
  savedProducts: RecommendedProduct[]
  isOpen: boolean
  onClose: () => void
  onRemoveSaved: (productId: number) => void
  onClearAllSaved: () => void
  onViewDetails: (product: RecommendedProduct) => void
  onToggleCompare: (product: RecommendedProduct) => void
  isComparing: (productId: number) => boolean
}

export function SavedDrawer({
  savedProducts,
  isOpen,
  onClose,
  onRemoveSaved,
  onClearAllSaved,
  onViewDetails,
  onToggleCompare,
  isComparing,
}: SavedDrawerProps) {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md bg-slate-950 border-l border-slate-800 text-white p-6 flex flex-col justify-between"
      >
        {/* Header */}
        <div>
          <SheetHeader className="flex flex-row items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-indigo-600/20 text-indigo-400">
                <Bookmark className="h-5 w-5" />
              </div>
              <SheetTitle className="text-lg font-bold text-white">
                Saved Products ({savedProducts.length})
              </SheetTitle>
            </div>

            {savedProducts.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearAllSaved}
                className="text-xs text-slate-400 hover:text-red-400 hover:bg-red-500/10 gap-1"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </Button>
            )}
          </SheetHeader>

          {/* Product List */}
          <div className="mt-4 space-y-3 overflow-y-auto max-h-[70vh] pr-1">
            {savedProducts.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800 text-slate-500">
                  <Bookmark className="h-6 w-6" />
                </div>
                <h4 className="text-sm font-semibold text-slate-300">No saved products yet</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Click the bookmark icon on any product card to save it for later review or comparison.
                </p>
              </div>
            ) : (
              savedProducts.map((product) => {
                const comparing = isComparing(product.id)
                return (
                  <div
                    key={product.id}
                    className="flex gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-colors"
                  >
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden bg-slate-950 shrink-0">
                      <Image
                        src={product.image || "/placeholder.jpg"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h5 className="font-bold text-white text-sm line-clamp-1">
                            {product.name}
                          </h5>
                          <button
                            onClick={() => onRemoveSaved(product.id)}
                            className="text-slate-500 hover:text-red-400 p-1"
                            title="Remove item"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs font-bold text-violet-400">
                            ${product.price.toLocaleString()}
                          </span>
                          <span className="text-slate-600 text-xs">•</span>
                          <div className="flex items-center text-amber-400 text-xs">
                            <Star className="h-3 w-3 fill-amber-400 mr-0.5" />
                            <span>{product.rating.toFixed(1)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onToggleCompare(product)}
                          className={`h-7 px-2 text-[11px] font-medium rounded-lg border ${
                            comparing
                              ? "bg-violet-950/60 border-violet-500 text-violet-200"
                              : "bg-slate-950 border-slate-800 text-slate-300 hover:text-white"
                          }`}
                        >
                          <Scale className="h-3 w-3 mr-1" />
                          {comparing ? "Comparing" : "Compare"}
                        </Button>

                        <Button
                          size="sm"
                          onClick={() => {
                            onClose()
                            onViewDetails(product)
                          }}
                          className="h-7 px-2 text-[11px] font-medium rounded-lg bg-violet-600 hover:bg-violet-500 text-white gap-1"
                        >
                          <span>Details</span>
                          <ArrowRight className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800">
          <Button
            onClick={onClose}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl"
          >
            Close
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
