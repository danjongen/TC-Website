import type { Metadata } from "next"
import Link from "next/link"
import { CueLabel } from "@/components/motion/cue-label"
import {
  ArrowLeft,
  ArrowRight,
  DollarSign,
  Clock,
  Users,
  Truck,
  MessageSquare,
  ShieldAlert,
} from "lucide-react"
import { BreadcrumbSchema, ServicePageSchema } from "@/components/structured-data"
import { ServiceAccordion } from "@/components/v2/service-accordion"

export const metadata: Metadata = {
  title: "Production Management | Live Event Production | TC Agency",
  description:
    "End-to-end production management for live events, tours, and installations. TC Agency delivers timeline control, budget tracking, logistics coordination, and stakeholder communication with precision and accountability.",
  keywords: [
    "production manager for hire",
    "live event production management",
    "touring production manager",
    "event logistics management",
    "production coordination",
    "budget tracking",
    "timeline management",
    "TC Agency",
    "Technically Creative",
  ],
  openGraph: {
    title: "Production Management | Live Event Production | TC Agency",
    description:
      "End-to-end production management for live events, tours, and installations. Timeline control, budget tracking, logistics coordination, and stakeholder communication.",
    url: "https://www.tc.agency/services/production-management",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Production Management | TC Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Production Management | Live Event Production | TC Agency",
    description:
      "End-to-end production management for live events, tours, and installations. Timeline control, budget tracking, logistics coordination, and stakeholder communication.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://www.tc.agency/services/production-management",
  },
}

const deliverables = [
  {
    icon: DollarSign,
    title: "Budget Management",
    items: [
      "Line-item budget development and tracking",
      "Real-time spend monitoring and variance reporting",
      "Forecasting and cost-to-complete analysis",
    ],
  },
  {
    icon: Clock,
    title: "Timeline Control",
    items: [
      "Master schedule creation with dependency mapping",
      "Critical path identification and monitoring",
      "Milestone tracking across all departments",
    ],
  },
  {
    icon: Users,
    title: "Resource Optimization",
    items: [
      "Crew scheduling and labor allocation",
      "Equipment inventory and utilization tracking",
      "Cross-departmental resource balancing",
    ],
  },
  {
    icon: Truck,
    title: "Logistics Coordination",
    items: [
      "Freight and transportation management",
      "Vendor procurement and scheduling",
      "Site access, permitting, and compliance",
    ],
  },
  {
    icon: MessageSquare,
    title: "Stakeholder Communication",
    items: [
      "Regular status reporting to all stakeholders",
      "Change order documentation and approval workflows",
      "Cross-functional alignment and escalation protocols",
    ],
  },
  {
    icon: ShieldAlert,
    title: "Risk Mitigation",
    items: [
      "Proactive risk identification and contingency planning",
      "Safety compliance and incident protocols",
      "Backup systems and redundancy strategies",
    ],
  },
]

const methodology = [
  {
    phase: "Planning",
    desc: "Define scope, assemble the team, build the budget, and establish the master timeline. Every production starts with a clear operational framework that accounts for dependencies, constraints, and contingencies before a single truck rolls.",
  },
  {
    phase: "Pre-Production",
    desc: "Coordinate vendors, finalize technical specifications, and lock logistics. This is where drawings become purchase orders, concepts become contracts, and the entire production is stress-tested on paper before it happens in the real world.",
  },
  {
    phase: "Load-In",
    desc: "Manage site operations from first truck to final focus. Sequence the build, coordinate concurrent workstreams, and maintain safety standards while keeping the schedule on track. Every hour on site is accounted for.",
  },
  {
    phase: "Show Operations",
    desc: "Oversee live show execution with real-time problem solving and communication. Monitor all systems, manage crew rotations, and ensure every department is synchronized for consistent, reliable delivery night after night.",
  },
  {
    phase: "Strike",
    desc: "Reverse the build with the same rigor applied to load-in. Coordinate pack, freight, and site restoration while maintaining equipment accountability and safety protocols through the final walkthrough.",
  },
  {
    phase: "Post-Production Analysis",
    desc: "Close out the budget, document lessons learned, and deliver a comprehensive wrap report. Every project generates data that makes the next one sharper, faster, and more cost-effective.",
  },
]

