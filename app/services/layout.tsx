import type React from "react"
import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-spectrum production engineering services: corporate events, technical direction, automation, system integration, 3D scanning, Unreal Engine, and custom fabrication.",
  keywords: [
    "production engineering services",
    "corporate event production",
    "technical direction",
    "event automation",
    "system integration",
    "3D scanning services",
    "Unreal Engine production",
    "LED video wall integration",
    "custom fabrication",
    "show control systems",
  ],
  openGraph: {
    title: "Services",
    description:
      "Full-spectrum production engineering, including corporate and public events. Every technical discipline under one roof, working as a unified system.",
    url: "https://www.tc.agency/services",
    siteName: "TC Agency",
    images: [
      {
        url: "/images/dsf3815.jpg",
        width: 1200,
        height: 630,
        alt: "TC Agency production services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | TC Agency",
    description: "Full-spectrum production engineering for high-stakes live events.",
    images: ["/images/dsf3815.jpg"],
  },
  alternates: {
    canonical: "https://www.tc.agency/services",
  },
}

export default function CapabilitiesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
