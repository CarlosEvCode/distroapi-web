import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";

export const metadata: Metadata = {
  title: "Documentation - DistroAPI",
  description: "API documentation for DistroAPI v2 schema",
};

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Documentation</h1>
      <p className="mt-2 text-muted-foreground">
        DistroAPI now serves the restructured v2 data model.
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Base URL</h2>
        <div className="mt-4">
          <CodeBlock code="https://distroapi.netlify.app/v1" />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Core Endpoints</h2>
        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <p><code>GET /v1/health</code></p>
          <p><code>GET /v1/distros</code></p>
          <p><code>GET /v1/distros/:slug</code></p>
          <p><code>GET /v1/distros/:slug/releases</code></p>
          <p><code>GET /v1/distros/random</code></p>
          <p><code>GET /v1/stats</code></p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">List Filters</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="pb-2 pr-4 font-medium">Param</th>
                <th className="pb-2 pr-4 font-medium">Type</th>
                <th className="pb-2 font-medium">Values</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b"><td className="py-2 pr-4"><code>family</code></td><td>string</td><td>debian, arch, rpm, gentoo, independent...</td></tr>
              <tr className="border-b"><td className="py-2 pr-4"><code>difficulty</code></td><td>string</td><td>beginner, intermediate, expert</td></tr>
              <tr className="border-b"><td className="py-2 pr-4"><code>is_rolling</code></td><td>boolean</td><td>true | false</td></tr>
              <tr className="border-b"><td className="py-2 pr-4"><code>status</code></td><td>string</td><td>active, discontinued, dormant</td></tr>
              <tr className="border-b"><td className="py-2 pr-4"><code>is_verified</code></td><td>boolean</td><td>true | false</td></tr>
              <tr className="border-b"><td className="py-2 pr-4"><code>limit</code></td><td>number</td><td>default 25, max 100</td></tr>
              <tr><td className="py-2 pr-4"><code>offset</code></td><td>number</td><td>pagination offset</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Examples</h2>
        <div className="mt-4">
          <CodeBlock
            language="bash"
            code={`# List distros
curl https://distroapi.netlify.app/v1/distros

# Filter by verified + rolling
curl "https://distroapi.netlify.app/v1/distros?is_verified=true&is_rolling=true"

# Get one distro
curl https://distroapi.netlify.app/v1/distros/ubuntu

# Get releases
curl https://distroapi.netlify.app/v1/distros/ubuntu/releases`}
          />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Distro Example</h2>
        <div className="mt-4">
          <CodeBlock
            language="json"
            code={`{
  "success": true,
  "data": {
    "id": "ubuntu",
    "slug": "ubuntu",
    "name": "Ubuntu",
    "logo_url": "https://...",
    "website": "https://ubuntu.com",
    "founded_year": 2004,
    "family": "debian",
    "package_manager": "apt",
    "init_system": "systemd",
    "is_rolling": false,
    "difficulty": "beginner",
    "target": ["desktop", "server"],
    "is_verified": true
  }
}`}
          />
        </div>
      </section>

      <section className="mt-12 rounded-lg border bg-muted/50 p-6 text-center">
        <p className="font-medium">Need a quick test?</p>
        <p className="mt-1 text-sm text-muted-foreground">Use the interactive playground with v2 filters.</p>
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
