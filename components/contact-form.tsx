"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import Script from "next/script"
import { useRouter, useSearchParams } from "next/navigation"
import { useFormStatus } from "react-dom"
import { submitContactForm } from "@/app/actions/contact"
import { Loader2 } from "lucide-react"
import { CueLabel } from "@/components/motion/cue-label"

const MATRIX_GREEN = "#00D26A"

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full py-4 text-black font-medium transition-[scale,opacity] duration-150 ease-expo disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:scale-[1.02]"
      style={{ backgroundColor: MATRIX_GREEN }}
    >
      {pending ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Sending...
        </>
      ) : (
        "Send Message"
      )}
    </button>
  )
}

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

export function ContactForm() {
  const [state, formAction] = useActionState(submitContactForm, null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const sourceParam = searchParams.get("source")
  const source =
    sourceParam === "power-symbols-beta" || sourceParam === "network-survey"
      ? sourceParam
      : ""
  const isPowerSymbolsBeta = source === "power-symbols-beta"
  const isNetworkSurvey = source === "network-survey"
  // time-trap: bots submit instantly; humans take seconds.
  // Elapsed time is measured entirely on the client clock and written at
  // submit time, so server/client clock skew can never block a human.
  const [mountedAt] = useState(() => Date.now())
  const elapsedRef = useRef<HTMLInputElement>(null)

  // On a successful submission, take the visitor to the dedicated confirmation
  // page. The inline panel below renders immediately and remains as a fallback
  // if client navigation is slow or blocked, so the user always sees a result.
  useEffect(() => {
    if (state?.success) router.push("/thank-you")
  }, [state, router])

  if (state?.success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-zinc-800 bg-zinc-900/40 p-8 rounded"
      >
        <CueLabel className="mb-4 font-mono text-[11px] tracking-[0.2em] text-[#00D26A]">CONFIRMED</CueLabel>
        <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white mb-3">Message received.</h3>
        <p className="text-zinc-400 leading-relaxed">
          Thank you for reaching out. Our team reviews every inquiry personally and responds within 24 hours.
        </p>
      </div>
    )
  }

  return (
    <form
      action={formAction}
      onSubmit={() => {
        if (elapsedRef.current) elapsedRef.current.value = String(Date.now() - mountedAt)
      }}
      className="space-y-6"
    >
      <input ref={elapsedRef} type="hidden" name="form_elapsed_ms" defaultValue="" />
      <input type="hidden" name="source" value={source} />
      {/* honeypot: hidden from people; the server action drops submissions that fill it. The label says so, because
          assistants that fill in the form for someone can see it. */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this box empty</label>
        <input type="text" id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      {state?.error && (
        <div className="p-4 bg-red-900/20 border border-red-800 text-red-400 text-sm rounded">{state.error}</div>
      )}

      {isPowerSymbolsBeta && (
        <div data-reveal="fade" className="border border-zinc-800 bg-zinc-900/40 p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00D26A]">
            Power Symbols / beta access
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            This message will be clearly marked as a request for the 30-day
            Power Symbols beta.
          </p>
        </div>
      )}

      {isNetworkSurvey && (
        <div data-reveal="fade" className="border border-zinc-800 bg-zinc-900/40 p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300">
            Network / site survey request
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Tell us the type of building, roughly how big it is, what is going wrong today and when you need it fixed.
          </p>
        </div>
      )}

      {/* Name */}
      <div data-reveal="fade">
        <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 text-white placeholder:text-zinc-400 transition-colors duration-150 ease-expo focus:outline-none focus:border-zinc-500 rounded"
          placeholder="Your name"
        />
      </div>

      {/* Email */}
      <div data-reveal="fade">
        <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 text-white placeholder:text-zinc-400 transition-colors duration-150 ease-expo focus:outline-none focus:border-zinc-500 rounded"
          placeholder="email@company.com"
        />
      </div>

      {/* Message */}
      <div data-reveal="fade">
        <label htmlFor="message" className="block text-sm font-medium text-zinc-300 mb-2">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 text-white placeholder:text-zinc-400 transition-colors duration-150 ease-expo focus:outline-none focus:border-zinc-500 resize-none rounded"
          placeholder={
            isPowerSymbolsBeta
              ? "Tell us how you use Vectorworks and what you would like to test..."
              : isNetworkSurvey
                ? "Building type, approximate square footage, what isn't working, and your timeline..."
                : "Tell us about your project..."
          }
        />
      </div>

      {TURNSTILE_SITE_KEY && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="dark" />
        </>
      )}

      <div data-reveal="fade">
        <SubmitButton />
      </div>

      <p data-reveal="fade" className="text-xs text-zinc-400 text-center">We respond within 24 hours. Your information is never shared.</p>
    </form>
  )
}
