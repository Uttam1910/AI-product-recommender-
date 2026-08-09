"use client"

import React from "react"
import Image from "next/image"
import { Star, Sparkles, Scale, Bookmark, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RecommendedProduct } from "@/lib/types"

interface ProductCardProps {
  product: RecommendedProduct
  onViewDetails: (product: RecommendedProduct) => void
  onToggleCompare: (product: RecommendedProduct) => void
  isComparing: boolean
  onToggleSave: (product: RecommendedProduct) => void
  isSaved: boolean
  index?: number
}

export function ProductCard({
  product,
  onViewDetails,
  onToggleCompare,
  isComparing,
  onToggleSave,
  isSaved,
  index = 0,
}: ProductCardProps) {
  const matchScore = product.matchScore || 85

  // Determine score badge color style
  const getScoreBadgeStyle = (score: number) => {
    if (score >= 90) {
      return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
    } else if (score >= 80) {
      return "bg-violet-500/15 text-violet-300 border-violet-500/30"
    }
    return "bg-amber-500/15 text-amber-300 border-amber-500/30"
  }

  return (
    <div
      className="group relative flex flex-col justify-between rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-violet-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-violet-950/20 hover:-translate-y-1 overflow-hidden backdrop-blur-sm"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Top Media Area */}
      <div>
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950/80">
          <Image
            src={product.image || "/placeholder.jpg"}
            alt={`${product.name} - ${product.category}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent opacity-90" />

          {/* Top Left: Category Pill */}
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-slate-900/85 text-slate-200 border border-slate-700/60 backdrop-blur-md">
              {product.category}
            </span>
          </div>

          {/* Top Right: Save / Favorite Button */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onToggleSave(product)
              }}
              className={`p-2 rounded-xl backdrop-blur-md transition-all ${
                isSaved
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                  : "bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/60"
              }`}
              aria-label={isSaved ? "Remove from saved products" : "Save product"}
              title={isSaved ? "Saved in favorites" : "Save to favorites"}
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? "fill-white" : ""}`} />
            </button>
          </div>

          {/* Prominent Match Score Overlay on Bottom Right of Image */}
          <div className="absolute bottom-3 right-3">
            <div
              title="Estimated compatibility with your search criteria"
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border shadow-md backdrop-blur-md ${getScoreBadgeStyle(
                matchScore
              )}`}
            >
              <Sparkles className="h-3 w-3" />
              <span>{matchScore}% Match</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 space-y-3">
          {/* Title & Rating */}
          <div>
            <h3 className="font-bold text-white text-base sm:text-lg group-hover:text-violet-200 transition-colors line-clamp-1">
              {product.name}
            </h3>

            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center text-amber-400">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-bold ml-1 text-slate-200">{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-slate-600 text-xs">•</span>
              <span className="text-xs text-slate-400">
                {product.reviewCount?.toLocaleString() || "1,200"} reviews
              </span>
            </div>
          </div>

          {/* Key Specs Pill */}
          <p className="text-xs text-slate-300 line-clamp-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80 leading-relaxed">
            {product.specs}
          </p>

          {/* AI Reason ("Why this matches") */}
          <div className="rounded-xl bg-violet-950/25 border-l-2 border-violet-500 p-3 text-xs space-y-1">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-violet-400 uppercase tracking-wide">
              <span>Why this fits your request</span>
            </div>
            <p className="text-slate-200 leading-relaxed italic line-clamp-3">
              "{product.reason || product.highlights?.[0] || 'Matches your core requirements.'}"
            </p>
          </div>
        </div>
      </div>

      {/* Footer Area: Price & Action Buttons */}
      <div className="p-4 sm:p-5 pt-0 space-y-3">
        <div className="flex items-baseline justify-between border-t border-slate-800/80 pt-3">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-white">${product.price.toLocaleString()}</span>
            <span className="text-xs text-slate-400 font-medium">USD</span>
          </div>
          {product.bestForBadge && (
            <span className="text-[11px] font-medium text-slate-400 text-right max-w-[150px] truncate">
              {product.bestForBadge}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onToggleCompare(product)}
            className={`text-xs font-semibold rounded-xl border transition-all h-9 ${
              isComparing
                ? "bg-violet-950/60 border-violet-500 text-violet-200 hover:bg-violet-900/80"
                : "bg-slate-800/60 border-slate-700/80 text-slate-300 hover:text-white hover:bg-slate-800"
            }`}
          >
            {isComparing ? (
              <>
                <Check className="h-3.5 w-3.5 text-violet-400" />
                Comparing
              </>
            ) : (
              <>
                <Scale className="h-3.5 w-3.5" />
                Compare
              </>
            )}
          </Button>

          <Button
            size="sm"
            onClick={() => onViewDetails(product)}
            className="text-xs font-semibold rounded-xl bg-violet-600 hover:bg-violet-500 text-white shadow-md shadow-violet-600/20 gap-1 h-9"
          >
            <span>View Details</span>
            <ArrowRight className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  )
}
