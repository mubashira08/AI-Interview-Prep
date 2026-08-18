import { useEffect, useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Circle, Mic, MicOff, Pause, Play, SkipForward, Square, Video, VideoOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Logo } from "@/components/app/Shell";
import { InterviewerAvatar } from "@/components/app/InterviewerAvatar";
import { MetricCard } from "@/components/app/MetricCard";
import { LiveCoachAlert } from "@/components/app/LiveCoachAlert";
import { INTERVIEW_QUESTIONS } from "@/lib/interview-data";
import { LIVE_METRICS, COACH_ALERTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import type { AvatarState } from "@/components/app/InterviewerAvatar";

export const Route = createFileRoute("/interview")({
  head: () => ({
    meta: [
      { title: "Live Interview Room — InterviewIQ" },
      {
        name: "description",
        content: "AI-powered mock interview room with real-time coaching metrics and body language feedback.",
      },
    ],
  }),
  component: InterviewPage,
});

function format(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const FOLLOW_UP_QUESTIONS = [
  "You mentioned improving accuracy by 30%. What was your baseline and how did you measure that improvement?",
  "Can you walk me through the technical decision-making process you followed?",
  "How did you handle the stakeholder communication during that project?",
  "What would you do differently if you had to repeat that experience?",
];

function InterviewPage() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [totalElapsed, setTotalElapsed] = useState(0);
  const [running, setRunning] = useState(true);
  const [camera, setCamera] = useState(true);
  const [mic, setMic] = useState(true);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [avatarState, setAvatarState] = useState<AvatarState>("speaking");
  const [showThinking, setShowThinking] = useState(false);
  const timer = useRef<number | null>(null);

  const question = INTERVIEW_QUESTIONS[index]!;
  const limit = question.answer;

  useEffect(() => {
    if (!running) return;
    timer.current = window.setInterval(() => {
      setElapsed((e) => e + 1);
      setTotalElapsed((t) => t + 1);
    }, 1000);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [running, index]);

  // Cycle avatar state based on elapsed time
  useEffect(() => {
    if (elapsed < 3) setAvatarState("speaking");
    else if (elapsed < 8) setAvatarState("listening");
    else if (elapsed % 20 < 3) setAvatarState("thinking");
    else if (elapsed % 30 > 25) setAvatarState("encouraging");
    else setAvatarState("listening");
  }, [elapsed]);

  const next = () => {
    if (index === INTERVIEW_QUESTIONS.length - 1) {
      navigate({ to: "/processing" });
      return;
    }

    // Show AI thinking
    setShowThinking(true);
    setAvatarState("thinking");
    setRunning(false);

    setTimeout(() => {
      setShowThinking(false);
      setIndex((i) => i + 1);
      setElapsed(0);
      setRunning(true);
      setAvatarState("speaking");
    }, 2000);
  };

  const pct = Math.min(100, (elapsed / limit) * 100);
  const overtime = elapsed > limit;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="border-b border-border/50 bg-background/80 px-5 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Logo />
          <div className="flex items-center gap-3">
            {/* REC indicator */}
            <span className="flex items-center gap-2 rounded-full border border-destructive/40 bg-destructive/10 px-3 py-1">
              <Circle className="size-2 fill-destructive text-destructive animate-pulse-ring" />
              <span className="font-mono text-xs text-destructive">REC · {format(totalElapsed)}</span>
            </span>

            {/* Mic/Camera status */}
            <div className="hidden items-center gap-2 sm:flex">
              {mic ? (
                <Badge variant="success" className="gap-1"><Mic className="size-3" /> On</Badge>
              ) : (
                <Badge variant="danger" className="gap-1"><MicOff className="size-3" /> Off</Badge>
              )}
              {camera ? (
                <Badge variant="success" className="gap-1"><Video className="size-3" /> On</Badge>
              ) : (
                <Badge variant="danger" className="gap-1"><VideoOff className="size-3" /> Off</Badge>
              )}
            </div>

            <Badge variant="muted">
              Question {index + 1} / {INTERVIEW_QUESTIONS.length}
            </Badge>
            <Button variant="danger" size="sm" onClick={() => setConfirmEnd(true)}>
              <Square className="size-3" /> End
            </Button>
          </div>
        </div>
      </header>

      {/* ── Main 3-column layout ──────────────────────────────────── */}
      <main className="mx-auto grid w-full max-w-7xl flex-1 gap-4 px-5 py-4 lg:grid-cols-[200px_minmax(0,1fr)_220px]">
        {/* LEFT: AI Interviewer */}
        <aside className="hidden lg:flex lg:flex-col lg:items-center lg:gap-4 lg:py-4">
          <InterviewerAvatar state={avatarState} />
          <div className="glass-card rounded-lg px-3 py-2 text-center">
            <p className="hud-label">AI INTERVIEWER</p>
            <p className="mt-1 text-xs text-muted-foreground">Friendly HR</p>
          </div>
        </aside>

        {/* CENTER: Camera + Question */}
        <section className="flex min-w-0 flex-col gap-4">
          {/* Camera area */}
          <div className="glass-card relative flex-1 overflow-hidden rounded-2xl">
            <div className="flex h-full min-h-[340px] items-center justify-center bg-elevated/30">
              {camera ? (
                <div className="flex flex-col items-center gap-3 text-muted-foreground">
                  <Video className="size-10 text-primary" />
                  <p className="text-sm">Your camera feed</p>
                  <p className="text-xs text-muted-foreground/60">Camera access will be requested</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 text-muted-foreground">
                  <VideoOff className="size-10" />
                  <p className="text-sm">Camera off</p>
                </div>
              )}
            </div>

            {/* Timer overlay */}
            <div className="absolute left-4 top-4 glass-panel rounded-lg px-3 py-1.5">
              <span className={cn("font-mono text-xs", overtime ? "text-destructive" : "text-muted-foreground")}>
                {format(elapsed)} / {format(limit)}
              </span>
            </div>

            {/* Question counter overlay */}
            <div className="absolute right-4 top-4 glass-panel rounded-lg px-3 py-1.5">
              <span className="font-mono text-xs text-primary">
                Q{index + 1}/{INTERVIEW_QUESTIONS.length}
              </span>
            </div>
          </div>

          {/* Question area */}
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between gap-3">
              <Badge variant="accent">{question.type}</Badge>
              <span
                className={cn(
                  "font-mono text-xs",
                  overtime ? "text-destructive" : "text-muted-foreground",
                )}
              >
                {overtime ? "over time" : `${format(Math.max(0, limit - elapsed))} left`}
              </span>
            </div>

            {showThinking ? (
              <div className="mt-4 flex items-center gap-3">
                <div className="flex gap-1">
                  <span className="size-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "0ms" }} />
                  <span className="size-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "150ms" }} />
                  <span className="size-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "300ms" }} />
                </div>
                <span className="font-mono text-sm text-primary">AI THINKING...</span>
              </div>
            ) : (
              <p className="mt-4 font-display text-lg leading-snug sm:text-xl">{question.text}</p>
            )}

            <Progress value={pct} className="mt-4 h-1.5" />
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="quiet"
              size="icon-lg"
              aria-label={mic ? "Mute microphone" : "Unmute microphone"}
              onClick={() => setMic((m) => !m)}
            >
              {mic ? <Mic /> : <MicOff />}
            </Button>
            <Button
              variant="quiet"
              size="icon-lg"
              aria-label={camera ? "Turn camera off" : "Turn camera on"}
              onClick={() => setCamera((c) => !c)}
            >
              {camera ? <Video /> : <VideoOff />}
            </Button>
            <Button
              variant="quiet"
              size="icon-lg"
              aria-label={running ? "Pause" : "Resume"}
              onClick={() => setRunning((r) => !r)}
            >
              {running ? <Pause /> : <Play />}
            </Button>
            <Button variant="hero" size="lg" onClick={next} disabled={showThinking}>
              {index === INTERVIEW_QUESTIONS.length - 1 ? "Finish round" : "Next question"}
              <SkipForward />
            </Button>
          </div>
        </section>

        {/* RIGHT: Live Metrics */}
        <aside className="hidden space-y-3 py-4 lg:block">
          <p className="hud-label text-center">LIVE METRICS</p>
          {LIVE_METRICS.map((m) => (
            <MetricCard
              key={m.key}
              label={m.label}
              value={m.value}
              status={m.status}
              compact
            />
          ))}
        </aside>
      </main>

      {/* ── Live Coach Alerts ─────────────────────────────────────── */}
      <LiveCoachAlert alerts={COACH_ALERTS} interval={12000} />

      {/* ── End Confirmation ──────────────────────────────────────── */}
      <Dialog open={confirmEnd} onOpenChange={setConfirmEnd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>End the round early?</DialogTitle>
            <DialogDescription>
              We'll still generate a report, but unanswered questions score zero.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setConfirmEnd(false)}>
              Keep going
            </Button>
            <Button variant="danger" onClick={() => navigate({ to: "/processing" })}>
              End and analyse
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
