import { createFileRoute } from "@tanstack/react-router";
import { Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Line,
  LineChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Area,
  AreaChart,
} from "recharts";
import { DELIVERY_TIMELINE_FULL } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/delivery-analysis")({
  head: () => ({
    meta: [
      { title: "Delivery Analysis — InterviewIQ" },
      { name: "description", content: "Delivery and engagement analysis — observable coaching signals from your mock interview." },
    ],
  }),
  component: DeliveryAnalysisPage,
});

const tooltipStyle = {
  backgroundColor: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  fontSize: "12px",
  color: "var(--popover-foreground)",
};

const STATUS_BADGE: Record<string, { variant: "success" | "muted" | "warning" | "danger" | "accent"; label: string }> = {
  stable: { variant: "muted", label: "Stable" },
  engaged: { variant: "success", label: "Engaged" },
  hesitant: { variant: "warning", label: "Hesitant" },
  "low-energy": { variant: "danger", label: "Low Energy" },
  recovered: { variant: "accent", label: "Recovered" },
};

function DeliveryAnalysisPage() {
  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      <div className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
        <div className="animate-fade">
          <div className="flex items-center gap-2">
            <Activity className="size-5 text-primary" />
            <p className="hud-label text-primary">OBSERVABLE COACHING SIGNALS</p>
          </div>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Delivery & Engagement Analysis</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            These metrics are based on observable signals (fillers, pauses, speaking rate, camera engagement) — not psychological diagnosis.
          </p>
        </div>

        <div className="mt-8 animate-rise space-y-8">
          {/* ── Timeline ──────────────────────────────────────────── */}
          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-lg font-semibold">Question-by-Question Delivery</h2>
            <div className="mt-4 space-y-3">
              {DELIVERY_TIMELINE_FULL.map((point) => {
                const statusConfig = STATUS_BADGE[point.status]!;
                return (
                  <div
                    key={point.question}
                    className="flex items-center justify-between rounded-lg border border-border bg-elevated/20 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-semibold text-primary">{point.question}</span>
                      <span className="text-sm text-muted-foreground">{point.label}</span>
                    </div>
                    <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ── Engagement & Energy Graph ─────────────────────────── */}
          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-lg font-semibold">Engagement & Energy Over Time</h2>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={DELIVERY_TIMELINE_FULL}>
                  <CartesianGrid stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="question" stroke="var(--muted-foreground)" fontSize={11} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={11} domain={[0, 100]} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="engagement" stroke="var(--neon-cyan)" strokeWidth={2} dot={{ r: 4 }} name="Engagement" />
                  <Line type="monotone" dataKey="energy" stroke="var(--neon-purple)" strokeWidth={2} dot={{ r: 4 }} name="Energy" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* ── Stability Graph ───────────────────────────────────── */}
          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-lg font-semibold">Delivery Stability</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Based on fillers, pauses, speaking-rate variation, voice energy, camera engagement, and answer consistency
            </p>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DELIVERY_TIMELINE_FULL}>
                  <CartesianGrid stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="question" stroke="var(--muted-foreground)" fontSize={11} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={11} domain={[0, 100]} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area
                    type="monotone"
                    dataKey="stability"
                    stroke="var(--neon-green)"
                    fill="var(--neon-green)"
                    fillOpacity={0.1}
                    strokeWidth={2}
                    name="Stability"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
