import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/frontend/components/ui/toaster"
import { Suspense } from "react"
import "./globals.css"

export const metadata = {
  title: "Spice Bazaar - Authentic Spices Delivered",
  description: "Discover small-batch spices and blends sourced from trusted farms. Fresh, fragrant, and traceable—delivered to your kitchen.",
  generator: "Next.js",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          {children}
          <Analytics />
          <Toaster />
        </Suspense>
      </body>
    </html>
  )
}
