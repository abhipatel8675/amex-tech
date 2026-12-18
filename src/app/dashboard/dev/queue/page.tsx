export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Inbox } from "lucide-react";
import { leadsDb } from "@/lib/leads";
import { loadOutreachSnapshot } from "@/lib/outreach";
import { recentDrafts } from "@/lib/privateDrafts";
import { currentUser } from "@/lib/access";
import { outreachQueue, type QueueState } from "@/lib/outreachWorker";
import BatchReview, { Delivery } from "@/components/dashboard/BatchReview";
import QueueCard from "@/components/dashboard/QueueCard";

export const metadata: Metadata = { title: "Email queue", robots: { index: false, follow: false } };

const TABS = [
  { key: "waiting", label: "Waiting to send" },
  { key: "drafts", label: "Drafts to review" },
  { key: "skipped", label: "Skipped" },
  { key: "sent", label: "Sent" },
] as const;
type Tab = (typeof TABS)[number]["key"];
type Item = QueueState["queue"][number];
const inTab = (q: Item, tab: Tab) =>
  tab === "sent" ? !!q.sent : q.sent ? false : tab === "skipped" ? !!q.skipped : !q.skipped && (tab === "waiting" ? q.approved : !q.approved);

export default async function QueuePage({ searchParams }: { searchParams: Promise<{ tab?: string; error?: string }> }) {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (user.role !== "dev") redirect("/dashboard/client");

  let state: QueueState | null = null;
  let error = "";
  try {
    state = await outreachQueue();
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
  }
  const db = !state && leadsDb();
  const report = db ? await loadOutreachSnapshot(db) : null;
  const copies = await recentDrafts();
  const queue = state?.queue ?? [];
  const count = (t: Tab) => queue.filter((q) => inTab(q, t)).length;
  const params = await searchParams;
  const asked = params.tab as Tab | undefined;
  const tab: Tab = TABS.some((t) => t.key === asked) ? asked! : count("drafts") ? "drafts" : "waiting";
  const shown = queue.filter((q) => inTab(q, tab)).sort((a, b) => (tab === "sent" ? (b.sent ?? "").localeCompare(a.sent ?? "") : 0));

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Email queue</h1>
          <p className="text-sm text-slate-600 mt-1">Review the recipient, subject and message before approving each email.</p>
        </div>
      </div>

      {params.error && <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">{params.error.slice(0, 300)}</div>}
      {error && !report?.pending && <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">Could not load the queue: {error}</div>}

      {!state && <Link className="block mb-5 font-semibold underline" href="/dashboard/dev/cold-leads">Browse saved leads and write a private draft</Link>}
      {report?.pending && <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold">Saved queue · {report.pending.length} messages</h2>
        <p className="text-sm text-slate-600">GitHub sync · {new Date(report.synced_at).toLocaleString("en-US", { timeZone: "America/Los_Angeles" })} Pacific. Sending and approvals unavailable while the Cloudflare sender is disconnected. These copies are read-only.</p>
        {report.pending.map((draft, i) => <details key={draft.id + i} className="mt-3 border-t pt-3 break-words">
          <summary className="cursor-pointer">{draft.business} · {draft.subject}</summary>
          <p className="mt-3 whitespace-pre-wrap text-sm">{draft.body}</p>
        </details>)}
      </section>}
      {!copies && <p role="alert">Private drafts could not be loaded.</p>}
      {copies && (copies.length > 0 || !state) && <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold">Private drafts</h2>
        <p className="text-sm text-slate-600">The latest ten working copies stay separate from sending. Verify the recipient and current status before reusing any text.</p>
        {!copies.length && <p className="mt-3 text-sm">No private drafts yet.</p>}
        {copies.map((draft, index) => <details key={draft.created + index} className="mt-3 border-t border-slate-200 pt-3 break-words">
          <summary className="cursor-pointer">{draft.business} · {draft.subject} · {new Date(draft.created).toLocaleDateString("en-US")}</summary>
          <p className="mt-3 whitespace-pre-wrap text-sm">{draft.body}</p>
        </details>)}
      </section>}
      {state && (
        <>
          {!state.individual_review && <p role="alert" className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">New approvals are locked until the sender is updated. You can save drafts. Keep sending paused and review older approvals before restarting.</p>}
          {count("drafts")+count("waiting")>=400 && <p role="alert" className="mb-4 bg-amber-50 p-3 rounded-xl">Daily research has reached the 400-message capacity. Clear space by reviewing and removing unsuitable drafts.</p>}
          <Delivery enabled={state.enabled} waiting={count("waiting")}/>
          <p className="text-xs mb-4 text-slate-600">Inbox checked {state.inbox_checked_until?new Date(state.inbox_checked_until).toLocaleString("en-US",{timeZone:"America/Los_Angeles"})+" Pacific":"—"} · {state.bounced_total??"—"} bounces · {state.optouts_total??"—"} opt-outs</p>
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Sent today", value: `${state.sent_today} / ${state.daily_limit}`, href: "/dashboard/dev/queue?tab=sent" },
              { label: "Emailed in total", value: state.emailed_total, href: "/dashboard/dev/cold-leads?f=emailed" },
              { label: "Replies", value: state.replied_total, href: "/dashboard/dev/cold-leads?f=replied" },
              { label: "Leads left to email", value: state.not_contacted, href: "/dashboard/dev/cold-leads?f=waiting" },
            ].map((s) => (
              <Link key={s.label} href={s.href} className="bg-white border border-slate-200 rounded-xl px-4 py-3 hover:border-[#B8860B]/50 transition-colors">
                <dd className="text-xl font-bold text-slate-900">{s.value}</dd>
                <dt className="text-xs text-slate-600">{s.label} →</dt>
              </Link>
            ))}
          </dl>

          <nav className="flex gap-1 overflow-x-auto border-b border-slate-200 mb-4" aria-label="Queue sections">
            {TABS.map((t) => (
              <Link key={t.key} href={`/dashboard/dev/queue?tab=${t.key}`} aria-current={tab === t.key ? "page" : undefined} className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px whitespace-nowrap ${tab === t.key ? "border-[#B8860B] text-slate-900" : "border-transparent text-slate-500 hover:text-slate-800"}`}>
                {t.label} <span className="ml-1 text-xs rounded-full bg-slate-100 px-1.5 py-0.5 text-slate-600">{count(t.key)}</span>
              </Link>
            ))}
          </nav>

          {shown.length === 0 ? (
            <div className="text-center py-14 bg-white border border-slate-200 rounded-2xl">
              <Inbox className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600 text-sm">{tab === "drafts" ? "No drafts to review. Start from Cold leads." : tab === "waiting" ? "Nothing approved is waiting." : tab === "skipped" ? "Nothing skipped." : "Nothing sent from this queue yet."}</p>
            </div>
          ) : tab==="drafts" && state.selected_review ? <BatchReview drafts={shown} enabled={state.enabled}/> : (
            <ul className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100">
              {shown.map((q) => <QueueCard key={q.id + tab} item={q} tab={tab} canApprove={state.individual_review === true} />)}
            </ul>
          )}
        </>
      )}
    </main>
  );
}
