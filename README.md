# SmartFinder - AI-Powered Product Recommender

A production-ready Next.js application that uses Google Gemini AI to provide intelligent product recommendations based on user preferences.

## Features

✨ **AI-Powered Recommendations** - Uses Google Gemini 2.0 Flash for intelligent product matching
🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS and shadcn/ui
⚡ **Optimized Performance** - Fast API responses with efficient caching
🖼️ **Product Images** - Dynamic product cards with images and ratings
📱 **Mobile Responsive** - Works seamlessly on all devices
🔍 **Smart Search** - Natural language product search with match scores

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19 + Tailwind CSS v4 + shadcn/ui
- **AI**: Google Gemini 2.0 Flash API
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design tokens

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Google Gemini API key (free tier available)

## 📸 Screenshots & 🎥 Demo

### 🖼️ App Interface
Here’s a look at the SmartFinder interface in action:

| Home Screen | AI Recommendations | Product Details |
|--------------|--------------------|-----------------|
| ![Home Page](![alt text](image.png)) | ![Recommendations](![alt text](image-1.png)) | ![Product Details](![alt text](image-2.png)) |

> 🧩 *You can replace the image paths above with your actual screenshot locations (for example, `/assets/ss1.png`).*

---

### 🎬 Live Demo

Check out the demo video of SmartFinder in action:

[![Watch the Demo](c:\Users\Uttam\AppData\Local\Packages\Microsoft.ScreenSketch_8wekyb3d8bbwe\TempState\Recordings\20251029-1602-58.5492177.mp4)

> 📹 *Click the image or link above to view the demo video on YouTube.*

---

### 💡 Tips

- Keep screenshots at **1280×720** or similar for best GitHub rendering.
- Store them in `/public/screenshots/` or `/assets/` for easy referencing.
- Use `.png` or `.webp` formats for clarity.


### Step 1: Get Your Google Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/apikey)
2. Click "Create API Key"
3. Copy the generated API key
4. Keep it safe - you'll need it in the next step

### Step 2: Clone or Download the Project

\`\`\`bash
# If using GitHub
git clone <your-repo-url>
cd ai-product-recommender

# Or download and extract the ZIP file
\`\`\`

### Step 3: Install Dependencies

\`\`\`bash
npm install
# or
yarn install
\`\`\`

### Step 3: Configure Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`bash
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
\`\`\`

Replace `your_api_key_here` with the API key you copied from Google AI Studio.

### Step 4: Run the Development Server

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Enter a Product Preference**: Type what you're looking for
   - Examples: "gaming laptop under $2000", "wireless headphones with noise cancellation", "budget smartphone"

2. **Get AI Recommendations**: Click "Find" or press Enter

3. **View Results**: See matched products with:
   - Match score (how well it matches your query)
   - Product image and specifications
   - Price and rating
   - AI-generated reason for recommendation

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx              # Main UI component
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       └── recommend/
│           └── route.ts      # AI recommendation API
├── lib/
│   └── products.ts           # Product database
├── components/
│   └── ui/                   # shadcn/ui components
├── .env.local                # Environment variables (create this)
└── package.json
\`\`\`

## API Endpoint

### POST `/api/recommend`

**Request:**
\`\`\`json
{
  "query": "gaming laptop under $2000"
}
\`\`\`

**Response:**
\`\`\`json
{
  "recommendations": [
    {
      "id": 8,
      "name": "ASUS ROG Zephyrus G16",
      "category": "Laptop",
      "price": 2499,
      "image": "...",
      "rating": 4.8,
      "specs": "16\" 240Hz, Intel Core i9, RTX 4090",
      "matchScore": 92,
      "reason": "Perfect gaming laptop with high-end specs..."
    }
  ],
  "query": "gaming laptop under $2000",
  "timestamp": "2024-10-29T..."
}
\`\`\`

## Customization

### Add More Products

Edit `lib/products.ts` and add new products to the array:

\`\`\`typescript
{
  id: 21,
  name: "Your Product Name",
  category: "Category",
  price: 999,
  image: "/placeholder.svg?height=300&width=300",
  rating: 4.5,
  specs: "Your product specifications",
}
\`\`\`

### Modify UI Theme

Edit `app/globals.css` to change colors, fonts, and design tokens.

### Adjust AI Behavior

Edit the prompt in `app/api/recommend/route.ts` to change how recommendations are generated.

## API Rate Limits

Google Gemini free tier includes:
- 60 requests per minute
- 1,500 requests per day

For production use, consider upgrading to a paid plan.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the code comments
3. Check Google Gemini API documentation

---

**Built with ❤️ using Next.js and Google Gemini AI**
