import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  status?: "stable" | "improving" | "declining" | "warning";
  compact?: boolean;
  className?: string;
}

const STATUS_CONFIG = {
  stable: { icon: Minus, color: "text-muted-foreground", label: "Stable" },
  improving: { icon: TrendingUp, color: "text-success", label: "Improving" },
  declining: { icon: TrendingDown, color: "text-destructive", label: "Declining" },
  warning: { icon: TrendingDown, color: "text-warning", label: "Warning" },
};

export function MetricCard({ label, value, unit, status = "stable", compact = false, className }: MetricCardProps) {
  const statusConfig = STATUS_CONFIG[status];
  const StatusIcon = statusConfig.icon;

  return (
    <div
      className={cn(
        "glass-card group rounded-xl transition-all duration-300 hover:glow-border-cyan",
        compact ? "px-3 py-2.5" : "px-4 py-4",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <p className="hud-label">{label}</p>
        <StatusIcon className={cn("size-3", statusConfig.color)} />
      </div>
      <p className={cn("font-display font-semibold", compact ? "mt-1 text-lg" : "mt-2 text-2xl")}>
        {value}
        {unit && <span className="ml-1 text-sm font-normal text-muted-foreground">{unit}</span>}
      </p>
    </div>
  );
}
