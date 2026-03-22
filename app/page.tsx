import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";

const endpoints = [
  { method: "GET", path: "/v1/distros", description: "List all distributions" },
  { method: "GET", path: "/v1/distros/:slug", description: "Get distro details" },
  { method: "GET", path: "/v1/distros/:slug/releases", description: "Get releases" },
  { method: "GET", path: "/v1/distros/random", description: "Random distro" },
  { method: "GET", path: "/v1/stats", description: "API statistics" },
];

const exampleResponse = `{
  "success": true,
  "data": {
    "id": "ubuntu",
    "slug": "ubuntu",
    "name": "Ubuntu",
    "description": "Ubuntu is a Linux distribution based on Debian...",
    "family": "debian",
    "based_on": "debian",
    "package_manager": "apt",
    "difficulty": "beginner",
    "is_rolling": false,
    "target": ["desktop", "server", "cloud"],
    "supported_arch": ["x86_64", "arm64"],
    "website": "https://ubuntu.com",
    "logo_url": "https://upload.wikimedia.org/...",
    "founded_year": 2004,
    "origin_country": "South Africa",
    "is_verified": true
  }
}`;

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      {/* Hero */}
      <section className="py-20 md:py-32">
        <p className="text-sm text-muted-foreground">Open Source API</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Linux Distributions API
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          A free REST API with detailed information about 80+ Linux distributions. 
          No authentication required.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/docs">
              Documentation
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/playground">Playground</Link>
          </Button>
        </div>
      </section>

      {/* Example */}
      <section className="pb-20">
        <div className="rounded-lg border bg-card">
          <div className="flex items-center gap-2 border-b px-4 py-3">
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
              <div className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
              <div className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
            </div>
            <span className="ml-2 text-xs text-muted-foreground">Terminal</span>
          </div>
          <div className="p-4 space-y-4">
            <CodeBlock
              language="bash"
              code="curl https://distroapi.netlify.app/v1/distros/ubuntu"
            />
            <CodeBlock language="json" code={exampleResponse} />
          </div>
        </div>
      </section>

      {/* Endpoints */}
      <section className="border-t py-20">
        <h2 className="text-2xl font-bold tracking-tight">Endpoints</h2>
        <p className="mt-2 text-muted-foreground">
          Simple REST endpoints returning JSON
        </p>
        <div className="mt-8 space-y-2">
          {endpoints.map((endpoint) => (
            <div
              key={endpoint.path}
              className="flex items-center gap-4 rounded-lg border px-4 py-3 transition-colors hover:bg-accent"
            >
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                {endpoint.method}
              </span>
              <code className="flex-1 font-mono text-sm">{endpoint.path}</code>
              <span className="hidden text-sm text-muted-foreground md:block">
                {endpoint.description}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Button variant="outline" asChild>
            <Link href="/docs">
              View documentation
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="border-t py-20">
        <h2 className="text-2xl font-bold tracking-tight">Why DistroAPI?</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-semibold">No Auth Required</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Start making requests immediately. No API keys, no signup.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Comprehensive Data</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              80+ distros with descriptions, logos, architectures, and metadata.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Open Source</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              MIT licensed. Contribute on GitHub or self-host.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t py-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight">Ready to start?</h2>
          <p className="mt-2 text-muted-foreground">
            Try the API in your browser or read the docs.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button asChild>
              <Link href="/playground">Try Playground</Link>
            </Button>
            <Button variant="outline" asChild>
              <a
                href="https://github.com/CarlosEvCode/distroapi"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
