import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";

export const metadata: Metadata = {
  title: "Documentation - DistroAPI",
  description: "API documentation for DistroAPI",
};

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Documentation</h1>
      <p className="mt-2 text-muted-foreground">
        Learn how to use DistroAPI
      </p>

      {/* Base URL */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold">Base URL</h2>
        <div className="mt-4">
          <CodeBlock code="https://distroapi.netlify.app/v1" />
        </div>
      </section>

      {/* Endpoints */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold">Endpoints</h2>
        
        <div className="mt-6 space-y-6">
          {/* Health */}
          <div className="rounded-lg border">
            <div className="flex items-center gap-3 border-b px-4 py-3">
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                GET
              </span>
              <code className="text-sm">/v1/health</code>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm text-muted-foreground">Check API status</p>
            </div>
          </div>

          {/* List Distros */}
          <div className="rounded-lg border">
            <div className="flex items-center gap-3 border-b px-4 py-3">
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                GET
              </span>
              <code className="text-sm">/v1/distros</code>
            </div>
            <div className="px-4 py-3 space-y-3">
              <p className="text-sm text-muted-foreground">List all distributions</p>
              <div className="text-sm">
                <p className="font-medium">Query Parameters:</p>
                <ul className="mt-2 space-y-1 text-muted-foreground">
                  <li><code>family</code> - Filter by family (debian, arch, rhel)</li>
                  <li><code>difficulty</code> - Filter by difficulty (beginner, intermediate, advanced)</li>
                  <li><code>isRolling</code> - Filter rolling releases (true/false)</li>
                  <li><code>limit</code> - Results per page (default: 25, max: 100)</li>
                  <li><code>offset</code> - Skip results for pagination</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Get Distro */}
          <div className="rounded-lg border">
            <div className="flex items-center gap-3 border-b px-4 py-3">
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                GET
              </span>
              <code className="text-sm">/v1/distros/:slug</code>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm text-muted-foreground">Get a specific distribution by slug</p>
            </div>
          </div>

          {/* Get Releases */}
          <div className="rounded-lg border">
            <div className="flex items-center gap-3 border-b px-4 py-3">
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                GET
              </span>
              <code className="text-sm">/v1/distros/:slug/releases</code>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm text-muted-foreground">Get releases for a distribution</p>
            </div>
          </div>

          {/* Random */}
          <div className="rounded-lg border">
            <div className="flex items-center gap-3 border-b px-4 py-3">
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                GET
              </span>
              <code className="text-sm">/v1/distros/random</code>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm text-muted-foreground">Get a random distribution</p>
            </div>
          </div>

          {/* Stats */}
          <div className="rounded-lg border">
            <div className="flex items-center gap-3 border-b px-4 py-3">
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                GET
              </span>
              <code className="text-sm">/v1/stats</code>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm text-muted-foreground">Get API statistics</p>
            </div>
          </div>
        </div>
      </section>

      {/* Examples */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold">Examples</h2>
        <div className="mt-4 space-y-4">
          <CodeBlock
            language="bash"
            code={`# Get all distributions
curl https://distroapi.netlify.app/v1/distros

# Filter by family
curl "https://distroapi.netlify.app/v1/distros?family=debian"

# Filter by difficulty
curl "https://distroapi.netlify.app/v1/distros?difficulty=beginner"

# Get a specific distro
curl https://distroapi.netlify.app/v1/distros/ubuntu

# Get releases
curl https://distroapi.netlify.app/v1/distros/ubuntu/releases

# Get stats
curl https://distroapi.netlify.app/v1/stats`}
          />
        </div>
      </section>

      {/* Response Format */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold">Response Format</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          All responses are JSON with a consistent structure.
        </p>
        <div className="mt-4">
          <CodeBlock
            language="json"
            code={`{
  "success": true,
  "data": {
    "slug": "ubuntu",
    "name": "Ubuntu",
    "description": "Ubuntu is a Linux distribution based on Debian...",
    "family": "debian",
    "basedOn": "debian",
    "packageManager": "apt",
    "initSystem": "systemd",
    "defaultDE": "GNOME",
    "difficulty": "beginner",
    "isRolling": false,
    "targetAudience": ["desktop", "server", "cloud"],
    "architectures": ["x86_64", "arm64"],
    "website": "https://ubuntu.com",
    "logoUrl": "https://upload.wikimedia.org/...",
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Ubuntu",
    "foundedYear": 2004,
    "origin": "UK",
    "active": true
  }
}`}
          />
        </div>
      </section>

      {/* Distro Fields */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold">Distro Fields</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="pb-2 pr-4 font-medium">Field</th>
                <th className="pb-2 pr-4 font-medium">Type</th>
                <th className="pb-2 font-medium">Description</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b">
                <td className="py-2 pr-4"><code>slug</code></td>
                <td className="py-2 pr-4">string</td>
                <td className="py-2">Unique identifier</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>name</code></td>
                <td className="py-2 pr-4">string</td>
                <td className="py-2">Display name</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>description</code></td>
                <td className="py-2 pr-4">string</td>
                <td className="py-2">Brief description</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>family</code></td>
                <td className="py-2 pr-4">string</td>
                <td className="py-2">Distro family</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>basedOn</code></td>
                <td className="py-2 pr-4">string | null</td>
                <td className="py-2">Parent distro/family</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>packageManager</code></td>
                <td className="py-2 pr-4">string</td>
                <td className="py-2">Package manager</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>initSystem</code></td>
                <td className="py-2 pr-4">string</td>
                <td className="py-2">Init system</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>defaultDE</code></td>
                <td className="py-2 pr-4">string | null</td>
                <td className="py-2">Default desktop environment</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>difficulty</code></td>
                <td className="py-2 pr-4">string</td>
                <td className="py-2">beginner, intermediate, advanced</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>isRolling</code></td>
                <td className="py-2 pr-4">boolean</td>
                <td className="py-2">Rolling release model</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>targetAudience</code></td>
                <td className="py-2 pr-4">string[]</td>
                <td className="py-2">Intended usage profiles</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>architectures</code></td>
                <td className="py-2 pr-4">string[]</td>
                <td className="py-2">Supported CPU architectures</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>website</code></td>
                <td className="py-2 pr-4">string</td>
                <td className="py-2">Official distro website</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>logoUrl</code></td>
                <td className="py-2 pr-4">string | null</td>
                <td className="py-2">Logo image URL</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>wikipediaUrl</code></td>
                <td className="py-2 pr-4">string | null</td>
                <td className="py-2">Wikipedia page URL</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>foundedYear</code></td>
                <td className="py-2 pr-4">number</td>
                <td className="py-2">Year founded</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4"><code>origin</code></td>
                <td className="py-2 pr-4">string | null</td>
                <td className="py-2">Country/region of origin</td>
              </tr>
              <tr>
                <td className="py-2 pr-4"><code>active</code></td>
                <td className="py-2 pr-4">boolean</td>
                <td className="py-2">Whether distro is currently active</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-12 rounded-lg border bg-muted/50 p-6 text-center">
        <p className="font-medium">Ready to try it?</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Test endpoints in the interactive playground
        </p>
        <div className="mt-4">
          <Button asChild>
            <Link href="/playground">
              Open Playground
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
