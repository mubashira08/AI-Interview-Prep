import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Logo } from "@/components/app/Shell";
import { StepProgress } from "@/components/app/StepProgress";
import { ErrorState } from "@/components/app/States";
import { PROCESSING_STAGES } from "@/lib/interview-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/processing")({
  head: () => ({
    meta: [
      { title: "Analysing your interview — InterviewCoach" },
      {
        name: "description",
        content:
          "Your session is being transcribed and scored for structure, clarity, confidence and body language.",
      },
      { property: "og:title", content: "Analysing your interview — InterviewCoach" },
      {
        property: "og:description",
        content: "Transcribing and scoring your mock interview session.",
      },
    ],
  }),
  component: ProcessingPage,
});

function ProcessingPage() {
  const navigate = useNavigate();
  const [stage, setStage] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (failed) return;
    if (stage >= PROCESSING_STAGES.length) {
      const t = window.setTimeout(() => navigate({ to: "/results" }), 700);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setStage((s) => s + 1), 1100);
    return () => window.clearTimeout(t);
  }, [stage, failed, navigate]);

  const pct = Math.round((Math.min(stage, PROCESSING_STAGES.length) / PROCESSING_STAGES.length) * 100);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <Logo />
          <StepProgress current="processing" />
        </div>
      </header>

      <main className="mx-auto flex max-w-2xl flex-col items-center px-5 py-20 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl border border-primary/40 bg-primary/10">
          <Loader2 className="size-6 animate-spin text-primary" />
        </span>
        <h1 className="mt-6 text-3xl font-semibold">Analysing your interview</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Keep this tab open. This normally takes under a minute.
        </p>

        <div className="mt-8 w-full">
          <Progress value={pct} className="h-1.5" />
          <p className="mt-2 text-right font-mono text-xs text-muted-foreground">{pct}%</p>
        </div>

        <ol className="mt-8 w-full space-y-2 text-left">
          {PROCESSING_STAGES.map((s, i) => {
            const done = i < stage;
            const active = i === stage;
            return (
              <li
                key={s}
                className={cn(
                  "flex items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors",
                  active && "border-primary/50 bg-primary/8",
                  done && "border-border bg-surface text-muted-foreground",
                  !done && !active && "border-border/50 text-muted-foreground/70",
                )}
              >
                <span
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-full border",
                    done && "border-success/50 bg-success/15 text-success",
                    active && "border-primary text-primary",
                    !done && !active && "border-border",
                  )}
                >
                  {done ? (
                    <Check className="size-3" />
                  ) : active ? (
                    <Loader2 className="size-3 animate-spin" />
                  ) : null}
                </span>
                {s}
              </li>
            );
          })}
        </ol>

        {failed ? (
          <ErrorState
            className="mt-8 w-full text-left"
            title="Analysis failed"
            description="We couldn't finish scoring this session. Your recording is still saved locally."
            onRetry={() => {
              setFailed(false);
              setStage(0);
            }}
          />
        ) : (
          <Button variant="ghost" size="sm" className="mt-8" onClick={() => setFailed(true)}>
            Simulate a failure
          </Button>
        )}
      </main>
    </div>
  );
}
