import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { JobCard } from "@/components/JobCard";
import { JobDetail } from "@/components/JobDetail";
import { EmailUnlock } from "@/components/EmailUnlock";
import { Dashboard } from "@/components/Dashboard";
import { PricingModal } from "@/components/PricingModal";
import { ApplyForm } from "@/components/ApplyForm";
import { JOBS, ALL_NICHES, ALL_SOFTWARE, Job } from "@/data/jobs";
import { Tier, canApplyUnlimited } from "@/lib/tier";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { trackEvent } from "@/lib/analytics";

type View = "jobs" | "job" | "emails" | "apply" | "profile" | "dashboard";

const Index = () => {
  const navigate = useNavigate();
  const { user, profile, loading, refreshProfile, signOut } = useAuth();

  const [view, setView] = useState<View>("jobs");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [filterType, setFilterType] = useState<string>("All");
  const [filterNiche, setFilterNiche] = useState<string>("All");
  const [filterSoftware, setFilterSoftware] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [applied, setApplied] = useState<number[]>([]);
  const [showPricing, setShowPricing] = useState(false);

  const tier: Tier = profile?.tier ?? "free";
  const appliesLeft = profile?.applies_left ?? 3;

  // Redirect to landing if not signed in
  useEffect(() => {
    if (!loading && !user) navigate("/", { replace: true });
  }, [loading, user, navigate]);

  const filtered = useMemo(() => JOBS.filter((j) => {
    if (filterType !== "All" && j.type !== filterType) return false;
    if (filterNiche !== "All" && j.niche !== filterNiche) return false;
    if (filterSoftware.length > 0 && !filterSoftware.some((s) => j.softwareRequired.includes(s))) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!j.title.toLowerCase().includes(q) && !j.company.toLowerCase().includes(q) && !j.tags.some((t) => t.toLowerCase().includes(q)))
        return false;
    }
    return true;
  }), [filterType, filterNiche, filterSoftware, search]);

  const toggleSoftware = (s: string) => {
    setFilterSoftware((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
    trackEvent("filter", { metadata: { type: "software", value: s } });
  };

  const startApply = (job: Job) => {
    if (applied.includes(job.id)) return;
    if (!canApplyUnlimited(tier) && appliesLeft === 0) {
      setShowPricing(true);
      return;
    }
    setSelectedJob(job);
    setView("apply");
  };

  const submitApply = async () => {
    if (!selectedJob) return;
    setApplied((p) => [...p, selectedJob.id]);
    trackEvent("application_sent", { jobId: selectedJob.id, metadata: { company: selectedJob.company } });

    if (!canApplyUnlimited(tier) && user) {
      const next = Math.max(0, appliesLeft - 1);
      await supabase.from("profiles").update({ applies_left: next }).eq("user_id", user.id);
      refreshProfile();
    }

    toast.success(`Application sent to ${selectedJob.company}`, {
      description: tier === "pro"
        ? "Track read-receipts in your Dashboard."
        : "Upgrade to Pro to email this client directly.",
      action: tier === "pro"
        ? { label: "Open Dashboard", onClick: () => setView("dashboard") }
        : { label: "Go Pro $44", onClick: () => setShowPricing(true) },
    });
    setView(tier === "pro" ? "dashboard" : "job");
  };

  const handleSelectTier = async (t: Tier) => {
    if (user) {
      await supabase.from("profiles").update({ tier: t }).eq("user_id", user.id);
      refreshProfile();
    }
    setShowPricing(false);
    if (t === "free") {
      toast("You're on the Free plan");
    } else {
      toast.success(t === "pro" ? "Pro unlocked ✦✦" : "Starter unlocked ✦", {
        description: t === "pro"
          ? "Client emails, analytics, and early access are live."
          : "Unlimited applications and Verified badge enabled.",
      });
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="font-mono text-xs text-muted-foreground">Loading…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar
        view={view}
        setView={setView}
        tier={tier}
        appliesLeft={appliesLeft}
        onUpgrade={() => setShowPricing(true)}
        onSignOut={async () => {
          await signOut();
          navigate("/");
        }}
        displayName={profile?.display_name ?? user.email ?? "Editor"}
      />

      <main className="flex-1 min-w-0 p-6 md:p-8 relative">
        <PricingModal
          open={showPricing}
          currentTier={tier}
          onClose={() => setShowPricing(false)}
          onSelect={handleSelectTier}
        />

        <AnimatePresence mode="wait">
          {view === "jobs" && (
            <motion.div
              key="jobs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero */}
              <div className="relative mb-10 overflow-hidden">
                <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-accent mb-3">
                    The job board built for video editors
                  </div>
                  <h1 className="font-display text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] mb-3">
                    Find your <span className="text-accent">next cut</span>.
                  </h1>
                  <p className="text-base text-muted-foreground max-w-xl">
                    Weekly, monthly, and per-project gigs from studios that actually pay on time.
                  </p>
                </motion.div>

                {/* Marquee tags */}
                <div className="mt-8 flex gap-6 overflow-hidden mask-fade">
                  <div className="flex gap-6 animate-marquee whitespace-nowrap">
                    {[...ALL_SOFTWARE, ...ALL_SOFTWARE].map((s, i) => (
                      <span key={i} className="text-xs font-mono text-muted-foreground">◇ {s}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Search */}
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 mb-5">
                <span className="text-muted-foreground">⌕</span>
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    if (e.target.value.length > 2) {
                      trackEvent("search", { metadata: { query: e.target.value } });
                    }
                  }}
                  placeholder="Search by title, studio, or skill…"
                  className="flex-1 bg-transparent text-sm font-mono"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="text-xs font-mono text-muted-foreground hover:text-foreground">
                    clear
                  </button>
                )}
              </div>

              {/* Filters */}
              <div className="flex flex-col gap-3 mb-6">
                <div className="flex flex-wrap gap-1.5">
                  {["All", "Monthly", "Weekly", "Per Project"].map((f) => (
                    <button
                      key={f}
                      onClick={() => {
                        setFilterType(f);
                        trackEvent("filter", { metadata: { type: "type", value: f } });
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-all
                        ${filterType === f ? "border-accent text-accent bg-accent/10" : "border-border text-muted-foreground hover:border-foreground/40"}`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_NICHES.map((n) => (
                    <button
                      key={n}
                      onClick={() => {
                        const next = filterNiche === n ? "All" : n;
                        setFilterNiche(next);
                        trackEvent("filter", { metadata: { type: "niche", value: next } });
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-all
                        ${filterNiche === n ? "border-accent text-accent bg-accent/10" : "border-border text-muted-foreground hover:border-foreground/40"}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_SOFTWARE.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleSoftware(s)}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-all
                        ${filterSoftware.includes(s) ? "border-teal text-teal bg-teal/10" : "border-border text-muted-foreground hover:border-foreground/40"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-[11px] font-mono text-muted-foreground mb-3">
                {filtered.length} listings
              </div>

              <div className="flex flex-col gap-2.5">
                {filtered.map((job, i) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    index={i}
                    applied={applied.includes(job.id)}
                    onClick={() => {
                      setSelectedJob(job);
                      setView("job");
                      trackEvent("job_view", { jobId: job.id, metadata: { company: job.company } });
                    }}
                  />
                ))}
                {filtered.length === 0 && (
                  <div className="text-center py-16 text-muted-foreground font-mono text-sm">
                    No jobs match your filters.
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {view === "job" && selectedJob && (
            <motion.div key="job" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <JobDetail
                job={selectedJob}
                applied={applied.includes(selectedJob.id)}
                tier={tier}
                onBack={() => setView("jobs")}
                onApply={() => startApply(selectedJob)}
                onUnlockEmail={() => {
                  if (tier === "pro") {
                    trackEvent("email_unlock", { jobId: selectedJob.id });
                    setView("emails");
                  } else {
                    setShowPricing(true);
                  }
                }}
              />
            </motion.div>
          )}

          {view === "apply" && selectedJob && (
            <motion.div key="apply" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ApplyForm
                job={selectedJob}
                tier={tier}
                onClose={() => setView("job")}
                onSubmit={submitApply}
                onUpgrade={() => setShowPricing(true)}
              />
            </motion.div>
          )}

          {view === "emails" && (
            <motion.div key="emails" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <EmailUnlock
                jobs={JOBS}
                applied={applied}
                tier={tier}
                onUpgrade={() => setShowPricing(true)}
              />
            </motion.div>
          )}

          {view === "dashboard" && (
            <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Dashboard
                jobs={JOBS}
                applied={applied}
                tier={tier}
                onUpgrade={() => setShowPricing(true)}
              />
            </motion.div>
          )}

          {view === "profile" && (
            <motion.div key="profile" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <h1 className="font-display text-3xl font-extrabold mb-2">Your profile</h1>
              <p className="text-sm font-mono text-muted-foreground mb-8">
                Signed in as {user.email}
              </p>
              <div className="rounded-xl border border-border bg-card p-6 max-w-md">
                <div className="text-xs font-mono text-muted-foreground mb-2">Status</div>
                <div className="font-display text-lg font-bold">
                  {tier === "pro" ? "✦✦ Pro Editor" : tier === "starter" ? "✦ Verified Editor" : "Free Plan"}
                </div>
                <div className="text-xs font-mono text-muted-foreground mt-1">{applied.length} applications sent</div>
                <button
                  onClick={async () => {
                    await signOut();
                    navigate("/");
                  }}
                  className="mt-6 text-xs font-mono px-4 py-2 rounded-md border border-border hover:border-foreground/40 transition-colors"
                >
                  Sign out
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Index;
