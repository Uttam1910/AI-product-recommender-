import { GoogleGenerativeAI } from "@google/generative-ai"
import { z } from "zod"
import { products, getProductById, searchProductsFallback } from "./products"
import { RecommendedProduct, RecommendationResponse, InterpretedQuery, CommercialEditorialBadge, InterpretedCriteriaItem } from "./types"

const queryCache = new Map<string, { response: RecommendationResponse; expiresAt: number }>()
const CACHE_TTL_MS = 15 * 60 * 1000 // 15 minutes

const aiOutputSchema = z.object({
  interpretedQuery: z
    .object({
      detectedCategory: z.string().optional(),
      detectedBudget: z.number().nullable().optional(),
      detectedPriorities: z.array(z.string()).optional(),
      inferredPreferences: z.array(z.string()).optional(),
      summaryText: z.string().optional(),
    })
    .optional(),
  recommendations: z.array(
    z.object({
      productId: z.number(),
      matchScore: z.number().min(50).max(100),
      reason: z.string(),
      strengths: z.array(z.string()).optional(),
      considerations: z.array(z.string()).optional(),
      bestForBadge: z.string().optional(),
      editorialBadge: z.enum(["Best Overall", "Best Value", "Best Performance", "Best for Portability", "Best Budget Fit"]).optional(),
    })
  ),
})

function getCatalogSummary() {
  return products.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    price: p.price,
    rating: p.rating,
    specs: p.specs,
    bestFor: p.bestFor,
    tags: p.tags,
  }))
}

