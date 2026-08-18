import type { ReactNode } from "react";
import { AlertTriangle, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LoadingState({
  title = "Working on it",
  description = "This usually takes a few seconds.",
  className,
}: {
  title?: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn("panel flex flex-col items-center gap-3 px-6 py-14 text-center", className)}
      role="status"
      aria-live="polite"
    >
      <Loader2 className="size-6 animate-spin text-primary" />
      <p className="font-display text-base font-semibold">{title}</p>
      <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export function ErrorState({
  title = "Something interrupted the session",
  description,
  onRetry,
  action,
  className,
}: {
  title?: string;
  description: string;
  onRetry?: () => void;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-3 rounded-xl border border-destructive/35 bg-destructive/8 px-5 py-5",
        className,
      )}
      role="alert"
    >
      <div className="flex items-center gap-2 text-destructive">
        <AlertTriangle className="size-4" />
        <p className="font-display text-sm font-semibold">{title}</p>
      </div>
      <p className="text-sm text-muted-foreground">{description}</p>
      {(onRetry || action) && (
        <div className="flex gap-2 pt-1">
          {onRetry && (
            <Button variant="danger" size="sm" onClick={onRetry}>
              <RefreshCw /> Try again
            </Button>
          )}
          {action}
        </div>
      )}
    </div>
  );
}

export function SkeletonBar({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-md bg-elevated", className)}>
      <span className="absolute inset-y-0 left-0 w-1/3 animate-sweep bg-foreground/6" />
    </div>
  );
}
