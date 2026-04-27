import { motion } from "framer-motion";
import { Eye, Mail, Send, TrendingUp, Lock, Sparkles, Activity, CheckCircle2, Search, Filter, Radio } from "lucide-react";
import { useEffect, useState } from "react";
import { Job } from "@/data/jobs";
import { Tier, hasAnalytics } from "@/lib/tier";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface Props {
  jobs: Job[];
  applied: number[];
  tier: Tier;
  onUpgrade: () => void;
}

type EventRow = {
  id: string;
  kind: "job_view" | "application_sent" | "email_unlock" | "search" | "filter";
  job_id: number | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
};

const KIND_META: Record<EventRow["kind"], { icon: typeof Eye; label: string; color: string }> = {
  job_view: { icon: Eye, label: "Viewed job", color: "text-teal" },
  application_sent: { icon: Send, label: "Applied", color: "text-accent" },
  email_unlock: { icon: Mail, label: "Unlocked email", color: "text-accent" },
  search: { icon: Search, label: "Searched", color: "text-muted-foreground" },
  filter: { icon: Filter, label: "Filtered", color: "text-muted-foreground" },
};

const Stat = ({ icon: Icon, label, value, delta, color = "accent" }: { icon: any; label: string; value: string; delta?: string; color?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="rounded-xl border border-border bg-card p-4"
  >
    <div className="flex items-center justify-between mb-3">
      <Icon className={`w-4 h-4 text-${color}`} />
      {delta && <span className="text-[10px] font-mono text-teal">{delta}</span>}
    </div>
    <div className="font-display font-extrabold text-2xl">{value}</div>
    <div className="text-[11px] font-mono text-muted-foreground mt-0.5">{label}</div>
  </motion.div>
);

export const Dashboard = ({ jobs, applied, tier, onUpgrade }: Props) => {
  const { user } = useAuth();
  const unlocked = hasAnalytics(tier);
  const appliedJobs = jobs.filter((j) => applied.includes(j.id));
  const [events, setEvents] = useState<EventRow[]>([]);

  useEffect(() => {
    if (!user) return;
    let active = true;

    supabase
      .from("activity_events")
      .select("id, kind, job_id, metadata, created_at")
      .order("created_at", { ascending: false })
      .limit(20)
      .then(({ data }) => {
        if (active && data) setEvents(data as EventRow[]);
      });

    const channel = supabase
      .channel("activity-feed")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "activity_events", filter: `user_id=eq.${user.id}` },
        (payload) => {
          setEvents((prev) => [payload.new as EventRow, ...prev].slice(0, 20));
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, [user]);

  // Mock realistic analytics data — frontend only.
  const totalSent = appliedJobs.length;
  const totalViewed = unlocked ? Math.floor(totalSent * 0.72) : 0;
  const totalReplied = unlocked ? Math.floor(totalSent * 0.31) : 0;
  const profileViews = unlocked ? 47 + appliedJobs.length * 3 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-5xl"
    >
      <div className="flex items-start justify-between flex-wrap gap-4 mb-8">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent mb-2 inline-flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" /> Editor dashboard
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
            Track every application.
          </h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-lg">
            See who opened, who viewed your profile, and where you stand — in real time.
          </p>
        </div>
        {!unlocked && (
          <button
            onClick={onUpgrade}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accent-foreground font-display font-bold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-accent/20"
          >
            <Sparkles className="w-4 h-4" /> Upgrade to Pro
          </button>
        )}
      </div>

      {!unlocked && (
        <div className="mb-6 rounded-xl border border-accent/30 bg-accent/5 p-4 flex items-start gap-3">
          <Lock className="w-4 h-4 text-accent mt-0.5 shrink-0" />
          <div className="text-xs font-mono text-muted-foreground leading-relaxed">
            Analytics unlock with Pro ($44 one-time). Below is a preview of what you'll see.
          </div>
        </div>
      )}

      {/* Stats grid */}
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 ${!unlocked ? "blur-[3px] pointer-events-none select-none" : ""}`}>
        <Stat icon={Send} label="Applications sent" value={String(totalSent || 12)} />
        <Stat icon={Eye} label="Client views" value={String(totalViewed || 9)} delta="+24%" color="teal" />
        <Stat icon={Mail} label="Replies received" value={String(totalReplied || 4)} delta="+1 today" color="accent" />
        <Stat icon={TrendingUp} label="Profile views" value={String(profileViews || 47)} delta="+12%" color="teal" />
      </div>

      {/* Live activity stream — real-time from Lovable Cloud */}
      <div className="rounded-2xl border border-border bg-card p-5 md:p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg font-bold">Live activity</h2>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-teal">
              <Radio className="w-3 h-3 animate-pulse" /> realtime
            </span>
          </div>
          <span className="text-[10px] font-mono text-muted-foreground">{events.length} events</span>
        </div>
        {events.length === 0 ? (
          <div className="py-6 text-center text-muted-foreground font-mono text-xs">
            No activity yet. Browse jobs, apply, or unlock emails to see events stream in.
          </div>
        ) : (
          <div className="space-y-1.5 max-h-72 overflow-y-auto">
            {events.map((ev) => {
              const meta = KIND_META[ev.kind];
              const Icon = meta.icon;
              const job = ev.job_id ? jobs.find((j) => j.id === ev.job_id) : null;
              const time = new Date(ev.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
              return (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-secondary/40"
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${meta.color}`} />
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-mono">
                      <span className="text-foreground">{meta.label}</span>
                      {job && <span className="text-muted-foreground"> · {job.company}</span>}
                      {!job && ev.metadata?.value !== undefined && (
                        <span className="text-muted-foreground"> · {String(ev.metadata.value)}</span>
                      )}
                      {!job && ev.metadata?.query !== undefined && (
                        <span className="text-muted-foreground"> · "{String(ev.metadata.query)}"</span>
                      )}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground shrink-0">{time}</span>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Application timeline */}
      <div className="rounded-2xl border border-border bg-card p-5 md:p-6 mb-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-lg font-bold">Recent applications</h2>
          <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Live</span>
        </div>

        {appliedJobs.length === 0 ? (
          <div className="py-10 text-center text-muted-foreground font-mono text-sm">
            No applications yet. Apply to a job to start tracking.
          </div>
        ) : (
          <div className="space-y-2">
            {appliedJobs.map((j, i) => {
              // Mock per-application status using job id as deterministic seed.
              const seed = j.id % 4;
              const opened = unlocked && seed > 0;
              const replied = unlocked && seed === 3;
              return (
                <motion.div
                  key={j.id}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="flex items-center gap-4 py-3 border-b border-border/60 last:border-b-0"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center font-display font-extrabold shrink-0"
                    style={{ background: `${j.color}22`, color: j.color }}
                  >
                    {j.logo}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display font-bold text-sm truncate">{j.title}</div>
                    <div className="text-[11px] font-mono text-muted-foreground truncate">
                      {j.company} · {j.rate}
                    </div>
                  </div>
                  <div className={`flex items-center gap-3 ${!unlocked ? "blur-sm" : ""}`}>
                    <span className={`text-[10px] font-mono px-2 py-1 rounded-full border ${opened ? "border-teal/40 text-teal bg-teal/5" : "border-border text-muted-foreground"}`}>
                      <Eye className="w-3 h-3 inline mr-1" />
                      {opened ? "Viewed" : "Sent"}
                    </span>
                    {replied && (
                      <span className="text-[10px] font-mono px-2 py-1 rounded-full border border-accent/40 text-accent bg-accent/5 inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Replied
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pro perks summary */}
      {unlocked && (
        <div className="rounded-2xl border border-accent/30 bg-accent/5 p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-accent" />
            <h3 className="font-display font-bold">Pro perks active</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-2 text-xs font-mono text-muted-foreground">
            {[
              "Read receipts on every application",
              "Featured placement in client inbox",
              "24h early access to new postings",
              "Priority Editor badge on profile",
            ].map((p) => (
              <div key={p} className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-accent" /> {p}
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};
