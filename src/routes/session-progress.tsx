import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, ArrowDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProgressChart } from "@/components/app/ProgressChart";
import { SESSION_HISTORY } from "@/lib/mock-data";

export const Route = createFileRoute("/session-progress")({
  head: () => ({
    meta: [
      { title: "Session Progress — InterviewIQ" },
      { name: "description", content: "Track your improvement across multiple mock interview sessions." },
    ],
  }),
  component: SessionProgressPage,
});

// Calculate improvement percentages
const firstSession = SESSION_HISTORY[0]!;
const lastSession = SESSION_HISTORY[SESSION_HISTORY.length - 1]!;
const fillerImprovement = Math.round(((firstSession.fillers - lastSession.fillers) / firstSession.fillers) * 100);
const cameraImprovement = lastSession.cameraEngagement - firstSession.cameraEngagement;
const deliveryImprovement = lastSession.deliveryStability - firstSession.deliveryStability;
const starImprovement = lastSession.starScore - firstSession.starScore;

function SessionProgressPage() {
  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      <div className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
        <div className="animate-fade">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-5 text-primary" />
            <p className="hud-label text-primary">CROSS-SESSION PROGRESS</p>
          </div>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Progress Across Sessions</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Comparing your performance across {SESSION_HISTORY.length} mock interview sessions.
          </p>
        </div>

        <div className="mt-8 animate-rise space-y-8">
          {/* ── Improvement Stats ──────────────────────────────────── */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <ImprovementCard
              label="Filler Words"
              from={firstSession.fillers}
              to={lastSession.fillers}
              improvement={`${fillerImprovement}%`}
              isReduction
            />
            <ImprovementCard
              label="Camera Engagement"
              from={`${firstSession.cameraEngagement}%`}
              to={`${lastSession.cameraEngagement}%`}
              improvement={`+${cameraImprovement}pts`}
            />
            <ImprovementCard
              label="Delivery Stability"
              from={firstSession.deliveryStability}
              to={lastSession.deliveryStability}
              improvement={`+${deliveryImprovement}pts`}
            />
            <ImprovementCard
              label="STAR Score"
              from={firstSession.starScore}
              to={lastSession.starScore}
              improvement={`+${starImprovement}pts`}
            />
          </div>

          {/* ── Charts ────────────────────────────────────────────── */}
          <div className="grid gap-4 sm:grid-cols-2">
            <ProgressChart
              data={SESSION_HISTORY}
              dataKey="fillers"
              label="Filler Words (lower is better)"
              color="var(--destructive)"
              domain={[0, 20]}
            />
            <ProgressChart
              data={SESSION_HISTORY}
              dataKey="cameraEngagement"
              label="Camera Engagement %"
              color="var(--neon-cyan)"
              domain={[0, 100]}
            />
            <ProgressChart
              data={SESSION_HISTORY}
              dataKey="deliveryStability"
              label="Delivery Stability"
              color="var(--neon-green)"
              domain={[0, 100]}
            />
            <ProgressChart
              data={SESSION_HISTORY}
              dataKey="starScore"
              label="STAR Score"
              color="var(--neon-purple)"
              domain={[0, 100]}
            />
          </div>

          {/* ── Session Table ─────────────────────────────────────── */}
          <section className="glass-card overflow-hidden rounded-2xl">
            <div className="border-b border-border px-6 py-4">
              <h2 className="text-lg font-semibold">Session History</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="px-6 py-3 font-medium text-muted-foreground">Session</th>
                    <th className="px-6 py-3 font-medium text-muted-foreground">Date</th>
                    <th className="px-6 py-3 font-medium text-muted-foreground">Fillers</th>
                    <th className="px-6 py-3 font-medium text-muted-foreground">Camera</th>
                    <th className="px-6 py-3 font-medium text-muted-foreground">Delivery</th>
                    <th className="px-6 py-3 font-medium text-muted-foreground">STAR</th>
                    <th className="px-6 py-3 font-medium text-muted-foreground">Overall</th>
                  </tr>
                </thead>
                <tbody>
                  {SESSION_HISTORY.map((s) => (
                    <tr key={s.session} className="border-b border-border/50 hover:bg-elevated/30">
                      <td className="px-6 py-3 font-medium">{s.session}</td>
                      <td className="px-6 py-3 text-muted-foreground">{s.date}</td>
                      <td className="px-6 py-3 font-mono">{s.fillers}</td>
                      <td className="px-6 py-3 font-mono">{s.cameraEngagement}%</td>
                      <td className="px-6 py-3 font-mono">{s.deliveryStability}</td>
                      <td className="px-6 py-3 font-mono">{s.starScore}</td>
                      <td className="px-6 py-3 font-mono font-semibold text-primary">{s.overallScore}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function ImprovementCard({
  label,
  from,
  to,
  improvement,
  isReduction = false,
}: {
  label: string;
  from: string | number;
  to: string | number;
  improvement: string;
  isReduction?: boolean;
}) {
  return (
    <div className="glass-card rounded-xl px-4 py-4 transition-all duration-200 hover:glow-border-cyan">
      <p className="hud-label">{label}</p>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-xs text-muted-foreground line-through">{from}</span>
        <span className="text-xs text-muted-foreground">→</span>
        <span className="font-display text-xl font-semibold">{to}</span>
      </div>
      <Badge variant="success" className="mt-2">
        {isReduction ? <ArrowDown className="size-3" /> : <TrendingUp className="size-3" />}
        {improvement} {isReduction ? "reduction" : "improvement"}
      </Badge>
    </div>
  );
}
