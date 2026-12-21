import type { Metadata } from "next"
import Link from "next/link"

import { Footer } from "@/components/footer"
import { CueLabel } from "@/components/motion/cue-label"
import { Navbar } from "@/components/navbar"

import { ROADCASE_FILMS } from "./films"
import { VimeoFilm } from "./vimeo-film"

const canonicalUrl = "https://www.tc.agency/store/roadcase"
const description =
  "RoadCase keeps a touring show on one case list, from Excel import and truck packing through live scanning, labels and freight paperwork. Watch the walkthrough films and request beta access."

export const metadata: Metadata = {
  title: "RoadCase | Tour Load-Out Software",
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    type: "website",
    url: canonicalUrl,
    title: "RoadCase | Tour Load-Out Software | Technically Creative",
    description,
    images: [
      {
        url: ROADCASE_FILMS.overview.poster,
        width: 1280,
        height: 720,
        alt: ROADCASE_FILMS.overview.posterAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RoadCase | Tour Load-Out Software | Technically Creative",
    description,
    images: [ROADCASE_FILMS.overview.poster],
  },
}

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "RoadCase",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description,
  url: canonicalUrl,
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/PreOrder",
    url: "https://roadcase.tools",
  },
}

const videoJsonLd = Object.values(ROADCASE_FILMS).map((film) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: film.title,
  description: film.summary,
  thumbnailUrl: `https://www.tc.agency${film.poster}`,
  embedUrl: film.embedUrl,
  duration: film.isoDuration,
}))

const workflow = [
  ["01", "Build the list", "Import department Excel sheets, review the rows, and keep one committed case list for the show."],
  ["02", "Plan the trucks", "Place cases on the truck, container or air pallet, then print labels, signs and crew sheets from the same record."],
  ["03", "Scan the load-out", "Scan with a Zebra reader or a phone. Wrong-truck flags and offline recording keep the dock honest when the signal drops."],
  ["04", "Hand off the freight", "Manifests, customs and carnet paperwork come from the loaded record, then the next venue unloads against the same list."],
] as const

