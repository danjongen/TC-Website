import type React from "react"
import type { Metadata, Viewport } from "next"

import "./globals.css"

import { Analytics as NextAnalytics } from "@/components/analytics"
import { CookieConsent } from "@/components/cookie-consent"
import { ScrollToTop } from "@/components/scroll-to-top"
import { SmoothScroll } from "@/components/v2/smooth-scroll"
import { CustomCursor } from "@/components/v2/custom-cursor"
import { MotionProvider } from "@/components/motion/motion-provider"
import { PageTransitions } from "@/components/motion/page-transitions"
import { REVEAL_SCRIPT } from "@/components/motion/reveal-script"

import { Analytics as VercelAnalytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"

import { Inter, Space_Mono } from "next/font/google"

// Brand type: Inter (variable, one file covers 100 to 900) + Space Mono.
// The variable classes MUST sit on <html>: --font-sans / --font-mono are
// defined on :root in globals.css and can only see variables set on the
// same element or above. On <body> they resolve to nothing and the whole
// site silently falls back to system-ui.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
})

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  preload: true,
  fallback: ["ui-monospace", "Menlo", "Consolas", "monospace"],
})

export const metadata: Metadata = {
  title: {
    default: "Technically Creative | Event Production Company, Detroit",
    template: "%s | Technically Creative (TC Agency)",
  },
  description:
    "Detroit production company for corporate events, live shows and broadcasts. Technically Creative runs the whole production, from first brief to strike.",
  authors: [{ name: "Technically Creative" }],
  creator: "Technically Creative LLC",
  publisher: "Technically Creative LLC",
  metadataBase: new URL("https://www.tc.agency"),
  applicationName: "Technically Creative",
  alternates: {
    canonical: "https://www.tc.agency",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.tc.agency",
    siteName: "TC Agency | Technically Creative",
    title: "Technically Creative | Event Production Company, Detroit",
    description:
      "Detroit production company for corporate events, live shows and broadcasts. Technically Creative runs the whole production, from first brief to strike.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Technically Creative: We Make Impossible Shows Run",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@tc_agency",
    creator: "@tc_agency",
    title: "Technically Creative | Event Production Company, Detroit",
    description:
      "Detroit production company for corporate events, live shows and broadcasts. Technically Creative runs the whole production, from first brief to strike.",
    images: [{ url: "/og-image.png", alt: "Technically Creative: We Make Impossible Shows Run" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#000000" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${spaceMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://hebbkx1anhila5yf.public.blob.vercel-storage.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        <link rel="dns-prefetch" href="https://vercel.live" />
        {/* Reveal engine: must run before <body> parses so armed elements never flash. */}
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
      </head>
      <body className="antialiased bg-background text-foreground selection:bg-accent selection:text-white">
        <ScrollToTop />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:font-bold"
        >
          Skip to main content
        </a>
        <NextAnalytics />
        <MotionProvider>
          <CustomCursor />
          <SmoothScroll>{children}</SmoothScroll>
          <CookieConsent />
        </MotionProvider>
        <VercelAnalytics />
        <SpeedInsights />
        <PageTransitions />
      </body>
    </html>
  )
}
