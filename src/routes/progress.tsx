import { createFileRoute } from "@tanstack/react-router";
import { Flame, Zap, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScoreRingAnimated } from "@/components/app/ScoreCard";
import { SkillCard } from "@/components/app/SkillCard";
import { BadgeCard } from "@/components/app/BadgeCard";
import { USER_PROFILE, SKILL_PROGRESS, BADGES } from "@/lib/mock-data";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "Progress — InterviewIQ" },
      { name: "description", content: "Track your interview skill progress, streaks, badges, and XP." },
    ],
  }),
  component: ProgressPage,
});

function ProgressPage() {
  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      <div className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
        <div className="animate-fade">
          <p className="hud-label text-primary">YOUR PROGRESS</p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Interview Training Progress</h1>
        </div>

        <div className="mt-8 animate-rise space-y-8">
          {/* ── Stats Row ─────────────────────────────────────────── */}
          <div className="grid gap-4 sm:grid-cols-4">
            {/* Streak */}
            <div className="glass-card flex flex-col items-center rounded-2xl px-4 py-6">
              <Flame className="size-8 text-orange-400 drop-shadow-[0_0_8px_orange]" />
              <p className="mt-2 font-display text-3xl font-bold">{USER_PROFILE.streak}</p>
              <p className="hud-label mt-1">DAY STREAK</p>
            </div>

            {/* Level */}
            <div className="glass-card flex flex-col items-center rounded-2xl px-4 py-6">
              <div className="flex size-8 items-center justify-center rounded-full border border-primary/40 bg-primary/15">
                <span className="font-display text-sm font-bold text-primary">{USER_PROFILE.level}</span>
              </div>
              <p className="mt-2 font-display text-lg font-semibold">{USER_PROFILE.levelLabel}</p>
              <p className="hud-label mt-1">LEVEL {USER_PROFILE.level}</p>
            </div>

            {/* XP */}
            <div className="glass-card flex flex-col items-center rounded-2xl px-4 py-6">
              <Zap className="size-8 text-accent drop-shadow-[0_0_8px_var(--accent)]" />
              <p className="mt-2 font-display text-3xl font-bold">{USER_PROFILE.xp.toLocaleString()}</p>
              <p className="hud-label mt-1">TOTAL XP</p>
            </div>

            {/* Daily Goal */}
            <div className="glass-card flex flex-col items-center rounded-2xl px-4 py-6">
              <ScoreRingAnimated score={USER_PROFILE.dailyGoalPct} size={56} showGlow={false} />
              <p className="mt-2 font-display text-lg font-semibold">{USER_PROFILE.dailyGoalPct}%</p>
              <p className="hud-label mt-1">DAILY GOAL</p>
            </div>
          </div>

          {/* ── Skill Tree ────────────────────────────────────────── */}
          <section>
            <h2 className="text-lg font-semibold">Skill Tree</h2>
            <p className="mt-1 text-xs text-muted-foreground">Level up each skill area through targeted practice</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SKILL_PROGRESS.map((skill) => (
                <SkillCard
                  key={skill.key}
                  label={skill.label}
                  level={skill.level}
                  maxLevel={skill.maxLevel}
                  progress={skill.progress}
                  unlocked={skill.unlocked}
                />
              ))}
            </div>
          </section>

          {/* ── Badges ────────────────────────────────────────────── */}
          <section>
            <h2 className="text-lg font-semibold">Badges & Achievements</h2>
            <p className="mt-1 text-xs text-muted-foreground">Unlock badges by completing milestones</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {BADGES.map((badge) => (
                <BadgeCard
                  key={badge.id}
                  icon={badge.icon}
                  title={badge.title}
                  description={badge.description}
                  earned={badge.earned}
                  earnedDate={badge.earnedDate}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
