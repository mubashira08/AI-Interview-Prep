import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Play, Film } from "lucide-react";
import { TimelineMarker, TimelineLegend } from "@/components/app/TimelineMarker";
import { REPLAY_MARKERS, TRANSCRIPT_DATA } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/replay")({
  head: () => ({
    meta: [
      { title: "Interview Replay — InterviewIQ" },
      { name: "description", content: "Replay your mock interview with timestamped markers for fillers, pauses, and strong answers." },
    ],
  }),
  component: ReplayPage,
});

function ReplayPage() {
  const [activeMarker, setActiveMarker] = useState<number | null>(null);

  return (
    <div className="grid-neural min-h-[calc(100vh-3.5rem)]">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
        <div className="animate-fade">
          <div className="flex items-center gap-2">
            <Film className="size-5 text-primary" />
            <p className="hud-label text-primary">INTERVIEW REPLAY</p>
          </div>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Session Replay</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Review your performance with AI-annotated timestamps. Click any marker to jump to that moment.
          </p>
        </div>

        <div className="mt-8 animate-rise grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* LEFT: Video Player */}
          <div className="space-y-4">
            <div className="glass-card overflow-hidden rounded-2xl">
              {/* Video placeholder */}
              <div className="flex aspect-video items-center justify-center bg-elevated/40">
                <div className="flex flex-col items-center gap-3 text-muted-foreground">
                  <div className="flex size-16 items-center justify-center rounded-full border border-primary/40 bg-primary/10">
                    <Play className="size-6 text-primary ml-1" />
                  </div>
                  <p className="text-sm">Interview Recording</p>
                  <p className="text-xs text-muted-foreground/60">Recording playback will appear here</p>
                </div>
              </div>

              {/* Scrubber with markers */}
              <div className="border-t border-border px-4 py-3">
                <div className="relative h-2 rounded-full bg-elevated">
                  <div className="h-full w-1/3 rounded-full bg-primary" />
                  {/* Marker dots on scrubber */}
                  {REPLAY_MARKERS.map((marker) => (
                    <button
                      key={marker.seconds}
                      onClick={() => setActiveMarker(marker.seconds)}
                      className="absolute top-1/2 -translate-y-1/2"
                      style={{ left: `${(marker.seconds / 220) * 100}%` }}
                    >
                      <span
                        className={cn(
                          "block size-3 rounded-full border-2 border-background transition-transform hover:scale-150",
                        )}
                        style={{ background: marker.color }}
                      />
                    </button>
                  ))}
                </div>
                <div className="mt-1 flex justify-between font-mono text-[10px] text-muted-foreground">
                  <span>00:00</span>
                  <span>03:40</span>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="glass-card rounded-xl px-4 py-3">
              <TimelineLegend />
            </div>
          </div>

          {/* RIGHT: Transcript + Markers */}
          <div className="space-y-4">
            {/* Markers */}
            <div className="glass-card rounded-2xl p-5">
              <p className="hud-label">TIMELINE MARKERS</p>
              <div className="mt-3 space-y-2 max-h-48 overflow-y-auto pr-1">
                {REPLAY_MARKERS.map((marker) => (
                  <TimelineMarker
                    key={marker.seconds}
                    timestamp={marker.timestamp}
                    type={marker.type}
                    label={marker.label}
                    color={marker.color}
                    active={activeMarker === marker.seconds}
                    onClick={() => setActiveMarker(marker.seconds)}
                  />
                ))}
              </div>
            </div>

            {/* Transcript */}
            <div className="glass-card rounded-2xl p-5">
              <p className="hud-label">TRANSCRIPT</p>
              <div className="mt-3 space-y-2 max-h-80 overflow-y-auto pr-1">
                {TRANSCRIPT_DATA.map((line) => (
                  <div
                    key={line.seconds}
                    className={cn(
                      "rounded-lg px-3 py-2 text-sm transition-colors cursor-pointer",
                      activeMarker === line.seconds
                        ? "bg-primary/10 border border-primary/30"
                        : "hover:bg-elevated/50",
                      line.speaker === "interviewer" && "border-l-2 border-l-primary/40",
                    )}
                    onClick={() => setActiveMarker(line.seconds)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-muted-foreground">{line.timestamp}</span>
                      <span className={cn(
                        "text-[10px] font-semibold uppercase",
                        line.speaker === "interviewer" ? "text-primary" : "text-muted-foreground"
                      )}>
                        {line.speaker}
                      </span>
                    </div>
                    <p className="mt-0.5 text-muted-foreground">{line.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