export default function RoadCasePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([softwareJsonLd, ...videoJsonLd]).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" className="min-h-screen bg-black text-white">
        <section className="mx-auto w-full max-w-[1600px] px-6 pb-14 pt-36 md:px-12 md:pb-20 md:pt-44">
          <nav
            aria-label="Breadcrumb"
            data-reveal="fade"
            className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500"
          >
            <Link
              href="/store"
              className="-my-1 inline-block py-1 transition-colors duration-300 ease-expo hover:text-[#00D26A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D26A]"
            >
              Store
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-zinc-300">RoadCase</span>
          </nav>

          <div className="mt-12 grid items-end gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div data-reveal="fade" className="flex flex-wrap gap-3 font-mono text-[11px] uppercase tracking-[0.17em]">
                <span className="bg-[#00D26A] px-3 py-2 text-black">Beta</span>
                <span className="border border-zinc-700 px-3 py-2 text-zinc-300">Access by request</span>
                <span className="border border-zinc-700 px-3 py-2 text-zinc-300">Tour load-out</span>
              </div>
              <h1
                data-vt="title"
                data-reveal="rise"
                className="mt-8 w-fit max-w-[10ch] text-6xl font-semibold leading-[0.86] tracking-[-0.06em] text-balance sm:text-7xl md:text-8xl lg:text-9xl"
              >
                Road
                <br />
                Case
              </h1>
              <p data-reveal="fade" className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-300 md:text-xl">
                One show. One list. Everyone working from it. RoadCase keeps the warehouse, the crew and the
                production office on the same case record from the first Excel import through the last scan at the
                next venue.
              </p>
            </div>

            <div data-reveal="fade" className="border border-zinc-800 bg-zinc-900/40 p-6 md:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D26A]">Beta access</p>
              <p className="mt-5 text-2xl font-semibold tracking-[-0.03em]">Watch the films, then request access.</p>
              <p className="mt-4 leading-relaxed text-zinc-400">
                The walkthroughs below show the full load-out, the production manager view and the head of lighting
                view. Beta access is handled on roadcase.tools.
              </p>
              <a
                href="https://roadcase.tools"
                className="mt-8 flex items-center justify-between bg-[#00D26A] px-6 py-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-black transition-colors duration-300 ease-expo hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Request beta access
                <span aria-hidden="true">↗</span>
              </a>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                Opens roadcase.tools · Voiceover films · Click to play
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-zinc-800 bg-zinc-950" aria-labelledby="overview-film-heading">
          <div className="mx-auto w-full max-w-[1600px] px-6 py-16 md:px-12 md:py-24">
            <CueLabel className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500">
              OVERVIEW FILM
            </CueLabel>
            <h2
              id="overview-film-heading"
              data-reveal="rise"
              className="mt-6 max-w-[18ch] text-4xl font-semibold tracking-[-0.045em] md:text-6xl"
            >
              See the whole load-out.
            </h2>
            <p data-reveal="fade" className="mt-6 max-w-3xl leading-relaxed text-zinc-400">
              The overview film runs 4 minutes 49 seconds, with voiceover and burned-in subtitles. The player stays
              unloaded until you press play.
            </p>
            <div data-reveal="fade" className="mt-10">
              <VimeoFilm
                film={ROADCASE_FILMS.overview}
                priority
                sizes="(min-width: 1600px) 1504px, calc(100vw - 48px)"
              />
            </div>
          </div>
        </section>

        <section className="border-b border-zinc-800" aria-labelledby="role-films-heading">
          <div className="mx-auto w-full max-w-[1600px] px-6 py-16 md:px-12 md:py-24">
            <CueLabel className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500">
              ROLE FILMS
            </CueLabel>
            <h2
              id="role-films-heading"
              data-reveal="rise"
              className="mt-6 max-w-[16ch] text-4xl font-semibold tracking-[-0.045em] md:text-6xl"
            >
              Two seats on the same show.
            </h2>
            <p data-reveal="fade" className="mt-6 max-w-3xl leading-relaxed text-zinc-400">
              Shorter films for the production manager and the head of lighting. Same list, different jobs.
            </p>
            <div className="mt-10 grid gap-10 lg:grid-cols-2">
              <div data-reveal="fade">
                <VimeoFilm
                  film={ROADCASE_FILMS.productionManager}
                  sizes="(min-width: 1024px) 46vw, calc(100vw - 48px)"
                />
              </div>
              <div data-reveal="fade">
                <VimeoFilm
                  film={ROADCASE_FILMS.headOfLighting}
                  sizes="(min-width: 1024px) 46vw, calc(100vw - 48px)"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-[1600px] gap-12 px-6 py-16 md:px-12 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <CueLabel className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500">
              WHAT IT DOES
            </CueLabel>
            <h2 data-reveal="rise" className="mt-6 max-w-[12ch] text-4xl font-semibold tracking-[-0.045em] md:text-6xl">
              From the shop floor to the next dock.
            </h2>
          </div>
          <div className="grid gap-px border border-zinc-800 bg-zinc-800 sm:grid-cols-2">
            {workflow.map(([step, title, copy]) => (
              <div key={step} data-reveal="fade" className="bg-black p-7 md:p-9">
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#00D26A]">{step}</p>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="mt-4 leading-relaxed text-zinc-300">{copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-800 bg-zinc-950">
          <div className="mx-auto grid w-full max-w-[1600px] gap-10 px-6 py-16 md:grid-cols-[1fr_auto] md:items-end md:px-12 md:py-24">
            <div>
              <CueLabel className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500">
                BETA ACCESS
              </CueLabel>
              <h2 data-reveal="rise" className="mt-6 max-w-[16ch] text-4xl font-semibold tracking-[-0.045em] md:text-6xl">
                Put the show on one list.
              </h2>
              <p data-reveal="fade" className="mt-6 max-w-2xl leading-relaxed text-zinc-400">
                RoadCase is in beta. Request access on roadcase.tools if you want the warehouse, the departments and
                the production office working from the same record.
              </p>
            </div>
            <a
              data-reveal="fade"
              href="https://roadcase.tools"
              className="inline-flex w-fit items-center justify-center bg-[#00D26A] px-6 py-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-black transition-colors duration-300 ease-expo hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Request beta access ↗
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
