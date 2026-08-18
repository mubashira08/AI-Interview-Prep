import { createFileRoute } from "@tanstack/react-router";
import { Dumbbell, AlertTriangle } from "lucide-react";
import { PracticeDrill as PracticeDrillCard } from "@/components/app/PracticeDrill";
import { PRACTICE_DRILLS, BIGGEST_RISKS } from "@/lib/mock-data";

export const Route = createFileRoute("/practice")({
  head: () => ({
    meta: [
      { title: "Practice Coach — InterviewIQ" },
      { name: "description", content: "Targeted practice drills based on your biggest weaknesses." },
    ],
  }),
  component: PracticePage,
});

function PracticePage() {
  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      <div className="mx-auto max-w-4xl px-6 py-10 lg:px-10">
        <div className="animate-fade">
          <div className="flex items-center gap-2">
            <Dumbbell className="size-5 text-primary" />
            <p className="hud-label text-primary">PERSONAL AI COACH</p>
          </div>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Your Personal AI Coach</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Targeted drills based on your weaknesses. Each drill has a specific objective and measurable target.
          </p>
        </div>

        <div className="mt-8 animate-rise space-y-8">
          {/* ── Top Weaknesses ────────────────────────────────────── */}
          <section className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-2 text-warning">
              <AlertTriangle className="size-4" />
              <h2 className="text-base font-semibold">Top Weaknesses to Address</h2>
            </div>
            <ul className="mt-3 space-y-2">
              {BIGGEST_RISKS.map((risk) => (
                <li
                  key={risk.rank}
                  className="flex items-center gap-3 rounded-lg border border-border bg-elevated/20 px-4 py-2.5 text-sm text-muted-foreground"
                >
                  <span className="font-mono text-xs font-bold text-primary">
                    {String(risk.rank).padStart(2, "0")}
                  </span>
                  {risk.title}
                </li>
              ))}
            </ul>
          </section>

          {/* ── Practice Drills ────────────────────────────────────── */}
          <section>
            <h2 className="text-lg font-semibold">Practice Drills</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Complete each drill to build targeted skills and earn XP
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {PRACTICE_DRILLS.map((drill) => (
                <PracticeDrillCard
                  key={drill.id}
                  title={drill.title}
                  duration={drill.duration}
                  objective={drill.objective}
                  targetMetric={drill.targetMetric}
                  icon={drill.icon}
                  completed={drill.completed}
                  score={drill.score}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
