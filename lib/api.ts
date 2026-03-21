const API_BASE_URL = "https://distroapi.netlify.app/v1";

export type DistroDifficulty = "beginner" | "intermediate" | "advanced";

export interface Distro {
  slug: string;
  name: string;
  description: string;
  family: string;
  basedOn: string | null;
  packageManager: string;
  initSystem: string;
  defaultDE: string | null;
  isRolling: boolean;
  difficulty: DistroDifficulty;
  targetAudience: string[] | null;
  architectures: string[] | null;
  website: string | null;
  logoUrl: string | null;
  wikipediaUrl: string | null;
  foundedYear: number | null;
  origin: string | null;
  active: boolean;
}

export interface Release {
  distroSlug: string;
  version: string;
  codename: string | null;
  releaseDate: string;
  eolDate: string | null;
  isLTS: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: {
    pagination: {
      total: number;
      limit: number;
      offset: number;
    };
  };
}

export interface StatsData {
  total: number;
  active: number;
  rolling: number;
  byFamily: Record<string, number>;
  byDifficulty: Record<DistroDifficulty, number>;
}

// Fetch all distros with optional filters
export async function fetchDistros(params?: {
  family?: string;
  difficulty?: DistroDifficulty;
  isRolling?: boolean;
  limit?: number;
  offset?: number;
}): Promise<ApiResponse<Distro[]> & { meta: { pagination: { total: number; limit: number; offset: number } } }> {
  const searchParams = new URLSearchParams();
  if (params?.family) searchParams.set("family", params.family);
  if (params?.difficulty) searchParams.set("difficulty", params.difficulty);
  if (params?.isRolling !== undefined) searchParams.set("isRolling", String(params.isRolling));
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.offset) searchParams.set("offset", String(params.offset));

  const url = `${API_BASE_URL}/distros${searchParams.toString() ? `?${searchParams}` : ""}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  return res.json();
}

// Fetch a single distro by slug
export async function fetchDistro(slug: string): Promise<ApiResponse<Distro>> {
  const res = await fetch(`${API_BASE_URL}/distros/${slug}`, { next: { revalidate: 3600 } });
  return res.json();
}

// Fetch releases for a distro
export async function fetchDistroReleases(slug: string): Promise<ApiResponse<Release[]>> {
  const res = await fetch(`${API_BASE_URL}/distros/${slug}/releases`, { next: { revalidate: 3600 } });
  return res.json();
}

// Fetch a random active distro
export async function fetchRandomDistro(): Promise<ApiResponse<Distro>> {
  const res = await fetch(`${API_BASE_URL}/distros/random`, { cache: "no-store" });
  return res.json();
}

// Fetch API stats
export async function fetchStats(): Promise<ApiResponse<StatsData>> {
  const res = await fetch(`${API_BASE_URL}/stats`, { next: { revalidate: 3600 } });
  return res.json();
}

// Health check
export async function fetchHealth(): Promise<ApiResponse<{ status: string; timestamp: string }>> {
  const res = await fetch(`${API_BASE_URL}/health`, { cache: "no-store" });
  return res.json();
}

// Helper: Get difficulty label and color
export function getDifficultyInfo(difficulty: DistroDifficulty): { label: string; color: string } {
  const map: Record<DistroDifficulty, { label: string; color: string }> = {
    beginner: { label: "Beginner", color: "bg-green-500/10 text-green-600 dark:text-green-400" },
    intermediate: { label: "Intermediate", color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400" },
    advanced: { label: "Advanced", color: "bg-red-500/10 text-red-600 dark:text-red-400" },
  };
  return map[difficulty];
}

// Helper: Get family color
export function getFamilyColor(family: string): string {
  const colors: Record<string, string> = {
    debian: "bg-red-500/10 text-red-600 dark:text-red-400",
    rhel: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    arch: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    suse: "bg-green-500/10 text-green-600 dark:text-green-400",
    gentoo: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    slackware: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
    independent: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    bsd: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  };
  return colors[family] || "bg-muted text-muted-foreground";
}

// Helper: Format target audience
export function formatTargetAudience(targets: string[]): string {
  return targets.map(t => t.charAt(0).toUpperCase() + t.slice(1).replace(/-/g, " ")).join(", ");
}
