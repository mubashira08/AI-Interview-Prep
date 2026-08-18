import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreRingAnimated, ScoreBar } from "@/components/app/ScoreCard";
import { INTERVIEW_RESULT } from "@/lib/mock-data";
import { motion } from "framer-motion";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Interview Results — InterviewIQ" },
      { name: "description", content: "Your AI interview analysis is complete. View your detailed score breakdown." },
    ],
  }),
  component: ResultsPage,
});

function ResultsPage() {
  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      <div className="mx-auto max-w-4xl px-6 py-10 lg:px-10">
        {/* ── Dramatic reveal ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="hud-label neon-text-cyan">ANALYSIS COMPLETE</p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Interview Analysis Complete</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Your performance has been analyzed across 6 dimensions.
          </p>
        </motion.div>

        {/* ── Overall Score ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-10 flex flex-col items-center"
        >
          <ScoreRingAnimated
            score={INTERVIEW_RESULT.overallScore}
            size={200}
            label="OVERALL SCORE"
          />

          <Badge variant="success" className="mt-4">
            Interview ready with practice
          </Badge>
        </motion.div>

        {/* ── Score Breakdown ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-10"
        >
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-lg font-semibold">Score Breakdown</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {INTERVIEW_RESULT.breakdown.map((item) => (
                <ScoreBar key={item.key} label={item.label} score={item.score} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Actions ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <Link to="/risks">
            <Button variant="hero" size="lg">
              View Your Risks <ArrowRight />
            </Button>
          </Link>
          <Link to="/report">
            <Button variant="quiet" size="lg">
              <Download /> Full Report
            </Button>
          </Link>
          <Link to="/setup">
            <Button variant="quiet" size="lg">
              <RotateCcw /> Try Again
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
