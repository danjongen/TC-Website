import type { ReactNode } from "react"
import { BUYER_FACTS } from "@/lib/buyer-facts"

const anchorClass = "text-white transition-colors duration-300 ease-expo hover:text-[#00D26A]"

export function BuyerFacts({ contact = false }: { contact?: boolean }) {
  const rows: [string, ReactNode][] = [
    ["Where", BUYER_FACTS.where],
    ["Cost", BUYER_FACTS.cost],
    ["Notice", BUYER_FACTS.notice],
    ["Reply", BUYER_FACTS.reply],
  ]
  if (contact) {
    rows.push([
      "Contact",
      <>
        <a href="tel:+13137089185" className={anchorClass}>
          +1 313 708 9185
        </a>{" "}
        or{" "}
        <a href="mailto:info@tc.agency" className={anchorClass}>
          info@tc.agency
        </a>
      </>,
    ])
  }

  return (
    <dl className="border-t border-zinc-800">
      {rows.map(([label, value]) => (
        <div key={label} data-reveal="fade" className="grid gap-1 border-b border-zinc-800 py-5 sm:grid-cols-4 sm:gap-6">
          <dt className="text-sm text-zinc-500 sm:pt-0.5">{label}</dt>
          <dd className="text-base leading-relaxed text-zinc-300 sm:col-span-3">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
