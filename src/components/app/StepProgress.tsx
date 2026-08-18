import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { INTERVIEW_STEPS, type InterviewStepId } from "@/lib/interview-data";

export function StepProgress({ current }: { current: InterviewStepId }) {
  const index = INTERVIEW_STEPS.findIndex((s) => s.id === current);

  return (
    <nav aria-label="Interview progress" className="w-full">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-3">
        {INTERVIEW_STEPS.map((step, i) => {
          const done = i < index;
          const active = i === index;
          return (
            <li key={step.id} className="flex items-center gap-2">
              <Link
                to={step.path as "/setup"}
                className={cn(
                  i > index && "pointer-events-none",

                  "group flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors",
                  active && "border-primary/50 bg-primary/10 text-primary",
                  done && "border-border bg-elevated text-foreground hover:border-border-strong",
                  !done && !active && "border-border/60 text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex size-5 items-center justify-center rounded-full border text-[10px] font-semibold",
                    active && "border-primary bg-primary text-primary-foreground",
                    done && "border-success/50 bg-success/15 text-success",
                    !done && !active && "border-border text-muted-foreground",
                  )}
                >
                  {done ? <Check className="size-3" /> : i + 1}
                </span>
                <span className="font-medium">{step.label}</span>
              </Link>
              {i < INTERVIEW_STEPS.length - 1 && (
                <span
                  aria-hidden
                  className={cn("h-px w-4 sm:w-8", done ? "bg-success/50" : "bg-border")}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
