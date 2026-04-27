import { motion } from "framer-motion";
import { Sparkles, Zap, Shield, GitCompare, HelpCircle, Rocket, Tag, Globe2, Building2, BarChart3, Mail } from "lucide-react";

const items = [
  { id: "hero", icon: Sparkles, label: "Top" },
  { id: "how", icon: Zap, label: "How it works" },
  { id: "features", icon: Rocket, label: "Features" },
  { id: "trust", icon: Shield, label: "Trust" },
  { id: "global", icon: Globe2, label: "Global reach" },
  { id: "brands", icon: Building2, label: "Brands" },
  { id: "stats", icon: BarChart3, label: "Volume" },
  { id: "compare", icon: GitCompare, label: "Compare" },
  { id: "pricing", icon: Tag, label: "Pricing" },
  { id: "email", icon: Mail, label: "Email unlock" },
  { id: "faq", icon: HelpCircle, label: "FAQ" },
];

export const FloatingNav = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-1 p-2 rounded-full border border-border bg-card/70 backdrop-blur-xl shadow-[var(--shadow-card)]"
    >
      {items.map((it) => (
        <button
          key={it.id}
          onClick={() => scrollTo(it.id)}
          className="group relative w-11 h-11 rounded-full flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all"
          aria-label={it.label}
        >
          <it.icon className="w-4 h-4" />
          <span className="absolute left-full ml-3 px-2.5 py-1 rounded-md bg-card border border-border text-[11px] font-mono whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none">
            {it.label}
          </span>
        </button>
      ))}
    </motion.aside>
  );
};
