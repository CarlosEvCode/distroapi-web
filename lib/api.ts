const API_BASE_URL = "https://distroapi.netlify.app/v1";

export type DistroDifficulty = "beginner" | "intermediate" | "expert";
export type DistroStatus = "active" | "discontinued" | "dormant";

export interface Distro {
  id: string;
  slug: string;
  name: string;
  logo_url: string | null;
  website: string;
  founded_year: number;
  origin_country: string | null;
  developer: string | null;
  description: string;

  family: string;
  based_on: string | null;
  package_manager: string;
  package_format: ".deb" | ".rpm" | ".pkg.tar.zst" | ".apk" | "ebuild";
  init_system: "systemd" | "openrc" | "runit" | "dinit" | "sysvinit";
  display_server: "wayland" | "x11" | "both";
  default_shell: "bash" | "zsh" | "fish" | "dash";
  kernel_type: "mainline" | "lts" | "custom";
  supported_arch: string[];

  status: DistroStatus;
  is_rolling: boolean;
  release_cycle: string | null;
  lts_available: boolean;
  support_years: number | null;
  first_release: string | null;
  latest_release: string | null;
  eol_date: string | null;

  default_de: string | null;
  available_des: string[];
  has_gui_installer: boolean;
  has_live_iso: boolean;
  default_browser: "Firefox" | "Chromium" | "None" | null;
  sound_server: "pipewire" | "pulseaudio" | "alsa" | null;
  uses_snaps: boolean;
  uses_flatpak: boolean;

  difficulty: DistroDifficulty;
  target: string[];
  is_privacy_focused: boolean;
  is_security_focused: boolean;
  is_immutable: boolean;
  is_free_software_only: boolean;
  is_commercial: boolean;

  min_ram_mb: number | null;
  rec_ram_mb: number | null;
  min_disk_gb: number | null;
  supports_32bit: boolean;
  supports_arm: boolean;
  supports_raspberry_pi: boolean;
  uefi_support: "full" | "partial" | "none";

  tags: string[];
  distrowatch_rank: number | null;
  distrowatch_url: string | null;
  wikipedia_url: string | null;
  screenshots: string[];
  is_verified: boolean;
}

export interface Release {
  distro_id: string;
  version: string;
  codename?: string;
  release_date: string;
  eol_date?: string;
  is_lts: boolean;
  kernel_version?: string;
  download_url?: string;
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
  is_rolling?: boolean;
  status?: DistroStatus;
  is_verified?: boolean;
  limit?: number;
  offset?: number;
}): Promise<ApiResponse<Distro[]> & { meta: { pagination: { total: number; limit: number; offset: number } } }> {
  const searchParams = new URLSearchParams();
  if (params?.family) searchParams.set("family", params.family);
  if (params?.difficulty) searchParams.set("difficulty", params.difficulty);
  if (params?.is_rolling !== undefined) searchParams.set("is_rolling", String(params.is_rolling));
  if (params?.status) searchParams.set("status", params.status);
  if (params?.is_verified !== undefined) searchParams.set("is_verified", String(params.is_verified));
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.offset) searchParams.set("offset", String(params.offset));

  const url = `${API_BASE_URL}/distros${searchParams.toString() ? `?${searchParams}` : ""}`;
  const res = await fetch(url, { cache: "no-store" });
  return res.json();
}

// Fetch a single distro by slug
export async function fetchDistro(slug: string): Promise<ApiResponse<Distro>> {
  const res = await fetch(`${API_BASE_URL}/distros/${slug}`, { cache: "no-store" });
  return res.json();
}

// Fetch releases for a distro
export async function fetchDistroReleases(slug: string): Promise<ApiResponse<Release[]>> {
  const res = await fetch(`${API_BASE_URL}/distros/${slug}/releases`, { cache: "no-store" });
  return res.json();
}

// Fetch a random active distro
export async function fetchRandomDistro(): Promise<ApiResponse<Distro>> {
  const res = await fetch(`${API_BASE_URL}/distros/random`, { cache: "no-store" });
  return res.json();
}

// Fetch API stats
export async function fetchStats(): Promise<ApiResponse<StatsData>> {
  const res = await fetch(`${API_BASE_URL}/stats`, { cache: "no-store" });
  return res.json();
}

// Health check
export async function fetchHealth(): Promise<ApiResponse<{ status: string; timestamp: string }>> {
  const res = await fetch(`${API_BASE_URL}/health`, { cache: "no-store" });
  return res.json();
}

// Helper: Get difficulty label and color
export function getDifficultyInfo(difficulty: string | undefined): { label: string; color: string } {
  const map: Record<DistroDifficulty, { label: string; color: string }> = {
    beginner: { label: "Beginner", color: "bg-green-500/10 text-green-600 dark:text-green-400" },
    intermediate: { label: "Intermediate", color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400" },
    expert: { label: "Expert", color: "bg-red-500/10 text-red-600 dark:text-red-400" },
  };

  if (difficulty && difficulty in map) {
    return map[difficulty as DistroDifficulty];
  }

  return {
    label: difficulty ? difficulty.charAt(0).toUpperCase() + difficulty.slice(1) : "Unknown",
    color: "bg-muted text-muted-foreground",
  };
}

// Helper: Get family color
export function getFamilyColor(family: string): string {
  const colors: Record<string, string> = {
    debian: "bg-red-500/10 text-red-600 dark:text-red-400",
    rpm: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    arch: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    suse: "bg-green-500/10 text-green-600 dark:text-green-400",
    rhel: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    gentoo: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    slackware: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
    independent: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    bsd: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  };
  return colors[family] || "bg-muted text-muted-foreground";
}

export function formatTags(targets: string[]): string {
  return targets.map(t => t.charAt(0).toUpperCase() + t.slice(1).replace(/-/g, " ")).join(", ");
}
