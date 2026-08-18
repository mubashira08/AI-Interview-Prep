import { cn } from "@/lib/utils";
import { Shield, AlertTriangle, Lightbulb, Skull } from "lucide-react";
import type { ReactNode } from "react";

type SWOTType = "strength" | "weakness" | "opportunity" | "threat";

interface SWOTCardProps {
  type: SWOTType;
  items: { text: string }[];
  className?: string;
}

const SWOT_CONFIG: Record<SWOTType, { title: string; icon: ReactNode; glowClass: string; borderClass: string; iconColor: string }> = {
  strength: {
    title: "Strengths",
    icon: <Shield className="size-4" />,
    glowClass: "glow-border-green",
    borderClass: "border-l-neon-green",
    iconColor: "text-neon-green",
  },
  weakness: {
    title: "Weaknesses",
    icon: <AlertTriangle className="size-4" />,
    glowClass: "glow-border-orange",
    borderClass: "border-l-neon-orange",
    iconColor: "text-neon-orange",
  },
  opportunity: {
    title: "Opportunities",
    icon: <Lightbulb className="size-4" />,
    glowClass: "glow-border-cyan",
    borderClass: "border-l-neon-cyan",
    iconColor: "text-neon-cyan",
  },
  threat: {
    title: "Threats",
    icon: <Skull className="size-4" />,
    glowClass: "glow-border-purple",
    borderClass: "border-l-destructive",
    iconColor: "text-destructive",
  },
};

export function SWOTCard({ type, items, className }: SWOTCardProps) {
  const config = SWOT_CONFIG[type];

  return (
    <div className={cn("glass-card rounded-xl p-5 transition-all duration-300", config.glowClass, className)}>
      <div className={cn("flex items-center gap-2", config.iconColor)}>
        {config.icon}
        <h3 className="text-sm font-semibold">{config.title}</h3>
      </div>
      <ul className="mt-3 space-y-2">
        {items.map((item, i) => (
          <li key={i} className={cn("border-l-2 pl-3 text-sm text-muted-foreground", config.borderClass)}>
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
