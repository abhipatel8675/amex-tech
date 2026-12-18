import "server-only";
type OutreachQueueItem = {
  id: string; business: string; email: string; subject: string; body: string;
  kind?: string; thread?: string; offer?: string; state?: string; contact?: string; source?: string; evidence?: string;
  approved: boolean; sent?: string; skipped?: string;
};

const WORKER_URL = process.env.OUTREACH_WORKER_URL || "https://amex-outreach.ipoai.workers.dev";

export type QueueState = {
  selected_review?: boolean; followup_review?: boolean; inbox_checked_until?: string; bounced_total?: number; optouts_total?: number;
  individual_review?: boolean;
  queue: (OutreachQueueItem & { problem?: string; city?: string; category?: string; website?: string; first_name?: string })[];
  enabled: boolean;
  sent_today: number;
  daily_limit: number;
  emailed_total: number;
  replied_total: number;
  not_contacted: number;
};

async function callWorker<T>(path: string, body?: Record<string, unknown>): Promise<T> {
  if (!process.env.OUTREACH_SYNC_TOKEN) throw new Error("Outreach connection is not configured.");
  const res = await fetch(`${WORKER_URL}${path}`, {
    method: body ? "POST" : "GET",
    cache: "no-store", redirect: "error", signal: AbortSignal.timeout(45000),
    headers: { Authorization: `Bearer ${process.env.OUTREACH_SYNC_TOKEN}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  if (!data || res.status === 404 || res.status === 401) throw new Error("Cannot connect to the outreach service. Check the worker URL and credentials.");
  if (res.ok && ((path === "/queue" && !Array.isArray(data.queue)) || (path === "/leads" && !Array.isArray(data.leads)))) throw new Error("Incomplete outreach response.");
  if (!res.ok && /GitHub .*401/i.test(String(data.error))) throw new Error("The sender lost access to GitHub. Reconnect the Amex outreach repository in Cloudflare.");
  if (!res.ok) throw new Error(data.error || `Outreach worker answered ${res.status}`);
  return data as T;
}

export const setDelivery = (enabled:boolean) => callWorker<{enabled:boolean}>("/settings",{enabled});
export const outreachQueue = (change?: Record<string, unknown>) => callWorker<QueueState>("/queue", change);
export const aiDraft = (input: Record<string, unknown>) => callWorker<{ subject: string; body: string }>("/ai", input);

export type ColdLead = {
  id: string;
  business: string;
  first_name: string;
  email: string;
  city: string;
  category: string;
  website: string;
  status: string;
  source: string;
  notes: string;
  last_sent_at: string;
  replied_at: string;
  subject: string;
};

export const coldLeads = () => callWorker<{ leads: ColdLead[] }>("/leads");

export const draftOneLead = (id: string) => callWorker<{ ok?: boolean; subject?: string; skip?: string }>("/draft-one", { id });
export const addToQueue = (add: { id: string; subject: string; body: string; approved: boolean }) => callWorker<QueueState>("/queue", { add });
