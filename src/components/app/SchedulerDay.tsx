import { cn } from "@/lib/utils";
import { Check, Coffee } from "lucide-react";

interface SchedulerDayProps {
  date: string;
  dayLabel: string;
  duration: string;
  focus: string;
  completed: boolean;
  isRest: boolean;
  isFirst?: boolean;
  isLast?: boolean;
  className?: string;
}

export function SchedulerDay({
  date,
  dayLabel,
  duration,
  focus,
  completed,
  isRest,
  isFirst,
  isLast,
  className,
}: SchedulerDayProps) {
  return (
    <div className={cn("flex gap-4", className)}>
      {/* Timeline connector */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
            completed
              ? "border-success bg-success/15 text-success"
              : isRest
                ? "border-border bg-elevated text-muted-foreground"
                : "border-primary/50 bg-primary/10 text-primary",
          )}
        >
          {completed ? (
            <Check className="size-3.5" />
          ) : isRest ? (
            <Coffee className="size-3.5" />
          ) : (
            <span className="font-mono text-[10px] font-bold">{dayLabel.slice(0, 2)}</span>
          )}
        </div>
        {!isLast && (
          <div className={cn("w-px flex-1 min-h-4", completed ? "bg-success/30" : "bg-border")} />
        )}
      </div>

      {/* Content */}
      <div
        className={cn(
          "mb-3 flex-1 rounded-xl border px-4 py-3 transition-all duration-200",
          completed
            ? "border-success/30 bg-success/5"
            : isRest
              ? "border-border/50 bg-elevated/30"
              : "border-border hover:border-primary/30 hover:bg-primary/5",
        )}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-xs text-muted-foreground">{date}</p>
            <p className="mt-0.5 text-sm font-medium">{focus}</p>
          </div>
          {!isRest && (
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 font-mono text-xs font-medium",
                completed
                  ? "border border-success/30 bg-success/10 text-success"
                  : "border border-border bg-elevated text-muted-foreground",
              )}
            >
              {duration}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
