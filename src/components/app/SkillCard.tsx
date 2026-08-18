import { cn } from "@/lib/utils";
import { Lock } from "lucide-react";

interface SkillCardProps {
  label: string;
  level: number;
  maxLevel: number;
  progress: number;
  unlocked: boolean;
  className?: string;
}

export function SkillCard({ label, level, maxLevel, progress, unlocked, className }: SkillCardProps) {
  return (
    <div
      className={cn(
        "glass-card group relative rounded-xl px-4 py-4 transition-all duration-300",
        unlocked ? "hover:glow-border-cyan" : "opacity-50",
        className,
      )}
    >
      {!unlocked && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-background/60 backdrop-blur-sm">
          <Lock className="size-5 text-muted-foreground" />
        </div>
      )}
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">{label}</p>
        <span className="font-mono text-xs text-primary">
          LV {level}/{maxLevel}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-elevated">
        <div
          className="h-full rounded-full bg-primary transition-all duration-1000 ease-out shadow-[0_0_8px_var(--primary)]"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-2 flex justify-between">
        <span className="font-mono text-[10px] text-muted-foreground">{progress}%</span>
        <span className="font-mono text-[10px] text-muted-foreground">
          {maxLevel - level} levels to go
        </span>
      </div>
    </div>
  );
}
