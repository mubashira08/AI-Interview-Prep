import { cn } from "@/lib/utils";

interface BadgeCardProps {
  icon: string;
  title: string;
  description: string;
  earned: boolean;
  earnedDate?: string | undefined;
  className?: string;
}

export function BadgeCard({ icon, title, description, earned, earnedDate, className }: BadgeCardProps) {
  return (
    <div
      className={cn(
        "glass-card relative flex flex-col items-center rounded-xl px-4 py-5 text-center transition-all duration-300",
        earned ? "hover:glow-border-cyan" : "opacity-40 grayscale",
        className,
      )}
    >
      <span className={cn("text-3xl", earned && "drop-shadow-[0_0_8px_var(--primary)]")}>{icon}</span>
      <p className="mt-2.5 text-sm font-semibold">{title}</p>
      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      {earned && earnedDate && (
        <span className="mt-2 rounded-full border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-[10px] text-success">
          {earnedDate}
        </span>
      )}
      {!earned && (
        <span className="mt-2 hud-label">Locked</span>
      )}
    </div>
  );
}
