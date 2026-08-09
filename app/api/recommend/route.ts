import { NextRequest, NextResponse } from "next/server"
import { generateRecommendations } from "@/lib/ai-recommender"

export const runtime = "nodejs"

// POST /api/recommend
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null)

    if (!body || typeof body.query !== "string" || !body.query.trim()) {
      return NextResponse.json(
        { error: "Please provide a valid search query describing what you need." },
        { status: 400 }
      )
    }

    const query = body.query.trim()
    const refinement = typeof body.refinement === "string" ? body.refinement.trim() : undefined
    const previousQuery = typeof body.previousQuery === "string" ? body.previousQuery.trim() : undefined

    if (query.length > 500) {
      return NextResponse.json(
        { error: "Search query is too long. Please keep it under 500 characters." },
        { status: 400 }
      )
    }

    const result = await generateRecommendations(query, refinement, previousQuery)

    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    })
  } catch (error: any) {
    console.error("[API /api/recommend error]:", error?.message || error)
    return NextResponse.json(
      { error: "An unexpected error occurred while processing recommendations. Please try again." },
      { status: 500 }
    )
  }
}
