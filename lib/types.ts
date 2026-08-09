export interface DetailedSpecs {
  display?: string
  processor?: string
  gpu?: string
  ram?: string
  storage?: string
  battery?: string
  camera?: string
  weight?: string
  connectivity?: string
  os?: string
  features?: string[]
}

export interface Product {
  id: number
  name: string
  category: "Smartphone" | "Laptop" | "Headphones" | "Tablet" | "Smartwatch" | "Camera" | "Drone" | "Gaming" | string
  price: number
  image: string
  rating: number
  reviewCount: number
  specs: string
  detailedSpecs?: DetailedSpecs
  description?: string
  highlights: string[]
  considerations: string[]
  bestFor: string
  tags: string[]
}

export interface RecommendedProduct extends Product {
  matchScore: number
  reason: string
  strengths?: string[]
  bestForBadge?: string
}

export interface InterpretedQuery {
  detectedCategory?: string
  detectedBudget?: number | null
  detectedPriorities?: string[]
  summaryText?: string
}

export interface RecommendationResponse {
  recommendations: RecommendedProduct[]
  query: string
  interpretedQuery?: InterpretedQuery
  fallbackUsed?: boolean
  timestamp: string
}

export type SortOption = "best-match" | "price-asc" | "price-desc" | "rating-desc" | "match-score-desc"

export interface FilterState {
  category: string
  minPrice: number
  maxPrice: number
  minRating: number
  minMatchScore: number
}
