import { cn } from "@/lib/utils";

interface TimelineMarkerProps {
  timestamp: string;
  type: "filler" | "pause" | "look-away" | "unsupported" | "strong" | "posture";
  label: string;
  color: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

const TYPE_ICONS: Record<string, string> = {
  filler: "🔴",
  pause: "🟡",
  "look-away": "🔵",
  unsupported: "🟣",
  strong: "🟢",
  posture: "⚠",
};

export function TimelineMarker({ timestamp, type, label, active, onClick, className }: TimelineMarkerProps) {
  const icon = TYPE_ICONS[type] ?? "●";

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-sm transition-all duration-200",
        active
          ? "border-primary/50 bg-primary/8 text-foreground"
          : "border-border/50 bg-transparent text-muted-foreground hover:border-border hover:bg-elevated/50",
        className,
      )}
    >
      <span className="text-xs">{icon}</span>
      <span className="font-mono text-xs text-muted-foreground">{timestamp}</span>
      <span className="text-xs">{label}</span>
    </button>
  );
}

export function TimelineLegend() {
  const items = [
    { icon: "🔴", label: "Filler" },
    { icon: "🟡", label: "Long pause" },
    { icon: "🔵", label: "Look-away" },
    { icon: "🟣", label: "Unsupported claim" },
    { icon: "🟢", label: "Strong answer" },
    { icon: "⚠", label: "Posture issue" },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="text-[10px]">{item.icon}</span>
          {item.label}
        </span>
      ))}
    </div>
  );
}
