"use client";

import { useState } from "react";
import { Play, Loader2, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const API_BASE = "https://distroapi.netlify.app/v1";

const presetEndpoints = [
  { path: "/health", label: "Health" },
  { path: "/distros", label: "All Distros" },
  { path: "/distros/ubuntu", label: "Ubuntu" },
  { path: "/distros/ubuntu/releases", label: "Ubuntu Releases" },
  { path: "/distros/random", label: "Random" },
  { path: "/stats", label: "Stats" },
  { path: "/distros?family=debian", label: "Debian Family" },
  { path: "/distros?difficulty=beginner", label: "Beginner" },
  { path: "/distros?difficulty=expert", label: "Expert" },
  { path: "/distros?is_rolling=true", label: "Rolling" },
  { path: "/distros?family=arch&is_rolling=true", label: "Arch Rolling" },
  { path: "/distros?status=active", label: "Active" },
  { path: "/distros?is_verified=true", label: "Verified" },
  { path: "/distros?limit=5&offset=0", label: "Paginated" },
];

export default function PlaygroundPage() {
  const [selectedPath, setSelectedPath] = useState("/health");
  const [customPath, setCustomPath] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const currentPath = customPath || selectedPath;
  const fullUrl = `${API_BASE}${currentPath}`;

  const executeRequest = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);
    setResponseTime(null);

    const startTime = performance.now();

    try {
      const res = await fetch(fullUrl);
      const endTime = performance.now();
      setResponseTime(Math.round(endTime - startTime));

      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  };

  const copyResponse = async () => {
    if (response) {
      await navigator.clipboard.writeText(response);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const copyCurl = async () => {
    await navigator.clipboard.writeText(`curl "${fullUrl}"`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Playground</h1>
      <p className="mt-2 text-muted-foreground">
        Test API endpoints in your browser
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-sm font-medium">Endpoints</p>
            <div className="space-y-1">
              {presetEndpoints.map((endpoint) => (
                <button
                  key={endpoint.path}
                  onClick={() => {
                    setSelectedPath(endpoint.path);
                    setCustomPath("");
                  }}
                  className={cn(
                    "w-full rounded-md px-3 py-2 text-left text-sm transition-colors",
                    selectedPath === endpoint.path && !customPath
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  {endpoint.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">Custom Path</p>
            <input
              type="text"
              value={customPath}
              onChange={(e) => setCustomPath(e.target.value)}
              placeholder="/distros?family=arch&difficulty=expert"
              className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <p className="mt-2 text-xs text-muted-foreground">
              Supports query params like <code>family</code>, <code>difficulty</code>, <code>is_rolling</code>, <code>status</code>, <code>is_verified</code>, <code>limit</code>, and <code>offset</code>.
            </p>
          </div>
        </div>

        {/* Main */}
        <div className="space-y-4">
          {/* Request */}
          <div className="rounded-lg border">
            <div className="flex items-center gap-2 border-b px-4 py-3">
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                GET
              </span>
              <code className="flex-1 truncate text-sm">{fullUrl}</code>
              <button
                onClick={copyCurl}
                className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
            <div className="flex items-center gap-4 px-4 py-3">
              <Button onClick={executeRequest} disabled={loading} size="sm">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    Send
                  </>
                )}
              </Button>
              {responseTime !== null && (
                <span className="text-sm text-muted-foreground">
                  {responseTime}ms
                </span>
              )}
            </div>
          </div>

          {/* Response */}
          <div className="rounded-lg border">
            <div className="flex items-center justify-between border-b px-4 py-3">
              <span className="text-sm font-medium">Response</span>
              {response && (
                <button
                  onClick={copyResponse}
                  className="flex items-center gap-1 rounded px-2 py-1 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  Copy
                </button>
              )}
            </div>
            <div className="p-4">
              {error && (
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              )}
              {response && (
                <pre className="max-h-[500px] overflow-auto font-mono text-sm">
                  <code>{response}</code>
                </pre>
              )}
              {!response && !error && (
                <p className="text-sm text-muted-foreground">
                  Click Send to make a request
                </p>
              )}
            </div>
          </div>

          {/* cURL */}
          <div className="rounded-lg border bg-muted/50 px-4 py-3">
            <code className="text-sm">curl &quot;{fullUrl}&quot;</code>
          </div>
        </div>
      </div>
    </div>
  );
}