export async function generateRecommendations(
  query: string,
  refinement?: string,
  previousQuery?: string
): Promise<RecommendationResponse> {
  const cacheKey = `${query.trim().toLowerCase()}_${(refinement || "").trim().toLowerCase()}_${(previousQuery || "").trim().toLowerCase()}`
  const cached = queryCache.get(cacheKey)
  if (cached && cached.expiresAt > Date.now()) {
    return cached.response
  }

  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY

  if (!apiKey || apiKey.trim() === "" || apiKey === "your_api_key_here") {
    console.warn("⚠️ No valid Gemini API key found. Using heuristic catalog fallback.")
    const fallbackResults = searchProductsFallback(refinement ? `${query} ${refinement}` : query)
    const interpreted = deriveInterpretedQuery(query, refinement)
    const fallbackResponse: RecommendationResponse = {
      recommendations: fallbackResults,
      query,
      interpretedQuery: interpreted,
      fallbackUsed: true,
      timestamp: new Date().toISOString(),
    }
    queryCache.set(cacheKey, { response: fallbackResponse, expiresAt: Date.now() + CACHE_TTL_MS })
    return fallbackResponse
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      generationConfig: {
        temperature: 0.2,
        topP: 0.8,
        maxOutputTokens: 1024,
      },
    })

    const catalogManifest = JSON.stringify(getCatalogSummary(), null, 2)

    const effectiveQuery = refinement
      ? `Original query: "${previousQuery || query}". User refinement: "${refinement}". Effective intent: "${query} + ${refinement}"`
      : `User query: "${query}"`

    const prompt = `You are SmartFinder, an intelligent product discovery platform.
Analyze the user's natural language request and select the BEST matching products STRICTLY from the verified catalog below.

CRITICAL INSTRUCTIONS:
1. Recommend ONLY product IDs available in the CATALOG.
2. Select between 2 and 6 product IDs.
3. Classify recommendations into commercial badges: "Best Overall", "Best Value", "Best Performance", "Best for Portability", or "Best Budget Fit".
4. For each product:
   - "productId": exact integer ID from catalog.
   - "matchScore": integer (70-99).
   - "editorialBadge": One of ["Best Overall", "Best Value", "Best Performance", "Best for Portability", "Best Budget Fit"].
   - "reason": 1-2 concise, clear sentences explaining why this specific hardware fits the user's intent.
   - "strengths": 2-3 specific bullet points.
   - "considerations": 1-2 honest potential limitations.
   - "bestForBadge": 3-6 word tagline.
5. "interpretedQuery":
   - "detectedCategory": e.g. "Laptop", "Headphones", "Smartphone", etc.
   - "detectedBudget": integer USD max budget or null.
   - "detectedPriorities": explicit requirements stated by user.
   - "inferredPreferences": subtle preferences inferred from use case (e.g. "Long battery for travel").
   - "summaryText": short intent summary.

CATALOG:
${catalogManifest}

USER REQUEST:
${effectiveQuery}

OUTPUT RAW JSON ONLY (no markdown, no backticks):
{
  "interpretedQuery": {
    "detectedCategory": "Laptop",
    "detectedBudget": 2000,
    "detectedPriorities": ["Gaming", "Dedicated GPU"],
    "inferredPreferences": ["High refresh rate", "Adequate cooling"],
    "summaryText": "Gaming laptops with dedicated GPU under $2000"
  },
  "recommendations": [
    {
      "productId": 6,
      "matchScore": 96,
      "editorialBadge": "Best Overall",
      "reason": "Top pick combining an Intel Core i9 and RTX 4070 GPU in a premium aluminum chassis right at your $1999 budget.",
      "strengths": ["3.5K OLED touch display", "Discrete RTX 4070 GPU"],
      "considerations": ["Audible fans under heavy gaming load"],
      "bestForBadge": "Best Windows laptop for creators & gaming"
    }
  ]
}`

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)

    const result = await model.generateContent(prompt)
    clearTimeout(timeoutId)

    let rawText = result.response.text().trim()
    rawText = rawText.replace(/^```json\s*/i, "").replace(/\s*```$/i, "").trim()

    let parsedJson: unknown
    try {
      parsedJson = JSON.parse(rawText)
    } catch (parseError) {
      console.error("Failed to parse Gemini output as JSON:", rawText, parseError)
      throw new Error("Invalid JSON format from AI model")
    }

    const validated = aiOutputSchema.parse(parsedJson)
    const detectedBudget = validated.interpretedQuery?.detectedBudget

    const resolvedRecommendations: RecommendedProduct[] = []
    for (let i = 0; i < validated.recommendations.length; i++) {
      const item = validated.recommendations[i]
      const product = getProductById(item.productId)
      if (product) {
        let budgetStatus: "within-budget" | "above-budget" | "budget-flexible" = "budget-flexible"
        let budgetDifference = 0
        if (detectedBudget) {
          if (product.price <= detectedBudget) {
            budgetStatus = "within-budget"
          } else {
            budgetStatus = "above-budget"
            budgetDifference = product.price - detectedBudget
          }
        }

        let decisionScoreLabel: "Top Choice" | "Strong Fit" | "Good Alternative" = "Good Alternative"
        if (item.matchScore >= 92) decisionScoreLabel = "Top Choice"
        else if (item.matchScore >= 82) decisionScoreLabel = "Strong Fit"

        const fallbackEditorialBadge: CommercialEditorialBadge = i === 0 ? "Best Overall" : product.price < 600 ? "Best Value" : "Best Performance"

        resolvedRecommendations.push({
          ...product,
          matchScore: item.matchScore,
          editorialBadge: item.editorialBadge || fallbackEditorialBadge,
          decisionScoreLabel,
          reason: item.reason,
          strengths: item.strengths || product.highlights.slice(0, 3),
          considerations: item.considerations || product.considerations.slice(0, 2),
          bestForBadge: item.bestForBadge || product.bestFor,
          budgetStatus,
          budgetDifference,
        })
      }
    }

    if (resolvedRecommendations.length === 0) {
      console.warn("Gemini returned no matching catalog IDs. Falling back to heuristic.")
      const fallback = searchProductsFallback(query)
      const interpreted = validated.interpretedQuery
        ? buildCriteriaItems(validated.interpretedQuery)
        : deriveInterpretedQuery(query, refinement)

      const res: RecommendationResponse = {
        recommendations: fallback,
        query,
        interpretedQuery: interpreted,
        fallbackUsed: true,
        timestamp: new Date().toISOString(),
      }
      queryCache.set(cacheKey, { response: res, expiresAt: Date.now() + CACHE_TTL_MS })
      return res
    }

    const interpreted = validated.interpretedQuery
      ? buildCriteriaItems(validated.interpretedQuery)
      : deriveInterpretedQuery(query, refinement)

    const responseData: RecommendationResponse = {
      recommendations: resolvedRecommendations,
      query,
      interpretedQuery: interpreted,
      fallbackUsed: false,
      timestamp: new Date().toISOString(),
    }

    queryCache.set(cacheKey, { response: responseData, expiresAt: Date.now() + CACHE_TTL_MS })
    return responseData
  } catch (error: any) {
    console.error("Gemini recommendation error:", error?.message || error)

    const fallbackResults = searchProductsFallback(refinement ? `${query} ${refinement}` : query)
    const interpreted = deriveInterpretedQuery(query, refinement)
    const fallbackResponse: RecommendationResponse = {
      recommendations: fallbackResults,
      query,
      interpretedQuery: interpreted,
      fallbackUsed: true,
      timestamp: new Date().toISOString(),
    }

    queryCache.set(cacheKey, { response: fallbackResponse, expiresAt: Date.now() + 2 * 60 * 1000 })
    return fallbackResponse
  }
}

