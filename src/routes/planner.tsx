import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Clock, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScoreRingAnimated } from "@/components/app/ScoreCard";
import { SchedulerDay } from "@/components/app/SchedulerDay";
import { SCHEDULER_DAYS, USER_PROFILE } from "@/lib/mock-data";
import { useState } from "react";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "Practice Planner — InterviewIQ" },
      { name: "description", content: "AI-generated personalized practice schedule leading up to your interview date." },
    ],
  }),
  component: PlannerPage,
});

function PlannerPage() {
  const [interviewDate, setInterviewDate] = useState("2026-08-25");

  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      <div className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
        <div className="animate-fade">
          <div className="flex items-center gap-2">
            <CalendarDays className="size-5 text-primary" />
            <p className="hud-label text-primary">AI PRACTICE SCHEDULER</p>
          </div>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Practice Planner</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            AI-generated schedule based on your mock performance, weaknesses, and remaining days until the interview.
          </p>
        </div>

        <div className="mt-8 animate-rise grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* LEFT: Schedule */}
          <div className="space-y-6">
            {/* Interview Date Input */}
            <div className="glass-card rounded-2xl p-6">
              <Label htmlFor="interview-date" className="text-sm font-semibold">
                Actual Interview Date
              </Label>
              <Input
                id="interview-date"
                type="date"
                value={interviewDate}
                onChange={(e) => setInterviewDate(e.target.value)}
                className="mt-2 max-w-xs bg-background/50"
              />
              <p className="mt-2 text-xs text-muted-foreground">
                The AI prioritizes weaker skills more frequently as your date approaches.
              </p>
            </div>

            {/* Timeline */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold">Your Practice Schedule</h2>
              <div className="mt-5">
                {SCHEDULER_DAYS.map((day, i) => (
                  <SchedulerDay
                    key={day.date}
                    date={day.date}
                    dayLabel={day.dayLabel}
                    duration={day.duration}
                    focus={day.focus}
                    completed={day.completed}
                    isRest={day.isRest}
                    isFirst={i === 0}
                    isLast={i === SCHEDULER_DAYS.length - 1}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Stats */}
          <div className="space-y-4">
            {/* Readiness */}
            <div className="glass-card flex flex-col items-center rounded-2xl p-6">
              <p className="hud-label">INTERVIEW READINESS</p>
              <ScoreRingAnimated
                score={USER_PROFILE.readinessScore}
                size={120}
                label="READY"
                className="mt-3"
              />
            </div>

            {/* Recommended Sessions */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <Target className="size-4 text-primary" />
                <p className="text-sm font-semibold">Recommended Sessions</p>
              </div>
              <p className="mt-2 font-display text-3xl font-bold">8</p>
              <p className="text-xs text-muted-foreground">sessions remaining</p>
            </div>

            {/* Daily Target */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <Clock className="size-4 text-accent" />
                <p className="text-sm font-semibold">Daily Target</p>
              </div>
              <p className="mt-2 font-display text-3xl font-bold">20</p>
              <p className="text-xs text-muted-foreground">minutes per day</p>
            </div>

            {/* Priority note */}
            <div className="glass-card rounded-2xl p-5">
              <p className="hud-label text-warning">PRIORITY AREAS</p>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>• Filler reduction (lowest score)</li>
                <li>• STAR answer structure</li>
                <li>• Delivery stability under pressure</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
