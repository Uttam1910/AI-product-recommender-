"use client"

import React, { useState, useEffect } from "react"
import { Sparkles, Brain, Cpu, CheckCircle2 } from "lucide-react"

const LOADING_STEPS = [
  { icon: Brain, label: "Understanding your intent and constraints..." },
  { icon: Cpu, label: "Evaluating verified hardware specifications..." },
  { icon: Sparkles, label: "Calculating match scores & priority fit..." },
  { icon: CheckCircle2, label: "Curating recommendations..." },
]

export function LoadingState() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => (prev + 1) % LOADING_STEPS.length)
    }, 1400)
    return () => clearInterval(interval)
  }, [])

  const currentStep = LOADING_STEPS[currentStepIndex]
  const IconComponent = currentStep.icon

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center animate-in fade-in duration-300">
      {/* Animated container */}
      <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 rounded-2xl bg-accent blur-xl animate-pulse" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
          <IconComponent className="h-8 w-8 animate-bounce transition-all duration-300" />
        </div>
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">
        Finding Your Matches
      </h3>
      <p className="text-xs sm:text-sm font-medium text-muted-foreground min-h-[1.5rem] transition-all duration-300 flex items-center justify-center gap-2">
        <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
        {currentStep.label}
      </p>

      {/* Step Indicators */}
      <div className="mt-6 flex justify-center gap-1.5">
        {LOADING_STEPS.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === currentStepIndex
                ? "w-8 bg-primary"
                : i < currentStepIndex
                ? "w-3 bg-primary/40"
                : "w-3 bg-secondary"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
