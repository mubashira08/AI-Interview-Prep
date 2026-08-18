import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export type AvatarState = "idle" | "listening" | "thinking" | "speaking" | "concerned" | "encouraging";

interface InterviewerAvatarProps {
  state: AvatarState;
  className?: string;
}

const STATE_CONFIG = {
  idle: { label: "READY", color: "text-muted-foreground", dot: "bg-muted-foreground", pulseClass: "" },
  listening: { label: "LISTENING", color: "text-success", dot: "bg-success", pulseClass: "animate-pulse" },
  thinking: { label: "THINKING", color: "text-warning", dot: "bg-warning", pulseClass: "animate-glow-pulse" },
  speaking: { label: "SPEAKING", color: "text-primary", dot: "bg-primary", pulseClass: "animate-data-pulse" },
  concerned: { label: "ANALYZING", color: "text-destructive", dot: "bg-destructive", pulseClass: "" },
  encouraging: { label: "ENCOURAGING", color: "text-success", dot: "bg-success", pulseClass: "" },
};

export function InterviewerAvatar({ state, className }: InterviewerAvatarProps) {
  const config = STATE_CONFIG[state];
  const [mouthOpen, setMouthOpen] = useState(false);

  // Lip sync animation when speaking
  useEffect(() => {
    if (state !== "speaking") {
      setMouthOpen(false);
      return;
    }
    const interval = setInterval(() => setMouthOpen((m) => !m), 200);
    return () => clearInterval(interval);
  }, [state]);

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      {/* Avatar container */}
      <div className={cn("relative rounded-2xl glow-border-cyan p-1 transition-all duration-500", config.pulseClass)}>
        <div className="relative h-48 w-40 overflow-hidden rounded-xl bg-elevated/60">
          {/* Face SVG */}
          <svg viewBox="0 0 160 192" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            {/* Head */}
            <ellipse cx="80" cy="85" rx="45" ry="50" fill="oklch(0.35 0.02 260)" />

            {/* Hair */}
            <path d="M35 75 Q35 35 80 32 Q125 35 125 75 L120 65 Q120 42 80 38 Q40 42 40 65 Z" fill="oklch(0.22 0.015 260)" />

            {/* Eyes */}
            <ellipse cx="62" cy="80" rx="6" ry={state === "concerned" ? "5" : "6"} fill="oklch(0.85 0.15 192)" className="transition-all duration-300">
              <animate attributeName="ry" values="6;1;6" dur="3s" repeatCount="indefinite" begin="2s" />
            </ellipse>
            <ellipse cx="98" cy="80" rx="6" ry={state === "concerned" ? "5" : "6"} fill="oklch(0.85 0.15 192)" className="transition-all duration-300">
              <animate attributeName="ry" values="6;1;6" dur="3s" repeatCount="indefinite" begin="2s" />
            </ellipse>

            {/* Pupils */}
            <circle cx={state === "thinking" ? "64" : "62"} cy="80" r="3" fill="oklch(0.15 0.01 260)" className="transition-all duration-500" />
            <circle cx={state === "thinking" ? "100" : "98"} cy="80" r="3" fill="oklch(0.15 0.01 260)" className="transition-all duration-500" />

            {/* Eyebrows */}
            <line
              x1="52" y1={state === "concerned" ? "68" : "70"}
              x2="72" y2={state === "concerned" ? "66" : "70"}
              stroke="oklch(0.28 0.015 260)" strokeWidth="2.5" strokeLinecap="round"
              className="transition-all duration-300"
            />
            <line
              x1="88" y1={state === "concerned" ? "66" : "70"}
              x2="108" y2={state === "concerned" ? "68" : "70"}
              stroke="oklch(0.28 0.015 260)" strokeWidth="2.5" strokeLinecap="round"
              className="transition-all duration-300"
            />

            {/* Nose */}
            <path d="M78 90 L80 96 L82 90" fill="none" stroke="oklch(0.3 0.015 260)" strokeWidth="1.5" />

            {/* Mouth */}
            {state === "encouraging" ? (
              <path d="M65 106 Q80 118 95 106" fill="none" stroke="oklch(0.85 0.15 192)" strokeWidth="2" strokeLinecap="round" />
            ) : mouthOpen ? (
              <ellipse cx="80" cy="108" rx="10" ry="6" fill="oklch(0.2 0.01 260)" stroke="oklch(0.3 0.015 260)" strokeWidth="1.5" />
            ) : (
              <path d="M68 108 Q80 112 92 108" fill="none" stroke="oklch(0.3 0.015 260)" strokeWidth="2" strokeLinecap="round" />
            )}

            {/* Neck */}
            <rect x="70" y="130" width="20" height="15" rx="4" fill="oklch(0.35 0.02 260)" />

            {/* Shoulders */}
            <path d="M40 155 Q40 142 70 142 L90 142 Q120 142 120 155 L120 192 L40 192 Z" fill="oklch(0.22 0.015 262)" />

            {/* Collar */}
            <path d="M65 145 L80 158 L95 145" fill="none" stroke="oklch(0.3 0.02 260)" strokeWidth="2" />
          </svg>

          {/* Thinking indicator */}
          {state === "thinking" && (
            <div className="absolute right-3 top-3 flex gap-1">
              <span className="size-1.5 animate-bounce rounded-full bg-warning" style={{ animationDelay: "0ms" }} />
              <span className="size-1.5 animate-bounce rounded-full bg-warning" style={{ animationDelay: "150ms" }} />
              <span className="size-1.5 animate-bounce rounded-full bg-warning" style={{ animationDelay: "300ms" }} />
            </div>
          )}
        </div>
      </div>

      {/* Status indicator */}
      <div className="flex items-center gap-2">
        <span className={cn("size-2 rounded-full", config.dot, state === "listening" && "animate-pulse")} />
        <span className={cn("font-mono text-[10px] uppercase tracking-[0.2em]", config.color)}>
          {config.label}
        </span>
      </div>
    </div>
  );
}
