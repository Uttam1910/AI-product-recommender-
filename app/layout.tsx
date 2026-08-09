import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  title: {
    default: "SmartFinder — AI Product Discovery & Shopping Intelligence",
    template: "%s | SmartFinder",
  },
  description:
    "Ask what you need in plain English and discover the exact products that fit your budget, workflow, and hardware priorities with specification-grounded AI recommendations.",
  keywords: [
    "AI product recommender",
    "product discovery",
    "shopping intelligence",
    "hardware comparison",
    "tech recommendation",
    "SmartFinder",
  ],
  authors: [{ name: "SmartFinder AI" }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "SmartFinder — AI Product Discovery & Shopping Intelligence",
    description:
      "Find products that genuinely match your budget, workflow, and hardware priorities with specification-grounded AI.",
    type: "website",
    siteName: "SmartFinder",
  },
  twitter: {
    card: "summary_large_image",
    title: "SmartFinder — AI Product Discovery & Shopping Intelligence",
    description:
      "Find products that genuinely match your budget, workflow, and hardware priorities with specification-grounded AI.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased bg-slate-950 text-slate-100 min-h-screen`}>
        {children}
      </body>
    </html>
  )
}
