import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchDistro, fetchDistroReleases, fetchDistros, type Distro, type Release } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const res = await fetchDistros({ limit: 100 });
  return (res.data || []).map((distro: Distro) => ({
    slug: distro.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const res = await fetchDistro(slug);
  
  if (!res.success || !res.data) {
    return { title: "Not Found - DistroAPI" };
  }

  return {
    title: `${res.data.name} - DistroAPI`,
    description: res.data.description,
  };
}

export default async function DistroPage({ params }: PageProps) {
  const { slug } = await params;
  const [distroRes, releasesRes] = await Promise.all([
    fetchDistro(slug),
    fetchDistroReleases(slug),
  ]);

  if (!distroRes.success || !distroRes.data) {
    notFound();
  }

  const distro = distroRes.data;
  const releases = releasesRes.data || [];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link
        href="/distros"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>

      {/* Header */}
      <div className="mt-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{distro.name}</h1>
            <p className="mt-1 text-muted-foreground">v{distro.latestVersion}</p>
          </div>
          <div className="flex gap-2">
            <span className="rounded bg-muted px-2 py-1 text-xs">{distro.difficulty}</span>
            {distro.isRolling && (
              <span className="rounded bg-muted px-2 py-1 text-xs">rolling</span>
            )}
          </div>
        </div>
        <p className="mt-4 text-muted-foreground">{distro.description}</p>
        <div className="mt-6 flex gap-3">
          <Button asChild>
            <a href={distro.homepage} target="_blank" rel="noopener noreferrer">
              Homepage
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/playground">Playground</Link>
          </Button>
        </div>
      </div>

      {/* Details */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold">Details</h2>
        <dl className="mt-4 grid grid-cols-2 gap-4">
          <div className="rounded-lg border px-4 py-3">
            <dt className="text-sm text-muted-foreground">Family</dt>
            <dd className="mt-1 font-medium">{distro.family}</dd>
          </div>
          <div className="rounded-lg border px-4 py-3">
            <dt className="text-sm text-muted-foreground">Package Manager</dt>
            <dd className="mt-1 font-mono">{distro.packageManager}</dd>
          </div>
          <div className="rounded-lg border px-4 py-3">
            <dt className="text-sm text-muted-foreground">Init System</dt>
            <dd className="mt-1 font-mono">{distro.initSystem}</dd>
          </div>
          <div className="rounded-lg border px-4 py-3">
            <dt className="text-sm text-muted-foreground">First Release</dt>
            <dd className="mt-1 font-medium">{distro.firstRelease}</dd>
          </div>
          <div className="rounded-lg border px-4 py-3">
            <dt className="text-sm text-muted-foreground">Country</dt>
            <dd className="mt-1 font-medium">{distro.country}</dd>
          </div>
          {distro.defaultDesktop && (
            <div className="rounded-lg border px-4 py-3">
              <dt className="text-sm text-muted-foreground">Desktop</dt>
              <dd className="mt-1 font-medium">{distro.defaultDesktop}</dd>
            </div>
          )}
        </dl>
      </div>

      {/* Releases */}
      {releases.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold">Releases</h2>
          <div className="mt-4 space-y-2">
            {releases.map((release: Release) => (
              <div
                key={release.$id}
                className="flex items-center justify-between rounded-lg border px-4 py-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">v{release.version}</span>
                    {release.codename && (
                      <span className="text-sm text-muted-foreground">
                        {release.codename}
                      </span>
                    )}
                    {release.isLts && (
                      <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-xs text-emerald-600 dark:text-emerald-400">
                        LTS
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {release.releaseDate}
                    {release.eolDate && ` · EOL ${release.eolDate}`}
                  </p>
                </div>
                {release.downloadUrl && (
                  <a
                    href={release.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    Download
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* API */}
      <div className="mt-12 rounded-lg border bg-muted/50 p-4">
        <p className="text-sm font-medium">API Endpoints</p>
        <div className="mt-2 space-y-1 font-mono text-sm text-muted-foreground">
          <p>GET /v1/distros/{distro.slug}</p>
          <p>GET /v1/distros/{distro.slug}/releases</p>
        </div>
      </div>
    </div>
  );
}
