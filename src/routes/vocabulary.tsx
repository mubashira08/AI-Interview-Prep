import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { VocabularyCard, TodaysWordCard } from "@/components/app/VocabularyCard";
import { MOST_USED_WORDS, VOCAB_UPGRADES, TODAYS_WORDS } from "@/lib/mock-data";

export const Route = createFileRoute("/vocabulary")({
  head: () => ({
    meta: [
      { title: "Vocabulary Coach — InterviewIQ" },
      { name: "description", content: "Level up your interview vocabulary. Replace common words with professional alternatives." },
    ],
  }),
  component: VocabularyPage,
});

function VocabularyPage() {
  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      <div className="mx-auto max-w-4xl px-6 py-10 lg:px-10">
        <div className="animate-fade">
          <div className="flex items-center gap-2">
            <BookOpen className="size-5 text-primary" />
            <p className="hud-label text-primary">VOCABULARY COACH</p>
          </div>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Level Up Your Interview Vocabulary</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Replace overused words with professional alternatives. Sound more polished without being unnatural.
          </p>
        </div>

        <div className="mt-8 animate-rise space-y-8">
          {/* ── Most Used Words ────────────────────────────────────── */}
          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-lg font-semibold">Most Used Words</h2>
            <p className="mt-1 text-xs text-muted-foreground">Words you repeated most during your last interview</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {MOST_USED_WORDS.map((w) => (
                <div
                  key={w.word}
                  className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2"
                >
                  <span className="text-sm font-medium text-destructive">"{w.word}"</span>
                  <Badge variant="danger">×{w.count}</Badge>
                </div>
              ))}
            </div>
          </section>

          {/* ── Upgrade Your Vocabulary ────────────────────────────── */}
          <section>
            <h2 className="text-lg font-semibold">Upgrade Your Vocabulary</h2>
            <p className="mt-1 text-xs text-muted-foreground">Replace basic words with stronger alternatives</p>
            <div className="mt-4 space-y-3">
              {VOCAB_UPGRADES.map((v) => (
                <VocabularyCard
                  key={v.basic}
                  basic={v.basic}
                  alternatives={v.alternatives}
                  mastered={v.mastered}
                />
              ))}
            </div>
          </section>

          {/* ── Today's 5 Words ────────────────────────────────────── */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Today's 5 Words</h2>
              <div className="flex items-center gap-1 text-xs text-accent">
                <Zap className="size-3" />
                <span>+50 XP available</span>
              </div>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Role-specific words to practice today</p>
            <div className="mt-4 space-y-3">
              {TODAYS_WORDS.map((w) => (
                <TodaysWordCard
                  key={w.word}
                  word={w.word}
                  definition={w.definition}
                  usage={w.usage}
                  xp={w.xp}
                  learned={w.learned}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
