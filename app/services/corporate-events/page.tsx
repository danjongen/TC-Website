import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { CueLabel } from "@/components/motion/cue-label"
import { BreadcrumbSchema, ServicePageSchema } from "@/components/structured-data"

const TITLE = "Corporate Events and Public Announcements | Keynotes, Launches and Broadcast | TC Agency"
const DESCRIPTION =
  "Senior-led production for corporate and public-sector keynotes, launches, multi-site broadcast announcements and executive events. One accountable lead from brief to strike."
const URL = "https://www.tc.agency/services/corporate-events"

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "corporate event production",
    "keynote production",
    "product launch production",
    "multi-site broadcast",
    "remote production",
    "public sector events",
    "executive town hall production",
    "TC Agency",
    "Technically Creative",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Corporate events and public announcements | TC Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: URL,
  },
}

const leadership = [
  { value: "15+", label: "Years Leadership" },
  { value: "200+", label: "Productions Led" },
  { value: "30+", label: "Countries Led" },
]

const scope = [
  "Production planning, schedule and budget",
  "Creative and technical design coordination, CAD and venue scans",
  "Staging, lighting, LED and video, audio, rigging and power",
  "Show calling, cueing and show control",
  "Cameras, switching, streaming, broadcast links and remote production",
  "Graphics, playback and interstitials",
  "Press risers, media areas and camera positions",
  "Crew, vendor management, site logistics, security and protocol coordination",
]

const formats = [
  {
    num: "01",
    title: "Keynotes and General Sessions",
    body: "The main stage moment. Speaker support, screens, lighting, playback, confidence monitors and a called show, rehearsed until it runs clean.",
  },
  {
    num: "02",
    title: "Product, Plant and Facility Launches",
    body: "Reveals, plant and facility openings, dealer and partner events. Built around the reveal moment, with the technical plan set well before load-in.",
  },
  {
    num: "03",
    title: "Multi-Site and Broadcast Announcements",
    body: "One announcement across two or more rooms, or to an audience watching remotely. Linked sites, shared timing, cameras, switching, graphics and a broadcast feed, with backup paths planned in advance.",
  },
  {
    num: "04",
    title: "Public-Sector and Civic Announcements",
    body: "Announcements and ceremonies with elected officials, press and security teams. Run of show built around protocol, press positions planned for the cameras, and a crew briefed to stay out of the story.",
  },
  {
    num: "05",
    title: "Executive Town Halls",
    body: "Leadership meetings, employee events and brand environments. Clear speech, reliable feeds for remote staff, and builds finished before doors.",
  },
]