const useCases = [
  "Arena tours",
  "Festival productions",
  "Corporate events",
  "Broadcast productions",
  "Theatrical installations",
  "Multi-city tours",
  "One-off spectacles",
  "Residency shows",
  "Award ceremonies",
  "Product launches",
]

export default function ProductionManagementPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.tc.agency" },
          { name: "Services", url: "https://www.tc.agency/services" },
          { name: "Production Management", url: "https://www.tc.agency/services/production-management" },
        ]}
      />
      <ServicePageSchema
        name="Production Management"
        description="End-to-end production management for live events, tours, and installations. Timeline control, budget tracking, logistics coordination, and stakeholder communication."
        url="https://www.tc.agency/services/production-management"
      />

      <main className="min-h-screen bg-black pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Breadcrumb */}
          <Link
            href="/services"
            className="-mt-1 mb-7 inline-flex items-center gap-2 py-1 text-sm text-muted-foreground transition-colors duration-300 ease-expo hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>

          {/* Header */}
          <div className="mb-16 max-w-4xl">
            <CueLabel className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">SERVICE / PRODUCTION MANAGEMENT</CueLabel>
            <h1 data-vt="title" data-reveal="rise" className="w-fit text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] mb-6">
              Production Management
            </h1>
            <p data-reveal="fade" className="text-xl text-muted-foreground leading-relaxed">
              Complete production oversight from first concept to final wrap. We manage timelines, budgets, logistics,
              and communication so that every element of your production lands exactly where it should, exactly when it
              should.
            </p>
          </div>

          {/* Overview */}
          <section className="mb-24">
            <div className="max-w-3xl">
              <h2 data-reveal="rise" className="text-2xl font-semibold tracking-[-0.03em] mb-6">Overview</h2>
              <p data-reveal="fade" className="text-muted-foreground leading-relaxed mb-4">
                Production management is the operational backbone of any live event. It is the discipline of
                coordinating people, equipment, time, and money into a single coherent plan and then executing that
                plan under pressure. TC Agency brings structured methodology and senior-level oversight to productions
                that cannot afford ambiguity or misalignment.
              </p>
              <p data-reveal="fade" className="text-muted-foreground leading-relaxed mb-4">
                We operate across the full production lifecycle. From initial budgeting and vendor selection through
                load-in sequencing, show operations, strike, and post-production closeout, every phase receives the
                same level of attention and accountability. Our production managers function as the central point of
                coordination between creative, technical, and business stakeholders.
              </p>
              <p data-reveal="fade" className="text-muted-foreground leading-relaxed mb-4">
                The result is a production that runs on schedule, stays within budget, and delivers the creative
                intent without compromise. No surprises. No gaps. No excuses.
              </p>
              <p data-reveal="fade" className="text-muted-foreground leading-relaxed mb-4">
                For corporate and public events delivered as one plan, see{" "}
                <Link href="/services/corporate-events" className="text-white underline underline-offset-4 transition-colors duration-300 ease-expo hover:text-[#00D26A]">
                  Corporate Events
                </Link>
                .
              </p>
              <p data-reveal="fade" className="text-muted-foreground leading-relaxed">
                For tour load-out, truck packing and live case scanning, see{" "}
                <Link href="/store/roadcase" className="text-white underline underline-offset-4 transition-colors duration-300 ease-expo hover:text-[#00D26A]">
                  RoadCase
                </Link>
                .
              </p>
            </div>
          </section>

          {/* Core Deliverables */}
          <section className="mb-24">
            <h2 data-reveal="rise" className="text-2xl font-semibold tracking-[-0.03em] mb-12">Core Deliverables</h2>
            <ServiceAccordion
              items={deliverables.map((category) => ({
                title: category.title,
                points: category.items,
              }))}
            />
          </section>

          {/* Methodology */}
          <section className="mb-24">
            <h2 data-reveal="rise" className="text-2xl font-semibold tracking-[-0.03em] mb-12">Methodology</h2>
            <div className="max-w-3xl">
              <div className="space-y-8">
                {methodology.map((step, i) => (
                  <div key={i} data-reveal="fade" className="flex gap-6">
                    <div className="font-mono text-zinc-500 text-sm w-8 flex-shrink-0">
                      {(i + 1).toString().padStart(2, "0")}
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{step.phase}</h3>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Use Cases */}
          <section className="mb-24">
            <h2 data-reveal="rise" className="text-2xl font-semibold tracking-[-0.03em] mb-12">Use Cases</h2>
            <div className="max-w-3xl">
              <div className="flex flex-wrap gap-3">
                {useCases.map((useCase, i) => (
                  <span
                    key={i}
                    data-reveal="fade"
                    className="inline-block px-4 py-2 border border-zinc-800 text-sm text-muted-foreground hover:border-[#00D26A]/30 hover:text-white transition-colors duration-300 ease-expo"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Related Services */}
          <section className="mb-24">
            <h2 data-reveal="rise" className="text-2xl font-semibold tracking-[-0.03em] mb-12">Related Services</h2>
            <div className="grid gap-px border border-zinc-800 bg-zinc-900 md:grid-cols-3">
              <Link
                href="/services/corporate-events"
                className="bg-black p-8 group hover:bg-zinc-900/40 transition-colors duration-300 ease-expo"
              >
                <div data-reveal="fade">
                  <div className="font-mono text-xs text-zinc-500 mb-2">Whole Event</div>
                  <h3 className="font-semibold mb-2 group-hover:text-[#00D26A] transition-colors duration-300 ease-expo">
                    Corporate Events
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Keynotes, launches, announcements and executive events, with one senior lead from brief to strike.
                  </p>
                </div>
              </Link>
              <Link
                href="/services/executive-consulting"
                className="bg-black p-8 group hover:bg-zinc-900/40 transition-colors duration-300 ease-expo"
              >
                <div data-reveal="fade">
                  <div className="font-mono text-xs text-zinc-500 mb-2">Strategic Leadership</div>
                  <h3 className="font-semibold mb-2 group-hover:text-[#00D26A] transition-colors duration-300 ease-expo">
                    Executive Consulting
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Senior oversight, risk mitigation, and decision frameworks for complex productions.
                  </p>
                </div>
              </Link>
              <Link
                href="/services/technical-direction"
                className="bg-black p-8 group hover:bg-zinc-900/40 transition-colors duration-300 ease-expo"
              >
                <div data-reveal="fade">
                  <div className="font-mono text-xs text-zinc-500 mb-2">Technical Systems</div>
                  <h3 className="font-semibold mb-2 group-hover:text-[#00D26A] transition-colors duration-300 ease-expo">
                    Technical Direction
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    System architecture, technical specifications, and engineering leadership for live events.
                  </p>
                </div>
              </Link>
            </div>
          </section>

          {/* CTA */}
          <section>
            <div data-reveal="line" aria-hidden="true" className="mb-16 h-px origin-left bg-zinc-800" />
            <div className="max-w-2xl">
              <h2 data-reveal="rise" className="text-2xl font-semibold tracking-[-0.03em] mb-4">Start a Project</h2>
              <p data-reveal="fade" className="text-muted-foreground mb-8">
                Let's talk about your next production. Whether it's a single show or a global tour, we bring the
                structure, accountability, and operational discipline to deliver it on time and on budget.
              </p>
              <Link
                data-reveal="fade"
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#00D26A] text-black font-medium hover:bg-[#00b85c] transition-colors duration-300 ease-expo"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
