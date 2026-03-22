import { Loader2 } from "lucide-react";

interface RouteLoadingProps {
  title: string;
  subtitle?: string;
}

export function RouteLoading({ title, subtitle }: RouteLoadingProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="rounded-xl border bg-card p-6">
        <div className="flex items-center gap-3">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          <div>
            <p className="font-medium">{title}</p>
            {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div className="h-5 w-2/5 animate-pulse rounded bg-muted" />
          <div className="h-4 w-3/5 animate-pulse rounded bg-muted" />
          <div className="h-20 w-full animate-pulse rounded-lg bg-muted" />
          <div className="h-20 w-full animate-pulse rounded-lg bg-muted" />
          <div className="h-20 w-full animate-pulse rounded-lg bg-muted" />
        </div>
      </div>
    </div>
  );
}
