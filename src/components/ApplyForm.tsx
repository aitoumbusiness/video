import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Job } from "@/data/jobs";
import { toast } from "sonner";
import { Sparkles, Award, Mail, Lock, ArrowRight } from "lucide-react";
import { Tier } from "@/lib/tier";

interface Props {
  job: Job;
  tier?: Tier;
  onClose: () => void;
  onSubmit: () => void;
  onUpgrade?: () => void;
}

type PortfolioItem = { title: string; url: string; role: string };

const STEPS = [
  { id: 1, label: "Basics" },
  { id: 2, label: "Identity" },
  { id: 3, label: "Experience" },
  { id: 4, label: "Portfolio" },
  { id: 5, label: "Payment & Review" },
];

const SOFTWARE = ["Premiere Pro", "After Effects", "DaVinci Resolve", "Final Cut Pro", "CapCut", "Avid", "Cinema 4D", "Figma"];
const PAYMENTS = ["Stripe", "PayPal", "Wise", "Payoneer", "Crypto", "Bank Transfer"];

const Field = ({ label, required, children, hint }: { label: string; required?: boolean; children: React.ReactNode; hint?: string }) => (
  <label className="block">
    <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
      {label} {required && <span className="text-accent">*</span>}
    </div>
    {children}
    {hint && <div className="text-[10px] font-mono text-muted-foreground mt-1">{hint}</div>}
  </label>
);

const inputCls = "w-full bg-secondary/60 rounded-lg px-3.5 py-2.5 text-sm font-mono border border-border focus:border-accent transition-colors";

const FileDrop = ({ label, hint, value, onChange, multiple }: { label: string; hint: string; value: string | null; onChange: (v: string) => void; multiple?: boolean }) => (
  <label className="block cursor-pointer">
    <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
      {label} <span className="text-accent">*</span>
    </div>
    <div className={`rounded-lg border border-dashed p-5 text-center transition-colors hover:border-accent/60 ${value ? "border-teal/50 bg-teal/5" : "border-border bg-secondary/40"}`}>
      <div className="text-2xl mb-1">{value ? "✓" : "↑"}</div>
      <div className="text-xs font-mono text-foreground">{value || "Click to upload"}</div>
      <div className="text-[10px] font-mono text-muted-foreground mt-1">{hint}</div>
    </div>
    <input
      type="file"
      multiple={multiple}
      className="hidden"
      onChange={(e) => {
        const f = e.target.files?.[0];
        if (f) onChange(f.name);
      }}
    />
  </label>
);

