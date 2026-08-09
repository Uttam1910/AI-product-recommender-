import { GoogleGenerativeAI } from "@google/generative-ai"
import { z } from "zod"
import { products, getProductById, searchProductsFallback } from "./products"
import { RecommendedProduct, RecommendationResponse, InterpretedQuery } from "./types"

// In-memory cache for API rate limit protection & instant response for repeat queries
const queryCache = new Map<string, { response: RecommendationResponse; expiresAt: number }>()
const CACHE_TTL_MS = 15 * 60 * 1000 // 15 minutes

const aiOutputSchema = z.object({
  interpretedQuery: z
    .object({
      detectedCategory: z.string().optional(),
      detectedBudget: z.number().nullable().optional(),
      detectedPriorities: z.array(z.string()).optional(),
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
    })
  ),
})

// Build a concise catalog manifest for the prompt to keep token usage low & grounded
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

  // If no API key configured, use intelligent catalog fallback ranking
  if (!apiKey || apiKey.trim() === "" || apiKey === "your_api_key_here") {
    console.warn("⚠️ No valid Gemini API key found. Using heuristic catalog fallback.")
    const fallbackResults = searchProductsFallback(refinement ? `${query} ${refinement}` : query)
    const fallbackResponse: RecommendationResponse = {
      recommendations: fallbackResults,
      query,
      interpretedQuery: deriveInterpretedQuery(query, refinement),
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

    const prompt = `You are SmartFinder, an expert AI shopping intelligence engine.
Your task is to analyze the user's natural language request and select the BEST matching products STRICTLY from the provided verified catalog.

CRITICAL CONSTRAINTS:
1. You MUST ONLY recommend products that exist in the CATALOG below. Do NOT invent new product IDs, names, or specifications.
2. Select between 2 and 6 of the most relevant product IDs.
3. For each recommended product:
   - "productId": Must be the exact integer ID from the catalog.
   - "matchScore": An integer between 70 and 99 reflecting how well it fulfills the user's budget, category, priorities, and constraints.
   - "reason": 1 to 3 concise sentences clearly explaining WHY this specific product matches the user's stated criteria (e.g. why the GPU/battery/price matches their goal). Avoid generic filler.
   - "strengths": 2-3 specific bullet points of why it excels for this user.
   - "considerations": 1-2 honest potential limitations/tradeoffs to consider.
   - "bestForBadge": A punchy 3-6 word tagline (e.g. "Best for competitive gaming", "Best battery for travel").
4. "interpretedQuery": Extract detectedCategory, detectedBudget (integer USD or null), detectedPriorities (array of key requirements), and summaryText (1 short sentence describing the user's core intent).

CATALOG:
${catalogManifest}

USER REQUEST:
${effectiveQuery}

OUTPUT FORMAT:
Respond with ONLY a single valid raw JSON object matching this schema (no markdown, no backticks, no wrapping text):
{
  "interpretedQuery": {
    "detectedCategory": "Laptop",
    "detectedBudget": 2000,
    "detectedPriorities": ["Gaming", "High Refresh Rate", "RTX Graphics"],
    "summaryText": "High-performance gaming laptops with dedicated graphics under $2000"
  },
  "recommendations": [
    {
      "productId": 8,
      "matchScore": 95,
      "reason": "Top recommendation featuring an RTX 4090 GPU and 240Hz OLED display that easily powers competitive esports titles with exceptional frame rates.",
      "strengths": ["Blazing 240Hz 0.2ms OLED panel", "RTX 4090 flagship graphics in sub-1.9kg body"],
      "considerations": ["Higher price investment"],
      "bestForBadge": "Best for competitive esports"
    }
  ]
}`

    // Set a 10s timeout on Gemini request
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)

    const result = await model.generateContent(prompt)
    clearTimeout(timeoutId)

    let rawText = result.response.text().trim()
    // Strip possible markdown code blocks if the model included them
    rawText = rawText.replace(/^```json\s*/i, "").replace(/\s*```$/i, "").trim()

    let parsedJson: unknown
    try {
      parsedJson = JSON.parse(rawText)
    } catch (parseError) {
      console.error("Failed to parse Gemini output as JSON:", rawText, parseError)
      throw new Error("Invalid JSON format from AI model")
    }

    const validated = aiOutputSchema.parse(parsedJson)

    // Resolve product IDs against verified catalog in lib/products.ts
    const resolvedRecommendations: RecommendedProduct[] = []
    for (const item of validated.recommendations) {
      const product = getProductById(item.productId)
      if (product) {
        resolvedRecommendations.push({
          ...product,
          matchScore: item.matchScore,
          reason: item.reason,
          strengths: item.strengths || product.highlights.slice(0, 3),
          considerations: item.considerations || product.considerations.slice(0, 2),
          bestForBadge: item.bestForBadge || product.bestFor,
        })
      }
    }

    // If Gemini returned 0 valid IDs from the catalog, fall back to heuristic
    if (resolvedRecommendations.length === 0) {
      console.warn("Gemini returned no matching catalog IDs. Falling back to heuristic.")
      const fallback = searchProductsFallback(query)
      const res: RecommendationResponse = {
        recommendations: fallback,
        query,
        interpretedQuery: validated.interpretedQuery || deriveInterpretedQuery(query, refinement),
        fallbackUsed: true,
        timestamp: new Date().toISOString(),
      }
      queryCache.set(cacheKey, { response: res, expiresAt: Date.now() + CACHE_TTL_MS })
      return res
    }

    const responseData: RecommendationResponse = {
      recommendations: resolvedRecommendations,
      query,
      interpretedQuery: validated.interpretedQuery || deriveInterpretedQuery(query, refinement),
      fallbackUsed: false,
      timestamp: new Date().toISOString(),
    }

    queryCache.set(cacheKey, { response: responseData, expiresAt: Date.now() + CACHE_TTL_MS })
    return responseData
  } catch (error: any) {
    console.error("Gemini recommendation error:", error?.message || error)

    // Seamless fallback to heuristic recommendation engine
    const fallbackResults = searchProductsFallback(refinement ? `${query} ${refinement}` : query)
    const fallbackResponse: RecommendationResponse = {
      recommendations: fallbackResults,
      query,
      interpretedQuery: deriveInterpretedQuery(query, refinement),
      fallbackUsed: true,
      timestamp: new Date().toISOString(),
    }

    // Cache fallback response for 2 minutes to prevent hammering a failing API
    queryCache.set(cacheKey, { response: fallbackResponse, expiresAt: Date.now() + 2 * 60 * 1000 })
    return fallbackResponse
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
  if (fullText.includes("game") || fullText.includes("gaming") || fullText.includes("gpu")) detectedPriorities.push("Gaming Performance")
  if (fullText.includes("battery") || fullText.includes("long flight")) detectedPriorities.push("Long Battery Life")
  if (fullText.includes("noise") || fullText.includes("anc") || fullText.includes("travel")) detectedPriorities.push("Active Noise Cancellation")
  if (fullText.includes("camera") || fullText.includes("photo") || fullText.includes("video")) detectedPriorities.push("Camera Quality")
  if (fullText.includes("code") || fullText.includes("coding") || fullText.includes("programming") || fullText.includes("ml")) detectedPriorities.push("Development & Workstation Power")
  if (fullText.includes("note") || fullText.includes("student") || fullText.includes("university")) detectedPriorities.push("Note-Taking & Study")
  if (fullText.includes("light") || fullText.includes("portable") || fullText.includes("thin")) detectedPriorities.push("Portability")
  if (detectedBudget) detectedPriorities.push(`Under $${detectedBudget}`)

  return {
    detectedCategory,
    detectedBudget,
    detectedPriorities: detectedPriorities.length > 0 ? detectedPriorities : ["Value & Quality"],
    summaryText: `Products tailored for ${detectedPriorities.join(", ") || query}`,
  }
}
