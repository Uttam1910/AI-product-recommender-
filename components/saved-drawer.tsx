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
        className="w-full sm:max-w-md bg-card border-l border-border text-foreground p-6 flex flex-col justify-between"
      >
        {/* Header */}
        <div>
          <SheetHeader className="flex flex-row items-center justify-between pb-4 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-accent text-primary">
                <Bookmark className="h-4 w-4" />
              </div>
              <SheetTitle className="text-base sm:text-lg font-bold text-foreground">
                Saved Items ({savedProducts.length})
              </SheetTitle>
            </div>

            {savedProducts.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearAllSaved}
                className="text-xs text-muted-foreground hover:text-destructive gap-1 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear</span>
              </Button>
            )}
          </SheetHeader>

          {/* Product List */}
          <div className="mt-4 space-y-3 overflow-y-auto max-h-[70vh] pr-1">
            {savedProducts.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary border border-border text-muted-foreground">
                  <Bookmark className="h-6 w-6" />
                </div>
                <h4 className="text-sm font-semibold text-foreground">
                  No saved products yet
                </h4>
                <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                  Click the bookmark icon on any product card to save it for later review or head-to-head comparison.
                </p>
              </div>
            ) : (
              savedProducts.map((product) => {
                const comparing = isComparing(product.id)
                return (
                  <div
                    key={product.id}
                    className="flex gap-3 p-3 rounded-2xl bg-secondary/50 border border-border hover:border-primary/40 transition-colors text-left"
                  >
                    <div className="relative h-20 w-20 rounded-xl overflow-hidden bg-secondary shrink-0">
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
                          <h5 className="font-bold text-foreground text-sm line-clamp-1">
                            {product.name}
                          </h5>
                          <button
                            onClick={() => onRemoveSaved(product.id)}
                            className="text-muted-foreground hover:text-destructive p-1 cursor-pointer"
                            title="Remove item"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs font-bold text-foreground">
                            ${product.price.toLocaleString()}
                          </span>
                          <span className="text-muted-foreground text-xs">•</span>
                          <div className="flex items-center text-amber-500 text-xs font-semibold">
                            <Star className="h-3 w-3 fill-amber-500 mr-0.5" />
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
                          className={`h-7 px-2.5 text-[11px] font-medium rounded-lg border-border cursor-pointer ${
                            comparing
                              ? "bg-accent text-accent-foreground border-primary/40"
                              : "bg-card text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <Scale className="h-3 w-3 mr-1" />
                          <span>{comparing ? "Comparing" : "Compare"}</span>
                        </Button>

                        <Button
                          size="sm"
                          onClick={() => {
                            onClose()
                            onViewDetails(product)
                          }}
                          className="h-7 px-2.5 text-[11px] font-bold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 gap-1 cursor-pointer"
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
        <div className="pt-4 border-t border-border">
          <Button
            onClick={onClose}
            className="w-full bg-secondary hover:bg-secondary/80 text-foreground border border-border rounded-xl cursor-pointer"
          >
            Close
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
