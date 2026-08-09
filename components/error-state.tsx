"use client"

import React from "react"
import { AlertTriangle, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ErrorStateProps {
  message?: string
  onRetry: () => void
}

export function ErrorState({
  message = "An unexpected error occurred while fetching recommendations.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-8 text-center max-w-xl mx-auto space-y-4">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
        <AlertTriangle className="h-6 w-6" />
      </div>

      <div className="space-y-1">
        <h3 className="text-base font-bold text-foreground">Discovery Error</h3>
        <p className="text-xs text-muted-foreground">{message}</p>
      </div>

      <Button
        onClick={onRetry}
        variant="outline"
        size="sm"
        className="rounded-xl border-border text-foreground hover:bg-secondary text-xs gap-1.5 cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span>Try Again</span>
      </Button>
    </div>
  )
}
