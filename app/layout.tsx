import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SmartFinder - AI Product Recommendations",
  description: "Discover the perfect products using AI-powered recommendations powered by Google Gemini",
  keywords: ["product finder", "AI recommendations", "shopping", "product search"],
  authors: [{ name: "SmartFinder" }],
  openGraph: {
    title: "SmartFinder - AI Product Recommendations",
    description: "Find the perfect products tailored to your needs with AI",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased`}>{children}</body>
    </html>
  )
}
