import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, X } from "lucide-react";
import { TIERS, Tier } from "@/lib/tier";

interface Props {
  open: boolean;
  currentTier: Tier;
  onClose: () => void;
  onSelect: (tier: Tier) => void;
}

const PAYMENTS = ["Stripe", "PayPal", "Apple Pay", "Google Pay", "Crypto", "Wise"];

export const PricingModal = ({ open, currentTier, onClose, onSelect }: Props) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-background/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-5xl rounded-2xl border border-border bg-card p-6 md:p-8 shadow-2xl my-8"
        >
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <div className="text-[11px] font-mono text-accent uppercase tracking-[0.18em] mb-2 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Pricing
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">
                One-time payment. Lifetime access.
              </h2>
              <p className="text-sm text-muted-foreground mt-1.5">
                No subscriptions. Pay once, use forever — for both work and email-direct outreach.
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground p-1.5 rounded-md hover:bg-secondary transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {TIERS.map((tier, i) => {
              const isCurrent = tier.id === currentTier;
              return (
                <motion.div
                  key={tier.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className={`relative rounded-2xl p-5 border flex flex-col
                    ${tier.highlight
                      ? "border-accent bg-gradient-to-b from-accent/10 to-transparent shadow-xl shadow-accent/10"
                      : "border-border bg-secondary/30"}`}
                >
                  {tier.highlight && (
                    <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-accent text-accent-foreground text-[10px] font-mono uppercase tracking-wider font-bold">
                      Most Popular
                    </div>
                  )}
                  <div className="font-display font-extrabold text-lg">{tier.name}</div>
                  <div className="text-xs font-mono text-muted-foreground mt-0.5">{tier.tagline}</div>

                  <div className="my-5 flex items-baseline gap-2">
                    <span className="font-display font-extrabold text-4xl">{tier.price}</span>
                    <span className="text-xs font-mono text-muted-foreground">{tier.cadence}</span>
                  </div>

                  <ul className="space-y-2 mb-6 flex-1">
                    {tier.features.map((f) => (
                      <li
                        key={f.label}
                        className={`text-xs font-mono flex items-start gap-2 ${
                          f.included ? "text-foreground/90" : "text-muted-foreground/50 line-through"
                        }`}
                      >
                        <Check
                          className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                            f.included ? "text-accent" : "text-muted-foreground/30"
                          }`}
                        />
                        {f.label}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => onSelect(tier.id)}
                    disabled={isCurrent}
                    className={`w-full py-3 rounded-lg font-display font-bold text-sm transition-all
                      ${isCurrent
                        ? "bg-secondary text-muted-foreground cursor-default"
                        : tier.highlight
                          ? "bg-accent text-accent-foreground hover:opacity-90 shadow-lg shadow-accent/20"
                          : "bg-foreground text-background hover:opacity-90"}`}
                  >
                    {isCurrent ? "Current plan" : tier.cta + " →"}
                  </button>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-border">
            <div className="text-[10px] font-mono text-muted-foreground text-center mb-2 uppercase tracking-wider">
              Pay once with
            </div>
            <div className="flex flex-wrap justify-center gap-1.5">
              {PAYMENTS.map((p) => (
                <span key={p} className="text-[10px] font-mono px-2.5 py-1 rounded border border-border text-muted-foreground">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
