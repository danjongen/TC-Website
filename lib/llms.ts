import { FEATURED_PROJECTS } from "@/lib/work"
import { BUYER_FACTS } from "@/lib/buyer-facts"

const SITE = "https://www.tc.agency"

/*
 * Every line here repeats something the site already says on the linked page.
 * AI tools repeat this file as fact, so nothing goes in that a page does not back.
 */

const SERVICES: [string, string, string][] = [
  ["Event Production in Detroit", "/event-production-detroit", "Corporate events, launches and live broadcasts produced in Detroit."],
  ["Corporate Events", "/services/corporate-events", "End-to-end delivery for keynotes, launches, announcements and executive events."],
  ["Technical Direction", "/services/technical-direction", "End-to-end technical leadership. One point of control for all production systems."],
  ["Production Management", "/services/production-management", "Complete production oversight: timeline, budget and logistics."],
  ["Executive & Strategic Consulting", "/services/executive-consulting", "Leadership for productions that demand clarity and certainty."],
  ["Design & Visualization", "/services/design-visualization", "From concept to technical blueprint. Accurate visualization before build begins."],
  ["3D Scanning & Surveying", "/services/3d-scanning", "3D venue scanning and real-time visualization."],
  ["Aerial Surveying", "/services/aerial-surveying", "Aerial data capture for venue and site analysis."],
  ["Unreal Engine Integration", "/services/unreal-engine", "Real-time rendering, virtual production and LED content workflows."],
  ["System Integration", "/services/system-integration", "Production technology connected into one system and one interface."],
  ["Workflow Automation", "/services/workflow-automation", "Custom automation that removes manual production tasks."],
  ["Custom Fabrication", "/services/custom-fabrication", "Custom-engineered hardware for productions."],
  ["Network Installation", "/network", "UniFi network design, installation and management for offices, schools, studios and venues in Metro Detroit."],
]

const CASE_STUDIES: [string, string, string][] = [
  [
    "Powering a Flying Stage Element in an RF Nightmare",
    "/insights/ufo-pod-touring-control-infrastructure",
    "Backstreet Boys, Into The Millennium at Sphere, Las Vegas: wireless power, control and timecode for a flying stage element.",
  ],
  [
    "Michigan Central Station: From station scan to event plan",
    "/insights/michigan-central-station-scan-to-event-plan",
    "A 3D scan of the station became a venue model, renders for an upcoming event and accurate CAD plans.",
  ],
]

const PRODUCTS: [string, string, string][] = [
  ["Power Symbols", "/store/power-symbols", "Vectorworks plug-in (beta): editable production power symbols and a coordinated Power Distribution Schedule."],
  ["Layout Points + Datum Label Studio", "/store/layout-points", "Place and number layout points in Vectorworks, export one field package, then review and print datum labels on a Mac."],
  ["RoadCase", "/store/roadcase", "Tour load-out software: one case list from Excel import and truck packing through scanning, labels and freight paperwork."],
  ["TC SSL Shelf", "/sslshelf", "A 3D-printed console shelf for the top rail of SSL Live consoles."],
]

const line = ([name, path, note]: [string, string, string]) => `- [${name}](${SITE}${path}): ${note}`

export function buildLlmsTxt() {
  const work = FEATURED_PROJECTS.map((p) =>
    line([p.title, p.href, [p.role, p.client].filter(Boolean).join(", ")]),
  )

  return [
    "# Technically Creative (TC Agency)",
    "",
    "> Detroit production company for corporate events, live shows and broadcasts. Technically Creative runs the whole production, from first brief to strike, with one senior lead: event production, technical direction and production engineering, wherever the show is.",
    "",
    `- Where: ${BUYER_FACTS.where}`,
    `- Cost: ${BUYER_FACTS.cost}`,
    `- Notice: ${BUYER_FACTS.notice}`,
    `- Reply: ${BUYER_FACTS.reply}`,
    "- Contact: info@tc.agency, +1 313 708 9185",
    `- Start a project: ${SITE}/contact`,
    "",
    "## Services",
    "",
    ...SERVICES.map(line),
    "",
    "## Selected work",
    "",
    ...work,
    `- [Full portfolio](${SITE}/portfolio)`,
    "",
    "## Case studies",
    "",
    ...CASE_STUDIES.map(line),
    "",
    "## Software and products",
    "",
    ...PRODUCTS.map(line),
    "",
    "## Company",
    "",
    `- [About Technically Creative and Daniel Jongen](${SITE}/about)`,
    `- [How we work](${SITE}/how-we-work)`,
    `- [Our approach](${SITE}/approach)`,
    `- [Insights](${SITE}/insights)`,
    "",
  ].join("\n")
}
