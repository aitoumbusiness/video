import { motion } from "framer-motion";
import { Lock, Mail, Sparkles, Copy, Check } from "lucide-react";
import { useState } from "react";
import { Job } from "@/data/jobs";
import { Tier, canUnlockEmails, emailForJob } from "@/lib/tier";
import { toast } from "sonner";

interface Props {
  jobs: Job[];
  applied: number[];
  tier: Tier;
  onUpgrade: () => void;
}

export const EmailUnlock = ({ jobs, applied, tier, onUpgrade }: Props) => {
  const unlocked = canUnlockEmails(tier);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Show studios you've applied to first, then a few suggestions.
  const appliedJobs = jobs.filter((j) => applied.includes(j.id));
  const suggestions = jobs.filter((j) => !applied.includes(j.id)).slice(0, 8);
  const list = [...appliedJobs, ...suggestions];

  const copy = (job: Job) => {
    if (!unlocked) return;
    const email = emailForJob(job);
    navigator.clipboard.writeText(email);
    setCopiedId(job.id);
    toast.success("Email copied", { description: email });
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-4xl"
    >
      <div className="flex items-start justify-between flex-wrap gap-4 mb-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent mb-2 inline-flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" /> Direct contact
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
            Unlock client emails.
          </h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-lg">
            Skip the queue and reach hiring managers directly. Available on the Pro plan — one-time $44, lifetime access.
          </p>
        </div>
        {!unlocked && (
          <button
            onClick={onUpgrade}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accent-foreground font-display font-bold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-accent/20"
          >
            <Sparkles className="w-4 h-4" /> Unlock for $44
          </button>
        )}
      </div>

      {/* Banner */}
      {!unlocked && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 rounded-xl border border-accent/30 bg-accent/5 p-4 flex items-start gap-3"
        >
          <Lock className="w-4 h-4 text-accent mt-0.5 shrink-0" />
          <div className="text-xs font-mono text-muted-foreground leading-relaxed">
            Pro members get verified contact emails for every studio. Editors who email directly hear back <span className="text-accent">3.4× faster</span> than queue-only applicants.
          </div>
        </motion.div>
      )}

      {/* List */}
      <div className="mt-8 space-y-2.5">
        {list.length === 0 && (
          <div className="text-center py-12 text-muted-foreground font-mono text-sm">
            Apply to a job and the client's email will appear here.
          </div>
        )}
        {list.map((job, i) => {
          const email = emailForJob(job);
          const wasApplied = applied.includes(job.id);
          return (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="rounded-xl border border-border bg-card p-4 flex items-center gap-4"
            >
              <div
                className="w-11 h-11 rounded-lg flex items-center justify-center font-display font-extrabold shrink-0"
                style={{ background: `${job.color}22`, color: job.color }}
              >
                {job.logo}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-display font-bold text-sm truncate">{job.company}</span>
                  <span className="text-base leading-none">{job.countryFlag}</span>
                  {wasApplied && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-teal/15 text-teal">
                      Applied
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <Mail className="w-3 h-3 text-muted-foreground shrink-0" />
                  <span
                    className={`text-xs font-mono truncate ${
                      unlocked ? "text-foreground" : "text-muted-foreground select-none blur-sm"
                    }`}
                    aria-hidden={!unlocked}
                  >
                    {email}
                  </span>
                </div>
              </div>
              {unlocked ? (
                <button
                  onClick={() => copy(job)}
                  className="shrink-0 inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border border-border hover:border-accent/60 hover:text-accent transition-colors"
                >
                  {copiedId === job.id ? <><Check className="w-3 h-3" /> Copied</> : <><Copy className="w-3 h-3" /> Copy</>}
                </button>
              ) : (
                <button
                  onClick={onUpgrade}
                  className="shrink-0 inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-foreground/5 border border-border hover:border-accent/60 hover:text-accent transition-colors"
                >
                  <Lock className="w-3 h-3" /> Unlock
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
