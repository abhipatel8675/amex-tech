import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { randomUUID } from "node:crypto";
import { dayKey } from "../review/daily";

type Limits = { cap: number | null; balance: number | null; asOf: number };
const read = (file: string) => JSON.parse(readFileSync(file, "utf8"));
function settings(dir: string, id: number): Limits {
  const file = dir + "/limits-" + id;
  return existsSync(file) ? read(file) : { cap: null, balance: null, asOf: 0 };
}
function save(dir: string, file: string, data: object) {
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const tmp = dir + "/" + randomUUID();
  writeFileSync(tmp, JSON.stringify(data), { mode: 0o600, flag: "wx" });
  renameSync(tmp, dir + "/" + file);
}
export function configure(
  dir: string,
  id: number,
  cap: number | null,
  balance: number | null | undefined
) {
  for (const v of [cap, balance])
    if (v != null && (!Number.isSafeInteger(v) || v < 0 || v > 100000))
      return false;
  if (cap === undefined) return false;
  const prev = settings(dir, id);
  save(
    dir,
    "limits-" + id,
    balance === undefined
      ? { ...prev, cap }
      : { cap, balance, asOf: Date.now() }
  );
  return true;
}
export function logDecline(
  dir: string,
  id: number,
  project: number,
  title: string,
  reason: string
) {
  save(dir, "decline-" + id + "-" + randomUUID(), {
    project,
    title,
    reason,
    time: Date.now(),
  });
}
function receipts(dir: string, id: number) {
  const prefix = "attempt-" + id + "-";
  const pending: { project: number; title: string; time: number }[] = [];
  const declines: {
    project: number;
    title: string;
    reason: string;
    time: number;
  }[] = [];
  const sent: { project: number; time: number }[] = [];
  for (const file of existsSync(dir) ? readdirSync(dir) : []) {
    const full = dir + "/" + file;
    if (file.startsWith("decline-" + id + "-")) {
      declines.push(read(full));
      continue;
    }
    if (!file.startsWith(prefix)) continue;
    const project = Number(file.slice(prefix.length));
    if (!Number.isSafeInteger(project) || project <= 0) continue;
    const raw = readFileSync(full, "utf8");
    const row = raw === "Unconfirmed" ? { pending: true } : JSON.parse(raw);
    const time = Date.parse(row.time) || statSync(full).mtimeMs;
    sent.push({ project, time });
    if (row.pending)
      pending.push({
        project,
        time,
        title: row.title || "Project #" + project,
      });
  }
  return {
    sent,
    pending,
    declines: declines.sort((a, b) => b.time - a.time).slice(0, 100),
  };
}
export function capped(dir: string, id: number) {
  const { cap } = settings(dir, id);
  return (
    cap !== null &&
    receipts(dir, id).sent.filter((r) => dayKey(r.time) === dayKey(Date.now()))
      .length >= cap
  );
}
type Offer = {
  id: number;
  project_id: number;
  bidder_id: number;
  amount: number;
  submitdate: number;
  period: number;
  retracted?: boolean;
  deleted?: boolean;
  award_status?: string;
  frontend_bid_status?: string;
  paid_amount?: number;
  shortlisted?: boolean;
  time_accepted?: number;
};
type Project = {
  id: number;
  title: string;
  currency?: { code: string };
  type: string;
  seo_url?: string;
};
type Thread = {
  is_muted: boolean;
  is_read: boolean;
  message_unread_count: number;
  thread?: { context?: { type: string; id: number } };
};
type Result = {
  id?: number;
  membership_package?: { bid_limit: number; name: string };
  bids?: Offer[];
  projects?: Project[];
  threads?: Thread[];
};
export async function overview(
  dir: string,
  id: number,
  get: (url: string) => Promise<Result>
) {
  const [self, history, inbox] = await Promise.all([
    get("users/0.1/self/?membership_details=true").catch(() => null),
    get("projects/0.1/bids/?bidders%5B%5D=" + id + "&limit=100").catch(
      () => null
    ),
    get("messages/0.1/threads/?limit=50").catch(() => null),
  ]);
  const plan = self?.id === id ? self.membership_package : null;
  const mine = Array.isArray(history?.bids)
    ? history.bids.filter(
        (b) =>
          b?.bidder_id === id &&
          Number.isSafeInteger(b.project_id) &&
          b.project_id > 0 &&
          Number.isSafeInteger(b.id) &&
          !b.deleted
      )
    : [];
  const ids = [...new Set(mine.map((b) => b.project_id))];
  const details = ids.length
    ? await get(
        "projects/0.1/projects/?" +
          ids.map((n) => "projects%5B%5D=" + n).join("&") +
          "&limit=100"
      ).catch(() => null)
    : null;
  const projects = new Map(
    (Array.isArray(details?.projects) ? details.projects : []).map((p) => [
      p.id,
      p,
    ])
  );
  const paid: Record<string, number> = {};
  const bids = mine
    .map((b) => {
      const project = b.project_id,
        p = projects.get(project);
      const code = p?.currency?.code;
      const currency = code && /^[A-Z]{3}$/.test(code) ? code : "";
      const value =
        typeof b.paid_amount === "number" && Number.isFinite(b.paid_amount)
          ? b.paid_amount
          : null;
      if (value !== null && currency)
        paid[currency] = (paid[currency] ?? 0) + value;
      const won =
        !b.retracted && (b.award_status === "accepted" || !!b.time_accepted);
      return {
        project,
        id: b.id,
        time: b.submitdate * 1000 || 0,
        title: p?.title || "Project #" + project,
        url:
          p?.seo_url && /^[a-z\d_-]+\/[a-z\d_-]+$/i.test(p.seo_url)
            ? "https://www.freelancer.com/projects/" + p.seo_url
            : "https://www.freelancer.com/projects/" + project,
        currency,
        hourly: p?.type === "hourly",
        amount: b.amount,
        period: b.period,
        paid: value,
        won,
        status: b.retracted
          ? "Withdrawn"
          : won
          ? "Accepted"
          : b.award_status ||
            (b.shortlisted
              ? "Shortlisted"
              : b.frontend_bid_status || "Submitted"),
      };
    })
    .sort((a, b) => b.time - a.time);
  const unread = Array.isArray(inbox?.threads)
    ? inbox.threads.flatMap((t) => {
        const c = t.thread?.context;
        return !t.is_muted &&
          c?.type === "project" &&
          Number.isSafeInteger(c.id) &&
          (t.message_unread_count > 0 || t.is_read === false)
          ? [{ project: c.id, count: t.message_unread_count || 1 }]
          : [];
      })
    : null;
  const { sent, pending, declines } = receipts(dir, id);
  const limits = settings(dir, id);
  const used = new Set(
    [...sent, ...bids].filter((r) => r.time > limits.asOf).map((r) => r.project)
  );
  const today = sent.filter(
    (r) => dayKey(r.time) === dayKey(Date.now())
  ).length;
  return {
    id,
    bids,
    paid,
    unread,
    pending,
    declines,
    today,
    limits,
    incomplete: !Array.isArray(history?.bids),
    missingProjects: ids.filter((n) => !projects.has(n)).length,
    allowance: plan?.bid_limit ?? null,
    plan: plan?.name ?? "",
    remaining:
      limits.balance === null || !Array.isArray(history?.bids)
        ? null
        : Math.max(0, limits.balance - used.size),
    checked: Date.now(),
  };
}
export type Overview = Awaited<ReturnType<typeof overview>>;