const proof = [
  {
    num: "01",
    title: "Investor day for a major automaker, in the room and on the webcast",
    rows: [
      ["Format", "A two-day capital markets day at the company's headquarters: a filmed product day, then a live webcast presentation day led by the CEO and CFO."],
      ["Role", "Lead production."],
      ["Delivered", "Production across both days, built for the analysts, investors, media and employees in the room and for the webcast audience."],
    ],
  },
  {
    num: "02",
    title: "Global livestreamed reveal of an all-electric pickup",
    rows: [
      ["Format", "Product reveal carried live to a global livestream audience."],
      ["Role", "Technical Director."],
      ["Delivered", "Technical direction for the reveal, with the stage, screens and cameras set so the launch moment worked live on camera."],
    ],
  },
  {
    num: "03",
    title: "Downtown vehicle reveal on a multi-site live broadcast",
    rows: [
      ["Format", "An auto show reveal that brought 1,000+ vehicles into downtown Detroit, carried on a multi-site live broadcast."],
      ["Delivered", "The reveal and its broadcast across sites, coordinated with police and federal security."],
    ],
  },
  {
    num: "04",
    title: "Two back-to-back plant announcements, concept to live in two weeks",
    rows: [
      ["Format", "Public announcements of a major EV and battery investment, one at each of two sites in Tennessee and Kentucky."],
      ["Role", "Production lead."],
      [
        "Delivered",
        "Both production budgets and both load-ins, travelling with the executive team between sites. Both went live on schedule, two weeks from concept, with a deliberately invisible design.",
      ],
    ],
  },
  {
    num: "05",
    title: "Global smartphone launch keynotes and a CES keynote",
    rows: [
      ["Format", "Flagship global launch events in New York across consecutive years, plus a CES keynote in Las Vegas."],
      ["Role", "Technical Producer on the launch events. Technical Director and scenic designer on the CES keynote."],
      [
        "Delivered",
        "Launch production built for the room and the livestream, and a CES keynote stage with a wide center screen for client-critical content flanked by live demo areas.",
      ],
    ],
  },
  {
    num: "06",
    title: "Trade show presence rebuilt as a live broadcast",
    rows: [
      ["Format", "A cancelled trade show appearance rebuilt as a live broadcast."],
      ["Delivered", "The broadcast version of the show, produced when the live floor was no longer the plan."],
    ],
  },
  {
    num: "07",
    title: "Backstreet Boys",
    rows: [
      ["Format", "Residency at Sphere, Las Vegas, and a multi-show run in Germany."],
      ["Role", "Technical Production Manager, crew of about 290."],
      ["Scale", "The Germany run: a live show for 45,000 people a night."],
      ["Why it matters here", "The same planning, redundancy and show calling runs a public announcement."],
    ],
  },
  {
    num: "08",
    title: "Fleet keynote in a heritage hall, Michigan Central, Detroit",
    rows: [
      ["Format", "A customer keynote in the Grand Hall at Michigan Central, with a wide LED wall, vehicles on the stage floor and theatre seating for an invited audience."],
      ["Delivered", "Keynote staging inside a restored heritage hall with a glazed roof and overhead lighting truss."],
    ],
  },
  {
    num: "09",
    title: "International multi-sport games, sports presentation",
    rows: [
      ["Format", "National and international public ceremonies and sports presentation."],
      [
        "Role",
        "Technical Director, Sports Presentation, Glasgow 2014 Commonwealth Games. Technical Director for the Baku 2015 European Games, including a Games-wide AV audit and procurement.",
      ],
    ],
  },
]

const visuals = [
  {
    src: "/images/corporate/corporate-keynote-led-wall.jpg",
    alt: "Keynote speaker on stage beneath a wide LED wall, with the audience seated in front.",
    caption: "KEYNOTE STAGE AND LED WALL",
  },
  {
    src: "/images/work/mcs-grand-hall-wide.jpg",
    alt: "Render of a keynote set up in a heritage grand hall, with cameras on risers, screens on stands and rows of seating facing the stage.",
    caption: "RENDER: GRAND HALL KEYNOTE PLAN",
  },
  {
    src: "/images/corporate/foh-control-arena.jpg",
    alt: "Front of house control position with audio, lighting and video consoles looking out over a full arena crowd.",
    caption: "FRONT OF HOUSE CONTROL",
  },
  {
    src: "/images/corporate/show-control-sphere.jpg",
    alt: "Show control desk with playback and cue screens facing performers on stage inside a domed venue.",
    caption: "SHOW CONTROL",
  },
]

const stages = [
  ["01", "Brief", "Scope, audience, venue, press and security needs, date. We flag risks and constraints early."],
  ["02", "Plan", "Production schedule, budget by workstream, technical design, venue scan or CAD where it helps."],
  ["03", "Build", "Vendors booked and managed, systems prepped and tested before load-in."],
  ["04", "Rehearse", "Full run with speakers, playback, press feeds and broadcast paths, including backups."],
  ["05", "Show", "One senior lead calls the show and owns the outcome."],
  ["06", "Strike and report", "Clean strike, and a short report on what ran and what to change next time."],
]

const reasons = [
  "The people who scope your event are the people who run it.",
  "Fewer layers between you and the crew, so decisions are faster and nothing is relayed twice.",
  "Senior leads and a trusted freelance bench, scaled to the event.",
  "Plain answers on scope, schedule and budget.",
  "Technical direction is built in, not added on.",
]

