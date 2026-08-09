"use client"

import React from "react"
import Image from "next/image"
import {
  X,
  Star,
  Sparkles,
  Check,
  AlertCircle,
  Scale,
  Bookmark,
  Cpu,
  Monitor,
  HardDrive,
  Battery,
  Camera,
  Weight,
  Layers,
  Wifi,
} from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { RecommendedProduct } from "@/lib/types"

interface ProductDetailsModalProps {
  product: RecommendedProduct | null
  isOpen: boolean
  onClose: () => void
  onToggleCompare: (product: RecommendedProduct) => void
  isComparing: boolean
  onToggleSave: (product: RecommendedProduct) => void
  isSaved: boolean
}

export function ProductDetailsModal({
  product,
  isOpen,
  onClose,
  onToggleCompare,
  isComparing,
  onToggleSave,
  isSaved,
}: ProductDetailsModalProps) {
  if (!product) return null

  const matchScore = product.matchScore || 88
  const detailedSpecs = product.detailedSpecs || {}

  const specRows = [
    { label: "Display", value: detailedSpecs.display, icon: Monitor },
    { label: "Processor", value: detailedSpecs.processor, icon: Cpu },
    { label: "Graphics", value: detailedSpecs.gpu, icon: Layers },
    { label: "RAM & Memory", value: detailedSpecs.ram, icon: HardDrive },
    { label: "Storage", value: detailedSpecs.storage, icon: HardDrive },
    { label: "Battery", value: detailedSpecs.battery, icon: Battery },
    { label: "Camera / Optics", value: detailedSpecs.camera, icon: Camera },
    { label: "Weight", value: detailedSpecs.weight, icon: Weight },
    { label: "Connectivity", value: detailedSpecs.connectivity, icon: Wifi },
    { label: "Operating System", value: detailedSpecs.os, icon: Layers },
  ].filter((s) => Boolean(s.value))

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-3xl w-full max-h-[90vh] overflow-y-auto bg-slate-950 border border-slate-800 text-white p-0 rounded-2xl shadow-2xl"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{product.name} Details</DialogTitle>
        </DialogHeader>

        {/* Top Header / Media Banner */}
        <div className="relative h-60 sm:h-72 w-full bg-slate-900 overflow-hidden">
          <Image
            src={product.image || "/placeholder.jpg"}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/50 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 backdrop-blur-md transition-colors z-10"
            aria-label="Close dialog"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Category & Best For Badge */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 max-w-[80%]">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-900/90 text-slate-200 border border-slate-700 backdrop-blur-md">
              {product.category}
            </span>
            {product.bestFor && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-violet-600/90 text-white border border-violet-500/40 backdrop-blur-md truncate max-w-[240px]">
                {product.bestFor}
              </span>
            )}
          </div>

          {/* Floating Price & Title at Bottom of Banner */}
          <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                {product.name}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center text-amber-400">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold ml-1 text-slate-200">{product.rating.toFixed(1)}</span>
                </div>
                <span className="text-slate-500 text-xs">•</span>
                <span className="text-xs text-slate-400">
                  {product.reviewCount?.toLocaleString() || "1,200"} reviews
                </span>
              </div>
            </div>

            <div className="flex items-center sm:flex-col sm:items-end justify-between sm:justify-start gap-2">
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold shadow-md backdrop-blur-md">
                <Sparkles className="h-3 w-3" />
                <span>{matchScore}% Match</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white">
                ${product.price.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-5">
          {/* Recommendation Reasoning */}
          <div className="rounded-xl bg-violet-950/30 border border-violet-800/40 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1 text-[11px] font-bold text-violet-400 uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Why SmartFinder Recommends This</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
              "{product.reason || product.description || 'Recommended for your specific search criteria.'}"
            </p>
          </div>

          {/* Strengths & Considerations Grid */}
          <div className="grid sm:grid-cols-2 gap-3.5">
            {/* Strengths */}
            <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3.5 space-y-2.5">
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span>Key Strengths</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {(product.strengths || product.highlights || []).map((strength, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold mt-0.5">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Considerations */}
            <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3.5 space-y-2.5">
              <div className="flex items-center gap-1 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <AlertCircle className="h-3.5 w-3.5 text-amber-400" />
                <span>Things to Consider</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-400">
                {(product.considerations || ["Premium tier pricing"]).map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Technical Specifications
            </h4>

            {specRows.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-2 text-xs">
                {specRows.map((spec, i) => {
                  const Icon = spec.icon
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-900/40 border border-slate-800/80"
                    >
                      <Icon className="h-4 w-4 text-violet-400 shrink-0" />
                      <div>
                        <div className="text-[10px] text-slate-400 font-medium">{spec.label}</div>
                        <div className="text-slate-200 font-semibold">{spec.value}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-300 bg-slate-900/40 p-3 rounded-lg border border-slate-800">
                {product.specs}
              </p>
            )}
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-800 gap-2">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onToggleSave(product)}
                className={`h-9 text-xs gap-1.5 rounded-xl border ${
                  isSaved
                    ? "bg-indigo-950/60 border-indigo-500 text-indigo-200"
                    : "bg-slate-900 border-slate-700 text-slate-300 hover:text-white"
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isSaved ? "fill-indigo-400 text-indigo-400" : ""}`} />
                <span>{isSaved ? "Saved" : "Save"}</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onToggleCompare(product)}
                className={`h-9 text-xs gap-1.5 rounded-xl border ${
                  isComparing
                    ? "bg-violet-950/60 border-violet-500 text-violet-200"
                    : "bg-slate-900 border-slate-700 text-slate-300 hover:text-white"
                }`}
              >
                <Scale className="h-3.5 w-3.5" />
                <span>{isComparing ? "In Comparison" : "Compare"}</span>
              </Button>
            </div>

            <Button
              onClick={onClose}
              className="h-9 text-xs bg-slate-800 hover:bg-slate-700 text-white rounded-xl px-4"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
