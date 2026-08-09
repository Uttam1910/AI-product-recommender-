"use client"

import React from "react"
import Image from "next/image"
import {
  X,
  Star,
  Check,
  AlertCircle,
  Bookmark,
  Scale,
  ExternalLink,
  ShieldCheck,
  Tag,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { RecommendedProduct } from "@/lib/types"

interface ProductDetailsModalProps {
  product: RecommendedProduct | null
  isOpen: boolean
  onClose: () => void
  onToggleSaved: (product: RecommendedProduct) => void
  onToggleCompare: (product: RecommendedProduct) => void
  isSaved: boolean
  isComparing: boolean
}

export function ProductDetailsModal({
  product,
  isOpen,
  onClose,
  onToggleSaved,
  onToggleCompare,
  isSaved,
  isComparing,
}: ProductDetailsModalProps) {
  if (!product) return null

  const matchScore = product.matchScore || 85
  const specs = product.detailedSpecs || {}

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto p-0 rounded-2xl sm:rounded-3xl bg-card border border-border text-foreground shadow-2xl"
      >
        {/* Modal Top Banner Image */}
        <div className="relative h-60 sm:h-72 w-full bg-secondary overflow-hidden">
          <Image
            src={product.image || "/placeholder.jpg"}
            alt={product.name}
            fill
            className="object-cover"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />

          {/* Close Button Top-Right */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md transition-colors cursor-pointer shadow-md z-10"
            aria-label="Close details"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Category & Badge Overlay */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider bg-black/75 text-white backdrop-blur-md">
              {product.category}
            </span>
            {product.editorialBadge && (
              <span className="px-3 py-1 rounded-xl text-xs font-extrabold uppercase tracking-wider bg-primary text-primary-foreground shadow-xs">
                {product.editorialBadge}
              </span>
            )}
          </div>

          {/* Title & Pricing over banner */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground drop-shadow-xs">
                {product.name}
              </h2>
              <div className="flex items-center gap-3 mt-1 text-xs">
                <div className="flex items-center gap-1 text-amber-500 font-bold">
                  <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                  <span>{product.rating.toFixed(1)}</span>
                </div>
                <span className="text-muted-foreground">
                  ({product.reviewCount.toLocaleString()} verified reviews)
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{product.availability || "In Stock"}</span>
                </span>
              </div>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-foreground">
                ${product.price.toLocaleString()}
              </span>
              {product.merchantName && (
                <span className="text-xs text-muted-foreground">
                  via {product.merchantName}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* Quick Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-secondary/70 border border-border/70">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-border text-xs font-bold text-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{matchScore}% Match Score</span>
              </div>
              {product.bestForBadge && (
                <span className="text-xs font-medium text-muted-foreground hidden sm:inline">
                  {product.bestForBadge}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onToggleSaved(product)}
                className={`text-xs gap-1.5 rounded-xl border-border cursor-pointer ${
                  isSaved ? "bg-accent text-accent-foreground border-primary/40" : "bg-card"
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`} />
                <span>{isSaved ? "Saved" : "Save"}</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onToggleCompare(product)}
                className={`text-xs gap-1.5 rounded-xl border-border cursor-pointer ${
                  isComparing ? "bg-accent text-accent-foreground border-primary/40" : "bg-card"
                }`}
              >
                <Scale className="h-3.5 w-3.5" />
                <span>{isComparing ? "In Compare" : "Compare"}</span>
              </Button>

              {product.productUrl && (
                <Button
                  size="sm"
                  asChild
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold rounded-xl gap-1.5 cursor-pointer"
                >
                  <a href={product.productUrl} target="_blank" rel="noopener noreferrer">
                    <span>Visit Store</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* "Why SmartFinder Selected This" Rationale */}
          <div className="rounded-2xl p-4 bg-accent/40 border border-primary/20 space-y-1.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-accent-foreground">
              Why this fits your request
            </span>
            <p className="text-sm text-foreground leading-relaxed italic">
              "{product.reason}"
            </p>
          </div>

          {/* Strengths & Honest Tradeoffs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Strengths */}
            <div className="p-4 rounded-2xl bg-card border border-border space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <Check className="h-4 w-4" />
                <span>Key Strengths</span>
              </h4>
              <ul className="space-y-2">
                {product.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-foreground/90">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Considerations */}
            <div className="p-4 rounded-2xl bg-card border border-border space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4" />
                <span>Tradeoffs to Consider</span>
              </h4>
              <ul className="space-y-2">
                {product.considerations.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <span className="text-amber-500 font-bold mt-0.5">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Comprehensive Specifications Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Technical Specifications
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {specs.display && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Display</span>
                  <span className="font-semibold text-foreground">{specs.display}</span>
                </div>
              )}
              {specs.processor && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Processor / Chip</span>
                  <span className="font-semibold text-foreground">{specs.processor}</span>
                </div>
              )}
              {specs.gpu && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Graphics</span>
                  <span className="font-semibold text-foreground">{specs.gpu}</span>
                </div>
              )}
              {specs.ram && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Memory (RAM)</span>
                  <span className="font-semibold text-foreground">{specs.ram}</span>
                </div>
              )}
              {specs.storage && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Storage</span>
                  <span className="font-semibold text-foreground">{specs.storage}</span>
                </div>
              )}
              {specs.battery && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Battery Life</span>
                  <span className="font-semibold text-foreground">{specs.battery}</span>
                </div>
              )}
              {specs.camera && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Camera System</span>
                  <span className="font-semibold text-foreground">{specs.camera}</span>
                </div>
              )}
              {specs.anc && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Noise Cancellation</span>
                  <span className="font-semibold text-foreground">{specs.anc}</span>
                </div>
              )}
              {specs.weight && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Weight</span>
                  <span className="font-semibold text-foreground">{specs.weight}</span>
                </div>
              )}
              {specs.connectivity && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Connectivity & Ports</span>
                  <span className="font-semibold text-foreground">{specs.connectivity}</span>
                </div>
              )}
              {specs.waterproof && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Water Resistance</span>
                  <span className="font-semibold text-foreground">{specs.waterproof}</span>
                </div>
              )}
              {specs.flightTime && (
                <div className="p-3 rounded-xl bg-secondary/60 border border-border/70">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground block">Flight Endurance</span>
                  <span className="font-semibold text-foreground">{specs.flightTime}</span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div className="p-4 rounded-2xl bg-secondary/40 border border-border/60 text-xs text-muted-foreground leading-relaxed">
              <span className="font-bold text-foreground block mb-1">Product Overview:</span>
              {product.description}
            </div>
          )}

          {/* Price Transparency Notice */}
          <div className="pt-2 text-center text-[11px] text-muted-foreground">
            <span>{product.priceSnapshotNote || "Verified catalog price snapshot. Prices may vary by merchant."}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
