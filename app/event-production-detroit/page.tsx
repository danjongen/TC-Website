import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BuyerFacts } from "@/components/buyer-facts"
import { CueLabel } from "@/components/motion/cue-label"
import { BreadcrumbSchema, ServicePageSchema } from "@/components/structured-data"

export const dynamic = "force-static"

const TITLE = "Event Production in Detroit | Technically Creative"
const DESCRIPTION =
  "Corporate events, launches and live broadcasts produced in Detroit. Technically Creative runs the plan, budget, vendors, stage, broadcast and crew."
const URL = "https://www.tc.agency/event-production-detroit"
const OG_ALT = "Event production in Detroit | Technically Creative"

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", alt: OG_ALT }],
  },
  alternates: { canonical: URL },
}

const included = [
  "Plan, schedule and budget",
  "Venue scan, CAD and renders where they help",
  "Stage, lighting, LED and video, audio, rigging and power",
  "Cameras, switching, streaming and broadcast links",
  "Vendors, crew and site logistics",
  "Show calling, strike and a short report after",
]

/* Everything here is already public on the corporate events page or in the station case study. */
const work = [
  {
    title: "Downtown vehicle reveal on a multi-site live broadcast",
    body: "An auto show reveal that brought 1,000+ vehicles into downtown Detroit, carried live across sites and coordinated with police and federal security.",
  },
  {
    title: "Michigan Central Station, from scan to event plan",
    body: "A 3D scan of the station became a venue model, renders of a planned event, and accurate CAD plans the production team can build from.",
    href: "/insights/michigan-central-station-scan-to-event-plan",
    link: "READ THE CASE STUDY",
  },
]

const linkClass =
  "inline-block py-1 font-mono text-xs tracking-[0.2em] text-zinc-400 transition-colors duration-300 ease-expo hover:text-[#00D26A]"

export default function DetroitPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.tc.agency" },
          { name: "Event production in Detroit", url: URL },
        ]}
      />
      <ServicePageSchema name="Event production in Detroit" description={DESCRIPTION} url={URL} />

      <Navbar />

      <main id="main-content" className="container mx-auto px-6 pb-24 pt-40 md:pt-48">
        <header className="mb-24 max-w-3xl">
          <CueLabel index="01" className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
            DETROIT
          </CueLabel>
          <h1
            data-vt="title"
            data-reveal="rise"
            className="mb-8 w-fit text-5xl font-semibold tracking-[-0.03em] md:text-7xl"
          >
            Event production in Detroit
          </h1>
          <p data-reveal="fade" className="max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl">
            You have a date, a room and something that has to land. We take the whole production, from first brief to
            strike. The people who scope your show are the people who call it.
          </p>
          <div data-reveal="fade" className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#00D26A] px-6 py-3 font-medium text-black transition-colors duration-300 ease-expo hover:bg-[#00b85c]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </header>

        <section aria-labelledby="included" className="mb-24 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="included" data-reveal="rise" className="mb-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
              What we take on
            </h2>
            <p data-reveal="fade" className="max-w-md text-lg leading-relaxed text-zinc-400">
              Keynotes, launches, multi-site announcements, public-sector events and live broadcasts. Only need a
              technical director? We do that too.
            </p>
          </div>
          <ul className="border-t border-zinc-800 lg:col-span-7">
            {included.map((item) => (
              <li
                key={item}
                data-reveal="fade"
                className="border-b border-zinc-800 py-4 text-base leading-relaxed text-zinc-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="work" className="mb-24">
          <h2 id="work" data-reveal="rise" className="mb-10 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            Work in the city
          </h2>
          <figure className="mb-10">
            <div data-reveal="resolve" className="relative aspect-[21/9] overflow-hidden">
              <Image
                src="/images/work/mcs-grand-hall-wide.jpg"
                alt="Render of a keynote in the Grand Hall at Michigan Central Station, with cameras on risers and rows of seats facing the stage."
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <figcaption className="pt-3 font-mono text-[11px] tracking-[0.2em] text-zinc-500">
              RENDER: MICHIGAN CENTRAL STATION
            </figcaption>
          </figure>
          <div className="grid gap-12 md:grid-cols-2">
            {work.map((item) => (
              <article key={item.title}>
                <h3 data-reveal="rise" className="text-2xl font-semibold tracking-[-0.03em]">
                  {item.title}
                </h3>
                <p data-reveal="fade" className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
                  {item.body}
                </p>
                {item.href ? (
                  <Link data-reveal="fade" href={item.href} className={`mt-4 ${linkClass}`}>
                    {item.link} →
                  </Link>
                ) : null}
              </article>
            ))}
          </div>
          <Link data-reveal="fade" href="/services/corporate-events" className={`mt-12 ${linkClass}`}>
            MORE CORPORATE EVENTS →
          </Link>
        </section>

        <section aria-labelledby="before-you-call" className="max-w-3xl">
          <h2
            id="before-you-call"
            data-reveal="rise"
            className="mb-8 text-3xl font-semibold tracking-[-0.03em] md:text-4xl"
          >
            Before you call
          </h2>
          <BuyerFacts contact />
        </section>
      </main>

      <Footer />
    </div>
  )
}