function buildCriteriaItems(raw: {
  detectedCategory?: string
  detectedBudget?: number | null
  detectedPriorities?: string[]
  inferredPreferences?: string[]
  summaryText?: string
}): InterpretedQuery {
  const criteriaItems: InterpretedCriteriaItem[] = []

  if (raw.detectedCategory) {
    criteriaItems.push({
      id: "cat",
      label: `Category: ${raw.detectedCategory}`,
      type: "category",
      value: raw.detectedCategory,
    })
  }

  if (raw.detectedBudget) {
    criteriaItems.push({
      id: "budget",
      label: `Budget: ≤ $${raw.detectedBudget.toLocaleString()}`,
      type: "budget",
      value: raw.detectedBudget,
    })
  }

  if (raw.detectedPriorities) {
    raw.detectedPriorities.forEach((p, idx) => {
      criteriaItems.push({
        id: `priority-${idx}`,
        label: p,
        type: "priority",
        value: p,
      })
    })
  }

  if (raw.inferredPreferences) {
    raw.inferredPreferences.forEach((pref, idx) => {
      criteriaItems.push({
        id: `inferred-${idx}`,
        label: `Inferred: ${pref}`,
        type: "inferred",
        value: pref,
      })
    })
  }

  return {
    ...raw,
    criteriaItems,
  }
}

function deriveInterpretedQuery(query: string, refinement?: string): InterpretedQuery {
  const fullText = `${query} ${refinement || ""}`.toLowerCase()

  let detectedCategory: string | undefined
  if (fullText.includes("laptop") || fullText.includes("macbook")) detectedCategory = "Laptop"
  else if (fullText.includes("phone") || fullText.includes("iphone") || fullText.includes("pixel")) detectedCategory = "Smartphone"
  else if (fullText.includes("headphone") || fullText.includes("earbud") || fullText.includes("audio")) detectedCategory = "Headphones"
  else if (fullText.includes("tablet") || fullText.includes("ipad") || fullText.includes("surface")) detectedCategory = "Tablet"
  else if (fullText.includes("watch") || fullText.includes("fitness")) detectedCategory = "Smartwatch"
  else if (fullText.includes("camera") || fullText.includes("gopro")) detectedCategory = "Camera"
  else if (fullText.includes("drone") || fullText.includes("dji")) detectedCategory = "Drone"
  else if (fullText.includes("gaming") || fullText.includes("ps5") || fullText.includes("switch")) detectedCategory = "Gaming"

  const budgetMatch =
    fullText.match(/(?:under|below|less than|budget of|max|\$)\s*(\d+)/i) ||
    fullText.match(/(\d+)\s*(?:dollars|\$|usd)/i)
  const detectedBudget = budgetMatch ? parseInt(budgetMatch[1], 10) : null

  const detectedPriorities: string[] = []
  const inferredPreferences: string[] = []

  if (fullText.includes("game") || fullText.includes("gaming") || fullText.includes("gpu")) {
    detectedPriorities.push("Gaming Performance")
    inferredPreferences.push("Dedicated GPU")
  }
  if (fullText.includes("battery") || fullText.includes("long flight")) {
    detectedPriorities.push("Long Battery Life")
  }
  if (fullText.includes("noise") || fullText.includes("anc") || fullText.includes("travel")) {
    detectedPriorities.push("Active Noise Cancellation")
    inferredPreferences.push("Comfortable over-ear fit")
  }
  if (fullText.includes("camera") || fullText.includes("photo") || fullText.includes("video")) {
    detectedPriorities.push("Camera Quality")
  }
  if (fullText.includes("code") || fullText.includes("coding") || fullText.includes("programming") || fullText.includes("ml")) {
    detectedPriorities.push("Programming Workflows")
    inferredPreferences.push("16GB+ RAM & Fast Multithreading")
  }
  if (fullText.includes("note") || fullText.includes("student") || fullText.includes("university")) {
    detectedPriorities.push("Note-Taking & Study")
    inferredPreferences.push("Stylus Support")
  }
  if (fullText.includes("light") || fullText.includes("portable") || fullText.includes("thin")) {
    detectedPriorities.push("Portability")
  }

  const raw = {
    detectedCategory,
    detectedBudget,
    detectedPriorities: detectedPriorities.length > 0 ? detectedPriorities : ["Quality & Fit"],
    inferredPreferences: inferredPreferences.length > 0 ? inferredPreferences : undefined,
    summaryText: `Products tailored for ${detectedPriorities.join(", ") || query}`,
  }

  return buildCriteriaItems(raw)
}
