import { Metadata } from "next";
import Link from "next/link";
import { fetchDistros, fetchStats, type Distro } from "@/lib/api";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Distros - DistroAPI",
  description: "Browse all Linux distributions",
};

export const revalidate = 3600;

export default async function DistrosPage() {
  const [distrosRes, statsRes] = await Promise.all([
    fetchDistros({ limit: 100 }),
    fetchStats(),
  ]);

  const distros = distrosRes.data || [];
  const stats = statsRes.data;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Distributions</h1>
      <p className="mt-2 text-muted-foreground">
        {stats?.totalDistros || distros.length} Linux distributions
      </p>

      {/* Stats */}
      {stats && (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-lg border px-4 py-3">
            <p className="text-2xl font-semibold">{stats.totalDistros}</p>
            <p className="text-sm text-muted-foreground">Distros</p>
          </div>
          <div className="rounded-lg border px-4 py-3">
            <p className="text-2xl font-semibold">{stats.totalReleases}</p>
            <p className="text-sm text-muted-foreground">Releases</p>
          </div>
          <div className="rounded-lg border px-4 py-3">
            <p className="text-2xl font-semibold">{stats.rollingReleaseCount}</p>
            <p className="text-sm text-muted-foreground">Rolling</p>
          </div>
          <div className="rounded-lg border px-4 py-3">
            <p className="text-2xl font-semibold">{stats.fixedReleaseCount}</p>
            <p className="text-sm text-muted-foreground">Fixed</p>
          </div>
        </div>
      )}

      {/* Distro List */}
      <div className="mt-8 space-y-2">
        {distros.map((distro: Distro) => (
          <Link
            key={distro.slug}
            href={`/distros/${distro.slug}`}
            className="group flex items-center justify-between rounded-lg border px-4 py-3 transition-colors hover:bg-accent"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3">
                <span className="font-medium">{distro.name}</span>
                <span className="text-sm text-muted-foreground">
                  v{distro.latestVersion}
                </span>
              </div>
              <p className="mt-1 truncate text-sm text-muted-foreground">
                {distro.description}
              </p>
            </div>
            <div className="ml-4 flex items-center gap-3">
              <div className="hidden items-center gap-2 text-xs text-muted-foreground md:flex">
                <span className="rounded bg-muted px-2 py-0.5">{distro.family}</span>
                <span className="rounded bg-muted px-2 py-0.5">{distro.difficulty}</span>
                {distro.isRolling && (
                  <span className="rounded bg-muted px-2 py-0.5">rolling</span>
                )}
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>

      {/* By Family */}
      {stats && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold">By Family</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {Object.entries(stats.byFamily).map(([family, count]) => (
              <span
                key={family}
                className="rounded-md bg-muted px-3 py-1.5 text-sm"
              >
                {family} <span className="text-muted-foreground">({count})</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
