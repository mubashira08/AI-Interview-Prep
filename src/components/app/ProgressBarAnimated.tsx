import { cn } from "@/lib/utils";

interface ProgressBarAnimatedProps {
  label: string;
  value: number;
  max?: number;
  variant?: "cyan" | "green" | "purple" | "orange" | "primary";
  showPercentage?: boolean;
  className?: string;
}

const VARIANT_COLORS = {
  cyan: { bar: "bg-neon-cyan", glow: "shadow-[0_0_8px_var(--neon-cyan)]" },
  green: { bar: "bg-neon-green", glow: "shadow-[0_0_8px_var(--neon-green)]" },
  purple: { bar: "bg-neon-purple", glow: "shadow-[0_0_8px_var(--neon-purple)]" },
  orange: { bar: "bg-neon-orange", glow: "shadow-[0_0_8px_var(--neon-orange)]" },
  primary: { bar: "bg-primary", glow: "shadow-[0_0_8px_var(--primary)]" },
};

export function ProgressBarAnimated({
  label,
  value,
  max = 100,
  variant = "primary",
  showPercentage = true,
  className,
}: ProgressBarAnimatedProps) {
  const pct = Math.min(100, (value / max) * 100);
  const colors = VARIANT_COLORS[variant];

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium">{label}</p>
        {showPercentage && <span className="font-mono text-xs text-muted-foreground">{Math.round(pct)}%</span>}
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-elevated">
        <div
          className={cn("h-full rounded-full transition-all duration-1000 ease-out", colors.bar, colors.glow)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
