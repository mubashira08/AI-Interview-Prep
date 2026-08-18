import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Zap, Check, Flame, Target, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreRingAnimated } from "@/components/app/ScoreCard";
import { ProgressBarAnimated } from "@/components/app/ProgressBarAnimated";
import {
  USER_PROFILE,
  READINESS_BREAKDOWN,
  TODAYS_MISSION,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")(  {
  head: () => ({
    meta: [
      { title: "InterviewIQ — AI Interview Coaching Platform" },
      {
        name: "description",
        content:
          "Practice real interview rounds, get AI-powered coaching, and track your improvement until you're interview-ready.",
      },
      { property: "og:title", content: "InterviewIQ — AI Interview Coaching Platform" },
      {
        property: "og:description",
        content: "AI-powered mock interview coaching. Practice, analyze, improve, and get interview ready.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="border-b border-border/30 px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            {/* Left: Text */}
            <div className="animate-rise">
              <Badge variant="tech">InterviewIQ · AI Coach</Badge>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
                Your AI Interview
                <br />
                <span className="neon-text-cyan">Coach</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                Practice. Analyze. Improve. Get Interview Ready.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/setup">
                  <Button variant="hero" size="xl">
                    Start Mock Interview <ArrowRight />
                  </Button>
                </Link>
                <Link to="/progress">
                  <Button variant="quiet" size="xl">
                    View My Progress
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right: AI Interviewer Visualization */}
            <div className="animate-fade flex justify-center">
              <div className="relative">
                {/* Outer glow ring */}
                <div className="absolute -inset-4 rounded-3xl bg-primary/5 blur-2xl" />
                <div className="relative glass-card rounded-2xl p-6">
                  {/* Mini AI avatar */}
                  <div className="flex flex-col items-center gap-4">
                    <div className="glow-border-cyan rounded-xl p-1">
                      <div className="flex h-36 w-32 items-center justify-center rounded-lg bg-elevated/60">
                        <svg viewBox="0 0 128 144" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                          <ellipse cx="64" cy="65" rx="35" ry="40" fill="oklch(0.35 0.02 260)" />
                          <path d="M29 58 Q29 28 64 25 Q99 28 99 58 L95 50 Q95 33 64 30 Q33 33 33 50 Z" fill="oklch(0.22 0.015 260)" />
                          <ellipse cx="50" cy="62" rx="5" ry="5" fill="oklch(0.82 0.18 192)">
                            <animate attributeName="ry" values="5;1;5" dur="3.5s" repeatCount="indefinite" begin="1.5s" />
                          </ellipse>
                          <ellipse cx="78" cy="62" rx="5" ry="5" fill="oklch(0.82 0.18 192)">
                            <animate attributeName="ry" values="5;1;5" dur="3.5s" repeatCount="indefinite" begin="1.5s" />
                          </ellipse>
                          <circle cx="50" cy="62" r="2.5" fill="oklch(0.15 0.01 260)" />
                          <circle cx="78" cy="62" r="2.5" fill="oklch(0.15 0.01 260)" />
                          <path d="M54 82 Q64 90 74 82" fill="none" stroke="oklch(0.82 0.18 192)" strokeWidth="2" strokeLinecap="round" />
                          <rect x="56" y="100" width="16" height="12" rx="3" fill="oklch(0.35 0.02 260)" />
                          <path d="M32 120 Q32 108 56 108 L72 108 Q96 108 96 120 L96 144 L32 144 Z" fill="oklch(0.22 0.015 262)" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-success animate-pulse" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-success">AI Ready</span>
                    </div>
                    <p className="text-center text-xs text-muted-foreground">
                      Your AI interviewer adapts to your role,<br />
                      resume, and interview requirements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Readiness + Mission ──────────────────────────────────────── */}
      <section className="px-6 py-10 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_380px]">
          {/* Left: Interview Readiness */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Target className="size-4.5 text-primary" />
              Interview Readiness
            </h2>

            <div className="mt-6 grid gap-8 sm:grid-cols-[auto_1fr] sm:items-center">
              {/* Score Ring */}
              <div className="flex justify-center">
                <ScoreRingAnimated
                  score={USER_PROFILE.readinessScore}
                  size={180}
                  label="READINESS"
                />
              </div>

              {/* Breakdown bars */}
              <div className="space-y-4">
                {READINESS_BREAKDOWN.map((m, i) => (
                  <ProgressBarAnimated
                    key={m.key}
                    label={m.label}
                    value={m.score}
                    variant={i % 2 === 0 ? "cyan" : "purple"}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Today's Mission */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Clock className="size-4.5 text-accent" />
                Today's Mission
              </h2>
              <Badge variant="accent">{TODAYS_MISSION.timeTarget} min</Badge>
            </div>

            <ul className="mt-5 space-y-3">
              {TODAYS_MISSION.tasks.map((task) => (
                <li
                  key={task.id}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border px-3.5 py-3 text-sm transition-colors",
                    task.completed
                      ? "border-success/30 bg-success/5 text-muted-foreground"
                      : "border-border hover:border-primary/30 hover:bg-primary/5",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-full border",
                      task.completed
                        ? "border-success/50 bg-success/15 text-success"
                        : "border-border text-muted-foreground",
                    )}
                  >
                    {task.completed && <Check className="size-3" />}
                  </span>
                  <span className={cn(task.completed && "line-through")}>{task.label}</span>
                </li>
              ))}
            </ul>

            {/* XP earned today */}
            <div className="mt-5 flex items-center justify-between rounded-lg border border-accent/30 bg-accent/5 px-4 py-3">
              <span className="text-sm font-medium">XP Earned Today</span>
              <span className="flex items-center gap-1 font-display text-lg font-semibold text-accent">
                <Zap className="size-4" />
                +{TODAYS_MISSION.xpEarned}
              </span>
            </div>

            {/* Quick stats */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border bg-elevated/30 px-3 py-2.5 text-center">
                <Flame className="mx-auto size-4 text-orange-400" />
                <p className="mt-1 font-display text-lg font-semibold">{USER_PROFILE.streak}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Day Streak</p>
              </div>
              <div className="rounded-lg border border-border bg-elevated/30 px-3 py-2.5 text-center">
                <Zap className="mx-auto size-4 text-accent" />
                <p className="mt-1 font-display text-lg font-semibold">{USER_PROFILE.xp.toLocaleString()}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Total XP</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
