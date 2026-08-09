"use client"

import React from "react"
import { AlertTriangle, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ErrorStateProps {
  error: string
  onRetry: () => void
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div className="rounded-2xl border border-red-500/30 bg-red-950/20 p-8 text-center backdrop-blur-md max-w-xl mx-auto space-y-4">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/20 text-red-400">
        <AlertTriangle className="h-7 w-7" />
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-bold text-white">SmartFinder couldn't complete that search</h3>
        <p className="text-xs text-red-300/90 leading-relaxed max-w-md mx-auto">
          {error || "An unexpected error occurred while communicating with the AI service."}
        </p>
      </div>

      <div className="pt-2 flex justify-center gap-3">
        <Button
          onClick={onRetry}
          className="gap-2 bg-red-600 hover:bg-red-500 text-white font-semibold text-xs rounded-xl px-5"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Try Again</span>
        </Button>
      </div>
    </div>
  )
}
