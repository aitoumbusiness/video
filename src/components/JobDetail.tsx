import { motion } from "framer-motion";
import { Lock, Mail } from "lucide-react";
import { Job } from "@/data/jobs";
import { Tier, canUnlockEmails, emailForJob } from "@/lib/tier";

interface Props {
  job: Job;
  applied: boolean;
  tier: Tier;
  onBack: () => void;
  onApply: () => void;
  onUnlockEmail: () => void;
}

const RatingBar = ({ label, score }: { label: string; score: number }) => (
  <div className="flex items-center gap-3 mb-2">
    <span className="text-xs font-mono text-muted-foreground w-32 shrink-0">{label}</span>
    <div className="flex-1 h-1 bg-secondary rounded overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${(score / 5) * 100}%` }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="h-full bg-accent"
      />
    </div>
    <span className="text-xs font-mono text-foreground w-8 text-right">{score.toFixed(1)}</span>
  </div>
);

const InfoCell = ({ label, value, accent }: { label: string; value: React.ReactNode; accent?: boolean }) => (
  <div className="rounded-lg border border-border bg-card/40 p-3">
    <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">{label}</div>
    <div className={`text-sm font-mono ${accent ? "text-accent" : "text-foreground"}`}>{value}</div>
  </div>
);

export const JobDetail = ({ job, applied, tier, onBack, onApply, onUnlockEmail }: Props) => {
  const unlocked = canUnlockEmails(tier);
  const email = emailForJob(job);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-4xl"
    >
      <button
        onClick={onBack}
        className="text-xs font-mono text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1.5"
      >
        <span>←</span> Back to jobs
      </button>

      {/* Header */}
      <div className="flex items-start gap-5 mb-8">
        <div
          className="w-16 h-16 rounded-xl flex items-center justify-center font-display font-extrabold text-2xl shrink-0"
          style={{ background: `${job.color}22`, color: job.color, border: `1px solid ${job.color}44` }}
        >
          {job.logo}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-mono text-muted-foreground mb-1 inline-flex items-center gap-1.5 flex-wrap">
            <span>{job.company}</span>
            <span>·</span>
            <span className="text-base leading-none">{job.countryFlag}</span>
            <span>{job.clientCity}, {job.country}</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight mb-2">{job.title}</h1>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="text-accent">★ {job.rating}</span>
            <span className="text-muted-foreground">({job.reviewCount} reviews)</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">Posted {job.posted}</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-display font-extrabold text-2xl">{job.rate}</div>
          <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{job.type}</div>
        </div>
      </div>

      {/* Action bar */}
      <div className="flex flex-wrap gap-3 mb-8 sticky top-2 z-10">
        <motion.button
          whileTap={{ scale: 0.97 }}
          disabled={applied}
          onClick={onApply}
          className={`flex-1 min-w-[180px] px-6 py-3 rounded-lg font-display font-bold text-sm transition-all
            ${applied
              ? "bg-teal/20 text-teal border border-teal/40 cursor-default"
              : "bg-foreground text-background hover:opacity-90 shadow-lg shadow-accent/10"}`}
        >
          {applied ? "✓ Application Submitted" : "Apply Now →"}
        </motion.button>
        <button
          onClick={onUnlockEmail}
          className="px-5 py-3 rounded-lg font-mono text-sm border border-border hover:border-accent/50 hover:text-accent transition-colors inline-flex items-center gap-2"
        >
          {unlocked ? <><Mail className="w-3.5 h-3.5" /> Email Studio</> : <><Lock className="w-3.5 h-3.5" /> Unlock Email</>}
        </button>
      </div>

      {/* Email reveal row */}
      <div className="mb-8 rounded-xl border border-border bg-card/60 p-4 flex items-center gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${unlocked ? "bg-accent/10 text-accent" : "bg-secondary text-muted-foreground"}`}>
          {unlocked ? <Mail className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-0.5">
            Direct contact
          </div>
          <div className={`text-sm font-mono truncate ${unlocked ? "text-foreground" : "text-muted-foreground select-none blur-sm"}`}>
            {email}
          </div>
        </div>
        {!unlocked && (
          <button
            onClick={onUnlockEmail}
            className="shrink-0 text-[11px] font-mono px-3 py-1.5 rounded-full bg-accent text-accent-foreground font-bold hover:opacity-90 transition-opacity"
          >
            Unlock — $44
          </button>
        )}
      </div>

      {/* Client Snapshot */}
      <div className="mb-6">
        <h2 className="font-display text-lg font-bold mb-3">About this client</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <InfoCell label="Located in" value={<span className="inline-flex items-center gap-1.5"><span className="text-base leading-none">{job.countryFlag}</span>{job.country}</span>} accent />
          <InfoCell label="Total spent" value={job.totalSpent} />
          <InfoCell label="Hire rate" value={`${job.hireRate}%`} />
          <InfoCell label="Jobs posted" value={job.jobsPosted} />
        </div>
      </div>

      {/* Description */}
      <div className="rounded-xl border border-border bg-card p-6 mb-6">
        <h2 className="font-display text-lg font-bold mb-3">About this role</h2>
        <p className="text-sm text-muted-foreground leading-relaxed mb-5">{job.longDesc}</p>
        <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">Responsibilities</h3>
        <ul className="space-y-1.5">
          {job.responsibilities.map((r) => (
            <li key={r} className="text-sm text-foreground/80 flex gap-2">
              <span className="text-accent shrink-0">▹</span>{r}
            </li>
          ))}
        </ul>
      </div>

      {/* Job Clarity */}
      <div className="mb-6">
        <h2 className="font-display text-lg font-bold mb-3">Job clarity</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          <InfoCell label="Revisions" value={job.revisionPolicy} />
          <InfoCell label="Turnaround" value={job.turnaround} />
          <InfoCell label="Hire type" value={job.hireType} accent />
          <InfoCell label="Trial period" value={job.trialPeriod ? "Yes" : "No"} />
          <InfoCell label="Raw footage" value={job.rawFootage ? "Provided" : "Self-source"} />
          <InfoCell label="Software" value={job.softwareRequired.join(", ")} />
        </div>
      </div>

      {/* Payment */}
      <div className="mb-6">
        <h2 className="font-display text-lg font-bold mb-3">Payment</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-3">
          <InfoCell label="First payment" value={job.firstPayment} accent />
          <InfoCell label="Contract offered" value={job.contractOffer ? "Yes ✓" : "No"} />
          <InfoCell label="Avg response" value={job.avgResponseTime} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {job.paymentMethods.map((p) => (
            <span key={p} className="text-[11px] font-mono px-2.5 py-1 rounded bg-secondary border border-border text-teal">
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* Trust */}
      <div className="mb-6">
        <h2 className="font-display text-lg font-bold mb-3">Trust & verification</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <InfoCell label="Years" value={`${job.yearsInBusiness} yrs`} />
          <InfoCell label="Team" value={job.teamSize} />
          <InfoCell label="Previous hires" value={job.previousHires} />
          <InfoCell label="Interview" value={job.interviewStyle} />
        </div>
      </div>

      {/* Ratings */}
      <div className="rounded-xl border border-border bg-card p-6 mb-6">
        <h2 className="font-display text-lg font-bold mb-4">Editor ratings</h2>
        <RatingBar label="Communication" score={job.ratings.communication} />
        <RatingBar label="Payment speed" score={job.ratings.paymentSpeed} />
        <RatingBar label="Brief clarity" score={job.ratings.briefClarity} />
      </div>

      {/* Brand */}
      <div className="mb-10">
        <h2 className="font-display text-lg font-bold mb-3">Brand</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <InfoCell label="Niche" value={job.niche} accent />
          <InfoCell label="Followers" value={job.followerTier} />
          <InfoCell label="Traffic" value={job.trafficTier} />
          <InfoCell label="Channels" value={job.socialPlatforms.join(", ")} />
        </div>
      </div>
    </motion.div>
  );
};
