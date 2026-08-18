import { createFileRoute } from "@tanstack/react-router";
import { Dna } from "lucide-react";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { SWOTCard } from "@/components/app/SWOTCard";
import { INTERVIEW_DNA } from "@/lib/mock-data";

export const Route = createFileRoute("/interview-dna")({
  head: () => ({
    meta: [
      { title: "Interview DNA — InterviewIQ" },
      { name: "description", content: "Your unique interview DNA profile — a visual map of your skills, strengths, and growth areas." },
    ],
  }),
  component: InterviewDNAPage,
});

function InterviewDNAPage() {
  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      <div className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
        <div className="animate-fade">
          <div className="flex items-center gap-2">
            <Dna className="size-5 text-primary" />
            <p className="hud-label text-primary">CANDIDATE PROFILE</p>
          </div>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Your Interview DNA</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            A comprehensive view of your interview personality based on AI analysis across multiple dimensions.
          </p>
        </div>

        <div className="mt-8 animate-rise space-y-8">
          {/* ── Radar Chart ───────────────────────────────────────── */}
          <div className="glass-card rounded-2xl p-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={INTERVIEW_DNA.radarMetrics} outerRadius="72%">
                    <PolarGrid stroke="var(--border)" />
                    <PolarAngleAxis
                      dataKey="axis"
                      tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                    />
                    <Radar
                      dataKey="value"
                      stroke="var(--neon-cyan)"
                      fill="var(--neon-cyan)"
                      fillOpacity={0.15}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* AI Profile */}
              <div>
                <p className="hud-label text-primary">AI-GENERATED PROFILE</p>
                <p className="mt-3 font-display text-xl font-semibold leading-snug">
                  "{INTERVIEW_DNA.aiProfile}"
                </p>
                <div className="mt-4 space-y-2">
                  {INTERVIEW_DNA.radarMetrics.map((m) => (
                    <div key={m.axis} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{m.axis}</span>
                      <span className="font-mono text-primary">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── SWOT Analysis ─────────────────────────────────────── */}
          <div>
            <h2 className="text-lg font-semibold">Evidence-Based SWOT Analysis</h2>
            <p className="mt-1 text-xs text-muted-foreground">Based on patterns across your mock interviews</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <SWOTCard type="strength" items={INTERVIEW_DNA.strengths} />
              <SWOTCard type="weakness" items={INTERVIEW_DNA.weaknesses} />
              <SWOTCard type="opportunity" items={INTERVIEW_DNA.opportunities} />
              <SWOTCard type="threat" items={INTERVIEW_DNA.threats} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
