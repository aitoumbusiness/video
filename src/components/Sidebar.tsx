import { motion } from "framer-motion";
import { LayoutGrid, Mail, BarChart3, User, Sparkles, Lock, LogOut } from "lucide-react";
import { Tier } from "@/lib/tier";

const NAV = [
  { id: "jobs", icon: LayoutGrid, label: "Browse Jobs" },
  { id: "emails", icon: Mail, label: "Unlock Emails" },
  { id: "dashboard", icon: BarChart3, label: "Dashboard" },
  { id: "profile", icon: User, label: "My Profile" },
] as const;

type View = "jobs" | "job" | "emails" | "apply" | "profile" | "dashboard";

interface SidebarProps {
  view: View;
  setView: (v: View) => void;
  tier: Tier;
  appliesLeft: number;
  onUpgrade: () => void;
  onSignOut?: () => void;
  displayName?: string;
}

const TIER_BADGE: Record<Tier, { label: string; sub: string; icon: typeof Sparkles }> = {
  free: { label: "Free Plan", sub: "Upgrade to stand out", icon: Lock },
  starter: { label: "Starter ✦", sub: "Verified Editor", icon: Sparkles },
  pro: { label: "Pro ✦✦", sub: "Priority Editor", icon: Sparkles },
};

export const Sidebar = ({ view, setView, tier, appliesLeft, onUpgrade, onSignOut, displayName }: SidebarProps) => {
  const isActive = (id: string) =>
    id === view ||
    (id === "jobs" && (view === "job" || view === "apply"));

  const badge = TIER_BADGE[tier];
  const BadgeIcon = badge.icon;

  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-border bg-sidebar p-5 sticky top-0 h-screen">
      <div className="flex items-center gap-2 mb-10 select-none">
        <motion.div
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-8 h-8 rounded-md bg-accent flex items-center justify-center text-accent-foreground font-display font-bold"
        >
          ▣
        </motion.div>
        <span className="font-display text-lg font-extrabold tracking-tight">CutBoard</span>
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        {NAV.map((n) => {
          const Icon = n.icon;
          const locked = (n.id === "emails" || n.id === "dashboard") && tier !== "pro";
          return (
            <button
              key={n.id}
              onClick={() => setView(n.id as View)}
              className={`group flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-mono transition-all
                ${isActive(n.id)
                  ? "bg-sidebar-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/40"}`}
            >
              <Icon className="w-4 h-4" />
              <span className="flex-1 text-left">{n.label}</span>
              {locked && <Lock className="w-3 h-3 text-muted-foreground/60" />}
            </button>
          );
        })}
      </nav>

      <motion.div
        layout
        className={`rounded-xl border p-4 mb-4 cursor-pointer transition-colors ${
          tier === "pro"
            ? "border-accent/40 bg-accent/5"
            : tier === "starter"
              ? "border-teal/30 bg-teal/5"
              : "border-border bg-card hover:border-accent/50"
        }`}
        onClick={() => tier !== "pro" && onUpgrade()}
      >
        <BadgeIcon className={`mb-1.5 w-4 h-4 ${tier === "pro" ? "text-accent" : tier === "starter" ? "text-teal" : "text-muted-foreground"}`} />
        <div className={`font-display font-bold text-sm ${tier === "pro" ? "text-accent" : tier === "starter" ? "text-teal" : ""}`}>
          {badge.label}
        </div>
        <div className="text-[10px] text-muted-foreground mt-0.5 font-mono">
          {tier === "free" ? `${appliesLeft} free applies left` : badge.sub}
        </div>
        {tier !== "pro" && (
          <div className="text-[10px] text-accent mt-2 font-mono">Upgrade →</div>
        )}
      </motion.div>

      <div className="flex items-center gap-3 pt-4 border-t border-border">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-display font-bold text-accent-foreground" style={{ background: "linear-gradient(135deg, hsl(var(--accent)), hsl(var(--rose)))" }}>
          {(displayName ?? "VE").slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-display font-bold truncate">{displayName ?? "Your Profile"}</div>
          <div className="text-[10px] text-muted-foreground font-mono">Video Editor</div>
        </div>
        {onSignOut && (
          <button
            onClick={onSignOut}
            title="Sign out"
            className="w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/40 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </aside>
  );
};
