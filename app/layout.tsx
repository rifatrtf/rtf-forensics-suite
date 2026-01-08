import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "RTF ANALYZER - Bangladesh Police",
  description: "Intelligence Analysis System for Bangladesh Police",
  generator: "v0.app",
  openGraph: {
    title: "RTF ANALYZER - Bangladesh Police",
    description: "Intelligence Analysis System for Bangladesh Police",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "RTF ANALYZER Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RTF ANALYZER - Bangladesh Police",
    description: "Intelligence Analysis System for Bangladesh Police",
    images: ["/logo.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
