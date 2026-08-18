import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileText, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { StepShell } from "@/components/app/Shell";
import { ErrorState, SkeletonBar } from "@/components/app/States";
import { EXTRACTED_SKILLS, JD_FOCUS_AREAS } from "@/lib/interview-data";

export const Route = createFileRoute("/job-description")({
  head: () => ({
    meta: [
      { title: "Job description analysis — InterviewCoach" },
      {
        name: "description",
        content:
          "Paste a job description to extract the skills and focus areas your mock interview should target.",
      },
      { property: "og:title", content: "Job description analysis — InterviewCoach" },
      {
        property: "og:description",
        content: "Extract required skills and focus areas from any job description.",
      },
    ],
  }),
  component: JobDescriptionPage,
});

type Status = "idle" | "analysing" | "done" | "error";

function JobDescriptionPage() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const analyse = () => {
    if (text.trim().length < 40) {
      setStatus("error");
      return;
    }
    setStatus("analysing");
    window.setTimeout(() => setStatus("done"), 1400);
  };

  return (
    <StepShell
      step="job-description"
      eyebrow="Step 2 of 6"
      title="Job description analysis"
      description="Paste the posting. We pull out the skills and themes so the questions target what the role actually asks for."
      aside={
        <>
          <div className="panel p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Detected focus areas
            </p>
            <div className="mt-4 space-y-4">
              {status === "done"
                ? JD_FOCUS_AREAS.map((f) => (
                    <div key={f.title} className="space-y-1.5">
                      <div className="flex items-baseline justify-between">
                        <p className="text-sm font-medium">{f.title}</p>
                        <span className="font-mono text-xs text-primary">{f.weight}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-elevated">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-700"
                          style={{ width: `${f.weight * 2.6}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">{f.note}</p>
                    </div>
                  ))
                : Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="space-y-2">
                      <SkeletonBar className="h-3 w-2/3" />
                      <SkeletonBar className="h-1.5 w-full" />
                    </div>
                  ))}
            </div>
            <Link to="/device-check" className="mt-6 block">
              <Button variant="hero" className="w-full" size="lg" disabled={status !== "done"}>
                Continue <ArrowRight />
              </Button>
            </Link>
            {status !== "done" && (
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Run the analysis to continue
              </p>
            )}
          </div>
        </>
      }
    >
      <section className="panel p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <FileText className="size-4 text-primary" />
            <h2 className="text-lg font-semibold">Job description</h2>
          </div>
          <Badge variant="muted">{text.trim().split(/\s+/).filter(Boolean).length} words</Badge>
        </div>
        <div className="mt-5 space-y-3">
          <Label htmlFor="jd">Paste the full posting</Label>
          <Textarea
            id="jd"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            rows={12}
            placeholder="Responsibilities, requirements, nice-to-haves…"
            className="resize-y bg-background font-mono text-xs leading-relaxed"
          />
          {status === "error" && (
            <ErrorState
              title="Not enough to analyse"
              description="Paste at least a couple of paragraphs from the posting so we can extract meaningful skills."
              onRetry={() => setStatus("idle")}
            />
          )}
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={analyse} disabled={status === "analysing"} size="lg">
              <ScanLine /> {status === "analysing" ? "Analysing…" : "Analyse description"}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => {
                setText("");
                setStatus("idle");
              }}
            >
              Clear
            </Button>
          </div>
        </div>
      </section>

      <section className="panel p-6">
        <h2 className="text-lg font-semibold">Extracted skills</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          These become the vocabulary the interviewer listens for in your answers.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {status === "done"
            ? EXTRACTED_SKILLS.map((s) => (
                <Badge key={s} variant="tech" className="px-3 py-1">
                  {s}
                </Badge>
              ))
            : Array.from({ length: 6 }).map((_, i) => (
                <SkeletonBar key={i} className="h-6 w-24" />
              ))}
        </div>
      </section>
    </StepShell>
  );
}
