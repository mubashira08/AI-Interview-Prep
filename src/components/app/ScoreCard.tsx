import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function tone(score: number) {
  if (score >= 80) return "text-success";
  if (score >= 70) return "text-primary";
  if (score >= 60) return "text-warning";
  return "text-destructive";
}

function toneStroke(score: number) {
  if (score >= 80) return "stroke-success";
  if (score >= 70) return "stroke-primary";
  if (score >= 60) return "stroke-warning";
  return "stroke-destructive";
}

function glowColor(score: number) {
  if (score >= 80) return "drop-shadow-[0_0_8px_var(--success)]";
  if (score >= 70) return "drop-shadow-[0_0_8px_var(--primary)]";
  if (score >= 60) return "drop-shadow-[0_0_8px_var(--warning)]";
  return "drop-shadow-[0_0_8px_var(--destructive)]";
}

export function ScoreRingAnimated({
  score,
  size = 160,
  label,
  showGlow = true,
  className,
}: {
  score: number;
  size?: number;
  label?: string;
  showGlow?: boolean;
  className?: string;
}) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const stroke = size > 100 ? 10 : 6;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1200;

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setAnimatedScore(Math.round(eased * score));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }}>
      {/* Glow background */}
      {showGlow && (
        <div
          className={cn("absolute inset-2 rounded-full opacity-20 blur-xl", toneStroke(score))}
          style={{ background: `currentColor` }}
        />
      )}
      <svg width={size} height={size} className={cn("-rotate-90", showGlow && glowColor(score))}>
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className="stroke-elevated"
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * animatedScore) / 100}
          className={cn("transition-[stroke-dashoffset] duration-1000 ease-out", toneStroke(score))}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className={cn("font-display font-semibold", tone(score), size > 100 ? "text-4xl" : "text-xl")}>
          {animatedScore}
        </span>
        {label && (
          <span className="hud-label mt-0.5">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

export function ScoreRing({
  score,
  size = 148,
  label,
}: {
  score: number;
  size?: number;
  label?: string;
}) {
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-elevated" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * score) / 100}
          className={cn("transition-[stroke-dashoffset] duration-1000", tone(score))}
          stroke="currentColor"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className={cn("font-display text-4xl font-semibold", tone(score))}>{score}</span>
        {label && (
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

export function ScoreBar({
  label,
  score,
  hint,
}: {
  label: string;
  score: number;
  hint?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium">{label}</p>
        <span className={cn("font-mono text-sm font-semibold", tone(score))}>{score}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-elevated">
        <div
          className={cn("h-full rounded-full bg-current transition-all duration-700", tone(score))}
          style={{ width: `${score}%` }}
        />
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  unit,
  hint,
}: {
  label: string;
  value: string | number;
  unit?: string;
  hint?: string;
}) {
  return (
    <div className="glass-card rounded-xl px-4 py-4 transition-all duration-200 hover:glow-border-cyan">
      <p className="hud-label">{label}</p>
      <p className="mt-2 font-display text-2xl font-semibold">
        {value}
        {unit && <span className="ml-1 text-sm font-normal text-muted-foreground">{unit}</span>}
      </p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
