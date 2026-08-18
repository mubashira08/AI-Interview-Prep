import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BIGGEST_RISKS } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/risks")({
  head: () => ({
    meta: [
      { title: "Your 3 Biggest Risks — InterviewIQ" },
      { name: "description", content: "The 3 most critical weaknesses identified in your mock interview, with evidence and targeted drills." },
    ],
  }),
  component: RisksPage,
});

const RISK_COLORS = [
  "glow-border-orange",
  "glow-border-purple",
  "glow-border-cyan",
];

function RisksPage() {
  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      <div className="mx-auto max-w-4xl px-6 py-10 lg:px-10">
        <div className="animate-fade">
          <div className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="size-5" />
            <p className="hud-label text-destructive">RISK ANALYSIS</p>
          </div>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Your 3 Biggest Interview Risks</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            These are the patterns most likely to cost you the offer. Each includes evidence, impact, and a targeted practice drill.
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {BIGGEST_RISKS.map((risk, i) => (
            <motion.div
              key={risk.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              className={cn("glass-card rounded-2xl p-6", RISK_COLORS[i])}
            >
              <div className="flex items-start gap-4">
                {/* Rank */}
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-elevated font-display text-lg font-bold text-primary">
                  {String(risk.rank).padStart(2, "0")}
                </span>

                <div className="flex-1">
                  <h2 className="font-display text-lg font-semibold">{risk.title}</h2>

                  {/* Evidence */}
                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="hud-label text-destructive">EVIDENCE</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{risk.evidence}</p>
                    <p className="text-sm text-muted-foreground">{risk.detail}</p>
                  </div>

                  {/* Practice drill */}
                  <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
                    <p className="hud-label text-primary">PRACTICE</p>
                    <p className="mt-1 text-sm font-medium">{risk.drill}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/practice">
            <Button variant="hero" size="lg">
              Start Practice Drills <ArrowRight />
            </Button>
          </Link>
          <Link to="/vocabulary">
            <Button variant="quiet" size="lg">
              Vocabulary Coach
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
