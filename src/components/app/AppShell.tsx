import { useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Dumbbell,
  Video,
  TrendingUp,
  BookOpen,
  Dna,
  FileBarChart,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Zap,
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { USER_PROFILE } from "@/lib/mock-data";
import type { ReactNode } from "react";

const NAV_ICONS = {
  LayoutDashboard,
  Dumbbell,
  Video,
  TrendingUp,
  BookOpen,
  Dna,
  FileBarChart,
  CalendarDays,
} as const;

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", path: "/", icon: "LayoutDashboard" as const },
  { id: "practice", label: "Practice", path: "/practice", icon: "Dumbbell" as const },
  { id: "mock", label: "Mock Interview", path: "/setup", icon: "Video" as const },
  { id: "progress", label: "Progress", path: "/progress", icon: "TrendingUp" as const },
  { id: "vocabulary", label: "Vocabulary", path: "/vocabulary", icon: "BookOpen" as const },
  { id: "dna", label: "Interview DNA", path: "/interview-dna", icon: "Dna" as const },
  { id: "reports", label: "Reports", path: "/report", icon: "FileBarChart" as const },
  { id: "planner", label: "Planner", path: "/planner", icon: "CalendarDays" as const },
];

/* ── Readiness Mini Ring ─────────────────────────────────────────────────── */

function MiniRing({ score, size = 28 }: { score: number; size?: number }) {
  const stroke = 3;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-elevated" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c - (c * score) / 100}
        className="stroke-primary transition-[stroke-dashoffset] duration-700"
      />
    </svg>
  );
}

/* ── Top Bar ─────────────────────────────────────────────────────────────── */

function TopBar() {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border/50 bg-background/80 px-5 backdrop-blur-xl">
      {/* Left: Logo */}
      <Link to="/" className="flex items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-lg border border-primary/40 bg-primary/12 text-primary">
          <Zap className="size-4" />
        </span>
        <span className="font-display text-[15px] font-semibold tracking-tight">
          Interview<span className="text-primary">IQ</span>
        </span>
      </Link>

      {/* Right: Gamification stats */}
      <div className="flex items-center gap-4">
        {/* Level */}
        <div className="hidden items-center gap-2 sm:flex">
          <span className="hud-label text-primary">LEVEL {USER_PROFILE.level}</span>
          <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
            {USER_PROFILE.levelLabel}
          </span>
        </div>

        {/* Streak */}
        <div className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1">
          <Flame className="size-3.5 text-orange-400" />
          <span className="font-mono text-xs font-medium">{USER_PROFILE.streak}</span>
        </div>

        {/* XP */}
        <div className="hidden items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 md:flex">
          <Zap className="size-3.5 text-accent" />
          <span className="font-mono text-xs font-medium">{USER_PROFILE.xp.toLocaleString()} XP</span>
        </div>

        {/* Readiness */}
        <div className="flex items-center gap-1.5">
          <MiniRing score={USER_PROFILE.readinessScore} />
          <span className="font-mono text-xs text-primary">{USER_PROFILE.readinessScore}%</span>
        </div>
      </div>
    </header>
  );
}

/* ── Sidebar ─────────────────────────────────────────────────────────────── */

function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  return (
    <aside
      className={cn(
        "sticky top-14 z-30 flex h-[calc(100vh-3.5rem)] flex-col border-r border-border/50 bg-sidebar/80 backdrop-blur-xl transition-[width] duration-300",
        collapsed ? "w-16" : "w-56",
      )}
    >
      <nav className="flex-1 space-y-1 px-2 py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = NAV_ICONS[item.icon];
          const isActive = currentPath === item.path || (item.path !== "/" && currentPath.startsWith(item.path));

          return (
            <Link
              key={item.id}
              to={item.path as "/"}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/12 text-primary"
                  : "text-muted-foreground hover:bg-elevated hover:text-foreground",
              )}
            >
              {/* Active indicator glow */}
              {isActive && (
                <span className="absolute inset-y-1 left-0 w-[3px] rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
              )}
              <Icon className={cn("size-4.5 shrink-0", isActive && "drop-shadow-[0_0_4px_var(--primary)]")} />
              {!collapsed && (
                <span className="truncate">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="border-t border-border/50 p-2">
        <button
          onClick={onToggle}
          className="flex w-full items-center justify-center rounded-lg p-2 text-muted-foreground transition-colors hover:bg-elevated hover:text-foreground"
        >
          {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
        </button>
      </div>
    </aside>
  );
}

/* ── AppShell ────────────────────────────────────────────────────────────── */

export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <div className="flex">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
        <main className="min-h-[calc(100vh-3.5rem)] flex-1 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}

/** Immersive shell — no sidebar, used for the live interview room */
export function ImmersiveShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  );
}
