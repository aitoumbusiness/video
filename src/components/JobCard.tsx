import { motion } from "framer-motion";
import { Job } from "@/data/jobs";

interface Props {
  job: Job;
  index: number;
  applied: boolean;
  onClick: () => void;
}

export const JobCard = ({ job, index, applied, onClick }: Props) => {
  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      onClick={onClick}
      className="group w-full text-left rounded-xl border border-border bg-card hover:border-accent/40 hover:bg-secondary/40 transition-all p-5 relative overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center font-display font-extrabold text-lg shrink-0"
          style={{ background: `${job.color}22`, color: job.color, border: `1px solid ${job.color}44` }}
        >
          {job.logo}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-1">
            <h3 className="font-display text-lg font-bold leading-tight group-hover:text-accent transition-colors">
              {job.title}
            </h3>
            <div className="text-right shrink-0">
              <div className="font-display font-extrabold text-base">{job.rate}</div>
              <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{job.type}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-3 flex-wrap">
            <span className="text-foreground">{job.company}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <span className="text-base leading-none">{job.countryFlag}</span>
              <span>{job.clientCity}</span>
            </span>
            <span>·</span>
            <span>{job.posted}</span>
            <span>·</span>
            <span>Pays via {job.paymentMethods.slice(0, 2).join(" / ")}</span>
            {applied && (
              <>
                <span>·</span>
                <span className="text-teal">✓ Applied</span>
              </>
            )}
          </div>

          <p className="text-sm text-muted-foreground/80 leading-relaxed mb-3 line-clamp-2">
            {job.desc}
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            {job.tags.slice(0, 3).map((t) => (
              <span
                key={t}
                className="text-[10px] font-mono px-2 py-1 rounded bg-secondary border border-border text-muted-foreground"
              >
                {t}
              </span>
            ))}
            <span className="text-[10px] font-mono px-2 py-1 rounded border border-border text-teal">
              {job.totalSpent} spent
            </span>
            <span className="text-[10px] font-mono px-2 py-1 rounded border border-border text-muted-foreground">
              {job.hireRate}% hire rate
            </span>
            <span className="text-[10px] font-mono px-2 py-1 rounded border border-border text-accent ml-auto">
              ★ {job.rating} ({job.reviewCount})
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
};
