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
  anc?: string
  comfort?: string
  codecs?: string
  sensor?: string
  video?: string
  stabilization?: string
  waterproof?: string
  flightTime?: string
  features?: string[]
}

export type CommercialEditorialBadge =
  | "Best Overall"
  | "Best Value"
  | "Best Performance"
  | "Best for Portability"
  | "Best Budget Fit"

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
  
  // Future-ready Commercial / Merchant metadata
  merchantName?: string
  productUrl?: string
  affiliateUrl?: string
  availability?: "In Stock" | "Pre-order" | "Limited Stock" | string
  dealBadge?: string
  priceSnapshotNote?: string
}

export interface RecommendedProduct extends Product {
  matchScore: number
  reason: string
  strengths?: string[]
  bestForBadge?: string
  editorialBadge?: CommercialEditorialBadge
  decisionScoreLabel?: "Top Choice" | "Strong Fit" | "Good Alternative"
  budgetStatus?: "within-budget" | "above-budget" | "budget-flexible"
  budgetDifference?: number
}

export interface InterpretedCriteriaItem {
  id: string
  label: string
  type: "category" | "budget" | "priority" | "inferred"
  value: string | number
}

export interface InterpretedQuery {
  detectedCategory?: string
  detectedBudget?: number | null
  detectedPriorities?: string[]
  inferredPreferences?: string[]
  criteriaItems?: InterpretedCriteriaItem[]
  summaryText?: string
}

export interface RecommendationResponse {
  recommendations: RecommendedProduct[]
  query: string
  interpretedQuery?: InterpretedQuery
  fallbackUsed?: boolean
  timestamp: string
}

export type SortOption =
  | "best-match"
  | "editorial"
  | "price-asc"
  | "price-desc"
  | "rating-desc"

export interface FilterState {
  category: string
  minPrice: number
  maxPrice: number
  minRating: number
  minMatchScore: number
}

export interface HeadToHeadComparison {
  title: string
  verdict: string
  productAAdvantage: string[]
  productBAdvantage: string[]
}
