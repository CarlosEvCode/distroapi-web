import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  fetchDistro,
  fetchDistroReleases,
  fetchDistros,
  getDifficultyInfo,
  getFamilyColor,
  formatTags,
  type Distro,
  type Release,
} from "@/lib/api";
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
  const difficultyInfo = getDifficultyInfo(distro.difficulty);
  const familyColor = getFamilyColor(distro.family);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link
        href="/distros"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>

      <div className="mt-8">
        <div className="flex items-start gap-6">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted">
            {distro.logo_url ? (
              <Image
                src={distro.logo_url}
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

          <div className="flex-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">{distro.name}</h1>
                <p className="mt-1 text-muted-foreground">
                  Founded {distro.founded_year}
                  {distro.origin_country && ` in ${distro.origin_country}`}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className={`rounded px-2 py-1 text-xs ${familyColor}`}>{distro.family}</span>
                <span className={`rounded px-2 py-1 text-xs ${difficultyInfo.color}`}>
                  {difficultyInfo.label}
                </span>
                {distro.is_rolling && (
                  <span className="rounded bg-cyan-500/10 px-2 py-1 text-xs text-cyan-600 dark:text-cyan-400">
                    rolling
                  </span>
                )}
                {distro.is_verified && (
                  <span className="rounded bg-emerald-500/10 px-2 py-1 text-xs text-emerald-600 dark:text-emerald-400">
                    verified
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 leading-relaxed text-muted-foreground">{distro.description}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <a href={distro.website} target="_blank" rel="noopener noreferrer">
              <Globe className="mr-2 h-4 w-4" />
              Website
            </a>
          </Button>
          {distro.wikipedia_url && (
            <Button variant="outline" asChild>
              <a href={distro.wikipedia_url} target="_blank" rel="noopener noreferrer">
                <BookOpen className="mr-2 h-4 w-4" />
                Wikipedia
              </a>
            </Button>
          )}
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Core</p>
          <p className="mt-2 text-sm">Family: <span className="font-medium">{distro.family}</span></p>
          <p className="mt-1 text-sm">Status: <span className="font-medium">{distro.status}</span></p>
          <p className="mt-1 text-sm">Based on: <span className="font-medium">{distro.based_on ?? "-"}</span></p>
          <p className="mt-1 text-sm">Developer: <span className="font-medium">{distro.developer ?? "-"}</span></p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Technical</p>
          <p className="mt-2 text-sm">Package manager: <span className="font-medium">{distro.package_manager}</span></p>
          <p className="mt-1 text-sm">Init system: <span className="font-medium">{distro.init_system}</span></p>
          <p className="mt-1 text-sm">Display server: <span className="font-medium">{distro.display_server}</span></p>
          <p className="mt-1 text-sm">Architectures: <span className="font-medium">{formatTags(distro.supported_arch)}</span></p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Desktop UX</p>
          <p className="mt-2 text-sm">Default DE: <span className="font-medium">{distro.default_de ?? "-"}</span></p>
          <p className="mt-1 text-sm">Desktop options: <span className="font-medium">{formatTags(distro.available_des)}</span></p>
          <p className="mt-1 text-sm">GUI installer: <span className="font-medium">{distro.has_gui_installer ? "yes" : "no"}</span></p>
          <p className="mt-1 text-sm">Live ISO: <span className="font-medium">{distro.has_live_iso ? "yes" : "no"}</span></p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Audience & flags</p>
          <p className="mt-2 text-sm">Target: <span className="font-medium">{formatTags(distro.target)}</span></p>
          <p className="mt-1 text-sm">Immutable: <span className="font-medium">{distro.is_immutable ? "yes" : "no"}</span></p>
          <p className="mt-1 text-sm">Privacy focused: <span className="font-medium">{distro.is_privacy_focused ? "yes" : "no"}</span></p>
          <p className="mt-1 text-sm">Security focused: <span className="font-medium">{distro.is_security_focused ? "yes" : "no"}</span></p>
        </div>
      </div>

      {releases.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold">Releases</h2>
          <div className="mt-4 space-y-2">
            {releases.map((release: Release) => (
              <div
                key={`${release.distro_id}-${release.version}`}
                className="flex items-center justify-between rounded-lg border px-4 py-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">v{release.version}</span>
                    {release.codename && (
                      <span className="text-sm text-muted-foreground">{release.codename}</span>
                    )}
                    {release.is_lts && (
                      <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-xs text-emerald-600 dark:text-emerald-400">
                        LTS
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {new Date(release.release_date).toLocaleDateString()}
                    {release.eol_date && ` · EOL ${new Date(release.eol_date).toLocaleDateString()}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
