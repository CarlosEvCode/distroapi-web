import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  fetchDistros,
  fetchStats,
  getDifficultyInfo,
  getFamilyColor,
  type Distro,
  type DistroDifficulty,
  type DistroStatus,
} from "@/lib/api";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Distros - DistroAPI",
  description: "Browse all Linux distributions",
};

export const revalidate = 3600;

interface PageProps {
  searchParams: Promise<{
    family?: string;
    difficulty?: DistroDifficulty;
    is_rolling?: string;
    status?: DistroStatus;
    is_verified?: string;
  }>;
}

export default async function DistrosPage({ searchParams }: PageProps) {
  const filters = await searchParams;
  const is_rolling =
    filters.is_rolling === "true"
      ? true
      : filters.is_rolling === "false"
      ? false
      : undefined;
  const is_verified =
    filters.is_verified === "true"
      ? true
      : filters.is_verified === "false"
      ? false
      : undefined;

  const [distrosRes, statsRes] = await Promise.all([
    fetchDistros({
      limit: 100,
      family: filters.family,
      difficulty: filters.difficulty,
      is_rolling,
      status: filters.status,
      is_verified,
    }),
    fetchStats(),
  ]);

  const distros = distrosRes.data || [];
  const stats = statsRes.data;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Distributions</h1>
      <p className="mt-2 text-muted-foreground">
        {stats?.total || distros.length} Linux distributions in the database
      </p>

      {stats && (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-lg border px-4 py-3">
            <p className="text-2xl font-semibold">{stats.total}</p>
            <p className="text-sm text-muted-foreground">Distros</p>
          </div>
          <div className="rounded-lg border px-4 py-3">
            <p className="text-2xl font-semibold">{stats.active}</p>
            <p className="text-sm text-muted-foreground">Active</p>
          </div>
          <div className="rounded-lg border px-4 py-3">
            <p className="text-2xl font-semibold">{stats.rolling}</p>
            <p className="text-sm text-muted-foreground">Rolling</p>
          </div>
          <div className="rounded-lg border px-4 py-3">
            <p className="text-2xl font-semibold">{stats.total - stats.rolling}</p>
            <p className="text-sm text-muted-foreground">Fixed</p>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/distros" className="rounded-md border px-3 py-1.5 text-sm hover:bg-accent">
          All
        </Link>
        <Link href="/distros?family=debian" className="rounded-md border px-3 py-1.5 text-sm hover:bg-accent">
          Debian
        </Link>
        <Link href="/distros?family=arch" className="rounded-md border px-3 py-1.5 text-sm hover:bg-accent">
          Arch
        </Link>
        <Link href="/distros?difficulty=beginner" className="rounded-md border px-3 py-1.5 text-sm hover:bg-accent">
          Beginner
        </Link>
        <Link href="/distros?difficulty=expert" className="rounded-md border px-3 py-1.5 text-sm hover:bg-accent">
          Expert
        </Link>
        <Link href="/distros?is_rolling=true" className="rounded-md border px-3 py-1.5 text-sm hover:bg-accent">
          Rolling
        </Link>
        <Link href="/distros?is_verified=true" className="rounded-md border px-3 py-1.5 text-sm hover:bg-accent">
          Verified
        </Link>
      </div>

      <div className="mt-8 space-y-2">
        {distros.map((distro: Distro) => {
          const difficultyInfo = getDifficultyInfo(distro.difficulty);
          const familyColor = getFamilyColor(distro.family);

          return (
            <Link
              key={distro.slug}
              href={`/distros/${distro.slug}`}
              className="group flex items-center gap-4 rounded-lg border px-4 py-3 transition-colors hover:bg-accent"
            >
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-muted">
                {distro.logo_url ? (
                  <Image
                    src={distro.logo_url}
                    alt={`${distro.name} logo`}
                    fill
                    className="object-contain p-1"
                    sizes="40px"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-lg font-bold text-muted-foreground">
                    {distro.name.charAt(0)}
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <span className="font-medium">{distro.name}</span>
                  <span className="text-sm text-muted-foreground">{distro.founded_year}</span>
                </div>
                <p className="mt-1 truncate text-sm text-muted-foreground">{distro.description}</p>
              </div>

              <div className="ml-4 flex items-center gap-3">
                <div className="hidden items-center gap-2 text-xs md:flex">
                  <span className={`rounded px-2 py-0.5 ${familyColor}`}>{distro.family}</span>
                  <span className={`rounded px-2 py-0.5 ${difficultyInfo.color}`}>{difficultyInfo.label}</span>
                  {distro.is_rolling && (
                    <span className="rounded bg-cyan-500/10 px-2 py-0.5 text-cyan-600 dark:text-cyan-400">
                      rolling
                    </span>
                  )}
                  {distro.is_verified && (
                    <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-600 dark:text-emerald-400">
                      verified
                    </span>
                  )}
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
