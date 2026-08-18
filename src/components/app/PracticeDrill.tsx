import { cn } from "@/lib/utils";
import { Play, RotateCcw, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PracticeDrillProps {
  title: string;
  duration: string;
  objective: string;
  targetMetric: string;
  icon: string;
  completed: boolean;
  score?: number | undefined;
  onStart?: () => void;
  onRetry?: () => void;
  className?: string;
}

export function PracticeDrill({
  title,
  duration,
  objective,
  targetMetric,
  icon,
  completed,
  score,
  onStart,
  onRetry,
  className,
}: PracticeDrillProps) {
  return (
    <div
      className={cn(
        "glass-card rounded-xl px-5 py-5 transition-all duration-300",
        completed ? "glow-border-green" : "hover:glow-border-cyan",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div>
            <h3 className="text-sm font-semibold">{title}</h3>
            <div className="mt-1 flex items-center gap-2">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="size-3" /> {duration}
              </span>
            </div>
          </div>
        </div>
        {completed && score != null && (
          <div className="flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1">
            <Check className="size-3 text-success" />
            <span className="font-mono text-sm font-semibold text-success">{score}</span>
          </div>
        )}
      </div>

      <div className="mt-3 space-y-1">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground/80">Objective: </span>
          {objective}
        </p>
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground/80">Target: </span>
          {targetMetric}
        </p>
      </div>

      <div className="mt-4 flex gap-2">
        {!completed ? (
          <Button variant="hero" size="sm" onClick={onStart}>
            <Play className="size-3" /> Start Drill
          </Button>
        ) : (
          <Button variant="quiet" size="sm" onClick={onRetry}>
            <RotateCcw className="size-3" /> Retry
          </Button>
        )}
      </div>
    </div>
  );
}
