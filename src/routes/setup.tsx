import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Upload, FileText, Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/app/Shell";
import { INTERVIEW_TYPES, INTERVIEWER_PERSONAS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/setup")({
  head: () => ({
    meta: [
      { title: "Interview Setup — InterviewIQ" },
      {
        name: "description",
        content: "Configure your mock interview: paste a job description, upload your resume, choose interview type and interviewer persona.",
      },
    ],
  }),
  component: SetupPage,
});

const DIFFICULTIES = ["Easy", "Medium", "Hard"] as const;

function SetupPage() {
  const [jdText, setJdText] = useState("");
  const [interviewType, setInterviewType] = useState("behavioural");
  const [interviewer, setInterviewer] = useState("friendly");
  const [difficulty, setDifficulty] = useState<string>("Medium");
  const [interviewDate, setInterviewDate] = useState("");

  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      <div className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
        <div className="animate-fade">
          <p className="hud-label text-primary">INTERVIEW SETUP</p>
          <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Configure Your Interview</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            AI will analyze your role, resume and interview requirements to personalize your questions.
          </p>
        </div>

        <div className="mt-8 animate-rise space-y-6">
          {/* ── Job Description ──────────────────────────────────────── */}
          <section className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <FileText className="size-4.5 text-primary" />
              <h2 className="text-lg font-semibold">Job Description</h2>
            </div>
            <div className="mt-4 space-y-3">
              <Label htmlFor="jd">Paste the full job posting</Label>
              <Textarea
                id="jd"
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                rows={8}
                placeholder="Paste responsibilities, requirements, nice-to-haves..."
                className="resize-y bg-background/50 font-mono text-xs leading-relaxed"
              />
              <div className="flex items-center gap-2">
                <Badge variant="muted">{jdText.trim().split(/\s+/).filter(Boolean).length} words</Badge>
              </div>
            </div>
          </section>

          {/* ── Resume ───────────────────────────────────────────────── */}
          <section className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <Upload className="size-4.5 text-primary" />
              <h2 className="text-lg font-semibold">Resume</h2>
            </div>
            <div className="mt-4">
              <div className="flex h-28 items-center justify-center rounded-xl border-2 border-dashed border-border/60 bg-background/30 transition-colors hover:border-primary/40 hover:bg-primary/5">
                <div className="text-center">
                  <Upload className="mx-auto size-6 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    Drag & drop or <span className="text-primary underline cursor-pointer">browse</span>
                  </p>
                  <p className="text-xs text-muted-foreground/60">PDF, DOCX up to 5MB</p>
                </div>
              </div>
            </div>
          </section>

          {/* ── Interview Type ───────────────────────────────────────── */}
          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-lg font-semibold">Interview Type</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {INTERVIEW_TYPES.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setInterviewType(type.id)}
                  className={cn(
                    "rounded-xl border px-4 py-4 text-left transition-all duration-200",
                    interviewType === type.id
                      ? "glow-border-cyan bg-primary/8"
                      : "border-border bg-background/30 hover:border-border-strong",
                  )}
                >
                  <span className="text-2xl">{type.icon}</span>
                  <p className="mt-2 text-sm font-semibold">{type.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{type.description}</p>
                </button>
              ))}
            </div>
          </section>

          {/* ── Interviewer Persona ──────────────────────────────────── */}
          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-lg font-semibold">Interviewer</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {INTERVIEWER_PERSONAS.map((persona) => (
                <button
                  key={persona.id}
                  type="button"
                  onClick={() => setInterviewer(persona.id)}
                  className={cn(
                    "rounded-xl border px-4 py-4 text-left transition-all duration-200",
                    interviewer === persona.id
                      ? "glow-border-cyan bg-primary/8"
                      : "border-border bg-background/30 hover:border-border-strong",
                  )}
                >
                  <div
                    className="size-3 rounded-full"
                    style={{ background: persona.color, boxShadow: `0 0 8px ${persona.color}` }}
                  />
                  <p className="mt-2 text-sm font-semibold">{persona.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{persona.role}</p>
                  <p className="mt-1 text-xs text-muted-foreground/70">{persona.style}</p>
                </button>
              ))}
            </div>
          </section>

          {/* ── Difficulty + Date ────────────────────────────────────── */}
          <div className="grid gap-6 sm:grid-cols-2">
            <section className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold">Difficulty</h2>
              <div className="mt-4 flex gap-2">
                {DIFFICULTIES.map((d) => (
                  <button key={d} type="button" onClick={() => setDifficulty(d)}>
                    <Badge
                      variant={difficulty === d ? "default" : "muted"}
                      className={cn("px-4 py-1.5 cursor-pointer transition-all", difficulty === d && "glow-primary")}
                    >
                      {d}
                    </Badge>
                  </button>
                ))}
              </div>
            </section>

            <section className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2">
                <Calendar className="size-4.5 text-primary" />
                <h2 className="text-lg font-semibold">Interview Date</h2>
              </div>
              <div className="mt-4">
                <Input
                  type="date"
                  value={interviewDate}
                  onChange={(e) => setInterviewDate(e.target.value)}
                  className="bg-background/50"
                />
                <p className="mt-2 text-xs text-muted-foreground">
                  This powers your personalized practice scheduler.
                </p>
              </div>
            </section>
          </div>

          {/* ── AI Note + CTA ────────────────────────────────────────── */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <Sparkles className="size-5 text-primary mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium">AI will analyze your role, resume and interview requirements to personalize your questions.</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  The interviewer persona, difficulty, and interview type all affect how questions are generated and how your answers are evaluated.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <Link to="/device-check">
                <Button variant="hero" size="xl">
                  Start Interview <ArrowRight />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
