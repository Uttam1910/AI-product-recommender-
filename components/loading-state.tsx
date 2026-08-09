"use client"

import React, { useState, useEffect } from "react"
import { Sparkles, Brain, Cpu, CheckCircle2 } from "lucide-react"

const LOADING_STEPS = [
  { icon: Brain, label: "Understanding your intent and preferences..." },
  { icon: Cpu, label: "Analyzing verified catalog specifications..." },
  { icon: Sparkles, label: "Calculating match scores & requirements..." },
  { icon: CheckCircle2, label: "Curating your personalized recommendations..." },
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
      {/* Animated glow container */}
      <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-violet-600/20 blur-xl animate-pulse" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-tr from-violet-600 to-indigo-600 shadow-xl shadow-violet-600/30">
          <IconComponent className="h-10 w-10 text-white animate-bounce transition-all duration-300" />
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-2">Finding Your Matches</h3>
      <p className="text-sm font-medium text-violet-300 min-h-[1.5rem] transition-all duration-300 flex items-center justify-center gap-2">
        <span className="h-2 w-2 rounded-full bg-violet-400 animate-ping" />
        {currentStep.label}
      </p>

      {/* Step Indicators */}
      <div className="mt-8 flex justify-center gap-2">
        {LOADING_STEPS.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === currentStepIndex ? "w-8 bg-violet-500" : i < currentStepIndex ? "w-3 bg-violet-800" : "w-3 bg-slate-800"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
