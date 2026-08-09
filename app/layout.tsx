import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0d0e" },
  ],
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  title: {
    default: "SmartFinder — Intelligent Product Discovery",
    template: "%s | SmartFinder",
  },
  description:
    "Find what fits your budget, workflow, and hardware priorities. Specification-grounded shopping intelligence across laptops, audio, phones, cameras, and gear.",
  keywords: [
    "product discovery",
    "shopping intelligence",
    "hardware comparison",
    "tech recommendation",
    "SmartFinder",
    "find what fits",
  ],
  authors: [{ name: "SmartFinder" }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "SmartFinder — Intelligent Product Discovery",
    description:
      "Find what fits your budget, workflow, and hardware priorities with specification-grounded intelligence.",
    type: "website",
    siteName: "SmartFinder",
  },
  twitter: {
    card: "summary_large_image",
    title: "SmartFinder — Intelligent Product Discovery",
    description:
      "Find what fits your budget, workflow, and hardware priorities with specification-grounded intelligence.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased min-h-screen bg-background text-foreground transition-colors duration-200`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
