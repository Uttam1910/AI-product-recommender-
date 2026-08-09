"use client"

import React from "react"
import Image from "next/image"
import { History, Trash2, ArrowRight, Star } from "lucide-react"
import { Product } from "@/lib/types"

interface RecentlyViewedProps {
  products: Product[]
  onSelectProduct: (product: Product) => void
  onClear: () => void
}

export function RecentlyViewed({
  products,
  onSelectProduct,
  onClear,
}: RecentlyViewedProps) {
  if (products.length === 0) return null

  return (
    <div className="space-y-3 text-left">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-primary" />
          <h3 className="text-sm sm:text-base font-bold text-foreground">
            Recently Viewed
          </h3>
        </div>
        <button
          onClick={onClear}
          className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1 transition-colors"
        >
          <Trash2 className="h-3 w-3" />
          <span>Clear history</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        {products.slice(0, 6).map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => onSelectProduct(product)}
            className="group p-2.5 rounded-xl bg-card border border-border hover:border-primary/40 text-left transition-all hover:shadow-xs cursor-pointer flex flex-col justify-between"
          >
            <div className="relative h-24 w-full rounded-lg overflow-hidden bg-secondary mb-2">
              <Image
                src={product.image || "/placeholder.jpg"}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-primary">
                {product.category}
              </span>
              <h4 className="text-xs font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                {product.name}
              </h4>
              <div className="flex items-center justify-between mt-1 pt-1 border-t border-border/60">
                <span className="text-xs font-bold text-foreground">
                  ${product.price.toLocaleString()}
                </span>
                <div className="flex items-center gap-0.5 text-amber-500 text-[10px] font-semibold">
                  <Star className="h-2.5 w-2.5 fill-amber-500 text-amber-500" />
                  <span>{product.rating.toFixed(1)}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
