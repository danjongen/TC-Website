import type React from "react"
import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const TITLE = "Event Production Services | Technically Creative"
const DESCRIPTION =
  "Corporate events, technical direction, production management, show networks, 3D venue scanning and Unreal Engine, from a Detroit production company."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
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
    title: TITLE,
    description: DESCRIPTION,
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
