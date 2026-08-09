"use client"

import React from "react"
import { Sparkles, Bookmark, Scale, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "./theme-toggle"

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
    <header className="border-b border-border bg-background/85 backdrop-blur-xl sticky top-0 z-40 transition-colors">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          onClick={onResetToDiscover}
          className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl cursor-pointer"
          aria-label="SmartFinder Home"
        >
          <div className="rounded-xl bg-primary p-2 text-primary-foreground shadow-xs group-hover:scale-105 transition-transform">
            <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-foreground group-hover:text-primary transition-colors">
                SmartFinder
              </span>
              <span className="hidden md:inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent text-accent-foreground border border-primary/20">
                Discovery Intelligence
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground hidden sm:block">
              Find what fits.
            </p>
          </div>
        </button>

        {/* Navigation Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={onResetToDiscover}
            className="text-muted-foreground hover:text-foreground hover:bg-secondary hidden md:inline-flex text-xs font-semibold gap-1.5"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Discover</span>
          </Button>

          {/* Compare Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenCompare}
            disabled={compareCount === 0}
            className={`gap-1.5 border-border text-xs transition-all ${
              compareCount > 0
                ? "bg-accent/80 border-primary/40 text-accent-foreground font-bold hover:bg-accent"
                : "bg-card text-muted-foreground opacity-60"
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Compare</span>
            {compareCount > 0 && (
              <span className="ml-1 inline-flex items-center justify-center h-4 min-w-4 px-1 text-[10px] font-extrabold bg-primary text-primary-foreground rounded-full">
                {compareCount}
              </span>
            )}
          </Button>

          {/* Saved Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenSaved}
            className={`gap-1.5 border-border text-xs transition-all ${
              savedCount > 0
                ? "bg-accent/80 border-primary/40 text-accent-foreground font-bold hover:bg-accent"
                : "bg-card text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Saved</span>
            {savedCount > 0 && (
              <span className="ml-1 inline-flex items-center justify-center h-4 min-w-4 px-1 text-[10px] font-extrabold bg-primary text-primary-foreground rounded-full">
                {savedCount}
              </span>
            )}
          </Button>

          {/* Theme Selector */}
          <div className="pl-1 border-l border-border">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
