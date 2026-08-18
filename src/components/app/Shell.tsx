import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { StepProgress } from "./StepProgress";
import type { InterviewStepId } from "@/lib/interview-data";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5", className)}>
      <span className="flex size-8 items-center justify-center rounded-lg border border-primary/40 bg-primary/12 text-primary">
        <Zap className="size-4" />
      </span>
      <span className="font-display text-[15px] font-semibold tracking-tight">
        Interview<span className="text-primary">IQ</span>
      </span>
    </Link>
  );
}

export function StepShell({
  step,
  eyebrow,
  title,
  description,
  children,
  aside,
}: {
  step: InterviewStepId;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <Logo />
          <StepProgress current={step} />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="animate-fade">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
          <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{description}</p>
        </div>

        <div
          className={cn(
            "mt-8 grid gap-6 animate-rise",
            aside ? "lg:grid-cols-[minmax(0,1fr)_320px]" : "grid-cols-1",
          )}
        >
          <div className="min-w-0 space-y-6">{children}</div>
          {aside ? <aside className="space-y-6">{aside}</aside> : null}
        </div>
      </main>
    </div>
  );
}
