import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { siteUrl } from "@/lib/seo"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "MRI IT Support & Web Design | Polokwane & Seshego",
    template: "%s | MRI IT Support & Web Design",
  },
  description:
    "IT support, laptop repair, WiFi setup and web design by Phindulo Nemudzivhadi in Polokwane and Seshego. Call or WhatsApp 079 734 8999.",
  applicationName: "MRI IT Support & Web Design",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "/",
    siteName: "MRI IT Support & Web Design",
    title: "MRI IT Support & Web Design | Polokwane & Seshego",
    description:
      "Local IT support, laptop repair, WiFi setup and web design in Polokwane and Seshego. Call or WhatsApp 079 734 8999.",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5b83b1a3-ebcd-420a-8b9e-6ba9c515b0ba_0_watermark-I9qk5ZxjaLujPbxaSDSc3ivUHLGA1a.jpeg",
        width: 1080,
        height: 1080,
        alt: "MRI IT Support & Web Design logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MRI IT Support & Web Design | Polokwane & Seshego",
    description:
      "Local IT support, laptop repair, WiFi setup and web design in Polokwane and Seshego.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5b83b1a3-ebcd-420a-8b9e-6ba9c515b0ba_0_watermark-I9qk5ZxjaLujPbxaSDSc3ivUHLGA1a.jpeg",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans`}>{children}</body>
    </html>
  )
}
