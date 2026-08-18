import { cn } from "@/lib/utils";
import { ArrowRight, Check, Zap } from "lucide-react";

interface VocabularyCardProps {
  basic: string;
  alternatives: string[];
  mastered: boolean;
  xp?: number;
  className?: string;
}

export function VocabularyCard({ basic, alternatives, mastered, xp = 10, className }: VocabularyCardProps) {
  return (
    <div
      className={cn(
        "glass-card rounded-xl px-5 py-4 transition-all duration-300",
        mastered ? "glow-border-green" : "hover:glow-border-cyan",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-elevated px-2.5 py-1 font-mono text-sm text-muted-foreground line-through decoration-destructive/50">
            {basic}
          </span>
          <ArrowRight className="size-3.5 text-muted-foreground" />
          <div className="flex flex-wrap gap-1.5">
            {alternatives.map((alt) => (
              <span
                key={alt}
                className="rounded-md border border-primary/30 bg-primary/8 px-2.5 py-1 font-mono text-sm text-primary"
              >
                {alt}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {mastered ? (
            <span className="flex items-center gap-1 rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-xs text-success">
              <Check className="size-3" /> Mastered
            </span>
          ) : (
            <span className="flex items-center gap-1 text-xs text-accent">
              <Zap className="size-3" /> +{xp} XP
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

interface TodaysWordCardProps {
  word: string;
  definition: string;
  usage: string;
  xp: number;
  learned: boolean;
  className?: string;
}

export function TodaysWordCard({ word, definition, usage, xp, learned, className }: TodaysWordCardProps) {
  return (
    <div
      className={cn(
        "glass-card rounded-xl px-5 py-4 transition-all duration-300",
        learned ? "glow-border-green" : "hover:glow-border-purple",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <h4 className="font-display text-base font-semibold">{word}</h4>
        {learned ? (
          <span className="flex items-center gap-1 rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-xs text-success">
            <Check className="size-3" /> +{xp} XP
          </span>
        ) : (
          <span className="flex items-center gap-1 text-xs text-accent">
            <Zap className="size-3" /> +{xp} XP
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{definition}</p>
      <p className="mt-2 rounded-lg border border-border bg-elevated/50 px-3 py-2 font-mono text-xs text-foreground/80 italic">
        "{usage}"
      </p>
    </div>
  );
}
