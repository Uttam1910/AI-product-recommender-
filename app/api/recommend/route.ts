import { GoogleGenerativeAI } from "@google/generative-ai"

interface ProductResult {
  id: number
  name: string
  category: string
  price: number
  rating: number
  image: string
  specs: string
  reason?: string
  matchScore?: number
}

// POST /api/recommend
export async function POST(request: Request) {
  try {
    const { query } = await request.json()

    if (!query || typeof query !== "string") {
      return Response.json({ error: "Please provide a valid search query." }, { status: 400 })
    }

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY
    if (!apiKey) {
      return Response.json({ error: "Missing Gemini API key." }, { status: 500 })
    }

    const genAI = new GoogleGenerativeAI(apiKey)
    // ✅ Use the correct model name (works as of Oct 2025)
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

    const prompt = `
You are a global AI product recommender. 
The user searched: "${query}".

Search your knowledge and generate 3–6 *realistic products* matching that query.
Each product must include:
- id (start from 1)
- name
- category
- price (approximate USD value)
- rating (1–5)
- image (use a realistic-looking online image URL or leave blank)
- specs (short bullet-style string)
- reason (1 short sentence why it's relevant)
- matchScore (70–100, based on how close the match is)

Output ONLY raw JSON array (no markdown, no text, no commentary).
Example:
[
  {
    "id": 1,
    "name": "Logitech MX Master 3 Mouse",
    "category": "Electronics",
    "price": 99,
    "rating": 4.8,
    "image": "https://example.com/mouse.jpg",
    "specs": "Ergonomic wireless mouse with USB-C, 4000 DPI",
    "reason": "Great option for productivity users",
    "matchScore": 92
  }
]
`

    const result = await model.generateContent(prompt)
    let text = result.response.text().trim()

    // Clean up any markdown wrappers
    text = text.replace(/```json|```/g, "").trim()

    let parsed: ProductResult[]
    try {
      parsed = JSON.parse(text)
    } catch (err) {
      console.error("❌ Failed to parse Gemini output:", text)
      return Response.json({ error: "AI returned invalid JSON. Try again." }, { status: 500 })
    }

    return Response.json({ recommendations: parsed })
  } catch (error: any) {
    console.error("[AI ERROR]", error)
    return Response.json({ error: "Failed to fetch recommendations. Please try again." }, { status: 500 })
  }
}
