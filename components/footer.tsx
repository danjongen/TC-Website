import Link from "next/link"

const linkClass = "block text-sm text-zinc-400 transition-colors duration-300 ease-expo hover:text-white"

export function Footer() {
  return (
    <footer className="py-16 border-t border-zinc-800 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div data-reveal="fade" className="md:col-span-2">
            <div className="font-mono text-sm font-bold mb-4 text-white">TECHNICALLY_CREATIVE</div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-md">
              Detroit production company for corporate events, live shows and broadcasts. We run the whole
              production, from first brief to strike.
            </p>
          </div>

          {/* Services */}
          <div data-reveal="fade">
            <h4 className="font-mono text-xs uppercase tracking-wide text-zinc-400 mb-4">Services</h4>
            <div className="space-y-2">
              <Link href="/services/corporate-events" className={linkClass}>
                Corporate Events
              </Link>
              <Link href="/event-production-detroit" className={linkClass}>
                Event Production in Detroit
              </Link>
              <Link href="/services/executive-consulting" className={linkClass}>
                Executive Consulting
              </Link>
              <Link href="/services/workflow-automation" className={linkClass}>
                Workflow Automation
              </Link>
              <Link href="/services/unreal-engine" className={linkClass}>
                Unreal Engine
              </Link>
              <Link href="/services/3d-scanning" className={linkClass}>
                3D Scanning
              </Link>
            </div>
          </div>

          {/* Company */}
          <div data-reveal="fade">
            <h4 className="font-mono text-xs uppercase tracking-wide text-zinc-400 mb-4">Company</h4>
            <div className="space-y-2">
              <Link href="/about" className={linkClass}>
                About TC Agency
              </Link>
              <Link href="/approach" className={linkClass}>
                Our Approach
              </Link>
              <Link href="/how-we-work" className={linkClass}>
                How We Work
              </Link>
              <Link href="/about#daniel-jongen" className={linkClass}>
                Meet Daniel Jongen
              </Link>
              <Link href="/portfolio" className={linkClass}>
                Portfolio
              </Link>
              <Link href="/insights" className={linkClass}>
                Insights
              </Link>
              <Link href="/store" className={linkClass}>
                Store
              </Link>
              <Link href="/contact" className={linkClass}>
                Contact
              </Link>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="py-8 border-t border-zinc-800 mb-8">
          <div data-reveal="fade" className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-zinc-400 mb-1">Email</p>
              <a
                href="mailto:info@tc.agency"
                className="text-white transition-colors duration-300 ease-expo hover:text-[#00D26A]"
              >
                info@tc.agency
              </a>
            </div>
            <div>
              <p className="text-zinc-400 mb-1">Phone</p>
              <a
                href="tel:+13137089185"
                className="text-white transition-colors duration-300 ease-expo hover:text-[#00D26A]"
              >
                +1 313 708 9185
              </a>
            </div>
            <div>
              <p className="text-zinc-400 mb-1">Location</p>
              <p className="text-white">Detroit, MI</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} Technically Creative LLC. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-zinc-400">
            <Link href="/privacy-policy" className="transition-colors duration-300 ease-expo hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="transition-colors duration-300 ease-expo hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
