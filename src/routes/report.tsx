import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight, Download, RotateCcw, ThumbsUp, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StepShell } from "@/components/app/Shell";
import { ScoreBar, ScoreRing, StatCard } from "@/components/app/ScoreCard";
import {
  DELIVERY_TIMELINE,
  IMPROVEMENTS,
  QUESTION_REVIEW,
  RADAR_DATA,
  SCORE_BREAKDOWN,
  STRENGTHS,
} from "@/lib/interview-data";

export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "Interview report — InterviewCoach" },
      {
        name: "description",
        content:
          "A detailed coaching report: overall score, delivery analytics, per-question review and next steps.",
      },
      { property: "og:title", content: "Interview report — InterviewCoach" },
      {
        property: "og:description",
        content: "Overall score, delivery analytics and per-question feedback from your mock round.",
      },
    ],
  }),
  component: ReportPage,
});

const OVERALL = Math.round(
  SCORE_BREAKDOWN.reduce((a, b) => a + b.score, 0) / SCORE_BREAKDOWN.length,
);

const tooltipStyle = {
  backgroundColor: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  fontSize: "12px",
  color: "var(--popover-foreground)",
};

function ReportPage() {
  return (
    <StepShell
      step="report"
      eyebrow="Step 6 of 6"
      title="Your interview report"
      description="Frontend Engineer · Behavioural round · 5 questions · 14 min 22 s"
      aside={
        <>
          <div className="panel flex flex-col items-center p-6">
            <ScoreRing score={OVERALL} label="Overall" />
            <Badge variant="success" className="mt-4">
              Interview ready with practice
            </Badge>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Above the median for this role at your experience level.
            </p>
            <div className="mt-5 w-full space-y-2">
              <Button variant="quiet" className="w-full">
                <Download /> Export PDF
              </Button>
              <Link to="/setup" className="block">
                <Button variant="hero" className="w-full">
                  <RotateCcw /> Run it again
                </Button>
              </Link>
            </div>
          </div>

          <div className="panel p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Next session focus
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>· Close every answer with a measurable result.</li>
              <li>· Cut filler words in the opening 15 seconds.</li>
              <li>· Hold eye contact through technical explanations.</li>
            </ul>
            <Link to="/job-description" className="mt-4 block">
              <Button variant="ghost" size="sm" className="w-full">
                Target a new job description <ArrowRight />
              </Button>
            </Link>
          </div>
        </>
      }
    >
      <section className="grid gap-3 sm:grid-cols-4">
        <StatCard label="Speaking pace" value={143} unit="wpm" hint="Ideal 130–160" />
        <StatCard label="Filler words" value={42} hint="8.4 per answer" />
        <StatCard label="Eye contact" value="71" unit="%" hint="Target 80%+" />
        <StatCard label="Avg answer" value="1:52" hint="Within window" />
      </section>

      <section className="panel p-6">
        <h2 className="text-lg font-semibold">Score breakdown</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-center">
          <div className="space-y-5">
            {SCORE_BREAKDOWN.map((s) => (
              <ScoreBar key={s.label} label={s.label} score={s.score} hint={s.hint} />
            ))}
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={RADAR_DATA} outerRadius="72%">
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis
                  dataKey="axis"
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                />
                <Radar
                  dataKey="value"
                  stroke="var(--primary)"
                  fill="var(--primary)"
                  fillOpacity={0.22}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="panel p-6">
        <h2 className="text-lg font-semibold">Delivery over the round</h2>
        <Tabs defaultValue="confidence" className="mt-5">
          <TabsList>
            <TabsTrigger value="confidence">Confidence</TabsTrigger>
            <TabsTrigger value="pace">Pace</TabsTrigger>
            <TabsTrigger value="filler">Filler words</TabsTrigger>
          </TabsList>

          <TabsContent value="confidence" className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DELIVERY_TIMELINE}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="q" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="confidence"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="pace" className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DELIVERY_TIMELINE}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="q" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} domain={[100, 180]} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="pace"
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="filler" className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DELIVERY_TIMELINE}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="q" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--elevated)" }} />
                <Bar dataKey="filler" fill="var(--chart-3)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </TabsContent>
        </Tabs>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="panel p-6">
          <div className="flex items-center gap-2 text-success">
            <ThumbsUp className="size-4" />
            <h2 className="text-base font-semibold">What worked</h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {STRENGTHS.map((s) => (
              <li key={s} className="border-l-2 border-success/40 pl-3">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel p-6">
          <div className="flex items-center gap-2 text-warning">
            <TriangleAlert className="size-4" />
            <h2 className="text-base font-semibold">What to fix</h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {IMPROVEMENTS.map((s) => (
              <li key={s} className="border-l-2 border-warning/40 pl-3">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel p-6">
        <h2 className="text-lg font-semibold">Question by question</h2>
        <ul className="mt-5 divide-y divide-border">
          {QUESTION_REVIEW.map((q) => (
            <li key={q.id} className="flex flex-wrap items-center gap-3 py-4">
              <span className="font-mono text-xs text-muted-foreground">Q{q.id}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{q.question}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{q.note}</p>
              </div>
              <Badge
                variant={
                  q.verdict === "Strong" ? "success" : q.verdict === "Solid" ? "muted" : "warning"
                }
              >
                {q.verdict}
              </Badge>
              <span className="w-8 text-right font-mono text-sm">{q.score}</span>
            </li>
          ))}
        </ul>
      </section>
    </StepShell>
  );
}
