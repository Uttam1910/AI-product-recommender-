"use client"

import React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Loader2, Sparkles, TrendingUp, Search, Star, ShoppingCart } from "lucide-react"
import Image from "next/image"

interface Product {
  id: number
  name: string
  category: string
  price: number
  image: string
  rating: number
  specs: string
}

interface RecommendedProduct extends Product {
  reason?: string
  matchScore?: number
}

function useDebounce<T extends (...args: unknown[]) => unknown>(callback: T, delay: number) {
  const timeoutRef = React.useRef<NodeJS.Timeout>()

  return React.useCallback(
    (...args: unknown[]) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = setTimeout(() => {
        callback(...args)
      }, delay)
    },
    [callback, delay],
  ) as T
}

export default function Home() {
  const [query, setQuery] = useState("")
  const [recommendations, setRecommendations] = useState<RecommendedProduct[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [retryAfter, setRetryAfter] = useState<number | null>(null)

  const handleRecommend = useCallback(async () => {
    if (!query.trim()) {
      setError("Please enter what you're looking for")
      return
    }

    if (retryAfter) {
      setError(`Please wait ${retryAfter} seconds before trying again`)
      return
    }

    setLoading(true)
    setError("")
    setRecommendations([])

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      })

      if (!response.ok) {
        const errorData = await response.json()

        if (response.status === 429) {
          setError(errorData.error || "Rate limited. Please wait before trying again.")
          setRetryAfter(10)
          const countdown = setInterval(() => {
            setRetryAfter((prev) => {
              if (prev === null || prev <= 1) {
                clearInterval(countdown)
                return null
              }
              return prev - 1
            })
          }, 1000)
          return
        }

        throw new Error(errorData.error || "Failed to get recommendations")
      }

      const data = await response.json()
      setRecommendations(data.recommendations || [])
      setRetryAfter(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }, [query, retryAfter])

  const debouncedRecommend = useDebounce(handleRecommend, 500)

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading && !retryAfter) {
      handleRecommend()
    }
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-linear-to-br from-violet-500 to-violet-600 p-2.5 shadow-lg shadow-violet-500/20">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white">SmartFinder</h1>
              <p className="mt-0.5 text-sm text-slate-400">AI-powered product discovery powered by Google Gemini</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Search Section */}
        <div className="mb-16 space-y-6">
          <div className="space-y-3">
            <label htmlFor="search" className="block text-sm font-semibold text-slate-200">
              What are you looking for?
            </label>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <Input
                  id="search"
                  type="text"
                  placeholder="e.g., 'gaming laptop under $1500', 'wireless earbuds with noise cancellation', 'budget phone'"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={loading || retryAfter !== null}
                  className="pl-12 h-12 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-violet-500 focus:ring-violet-500/20"
                />
              </div>
              <Button
                onClick={handleRecommend}
                disabled={loading || retryAfter !== null}
                className="gap-2 px-8 h-12 font-semibold bg-gradient-to-r from-violet-500 to-violet-600 hover:from-violet-600 hover:to-violet-700 text-white shadow-lg shadow-violet-500/20"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span className="hidden sm:inline">Searching</span>
                  </>
                ) : retryAfter ? (
                  <>
                    <span className="hidden sm:inline">Wait {retryAfter}s</span>
                    <span className="sm:hidden">{retryAfter}s</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    <span className="hidden sm:inline">Find</span>
                  </>
                )}
              </Button>
            </div>
          </div>
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300 backdrop-blur-sm">
              <p className="font-medium">Error</p>
              <p className="mt-1">{error}</p>
            </div>
          )}
        </div>

        {/* Results Section */}
        {recommendations.length > 0 && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-violet-400" />
                <h2 className="text-2xl font-bold text-white">Recommended for you</h2>
              </div>
              <span className="ml-auto text-sm font-medium text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full">
                {recommendations.length} results
              </span>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recommendations.map((product, index) => (
                <Card
                  key={product.id}
                  className="group flex flex-col gap-4 p-0 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/10 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 bg-slate-800/50 border-slate-700/50 hover:border-violet-500/50 backdrop-blur-sm"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Product Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                    {product.matchScore && (
                      <div className="absolute top-3 right-3 bg-violet-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {product.matchScore}% match
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-col gap-4 p-5">
                    <div className="flex-1">
                      <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-2">
                        {product.category}
                      </p>
                      <h3 className="font-bold text-white line-clamp-2 text-lg">{product.name}</h3>
                      <p className="text-xs text-slate-400 mt-2">{product.specs}</p>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-slate-600"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-slate-400 ml-1">({product.rating})</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-2 pt-2 border-t border-slate-700/50">
                      <span className="text-3xl font-bold text-violet-400">${product.price}</span>
                      <span className="text-xs text-slate-500">USD</span>
                    </div>

                    {/* Reason */}
                    {product.reason && (
                      <p className="text-xs text-slate-300 leading-relaxed italic bg-slate-900/50 p-3 rounded-lg border-l-2 border-violet-500/50">
                        "{product.reason}"
                      </p>
                    )}

                    {/* CTA Button */}
                    <Button className="w-full gap-2 bg-violet-500 hover:bg-violet-600 text-white font-semibold mt-2">
                      <ShoppingCart className="h-4 w-4" />
                      View Details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && recommendations.length === 0 && query && (
          <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-12 text-center backdrop-blur-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-700/50">
              <Search className="h-8 w-8 text-slate-400" />
            </div>
            <p className="text-slate-300 font-medium">No products found</p>
            <p className="text-slate-400 text-sm mt-2">Try a different search query or be more specific</p>
          </div>
        )}

        {!loading && recommendations.length === 0 && !query && (
          <div className="rounded-xl border border-dashed border-slate-700/50 bg-gradient-to-br from-slate-800/30 to-slate-900/30 p-16 text-center backdrop-blur-sm">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/20 to-violet-600/20">
              <Sparkles className="h-10 w-10 text-violet-400" />
            </div>
            <h3 className="text-2xl font-bold text-white">Start discovering products</h3>
            <p className="mt-3 text-slate-400 max-w-md mx-auto">
              Enter what you're looking for and let our AI-powered engine find the perfect matches tailored to your
              needs
            </p>
            <div className="mt-6 flex flex-wrap gap-2 justify-center">
              {["Gaming laptop", "Budget phone", "Wireless headphones", "Tablet"].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setQuery(suggestion)}
                  className="px-4 py-2 text-sm bg-slate-700/50 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
