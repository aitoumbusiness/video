import { supabase } from "@/integrations/supabase/client";

export type ActivityKind =
  | "job_view"
  | "application_sent"
  | "email_unlock"
  | "search"
  | "filter";

export async function trackEvent(
  kind: ActivityKind,
  opts?: { jobId?: number; metadata?: Record<string, unknown> }
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  await supabase.from("activity_events").insert([
    {
      user_id: user.id,
      kind,
      job_id: opts?.jobId ?? null,
      metadata: (opts?.metadata ?? {}) as never,
    },
  ]);
}