export const ApplyForm = ({ job, tier = "free", onClose, onSubmit, onUpgrade }: Props) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    headline: "",
    coverLetter: "",
    idDoc: null as string | null,
    addressDoc: null as string | null,
    addressLine: "",
    yearsExperience: "",
    yearsInBusiness: "",
    monthlyEarnings: "",
    software: [] as string[],
    primarySoftware: "",
    languages: "",
    timezone: "",
    rateExpectation: "",
    availability: "",
    paymentMethod: "Stripe",
    referenceName: "",
    referenceContact: "",
    portfolio: Array.from({ length: 10 }, () => ({ title: "", url: "", role: "" })) as PortfolioItem[],
    showreelUrl: "",
    instagram: "",
    vimeo: "",
    youtube: "",
    agree: false,
  });

  const set = <K extends keyof typeof data>(k: K, v: (typeof data)[K]) => setData((p) => ({ ...p, [k]: v }));

  const toggleSoftware = (s: string) => set("software", data.software.includes(s) ? data.software.filter((x) => x !== s) : [...data.software, s]);
  const setPortfolio = (i: number, k: keyof PortfolioItem, v: string) => {
    const next = [...data.portfolio];
    next[i] = { ...next[i], [k]: v };
    set("portfolio", next);
  };
  const addPortfolio = () => set("portfolio", [...data.portfolio, { title: "", url: "", role: "" }]);

  const portfolioFilled = data.portfolio.filter((p) => p.title && p.url).length;

  const canNext = (() => {
    if (step === 1) return data.fullName && data.email && data.headline;
    if (step === 2) return data.idDoc && data.addressDoc && data.addressLine;
    if (step === 3) return data.yearsExperience && data.software.length > 0 && data.primarySoftware;
    if (step === 4) return portfolioFilled >= 10;
    if (step === 5) return data.agree;
    return false;
  })();

  const next = () => {
    if (!canNext) {
      toast.error("Please complete all required fields");
      return;
    }
    if (step === 5) {
      onSubmit();
      return;
    }
    setStep(step + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-3xl mx-auto"
    >
      <button onClick={onClose} className="text-xs font-mono text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1.5">
        <span>←</span> Back to job
      </button>

      <div className="mb-2 text-xs font-mono text-muted-foreground">Applying to · {job.company}</div>
      <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight mb-6">{job.title}</h1>

      {/* Upsell banner for non-Pro */}
      {tier !== "pro" && onUpgrade && (
        <motion.div
          initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
          className="mb-6 rounded-xl border border-accent/30 bg-gradient-to-r from-accent/10 via-card to-card p-4 flex flex-col md:flex-row md:items-center gap-3"
        >
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-sm">
                {tier === "free" ? "Stand out — get the Verified ✦ badge ($29)" : "Skip the queue — email this client direct ($44)"}
              </div>
              <div className="text-[11px] font-mono text-muted-foreground mt-0.5">
                {tier === "free"
                  ? "Verified applications get 3.4× more replies. One-time payment, lifetime access."
                  : "Pro unlocks the client's hiring email + read-receipts on this application."}
              </div>
            </div>
          </div>
          <button
            onClick={onUpgrade}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-accent-foreground text-xs font-display font-bold hover:opacity-90 transition-opacity"
          >
            {tier === "free" ? "Upgrade $29" : "Go Pro $44"} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}

      {/* Stepper */}
      <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2 shrink-0">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all
              ${step === s.id ? "border-accent bg-accent/10 text-accent"
                : step > s.id ? "border-teal/40 bg-teal/5 text-teal"
                : "border-border text-muted-foreground"}`}
            >
              <div className={`w-5 h-5 rounded-full text-[10px] font-mono flex items-center justify-center
                ${step === s.id ? "bg-accent text-accent-foreground" : step > s.id ? "bg-teal text-background" : "bg-secondary"}`}>
                {step > s.id ? "✓" : s.id}
              </div>
              <span className="text-[11px] font-mono uppercase tracking-wider">{s.label}</span>
            </div>
            {i < STEPS.length - 1 && <div className="w-4 h-px bg-border" />}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="font-display text-xl font-bold mb-1">Tell us who you are</h2>
                <p className="text-xs font-mono text-muted-foreground mb-4">Basic contact info — studios will see this.</p>

                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Full name" required>
                    <input className={inputCls} value={data.fullName} onChange={(e) => set("fullName", e.target.value)} />
                  </Field>
                  <Field label="Email" required>
                    <input type="email" className={inputCls} value={data.email} onChange={(e) => set("email", e.target.value)} />
                  </Field>
                  <Field label="Phone">
                    <input className={inputCls} value={data.phone} onChange={(e) => set("phone", e.target.value)} />
                  </Field>
                  <Field label="Location (city, country)">
                    <input className={inputCls} value={data.location} onChange={(e) => set("location", e.target.value)} placeholder="Berlin, DE" />
                  </Field>
                </div>

                <Field label="Headline" required hint="One sentence — what makes you the right editor for this role">
                  <input className={inputCls} value={data.headline} onChange={(e) => set("headline", e.target.value)} placeholder="Documentary editor with 6 yrs cutting streaming long-form" />
                </Field>

                <Field label="Cover note">
                  <textarea rows={5} className={inputCls + " resize-none"} value={data.coverLetter} onChange={(e) => set("coverLetter", e.target.value)} placeholder="Why this role, why now…" />
                </Field>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-display text-xl font-bold mb-1">Identity & address</h2>
                <p className="text-xs font-mono text-muted-foreground mb-4">Required for verification & compliant payment routing.</p>

                <div className="grid md:grid-cols-2 gap-4">
                  <FileDrop
                    label="Government ID"
                    hint="Passport, driver's license, or national ID (PDF/JPG)"
                    value={data.idDoc}
                    onChange={(v) => set("idDoc", v)}
                  />
                  <FileDrop
                    label="Address proof"
                    hint="Utility bill or bank statement (last 3 months)"
                    value={data.addressDoc}
                    onChange={(v) => set("addressDoc", v)}
                  />
                </div>

                <Field label="Full address" required>
                  <textarea rows={3} className={inputCls + " resize-none"} value={data.addressLine} onChange={(e) => set("addressLine", e.target.value)} placeholder="Street, city, postal code, country" />
                </Field>

                <div className="rounded-lg border border-border bg-secondary/40 p-4">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1">Privacy</div>
                  <div className="text-xs font-mono text-foreground/80 leading-relaxed">
                    Documents are encrypted at rest and only reviewed by CutBoard's verification team. Studios never see your raw documents.
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <h2 className="font-display text-xl font-bold mb-1">Experience & business</h2>
                <p className="text-xs font-mono text-muted-foreground mb-4">Helps studios price the engagement correctly.</p>

                <div className="grid md:grid-cols-3 gap-4">
                  <Field label="Years editing" required>
                    <input className={inputCls} value={data.yearsExperience} onChange={(e) => set("yearsExperience", e.target.value)} placeholder="6" />
                  </Field>
                  <Field label="Years in business" hint="As a freelance / studio">
                    <input className={inputCls} value={data.yearsInBusiness} onChange={(e) => set("yearsInBusiness", e.target.value)} placeholder="4" />
                  </Field>
                  <Field label="Avg monthly earnings" hint="Used only for matching">
                    <input className={inputCls} value={data.monthlyEarnings} onChange={(e) => set("monthlyEarnings", e.target.value)} placeholder="$5,500" />
                  </Field>
                </div>

                <Field label="Software you use" required>
                  <div className="flex flex-wrap gap-2">
                    {SOFTWARE.map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => toggleSoftware(s)}
                        className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-all
                          ${data.software.includes(s)
                            ? "border-teal text-teal bg-teal/10"
                            : "border-border text-muted-foreground hover:border-foreground/40"}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </Field>

                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Primary software" required>
                    <select className={inputCls} value={data.primarySoftware} onChange={(e) => set("primarySoftware", e.target.value)}>
                      <option value="">Select…</option>
                      {SOFTWARE.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </Field>
                  <Field label="Timezone">
                    <input className={inputCls} value={data.timezone} onChange={(e) => set("timezone", e.target.value)} placeholder="UTC+1" />
                  </Field>
                  <Field label="Rate expectation">
                    <input className={inputCls} value={data.rateExpectation} onChange={(e) => set("rateExpectation", e.target.value)} placeholder="$5k/mo or $400/day" />
                  </Field>
                  <Field label="Availability">
                    <input className={inputCls} value={data.availability} onChange={(e) => set("availability", e.target.value)} placeholder="20 hrs/week, starting Jun 1" />
                  </Field>
                  <Field label="Languages">
                    <input className={inputCls} value={data.languages} onChange={(e) => set("languages", e.target.value)} placeholder="English (native), Spanish" />
                  </Field>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Reference name">
                    <input className={inputCls} value={data.referenceName} onChange={(e) => set("referenceName", e.target.value)} placeholder="Jane Doe, Director at XYZ" />
                  </Field>
                  <Field label="Reference contact">
                    <input className={inputCls} value={data.referenceContact} onChange={(e) => set("referenceContact", e.target.value)} placeholder="email or LinkedIn" />
                  </Field>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div className="flex items-end justify-between gap-4 flex-wrap">
                  <div>
                    <h2 className="font-display text-xl font-bold mb-1">Portfolio</h2>
                    <p className="text-xs font-mono text-muted-foreground">
                      Add at least <span className="text-accent">10 projects</span>. Quality over quantity — but more is better.
                    </p>
                  </div>
                  <div className="text-xs font-mono">
                    <span className={portfolioFilled >= 10 ? "text-teal" : "text-accent"}>{portfolioFilled}</span>
                    <span className="text-muted-foreground"> / 10 minimum</span>
                  </div>
                </div>

                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full bg-accent"
                    animate={{ width: `${Math.min(100, (portfolioFilled / 10) * 100)}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-3">
                  <Field label="Showreel URL">
                    <input className={inputCls} value={data.showreelUrl} onChange={(e) => set("showreelUrl", e.target.value)} placeholder="vimeo.com/…" />
                  </Field>
                  <Field label="Vimeo">
                    <input className={inputCls} value={data.vimeo} onChange={(e) => set("vimeo", e.target.value)} />
                  </Field>
                  <Field label="YouTube">
                    <input className={inputCls} value={data.youtube} onChange={(e) => set("youtube", e.target.value)} />
                  </Field>
                </div>

                <div className="space-y-3 pt-2">
                  {data.portfolio.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: Math.min(i, 10) * 0.02 }}
                      className="grid md:grid-cols-[2rem_1fr_2fr_1fr] gap-3 items-center rounded-lg border border-border bg-secondary/30 p-3"
                    >
                      <div className="font-mono text-xs text-muted-foreground text-center">#{(i + 1).toString().padStart(2, "0")}</div>
                      <input className={inputCls} placeholder="Project title" value={item.title} onChange={(e) => setPortfolio(i, "title", e.target.value)} />
                      <input className={inputCls} placeholder="URL (Vimeo, YouTube, Drive…)" value={item.url} onChange={(e) => setPortfolio(i, "url", e.target.value)} />
                      <input className={inputCls} placeholder="Your role" value={item.role} onChange={(e) => setPortfolio(i, "role", e.target.value)} />
                    </motion.div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addPortfolio}
                  className="w-full py-3 rounded-lg border border-dashed border-border text-xs font-mono text-muted-foreground hover:border-accent/50 hover:text-accent transition-colors"
                >
                  + Add another project
                </button>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-5">
                <h2 className="font-display text-xl font-bold mb-1">Payment & review</h2>
                <p className="text-xs font-mono text-muted-foreground mb-4">How would you like to be paid by {job.company}?</p>

                <Field label="Preferred payment method" required>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {PAYMENTS.map((p) => (
                      <button
                        type="button"
                        key={p}
                        onClick={() => set("paymentMethod", p)}
                        className={`px-3 py-2.5 rounded-lg border text-xs font-mono transition-all
                          ${data.paymentMethod === p
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-border text-muted-foreground hover:border-foreground/40"}`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </Field>

                <div className="rounded-xl border border-border bg-secondary/40 p-5 space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1">Review</div>
                  {[
                    ["Name", data.fullName || "—"],
                    ["Email", data.email || "—"],
                    ["Headline", data.headline || "—"],
                    ["ID document", data.idDoc || "—"],
                    ["Address proof", data.addressDoc || "—"],
                    ["Years editing", data.yearsExperience || "—"],
                    ["Primary software", data.primarySoftware || "—"],
                    ["Portfolio projects", `${portfolioFilled} filled`],
                    ["Payment method", data.paymentMethod],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-start justify-between text-xs font-mono gap-4">
                      <span className="text-muted-foreground">{k}</span>
                      <span className="text-foreground text-right truncate max-w-[60%]">{v}</span>
                    </div>
                  ))}
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={data.agree} onChange={(e) => set("agree", e.target.checked)} className="mt-1 accent-current" />
                  <span className="text-xs font-mono text-muted-foreground leading-relaxed">
                    I confirm all information is accurate and agree to CutBoard's <span className="text-accent">Terms</span> and <span className="text-accent">Editor Code of Conduct</span>.
                  </span>
                </label>

                {/* Upgrade options inside review */}
                {tier !== "pro" && onUpgrade && (
                  <div className="grid md:grid-cols-2 gap-3 pt-3">
                    {tier === "free" && (
                      <button
                        type="button"
                        onClick={onUpgrade}
                        className="text-left p-4 rounded-xl border border-border hover:border-accent/50 bg-secondary/30 hover:bg-secondary/50 transition-all group"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <Award className="w-4 h-4 text-accent" />
                          <span className="font-display font-bold text-sm">Add Verified ✦ — $29</span>
                        </div>
                        <div className="text-[11px] font-mono text-muted-foreground leading-relaxed">
                          Verified badge on this application + unlimited apps + portfolio link. One-time.
                        </div>
                        <div className="mt-2 text-[11px] font-mono text-accent inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                          Upgrade now <ArrowRight className="w-3 h-3" />
                        </div>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onUpgrade}
                      className="text-left p-4 rounded-xl border border-accent/40 bg-gradient-to-br from-accent/10 to-transparent hover:bg-accent/15 transition-all group"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Mail className="w-4 h-4 text-accent" />
                        <span className="font-display font-bold text-sm">Add Pro ✦✦ — $44</span>
                      </div>
                      <div className="text-[11px] font-mono text-muted-foreground leading-relaxed">
                        Email <span className="text-foreground/80">{job.company}</span> direct + read-receipts + analytics + 24h early access.
                      </div>
                      <div className="mt-2 text-[11px] font-mono text-accent inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                        <Lock className="w-3 h-3" /> Unlock direct email <ArrowRight className="w-3 h-3" />
                      </div>
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          <button
            type="button"
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="text-xs font-mono text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← Back
          </button>
          <div className="text-[11px] font-mono text-muted-foreground">Step {step} of {STEPS.length}</div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={next}
            className={`px-5 py-2.5 rounded-lg font-display font-bold text-sm transition-all
              ${canNext ? "bg-foreground text-background hover:opacity-90" : "bg-secondary text-muted-foreground cursor-not-allowed"}`}
          >
            {step === STEPS.length ? "Submit application" : "Continue →"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
