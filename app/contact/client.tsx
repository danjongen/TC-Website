"use client"

import { Suspense } from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { BuyerFacts } from "@/components/buyer-facts"
import { BreadcrumbSchema } from "@/components/structured-data"
import { CueLabel } from "@/components/motion/cue-label"

export function ContactPageClient() {
  return (
    <main className="min-h-screen bg-black text-white">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.tc.agency" },
          { name: "Contact", url: "https://www.tc.agency/contact" },
        ]}
      />

      <Navbar />

      {/* Hero */}
      <section className="pt-40 md:pt-48 pb-[14vh]">
        <div className="container mx-auto px-6">
          <div className="max-w-xl">
            <CueLabel index="05" className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
              CONTACT
            </CueLabel>
            <h1
              data-vt="title"
              data-reveal="rise"
              className="w-fit text-5xl md:text-7xl font-semibold tracking-[-0.03em] text-white mb-8"
            >
              Tell us about your event
            </h1>
            <p data-reveal="fade" className="text-lg leading-relaxed text-zinc-400">
              Tell us the date, the venue and what has to happen, and we&apos;ll take it from there.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-[18vh]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Contact Form */}
            <div id="contact-form">
              <p data-reveal="fade" className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
                SEND US A MESSAGE
              </p>
              <Suspense
                fallback={
                  <div className="h-96 animate-pulse border border-zinc-800 bg-zinc-900/40" />
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Contact Info */}
            <div>
              <p data-reveal="fade" className="mb-6 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
                DIRECT CONTACT
              </p>

              <div className="space-y-10">
                <div data-reveal="fade">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 mb-2">EMAIL</p>
                  <a
                    href="mailto:info@tc.agency"
                    className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-white transition-colors duration-300 ease-expo hover:text-[#00D26A]"
                  >
                    info@tc.agency
                  </a>
                </div>
                <div data-reveal="line" className="h-px origin-left bg-zinc-900" aria-hidden="true" />
                <div data-reveal="fade">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 mb-2">PHONE</p>
                  <a
                    href="tel:+13137089185"
                    className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-white transition-colors duration-300 ease-expo hover:text-[#00D26A]"
                  >
                    +1 313 708 9185
                  </a>
                </div>
                <div data-reveal="line" className="h-px origin-left bg-zinc-900" aria-hidden="true" />
                <div data-reveal="fade">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 mb-2">LOCATION</p>
                  <p className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-white">Detroit, MI</p>
                </div>
              </div>

              <div className="mt-16 max-w-xl">
                <h2 data-reveal="fade" className="mb-6 text-xl font-semibold text-white">
                  Before you write
                </h2>
                <BuyerFacts />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