const related = [
  {
    label: "Service",
    title: "Technical Direction",
    body: "The technical lead inside the larger plan: architecture, departments and show-day decisions.",
    href: "/services/technical-direction",
  },
  {
    label: "Service",
    title: "Production Management",
    body: "Schedule, budget, logistics and the crew plan, held by the same senior lead.",
    href: "/services/production-management",
  },
  {
    label: "Work",
    title: "Portfolio",
    body: "Backstreet Boys at Sphere and in Germany. The standard we bring to a keynote.",
    href: "/portfolio",
  },
]

export default function CorporateEventsPage() {
  return (
    <main className="min-h-screen bg-black pt-16 pb-16 text-white md:pt-24">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.tc.agency" },
          { name: "Services", url: "https://www.tc.agency/services" },
          { name: "Corporate Events", url: URL },
        ]}
      />
      <ServicePageSchema name="Corporate Events" description={DESCRIPTION} url={URL} />

      <div className="container mx-auto px-6">
        <Link
          href="/services"
          className="-mt-1 mb-3 inline-flex items-center gap-2 py-1 text-sm text-zinc-400 transition-colors duration-300 ease-expo hover:text-white md:mb-7"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Services
        </Link>

        <header className="mb-16 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <CueLabel index="01" cue className="mb-3 font-mono text-[11px] tracking-[0.2em] text-zinc-400 md:mb-6">
              CORPORATE EVENTS
            </CueLabel>
            <h1
              data-vt="title"
              data-reveal="rise"
              className="mb-3 w-fit max-w-4xl text-4xl font-semibold tracking-[-0.03em] md:mb-6 md:text-5xl lg:text-6xl"
            >
              Corporate and public events, delivered end to end
            </h1>
            <p data-reveal="fade" className="max-w-2xl text-lg leading-snug text-zinc-400 md:text-xl md:leading-relaxed">
              Keynotes, launches, announcements and executive events, planned, built and run by the senior people who
              are in the room on show day.
            </p>
            <div data-reveal="fade" className="mt-5 flex flex-col items-start gap-1 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#00D26A] px-6 py-3 font-medium text-black transition-colors duration-300 ease-expo hover:bg-[#00b85c]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services/technical-direction"
                className="inline-flex items-center justify-center px-2 py-3 font-mono text-xs tracking-[0.2em] text-zinc-400 transition-colors duration-300 ease-expo hover:text-white"
              >
                SEE TECHNICAL DIRECTION
              </Link>
            </div>
            <p data-reveal="fade" className="mt-4 font-mono text-[11px] tracking-[0.2em] text-zinc-500 lg:mt-12">
              LEADERSHIP TRACK RECORD
            </p>
            <dl className="mt-3 grid grid-cols-3 gap-x-2 md:mt-4 md:flex md:flex-wrap md:gap-x-12 md:gap-y-6">
              {leadership.map((item) => (
                <div key={item.label} data-reveal="fade">
                  <dt className="text-xl font-semibold tracking-[-0.03em] md:text-2xl">{item.value}</dt>
                  <dd className="mt-1 font-mono text-[10px] leading-tight tracking-[0.06em] text-zinc-400 md:text-[11px] md:tracking-[0.2em]">
                    {item.label.toUpperCase()}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal="resolve" className="lg:col-span-5">
            <div className="relative aspect-[3/2] overflow-hidden border border-zinc-800">
              <Image
                src="/images/corporate/corporate-keynote-grand-hall-crowd.jpg"
                alt="Corporate keynote in a heritage grand hall, with a full seated audience facing a wide LED wall and vehicles on the stage floor."
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </div>
        </header>

        <section className="mb-24 max-w-3xl">
          <CueLabel index="02" cue className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
            BEYOND TECHNICAL DIRECTION
          </CueLabel>
          <h2 data-reveal="rise" className="mb-6 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            One senior lead for the whole production
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-zinc-400">
            <p data-reveal="fade">
              For corporate and public events, TC takes the whole production: the plan, the budget, the vendors, the
              stage, the content pipeline, the broadcast and the crew. One senior lead is accountable for all of it,
              from the first brief to the last truck out.
            </p>
          </div>
          <ul className="mt-10 border-t border-zinc-800">
            {scope.map((item) => (
              <li key={item} data-reveal="fade" className="border-b border-zinc-800 py-4 text-base leading-relaxed text-zinc-300">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-24">
          <CueLabel index="03" cue className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
            FORMATS
          </CueLabel>
          <h2 data-reveal="rise" className="mb-12 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            What we produce
          </h2>
          <div className="grid gap-px border border-zinc-800 bg-zinc-900 md:grid-cols-2">
            {formats.map((format) => (
              <article
                key={format.num}
                className={`bg-black p-8 md:p-10 ${format.num === "05" ? "md:col-span-2" : ""}`}
              >
                <p data-reveal="fade" className="font-mono text-xs tracking-[0.2em] text-zinc-500">
                  {format.num}
                </p>
                <h3 data-reveal="rise" className="mt-4 text-2xl font-semibold tracking-[-0.03em]">
                  {format.title}
                </h3>
                <p data-reveal="fade" className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
                  {format.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-24">
          <CueLabel index="04" cue className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
            PROOF
          </CueLabel>
          <h2 data-reveal="rise" className="mb-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            Projects we delivered
          </h2>
          <p data-reveal="fade" className="mb-12 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Selected projects, described by format, role and scope.
          </p>
          <div className="grid gap-px border border-zinc-800 bg-zinc-900 md:grid-cols-2">
            {proof.map((card, i) => (
              <article
                key={card.num}
                className={`flex flex-col bg-black p-8 md:p-10 ${
                  i === proof.length - 1 && proof.length % 2 === 1 ? "md:col-span-2" : ""
                }`}
              >
                <p data-reveal="fade" className="font-mono text-xs tracking-[0.2em] text-zinc-500">
                  CARD {card.num}
                </p>
                <h3 data-reveal="rise" className="mt-4 text-2xl font-semibold tracking-[-0.03em]">
                  {card.title}
                </h3>
                <dl className="mt-6 space-y-4">
                  {card.rows.map(([label, value]) => (
                    <div key={label} data-reveal="fade">
                      <dt className="font-mono text-[11px] tracking-[0.2em] text-zinc-500">{label.toUpperCase()}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-zinc-300">{value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-24">
          <div className="grid gap-px border border-zinc-800 bg-zinc-900 sm:grid-cols-2">
            {visuals.map((v) => (
              <figure key={v.src} className="bg-black">
                <div data-reveal="resolve" className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={v.src}
                    alt={v.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <figcaption className="px-4 py-3 font-mono text-[11px] tracking-[0.2em] text-zinc-500">
                  {v.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mb-24">
          <CueLabel index="05" cue className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
            LIVE ENTERTAINMENT
          </CueLabel>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 data-reveal="rise" className="mb-6 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
                Built for the biggest live shows
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-zinc-400">
                <p data-reveal="fade">
                  Our portfolio includes Backstreet Boys productions at Sphere in Las Vegas, and a live show for 45,000
                  people a night in Germany.
                </p>
                <p data-reveal="fade">
                  That work sets the standard we bring to a keynote or a public announcement: documented systems,
                  rehearsed cues, backup paths, and one lead who calls the show.
                </p>
              </div>
              <Link
                data-reveal="fade"
                href="/portfolio"
                className="mt-8 inline-block py-1 font-mono text-xs tracking-[0.2em] text-zinc-400 transition-colors duration-300 ease-expo hover:text-[#00D26A]"
              >
                SEE THE PORTFOLIO →
              </Link>
            </div>
            <div data-reveal="resolve" className="relative aspect-[16/9] overflow-hidden lg:col-span-7">
              <Image
                src="/images/work/bsb-homecoming-full-bowl.jpg"
                alt="Backstreet Boys on stage in front of a full house, lasers over the crowd and pyro along the stage front."
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>
          </div>
        </section>

        <section className="mb-24 max-w-3xl">
          <CueLabel index="06" cue className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
            BROADCAST AND AV
          </CueLabel>
          <h2 data-reveal="rise" className="mb-6 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            Broadcast and AV, handled as one plan
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-zinc-400">
            <p data-reveal="fade">
              Cameras, switching, graphics, streaming and broadcast links are planned with the stage, not added at the
              end. Where a venue&apos;s connectivity is limited, remote production (REMI) lets the switching and
              graphics run from a central hub, with fewer trucks and crew on site and backup paths tested in advance.
            </p>
            <p data-reveal="fade">
              For staging, audio, video, lighting, press risers and seating, we work with established production
              partners who regularly support government and civic events.
            </p>
          </div>
        </section>

        <section className="mb-24">
          <CueLabel index="07" cue className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
            HOW WE DELIVER
          </CueLabel>
          <h2 data-reveal="rise" className="mb-12 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            Senior-led, lean crew
          </h2>
          <div className="border border-zinc-800">
            <div className="hidden grid-cols-12 gap-6 border-b border-zinc-800 px-6 py-4 md:grid">
              <p className="col-span-3 font-mono text-[11px] tracking-[0.2em] text-zinc-500">STAGE</p>
              <p className="col-span-9 font-mono text-[11px] tracking-[0.2em] text-zinc-500">WHAT HAPPENS</p>
            </div>
            {stages.map(([num, name, body]) => (
              <div
                key={num}
                data-reveal="fade"
                className="grid gap-2 border-b border-zinc-800 px-6 py-6 last:border-b-0 md:grid-cols-12 md:gap-6 md:py-7"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-xs tracking-[0.2em] text-zinc-500">{num}</p>
                  <p className="mt-2 text-lg font-semibold tracking-[-0.02em]">{name}</p>
                </div>
                <p className="text-base leading-relaxed text-zinc-400 md:col-span-9 md:pt-6">{body}</p>
              </div>
            ))}
          </div>

          <h3 data-reveal="rise" className="mb-8 mt-16 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
            Why a lean senior team
          </h3>
          <ul className="max-w-3xl border-t border-zinc-800">
            {reasons.map((reason) => (
              <li key={reason} data-reveal="fade" className="border-b border-zinc-800 py-4 text-base leading-relaxed text-zinc-300">
                {reason}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-24">
          <h2 data-reveal="rise" className="mb-8 text-2xl font-semibold tracking-[-0.03em]">
            Related
          </h2>
          <div className="grid gap-px border border-zinc-800 bg-zinc-900 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group bg-black p-8 transition-colors duration-300 ease-expo hover:bg-zinc-950"
              >
                <p data-reveal="fade" className="font-mono text-xs tracking-[0.2em] text-zinc-500">
                  {item.label.toUpperCase()}
                </p>
                <h3 className="mt-3 font-semibold transition-colors duration-300 ease-expo group-hover:text-[#00D26A]">
                  {item.title}
                </h3>
                <p data-reveal="fade" className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.body}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <div data-reveal="line" aria-hidden="true" className="mb-16 h-px origin-left bg-zinc-800" />
          <CueLabel index="08" cue className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
            NEXT CUE
          </CueLabel>
          <div className="max-w-2xl">
            <h2 data-reveal="rise" className="mb-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
              Tell us the date, the room and the moment that matters
            </h2>
            <p data-reveal="fade" className="mb-8 text-lg leading-relaxed text-zinc-400">
              Send the brief, even a rough one. We will come back with the scope, the plan and a budget range.
            </p>
            <div data-reveal="fade" className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#00D26A] px-6 py-3 font-medium text-black transition-colors duration-300 ease-expo hover:bg-[#00b85c]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="mailto:info@tc.agency"
                className="inline-flex min-h-11 items-center font-mono text-xs tracking-[0.2em] text-zinc-300 transition-colors duration-300 ease-expo hover:text-white"
              >
                info@tc.agency
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
