import { buildLlmsTxt } from "@/lib/llms"

// A plain-text summary of the site for AI tools (llmstxt.org), built at deploy time.
export const dynamic = "force-static"

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
