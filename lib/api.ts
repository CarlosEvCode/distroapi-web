const API_BASE_URL = "https://distroapi.netlify.app/v1";

export interface Distro {
  $id: string;
  slug: string;
  name: string;
  description: string;
  homepage: string;
  logo: string;
  family: string;
  packageManager: string;
  initSystem: string;
  defaultDesktop: string | null;
  difficulty: "beginner" | "intermediate" | "advanced";
  isRolling: boolean;
  country: string;
  firstRelease: string;
  latestVersion: string;
  $createdAt: string;
  $updatedAt: string;
}

export interface Release {
  $id: string;
  distroSlug: string;
  version: string;
  codename: string | null;
  releaseDate: string;
  eolDate: string | null;
  isLts: boolean;
  downloadUrl: string;
  releaseNotes: string | null;
  minRam: number;
  minStorage: number;
  $createdAt: string;
  $updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: {
    total: number;
    limit: number;
    offset: number;
  };
}

export interface StatsData {
  totalDistros: number;
  totalReleases: number;
  byFamily: Record<string, number>;
  byDifficulty: Record<string, number>;
  rollingReleaseCount: number;
  fixedReleaseCount: number;
}

export async function fetchDistros(params?: {
  family?: string;
  difficulty?: string;
  isRolling?: boolean;
  limit?: number;
  offset?: number;
}): Promise<ApiResponse<Distro[]>> {
  const searchParams = new URLSearchParams();
  if (params?.family) searchParams.set("family", params.family);
  if (params?.difficulty) searchParams.set("difficulty", params.difficulty);
  if (params?.isRolling !== undefined) searchParams.set("isRolling", String(params.isRolling));
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.offset) searchParams.set("offset", String(params.offset));

  const url = `${API_BASE_URL}/distros${searchParams.toString() ? `?${searchParams}` : ""}`;
  const res = await fetch(url);
  return res.json();
}

export async function fetchDistro(slug: string): Promise<ApiResponse<Distro>> {
  const res = await fetch(`${API_BASE_URL}/distros/${slug}`);
  return res.json();
}

export async function fetchDistroReleases(slug: string): Promise<ApiResponse<Release[]>> {
  const res = await fetch(`${API_BASE_URL}/distros/${slug}/releases`);
  return res.json();
}

export async function fetchRandomDistro(): Promise<ApiResponse<Distro>> {
  const res = await fetch(`${API_BASE_URL}/distros/random`);
  return res.json();
}

export async function fetchStats(): Promise<ApiResponse<StatsData>> {
  const res = await fetch(`${API_BASE_URL}/stats`);
  return res.json();
}

export async function fetchHealth(): Promise<ApiResponse<{ service: string; version: string; status: string }>> {
  const res = await fetch(`${API_BASE_URL}/health`);
  return res.json();
}
