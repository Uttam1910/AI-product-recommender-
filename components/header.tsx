"use client"

import React from "react"
import { Sparkles, Bookmark, Scale, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  savedCount: number
  compareCount: number
  onOpenSaved: () => void
  onOpenCompare: () => void
  onResetToDiscover: () => void
}

export function Header({
  savedCount,
  compareCount,
  onOpenSaved,
  onOpenCompare,
  onResetToDiscover,
}: HeaderProps) {
  return (
    <header className="border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl sticky top-0 z-40 transition-colors">
      <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          onClick={onResetToDiscover}
          className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-xl"
          aria-label="SmartFinder Home"
        >
          <div className="rounded-xl bg-linear-to-br from-violet-500 to-indigo-600 p-2.5 shadow-md shadow-violet-500/25 group-hover:scale-105 transition-transform">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-violet-200 transition-colors">
                SmartFinder
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/30">
                <Zap className="h-2.5 w-2.5 text-violet-400" />
                AI-Powered
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Intelligent Product Discovery powered by Gemini
            </p>
          </div>
        </button>

        {/* Navigation Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onResetToDiscover}
            className="text-slate-300 hover:text-white hover:bg-slate-800/60 hidden md:inline-flex"
          >
            Discover
          </Button>

          {/* Compare Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenCompare}
            disabled={compareCount === 0}
            className={`gap-1.5 border-slate-700/80 transition-all ${
              compareCount > 0
                ? "bg-violet-950/40 border-violet-500/40 text-violet-200 hover:bg-violet-900/50 hover:text-white"
                : "bg-slate-900/40 text-slate-500 border-slate-800"
            }`}
          >
            <Scale className="h-4 w-4" />
            <span className="hidden sm:inline">Compare</span>
            {compareCount > 0 && (
              <span className="ml-1 inline-flex items-center justify-center h-5 min-w-5 px-1.5 text-xs font-bold bg-violet-600 text-white rounded-full">
                {compareCount}
              </span>
            )}
          </Button>

          {/* Saved / Favorites Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenSaved}
            className={`gap-1.5 border-slate-700/80 transition-all ${
              savedCount > 0
                ? "bg-indigo-950/40 border-indigo-500/40 text-indigo-200 hover:bg-indigo-900/50 hover:text-white"
                : "bg-slate-900/40 text-slate-400 hover:text-white hover:bg-slate-800/60"
            }`}
          >
            <Bookmark className="h-4 w-4" />
            <span className="hidden sm:inline">Saved</span>
            {savedCount > 0 && (
              <span className="ml-1 inline-flex items-center justify-center h-5 min-w-5 px-1.5 text-xs font-bold bg-indigo-600 text-white rounded-full">
                {savedCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}
