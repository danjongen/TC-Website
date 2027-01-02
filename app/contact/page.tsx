import type { Metadata } from "next"
import { ContactPageClient } from "@/app/contact/client"

export const dynamic = "force-static"
export const revalidate = 86400

const TITLE = "Contact Technically Creative | Detroit Event Production"
const DESCRIPTION =
  "Planning an event, launch or broadcast? Tell us the date, the venue and what has to happen, and we’ll take it from there."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.tc.agency/contact",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://www.tc.agency/contact",
  },
}

export default function ContactPage() {
  return <ContactPageClient />
}
