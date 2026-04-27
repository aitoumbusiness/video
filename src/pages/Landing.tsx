import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Film,
  Shield,
  Wallet,
  MessageCircle,
  Search,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Star,
  Zap,
  FileVideo,
  IdCard,
  Globe2,
  Users,
  Mail,
  Lock,
  TrendingUp,
  CreditCard,
  Award,
  Briefcase,
  Clock,
  DollarSign,
  Building2,
  BarChart3,
} from "lucide-react";
import { FloatingNav } from "@/components/landing/FloatingNav";
import { AuthModal } from "@/components/landing/AuthModal";
import { HeroScene } from "@/components/landing/HeroScene";
import { TIERS } from "@/lib/tier";
import { useAuth } from "@/hooks/useAuth";

const Landing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signup");

  const openAuth = (mode: "signin" | "signup") => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const goToBoard = () => {
    if (user) navigate("/jobs");
    else openAuth("signup");
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <FloatingNav />
      <AuthModal
        open={authOpen}
        mode={authMode}
        onClose={() => setAuthOpen(false)}
        onSuccess={goToBoard}
      />

      {/* Top bar */}
      <header className="fixed top-0 inset-x-0 z-30 backdrop-blur-xl bg-background/60 border-b border-border/60">
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-accent flex items-center justify-center">
              <Film className="w-4 h-4 text-accent-foreground" />
            </div>
            <span className="font-display font-extrabold tracking-tight text-lg">CutBoard</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => openAuth("signin")}
              className="text-xs font-mono px-3 py-1.5 text-muted-foreground hover:text-foreground transition-colors"
            >
              Sign in
            </button>
            <button
              onClick={() => openAuth("signup")}
              className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Join free
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="hero" className="relative pt-28 pb-20 px-5">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 -z-10 overflow-hidden pointer-events-none"
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-accent/10"
              style={{
                width: 200 + i * 80,
                height: 200 + i * 80,
                left: `${20 + i * 8}%`,
                top: `${10 + i * 5}%`,
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 40 + i * 10, repeat: Infinity, ease: "linear" }}
            />
          ))}
        </motion.div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse-dot" />
              <span className="text-[11px] font-mono text-muted-foreground">
                100+ active jobs · updated daily · 38 countries
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.02] mb-5"
            >
              The job board built
              <br />
              for <span className="text-accent">video editors</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-9"
            >
              Weekly, monthly and per-project gigs from verified studios.
              No bidding wars. No race-to-zero. Just work that pays.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start items-center"
            >
              <button
                onClick={() => openAuth("signup")}
                className="group bg-accent text-accent-foreground font-display font-bold px-6 py-3.5 rounded-full text-sm hover:opacity-90 transition-all flex items-center gap-2"
              >
                Join free as an editor
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={goToBoard}
                className="text-sm font-mono px-6 py-3.5 rounded-full border border-border hover:border-foreground/40 transition-colors"
              >
                Browse 100+ jobs →
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-10 grid grid-cols-3 max-w-2xl mx-auto lg:mx-0 rounded-2xl border border-border bg-card divide-x divide-border"
            >
              {[
                { v: "100+", l: "live jobs" },
                { v: "$2.4M", l: "paid out" },
                { v: "94%", l: "on-time pay" },
              ].map((s) => (
                <div key={s.l} className="py-5 text-center">
                  <div className="font-display text-2xl md:text-3xl font-extrabold text-accent">{s.v}</div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* 3D scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[340px] md:h-[460px] lg:h-[520px]"
          >
            <HeroScene className="absolute inset-0" />
            <div className="pointer-events-none absolute inset-0 rounded-3xl shadow-[var(--shadow-glow)]" />
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-24 px-5 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <SectionHeader kicker="How it works" title="From browse to paid in 4 steps." />
          <div className="grid md:grid-cols-4 gap-4 mt-12">
            {[
              { icon: Search, t: "Browse", d: "Filter by niche, software, country and budget. 100+ live gigs." },
              { icon: FileVideo, t: "Apply", d: "Attach portfolio, reels, ID, address proof — one form." },
              { icon: MessageCircle, t: "Chat", d: "Direct DMs with verified studios. No middlemen." },
              { icon: Wallet, t: "Get paid", d: "Wise, PayPal, Stripe, or crypto. Net-7 average." },
            ].map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative p-6 rounded-2xl border border-border bg-card hover:border-accent/40 transition-colors"
              >
                <div className="absolute top-4 right-4 text-[10px] font-mono text-muted-foreground">0{i + 1}</div>
                <s.icon className="w-5 h-5 text-accent mb-4" />
                <h3 className="font-display text-lg font-bold mb-1.5">{s.t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <button onClick={() => openAuth("signup")} className="bg-accent text-accent-foreground font-display font-bold px-5 py-3 rounded-full text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2">
              Start applying — it's free <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={goToBoard} className="text-sm font-mono px-5 py-3 rounded-full border border-border hover:border-foreground/40 transition-colors">
              See live jobs →
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-5 border-t border-border relative">
        <div className="max-w-5xl mx-auto">
          <SectionHeader kicker="Features" title="Everything you wish other boards had." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
            {[
              { icon: Shield, t: "Verified studios", d: "Every client passes ID, address, and payment-history checks before posting." },
              { icon: Wallet, t: "Payment transparency", d: "See payment method, terms (Net-7, 50% upfront) and historic on-time rate." },
              { icon: Star, t: "High-quality briefs", d: "Detailed scope, raw footage size, revision policy and turnaround upfront." },
              { icon: Users, t: "Hire history", d: "How many editors they've hired, total spent, and average response time." },
              { icon: Globe2, t: "Global gigs", d: "Studios from US, UK, JP, IN, AE, DE, AU and 31 more countries." },
              { icon: Zap, t: "No bidding wars", d: "Fixed budgets. You apply once with your reel — no proposals or pitching." },
              { icon: Mail, t: "Direct email (Pro)", d: "Skip the inbox queue. Email hiring managers direct on the $44 plan." },
              { icon: BarChart3, t: "Read receipts", d: "See when your application is opened. Pro-only insight." },
              { icon: Award, t: "Verified badge", d: "Unlock the ✦ badge with the $29 plan. Stand out in every search." },
            ].map((f, i) => (
              <motion.div
                key={f.t}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className="p-6 rounded-2xl border border-border bg-card hover:bg-secondary/40 hover:-translate-y-0.5 transition-all"
              >
                <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
                  <f.icon className="w-4 h-4 text-accent" />
                </div>
                <h3 className="font-display text-base font-bold mb-1.5">{f.t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST SIGNALS */}
      <section id="trust" className="py-24 px-5 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <SectionHeader kicker="Trust signals" title="Both sides verified. No surprises." />

          <div className="grid md:grid-cols-2 gap-5 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
              className="p-7 rounded-2xl border border-border bg-card"
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-teal/10 border border-teal/30 flex items-center justify-center">
                  <Film className="w-4 h-4 text-teal" />
                </div>
                <h3 className="font-display text-xl font-bold">For editors</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Studio identity, address proof and tax info verified",
                  "See exact payment method (Wise, PayPal, Stripe, crypto)",
                  "Payment terms upfront: 50% upfront / Net-7 / Net-30",
                  "Historical on-time payment rate per studio",
                  "Total amount paid out + number of editors hired",
                  "Direct chat — no agencies skimming your fee",
                ].map((t) => (
                  <li key={t} className="flex gap-2.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{t}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
              className="p-7 rounded-2xl border border-border bg-card"
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center">
                  <IdCard className="w-4 h-4 text-accent" />
                </div>
                <h3 className="font-display text-xl font-bold">For brands</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Editors verified by ID + address proof",
                  "Portfolio with 10–20 vetted projects required",
                  "Years of experience and software stack confirmed",
                  "1-on-1 intro call before contract signing",
                  "Public reviews on communication, speed, brief-clarity",
                  "Optional 1-week paid trial period built in",
                ].map((t) => (
                  <li key={t} className="flex gap-2.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{t}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Software marquee */}
          <div className="mt-14">
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground text-center mb-5">
              Editors working on
            </div>
            <div className="overflow-hidden mask-fade">
              <div className="flex gap-10 animate-marquee whitespace-nowrap">
                {[...Array(2)].map((_, k) => (
                  <div key={k} className="flex gap-10">
                    {["Premiere Pro", "After Effects", "DaVinci Resolve", "Final Cut Pro", "CapCut", "Cinema 4D", "Avid", "Blender", "Photoshop"].map((s) => (
                      <span key={s} className="font-display text-2xl font-bold text-muted-foreground/40">{s}</span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GLOBAL REACH */}
      <section id="global" className="py-24 px-5 border-t border-border relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-40" style={{ background: "var(--gradient-hero)" }} />
        <div className="max-w-6xl mx-auto">
          <SectionHeader kicker="Global reach" title="Where our clients & editors are." />
          <p className="text-center text-sm text-muted-foreground mt-4 max-w-xl mx-auto">
            Studios from 38 countries hire on CutBoard. Editors from 72. Pick remote, hybrid, or on-site.
          </p>

          <div className="grid md:grid-cols-4 gap-4 mt-12">
            {[
              { c: "🇺🇸", n: "United States", j: "412 jobs", v: "$1.1M" },
              { c: "🇬🇧", n: "United Kingdom", j: "184 jobs", v: "$420K" },
              { c: "🇩🇪", n: "Germany", j: "126 jobs", v: "$310K" },
              { c: "🇯🇵", n: "Japan", j: "98 jobs", v: "$240K" },
              { c: "🇨🇦", n: "Canada", j: "112 jobs", v: "$280K" },
              { c: "🇦🇪", n: "UAE", j: "76 jobs", v: "$190K" },
              { c: "🇮🇳", n: "India", j: "204 jobs", v: "$160K" },
              { c: "🇦🇺", n: "Australia", j: "88 jobs", v: "$220K" },
            ].map((c, i) => (
              <motion.div
                key={c.n}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="p-5 rounded-xl border border-border bg-card hover:border-accent/40 transition-colors"
              >
                <div className="text-3xl mb-2">{c.c}</div>
                <div className="font-display font-bold text-sm">{c.n}</div>
                <div className="text-[11px] font-mono text-muted-foreground mt-1">{c.j} · {c.v} paid</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {["🇫🇷 France", "🇪🇸 Spain", "🇮🇹 Italy", "🇧🇷 Brazil", "🇲🇽 Mexico", "🇸🇬 Singapore", "🇰🇷 South Korea", "🇳🇱 Netherlands", "🇸🇪 Sweden", "🇳🇴 Norway", "🇵🇱 Poland", "🇿🇦 South Africa", "🇦🇷 Argentina", "🇨🇭 Switzerland", "+24 more"].map((c) => (
              <span key={c} className="text-[11px] font-mono px-3 py-1.5 rounded-full border border-border bg-card text-muted-foreground">
                {c}
              </span>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button onClick={() => openAuth("signup")} className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-display font-bold px-6 py-3 rounded-full text-sm hover:opacity-90 transition-opacity">
              <Globe2 className="w-4 h-4" /> Apply to global jobs free
            </button>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section id="brands" className="py-24 px-5 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <SectionHeader kicker="Trusted by" title="Studios & brands hiring this month." />
          <p className="text-center text-sm text-muted-foreground mt-4 max-w-xl mx-auto">
            A handful of names you might recognise — plus 1,800+ indie studios you should.
          </p>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "Apple", "Netflix", "Spotify", "Adobe",
              "Red Bull", "Vox Media", "MrBeast Studios", "TED",
              "Nike", "Wieden+Kennedy", "A24", "Pentagram",
            ].map((b, i) => (
              <motion.div
                key={b}
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className="h-20 rounded-xl border border-border bg-card flex items-center justify-center hover:border-accent/40 hover:bg-secondary/40 transition-all"
              >
                <span className="font-display text-lg md:text-xl font-extrabold tracking-tight text-muted-foreground hover:text-foreground transition-colors">
                  {b}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center text-[11px] font-mono text-muted-foreground">
            * Brands above represent studios & agencies that have posted gigs sourced for their clients.
          </div>
        </div>
      </section>

      {/* VOLUME / TRANSACTIONS */}
      <section id="stats" className="py-24 px-5 border-t border-border relative">
        <div className="absolute inset-0 -z-10 opacity-30" style={{ background: "var(--gradient-hero)" }} />
        <div className="max-w-6xl mx-auto">
          <SectionHeader kicker="By the numbers" title="Volume that actually moves the needle." />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { icon: Briefcase, v: "12,400+", l: "Applications sent" },
              { icon: DollarSign, v: "$2.4M", l: "Paid to editors" },
              { icon: CreditCard, v: "8,900+", l: "Transactions cleared" },
              { icon: Users, v: "5,200+", l: "Verified editors" },
              { icon: Building2, v: "1,800+", l: "Active studios" },
              { icon: Globe2, v: "38", l: "Countries with jobs" },
              { icon: Clock, v: "Net-7", l: "Avg payment terms" },
              { icon: TrendingUp, v: "94%", l: "On-time pay rate" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="p-6 rounded-2xl border border-border bg-card"
              >
                <s.icon className="w-5 h-5 text-accent mb-3" />
                <div className="font-display text-3xl font-extrabold">{s.v}</div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mt-1.5">{s.l}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-4">
            {[
              { t: "Payment rails", d: "Stripe, Wise, PayPal, Payoneer, USDC, USDT, ACH, SEPA", i: CreditCard },
              { t: "Avg gig value", d: "$1,840 per project · $4,200 monthly retainers", i: DollarSign },
              { t: "Response time", d: "Verified studios respond in under 36 hours on average", i: Clock },
            ].map((s) => (
              <div key={s.t} className="p-5 rounded-xl border border-border bg-card">
                <div className="flex items-center gap-2 mb-2">
                  <s.i className="w-4 h-4 text-teal" />
                  <span className="font-display font-bold text-sm">{s.t}</span>
                </div>
                <div className="text-xs font-mono text-muted-foreground leading-relaxed">{s.d}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <button onClick={() => openAuth("signup")} className="bg-accent text-accent-foreground font-display font-bold px-6 py-3 rounded-full text-sm hover:opacity-90 transition-opacity">
              Join 5,200+ editors →
            </button>
            <button onClick={goToBoard} className="text-sm font-mono px-6 py-3 rounded-full border border-border hover:border-foreground/40 transition-colors">
              Browse the board
            </button>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section id="compare" className="py-24 px-5 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <SectionHeader kicker="vs. other boards" title="Built for cuts. Not for everyone." />
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="mt-12 rounded-2xl border border-border bg-card overflow-hidden"
          >
            <div className="grid grid-cols-3 text-xs font-mono uppercase tracking-wider border-b border-border bg-secondary/30">
              <div className="p-4 text-muted-foreground">Feature</div>
              <div className="p-4 text-muted-foreground border-l border-border">Generic boards</div>
              <div className="p-4 text-accent border-l border-border">CutBoard</div>
            </div>
            {[
              ["Editor-only niche", false, true],
              ["Studio identity verified (ID + address)", false, true],
              ["Payment terms shown upfront", false, true],
              ["Fixed-budget gigs (no bidding)", false, true],
              ["Direct DM with hiring studio", false, true],
              ["Email-direct contact (Pro)", false, true],
              ["Portfolio reels required", false, true],
              ["Filter by software (AE, Resolve)", false, true],
              ["Filter by country & timezone", false, true],
              ["Read receipts on applications", false, true],
              ["Verified editor badge", false, true],
              ["10% platform fee", true, false],
              ["Race-to-zero bidding", true, false],
              ["Anonymous, unverified clients", true, false],
            ].map(([label, generic, cut], i) => (
              <div key={i} className={`grid grid-cols-3 text-sm ${i % 2 ? "bg-secondary/20" : ""}`}>
                <div className="p-4">{label}</div>
                <div className="p-4 border-l border-border">
                  {generic ? <CheckCircle2 className="w-4 h-4 text-muted-foreground" /> : <XCircle className="w-4 h-4 text-muted-foreground/40" />}
                </div>
                <div className="p-4 border-l border-border">
                  {cut ? <CheckCircle2 className="w-4 h-4 text-accent" /> : <XCircle className="w-4 h-4 text-muted-foreground/40" />}
                </div>
              </div>
            ))}
          </motion.div>

          <div className="mt-8 text-center">
            <button onClick={() => openAuth("signup")} className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-display font-bold px-6 py-3 rounded-full text-sm hover:opacity-90 transition-opacity">
              Switch to CutBoard <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 px-5 border-t border-border relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-50" style={{ background: "var(--gradient-hero)" }} />
        <div className="max-w-6xl mx-auto">
          <SectionHeader kicker="Pricing" title="Pay once. Use it for life." />
          <p className="text-center text-sm text-muted-foreground mt-4 max-w-lg mx-auto">
            No subscriptions. No hidden fees. Two one-time upgrades that pay for themselves with the first gig.
          </p>

          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {TIERS.map((tier, i) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className={`relative rounded-2xl p-6 border flex flex-col ${
                  tier.highlight
                    ? "border-accent bg-gradient-to-b from-accent/10 to-transparent shadow-2xl shadow-accent/10"
                    : "border-border bg-card"
                }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-[10px] font-mono uppercase tracking-wider font-bold">
                    Most Popular
                  </div>
                )}
                <div className="font-display font-extrabold text-xl">{tier.name}</div>
                <div className="text-xs font-mono text-muted-foreground mt-1">{tier.tagline}</div>
                <div className="mt-6 mb-6 flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-5xl">{tier.price}</span>
                  <span className="text-xs font-mono text-muted-foreground">{tier.cadence}</span>
                </div>
                <ul className="space-y-2.5 mb-7 flex-1">
                  {tier.features.map((f) => (
                    <li key={f.label} className={`text-xs font-mono flex items-start gap-2 leading-relaxed ${f.included ? "text-foreground/90" : "text-muted-foreground/40 line-through"}`}>
                      {f.included
                        ? <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent" />
                        : <XCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-muted-foreground/30" />}
                      {f.label}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openAuth("signup")}
                  className={`w-full py-3 rounded-lg font-display font-bold text-sm transition-all ${
                    tier.highlight
                      ? "bg-accent text-accent-foreground hover:opacity-90 shadow-lg shadow-accent/20"
                      : "bg-foreground text-background hover:opacity-90"
                  }`}
                >
                  {tier.cta} →
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EMAIL UNLOCK TEASER */}
      <section id="email" className="py-24 px-5 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="rounded-3xl border border-accent/30 bg-card/60 p-7 md:p-10 grid md:grid-cols-[1fr_auto] gap-6 items-center"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-accent mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Pro feature
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
                Skip the queue. Email clients direct.
              </h2>
              <p className="text-sm text-muted-foreground mb-5 max-w-xl">
                Most editors get lost in the inbox. Pro unlocks every client's hiring email — apply, follow up, and close in days, not weeks.
              </p>
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <div className="px-3 py-2 rounded-lg border border-border bg-secondary/40 text-xs font-mono flex items-center gap-2">
                  <Lock className="w-3 h-3 text-muted-foreground" />
                  <span className="select-none blur-[3px]">hiring@flux-studios.com</span>
                </div>
                <span className="text-accent text-xs font-mono">→ Pro unlocks all 100+</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => openAuth("signup")} className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-accent-foreground font-display font-bold text-sm hover:opacity-90 transition-opacity">
                  <Sparkles className="w-3.5 h-3.5" /> Get Pro — $44 lifetime
                </button>
                <button onClick={() => openAuth("signup")} className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border text-sm font-mono hover:border-foreground/40 transition-colors">
                  <Award className="w-3.5 h-3.5" /> Or Verified — $29
                </button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-accent/20 to-transparent border border-accent/30 flex items-center justify-center">
                <Mail className="w-12 h-12 text-accent" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-5 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <SectionHeader kicker="FAQ" title="Things you might be wondering." />
          <div className="mt-12 space-y-3">
            {[
              { q: "Is CutBoard really only for video editors?", a: "Yes. No motion designers, no thumbnail artists, no general freelancers. Just video editors and studios looking for them." },
              { q: "How are studios verified?", a: "We verify legal identity, business registration, address proof, tax ID, and payment history before any job goes live." },
              { q: "What's the platform fee?", a: "Zero for editors. Studios pay a flat monthly subscription to post — we never take a cut of your earnings." },
              { q: "Which payment methods are supported?", a: "Wise, PayPal, Stripe, Payoneer, direct bank transfer (ACH/SEPA), and crypto (USDC, USDT). Terms are visible on every job." },
              { q: "Do I need a portfolio to apply?", a: "Yes — at minimum 10 published projects across reels, longform, ads, or whatever niche you specialize in." },
              { q: "What software do clients hire for?", a: "Premiere Pro, After Effects, DaVinci Resolve, Final Cut Pro, CapCut, Avid, Cinema 4D, Blender. Filter by what you actually use." },
              { q: "What's the difference between $29 and $44?", a: "$29 (Starter) gives unlimited applications + Verified badge. $44 (Pro) adds direct client emails, read-receipts, analytics, and 24h early access to new jobs." },
              { q: "Are these really one-time payments?", a: "Yes. Pay once, keep access forever. No subscriptions, no auto-renewals, no surprise charges." },
            ].map((f, i) => (
              <motion.details
                key={i}
                initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.04 }}
                className="group rounded-xl border border-border bg-card overflow-hidden"
              >
                <summary className="cursor-pointer list-none p-5 flex items-center justify-between gap-4 hover:bg-secondary/30 transition-colors">
                  <span className="font-display font-semibold text-sm md:text-base">{f.q}</span>
                  <span className="text-accent text-xl font-mono group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-5 border-t border-border relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <Sparkles className="w-6 h-6 text-accent mx-auto mb-5" />
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Your next cut is waiting.
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            100+ verified studios hiring this week. Free to join, free to apply.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => openAuth("signup")} className="bg-accent text-accent-foreground font-display font-bold px-7 py-3.5 rounded-full text-sm hover:opacity-90 transition-opacity">
              Get started free →
            </button>
            <button onClick={goToBoard} className="text-sm font-mono px-7 py-3.5 rounded-full border border-border hover:border-foreground/40 transition-colors">
              Browse jobs first
            </button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10 px-5">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-accent flex items-center justify-center">
              <Film className="w-3.5 h-3.5 text-accent-foreground" />
            </div>
            <span className="font-display font-extrabold">CutBoard</span>
            <span className="text-xs font-mono text-muted-foreground ml-2">© 2026</span>
          </div>
          <div className="flex gap-5 text-xs font-mono text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const SectionHeader = ({ kicker, title }: { kicker: string; title: string }) => (
  <div className="text-center">
    <motion.div
      initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
      className="text-[11px] font-mono uppercase tracking-[0.2em] text-accent mb-3"
    >
      {kicker}
    </motion.div>
    <motion.h2
      initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.05 }}
      className="font-display text-3xl md:text-5xl font-extrabold tracking-tight max-w-2xl mx-auto"
    >
      {title}
    </motion.h2>
  </div>
);

export default Landing;
