// Pricing tier model — frontend only, no backend.
// Three tiers, two of them are one-time payments (no subscriptions).

import { Job } from "@/data/jobs";

export type Tier = "free" | "starter" | "pro";

export interface TierMeta {
  id: Tier;
  name: string;
  price: string;
  priceNum: number;
  cadence: string;
  tagline: string;
  features: { label: string; included: boolean }[];
  cta: string;
  highlight?: boolean;
}

export const TIERS: TierMeta[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    priceNum: 0,
    cadence: "forever",
    tagline: "Browse & apply. No frills.",
    cta: "Current plan",
    features: [
      { label: "Browse all 60+ jobs", included: true },
      { label: "Apply to 3 jobs / month", included: true },
      { label: "Basic profile", included: true },
      { label: "See application status", included: false },
      { label: "Verified Editor badge", included: false },
      { label: "Direct email to clients", included: false },
      { label: "Application analytics", included: false },
      { label: "Early access to new jobs", included: false },
    ],
  },
  {
    id: "starter",
    name: "Starter",
    price: "$29",
    priceNum: 29,
    cadence: "one-time · lifetime",
    tagline: "Stand out & apply unlimited.",
    cta: "Get Starter",
    features: [
      { label: "Everything in Free", included: true },
      { label: "Unlimited applications", included: true },
      { label: "Verified Editor badge", included: true },
      { label: "Priority placement in searches", included: true },
      { label: "Portfolio link on profile", included: true },
      { label: "Access to Verified-only jobs", included: true },
      { label: "Direct email to clients", included: false },
      { label: "Application analytics", included: false },
      { label: "Early access to new jobs", included: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$44",
    priceNum: 44,
    cadence: "one-time · lifetime",
    tagline: "Skip the queue. Email clients direct.",
    cta: "Go Pro",
    highlight: true,
    features: [
      { label: "Everything in Starter", included: true },
      { label: "Unlock client emails (direct contact)", included: true },
      { label: "Application read receipts", included: true },
      { label: "Featured application highlight", included: true },
      { label: "Profile view analytics", included: true },
      { label: "Early access — 24h before free users", included: true },
      { label: "Priority Editor badge in dashboard", included: true },
      { label: "Lifetime support & updates", included: true },
    ],
  },
];

// Derive a contact email from the company name (frontend mock).
export const emailForJob = (job: Job): string => {
  const slug = job.company
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 18);
  // Rotate inbox prefix so it feels real.
  const prefixes = ["hiring", "casting", "editors", "studio", "talent"];
  const prefix = prefixes[job.id % prefixes.length];
  return `${prefix}@${slug}.com`;
};

export const canUnlockEmails = (tier: Tier) => tier === "pro";
export const canApplyUnlimited = (tier: Tier) => tier === "starter" || tier === "pro";
export const hasAnalytics = (tier: Tier) => tier === "pro";
