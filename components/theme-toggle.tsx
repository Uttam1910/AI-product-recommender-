"use client"

import React, { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Sun, Moon, Laptop } from "lucide-react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex items-center rounded-lg bg-secondary/80 p-0.5 border border-border h-8 w-[92px] opacity-70" />
    )
  }

  return (
    <div
      role="radiogroup"
      aria-label="Theme selector"
      className="flex items-center rounded-lg bg-secondary/80 p-0.5 border border-border text-muted-foreground"
    >
      <button
        type="button"
        role="radio"
        aria-checked={theme === "light"}
        onClick={() => setTheme("light")}
        className={`p-1.5 rounded-md text-xs font-medium transition-all ${
          theme === "light"
            ? "bg-card text-foreground shadow-xs"
            : "hover:text-foreground"
        }`}
        title="Light Mode"
        aria-label="Light Mode"
      >
        <Sun className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={theme === "system"}
        onClick={() => setTheme("system")}
        className={`p-1.5 rounded-md text-xs font-medium transition-all ${
          theme === "system"
            ? "bg-card text-foreground shadow-xs"
            : "hover:text-foreground"
        }`}
        title="System Preference"
        aria-label="System Theme"
      >
        <Laptop className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={theme === "dark"}
        onClick={() => setTheme("dark")}
        className={`p-1.5 rounded-md text-xs font-medium transition-all ${
          theme === "dark"
            ? "bg-card text-foreground shadow-xs"
            : "hover:text-foreground"
        }`}
        title="Dark Mode"
        aria-label="Dark Mode"
      >
        <Moon className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
