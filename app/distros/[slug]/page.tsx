import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { fetchDistro, fetchDistroReleases, fetchDistros, getDifficultyInfo, getFamilyColor, formatTargetAudience, type Distro, type Release } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Globe, BookOpen } from "lucide-react";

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
  const targetAudience = distro.targetAudience || [];
  const architectures = distro.architectures || [];
  const difficultyInfo = getDifficultyInfo(distro.difficulty);
  const familyColor = getFamilyColor(distro.family);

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
        <div className="flex items-start gap-6">
          {/* Logo */}
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted">
            {distro.logoUrl ? (
              <Image
                src={distro.logoUrl}
                alt={`${distro.name} logo`}
                fill
                className="object-contain p-2"
                sizes="80px"
                unoptimized
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-muted-foreground">
                {distro.name.charAt(0)}
              </div>
            )}
          </div>
          
          {/* Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">{distro.name}</h1>
                <p className="mt-1 text-muted-foreground">
                  Founded {distro.foundedYear}
                  {distro.origin && ` in ${distro.origin}`}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className={`rounded px-2 py-1 text-xs ${familyColor}`}>
                  {distro.family}
                </span>
                <span className={`rounded px-2 py-1 text-xs ${difficultyInfo.color}`}>
                  {difficultyInfo.label}
                </span>
                {distro.isRolling && (
                  <span className="rounded bg-cyan-500/10 px-2 py-1 text-xs text-cyan-600 dark:text-cyan-400">
                    rolling
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <p className="mt-6 leading-relaxed text-muted-foreground">{distro.description}</p>
        
        {/* Action buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          {distro.website && (
            <Button asChild>
              <a href={distro.website} target="_blank" rel="noopener noreferrer">
                <Globe className="mr-2 h-4 w-4" />
                Website
              </a>
            </Button>
          )}
          {distro.wikipediaUrl && (
            <Button variant="outline" asChild>
              <a href={distro.wikipediaUrl} target="_blank" rel="noopener noreferrer">
                <BookOpen className="mr-2 h-4 w-4" />
                Wikipedia
              </a>
            </Button>
          )}
          <Button variant="outline" asChild>
            <Link href="/playground">Playground</Link>
          </Button>
        </div>
      </div>

      {/* Target Audience & Architectures */}
      {(targetAudience.length > 0 || architectures.length > 0) && (
        <div className="mt-10 flex flex-wrap gap-8">
          {targetAudience.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Target Audience</h3>
              <p className="mt-1 font-medium">{formatTargetAudience(targetAudience)}</p>
            </div>
          )}
          {architectures.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Architectures</h3>
              <p className="mt-1 font-mono text-sm">{architectures.join(", ")}</p>
            </div>
          )}
        </div>
      )}

      {/* Details */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold">Technical Details</h2>
        <dl className="mt-4 grid grid-cols-2 gap-4">
          <div className="rounded-lg border px-4 py-3">
            <dt className="text-sm text-muted-foreground">Package Manager</dt>
            <dd className="mt-1 font-mono">{distro.packageManager}</dd>
          </div>
          <div className="rounded-lg border px-4 py-3">
            <dt className="text-sm text-muted-foreground">Init System</dt>
            <dd className="mt-1 font-mono">{distro.initSystem}</dd>
          </div>
          {distro.basedOn && (
            <div className="rounded-lg border px-4 py-3">
              <dt className="text-sm text-muted-foreground">Based On</dt>
              <dd className="mt-1 font-medium capitalize">{distro.basedOn}</dd>
            </div>
          )}
          {distro.defaultDE && (
            <div className="rounded-lg border px-4 py-3">
              <dt className="text-sm text-muted-foreground">Default Desktop</dt>
              <dd className="mt-1 font-medium">{distro.defaultDE}</dd>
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
                key={`${release.distroSlug}-${release.version}`}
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
                    {release.isLTS && (
                      <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-xs text-emerald-600 dark:text-emerald-400">
                        LTS
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {new Date(release.releaseDate).toLocaleDateString()}
                    {release.eolDate && ` · EOL ${new Date(release.eolDate).toLocaleDateString()}`}
                  </p>
                </div>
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
