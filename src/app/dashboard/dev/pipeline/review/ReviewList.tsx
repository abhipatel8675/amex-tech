"use client";
import { useRouter } from "next/navigation";
import { bidPage, countDays, dayKey, zone } from "./daily";
import Link from "next/link";
import { BidLinks } from "../BidLinks";
import { composeFreelancer } from "../compose";
import { useState, useRef } from "react";

import {
  Bid,
  CheckBid,
  ProjectLink,
  BidStats,
  type ComparisonHandle,
  useFreelancerIdentity,
} from "../Bid";
import { saveDraft, type Draft } from "./actions";
const field = "block w-full rounded-lg bg-white p-2 border border-stone-300";
export function Editor({
  expanded = false,
  onSubmitted,
  onSaved,
  draft,
  owner,
  name,
}: {
  expanded?: boolean;
  onSubmitted?: () => void;
  onSaved?: (draft: Draft) => void;
  draft: Draft;
  owner: boolean;
  name: string;
}) {
  const [d, set] = useState(draft);
  const [message, change] = useState(draft.description);
  const [writing, write] = useState(false);
  const [dirty, edit] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, say] = useState("");
  const [sent, mark] = useState(false);
  const submitted = sent || d.stage === "Submitted";
  const currency = d.budget.split(" ")[1];
  // Older batch drafts copied a competitor's deadline into this field.
  const legacyEstimate = draft.stage === "Draft" && draft.version === 1 &&
    draft.note === "Fastest visible estimate. Confirm this deadline against the scope.";
  const [delivery, setDelivery] = useState(legacyEstimate ? "" : String(draft.period || ""));
  const custom = useRef(false);
  const compare = useRef<ComparisonHandle>(null);
  const [checking, setChecking] = useState(false);
  const [timing, setTiming] = useState(
    !legacyEstimate && draft.period ? "Saved estimate" : "Enter delivery days"
  );
  const hourly = d.budget.includes("/ hour");
  return (
    <details
      open={expanded || undefined}
      className="rounded-xl border bg-white p-5"
      onToggle={(e) => {
        if (
          e.target === e.currentTarget &&
          e.currentTarget.open &&
          name &&
          d.stage === "Draft" &&
          !custom.current
        )
          compare.current?.check();
      }}
    >
      <summary className="cursor-pointer font-semibold">
        <span className="float-right tag">{sent ? "Submitted" : d.stage}</span>
        {d.title}
        {d.account && (
          <small className="block">Freelancer account {d.account}</small>
        )}
        <small className="block mt-1">
          {submitted ? "Submitted" : "Your rate"} · {d.amount} {currency}
          {hourly ? " / hour" : ""} · Budget {d.budget}
          {d.period && !legacyEstimate
            ? " · " + d.period + (d.period === 1 ? " day" : " days")
            : " · Set delivery"}
        </small>
        <ProjectLink id={d.id} />{" "}
      </summary>
      <details className="py-3">
        <summary className="cursor-pointer underline">
          Read original brief
        </summary>
        <p className="whitespace-pre-wrap mt-3">{d.brief}</p>
      </details>
      {owner && !submitted && d.stage !== "Skip" && (
        <BidStats
          id={d.id}
          budget={d.budget}
          ref={compare}
          onChecking={setChecking}
        />
      )}
      <form
        data-unsaved={dirty || undefined}
        data-working={saving || writing || undefined}
        className="space-y-3"
        onChange={() => {
          edit(true);
          say("");
        }}
        onSubmit={async (e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          setSaving(true);
          try {
            const result = await saveDraft({
              ...d,
              description: String(f.get("proposal")),
              note: String(f.get("note")),
              amount: Number(f.get("amount")),
              period: Number(f.get("days")),
              stage: String(f.get("stage")),
            });
            set(result);
            onSaved?.(result);
            edit(false);
            say("Draft saved.");
          } catch {
            say(
              "Could not save. Check the fields and refresh if another reviewer saved changes."
            );
          } finally {
            setSaving(false);
          }
        }}
      >
        <fieldset
          disabled={saving || writing || sent || d.stage === "Submitted"}
          className="space-y-3"
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <label>
              {hourly ? "Hourly rate" : "Proposed bid"}
              <input
                name="amount"
                type="number"
                required
                step="0.01"
                min="0.01"
                defaultValue={d.amount}
                className={field}
              />
            </label>
            <label>
              {hourly ? "Duration in days" : "Delivery days"}
              <input
                name="days"
                type="number"
                required
                min="1"
                max="365"
                value={delivery}
                onChange={(e) => {
                  custom.current = true;
                  setTiming("Your estimate");
                  setDelivery(e.target.value);
                }}
                placeholder={checking ? "Checking…" : "Set days"}
                className={field}
              />
              {!submitted && (
                <small>{checking ? "Checking delivery times…" : timing}</small>
              )}
            </label>
            <label>
              Review status
              <select name="stage" defaultValue={d.stage} className={field}>
                {[
                  "Draft",
                  "Needs changes",
                  "Reviewed",
                  "Skip",
                  "Submitted",
                ].map((s) => (
                  <option disabled={s === "Submitted"} key={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {owner && !submitted && (
            <button
              className="textLink"
              type="button"
              onClick={async () => {
                if (
                  !window.confirm(
                    "Generate a replacement using Amex Proposal? The saved version stays unchanged until you save."
                  )
                )
                  return;
                write(true);
                say("");
                try {
                  const { text: next } = await composeFreelancer(d.title + "\n" + d.brief);
                  if (!next) throw Error();
                  change(next);
                  edit(true);
                  say(
                    "Draft ready. Check the portfolio, scope and timeline before saving."
                  );
                } catch {
                  say(
                    "Draft unavailable. Your original proposal is unchanged."
                  );
                } finally {
                  write(false);
                }
              }}
            >
              {writing ? "Writing proposal…" : "✦ Rewrite with Amex Proposal"}
            </button>
          )}
          <label className="block">
            Proposal · {message.length} / 1,500 characters
            <textarea
              name="proposal"
              required
              minLength={100}
              maxLength={1500}
              className={field}
              rows={6}
              value={message}
              onChange={(e) => change(e.target.value)}
            />
          </label>
          {!submitted && (
            <BidLinks brief={d.title + "\n" + d.brief} text={message} />
          )}
          <label className="block">
            Internal notes · never sent
            <textarea
              name="note"
              maxLength={1000}
              className={field}
              defaultValue={legacyEstimate ? "" : d.note}
            />
          </label>
          <button
            disabled={checking}
            className="bg-stone-900 text-white rounded-lg px-4 py-2"
          >
            Save review
          </button>
        </fieldset>
        <p role="status">{status}</p>
      </form>
      {owner && !writing && !dirty && d.stage === "Reviewed" && !sent ? (
        <Bid
          key={d.version}
          budget={d.budget}
          title={d.title + " · " + d.budget}
          id={d.id}
          name={name}
          draft={d}
          onSuccess={() => {
            mark(true);
            onSubmitted?.();
          }}
        />
      ) : null}
    </details>
  );
}
export function SubmittedCard({ draft: d }: { draft: Draft }) {
  const [expanded, setExpanded] = useState(false);
  const hourly = d.budget.includes("/ hour");
  const text = d.description || "";
  const long = text.length > 240;
  const preview =
    long && !expanded ? text.slice(0, 240).replace(/\s+\S*$/u, "") + "…" : text;
  return (
    <article
      aria-label={d.title}
      className="rounded-2xl border bg-white p-5 sm:p-6 space-y-4"
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold break-words">{d.title}</h2>
        <ProjectLink id={d.id} />
      </header>
      <small className="block">
        {d.account && <>Freelancer account {d.account} · </>}
        {d.submittedAt ? (
          <time dateTime={d.submittedAt}>
            {new Date(d.submittedAt).toLocaleString("en-US", {
              timeZone: zone,
              month: "short",
              day: "numeric",
              year: "numeric",
              hour: "numeric",
              minute: "2-digit",
              timeZoneName: "short",
            })}
          </time>
        ) : (
          "Submission date unavailable"
        )}
      </small>
      <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 rounded-xl bg-[#f7f4eb] p-4">
        <div>
          <dt className="text-sm text-[#76551a]">Submitted bid</dt>
          <dd className="font-semibold tabular-nums">
            {d.amount} {d.budget.split(" ")[1]}
            {hourly ? " / hour" : ""}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-stone-600">
            {hourly ? "Duration" : "Delivery"}
          </dt>
          <dd className="font-semibold">
            {d.period} {d.period === 1 ? "day" : "days"}
          </dd>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <dt className="text-sm text-stone-600">Client budget</dt>
          <dd>{d.budget}</dd>
        </div>
      </dl>
      <section className="space-y-2">
        <h3 className="font-semibold">Submitted proposal</h3>
        <p
          id={"proposal-" + d.id}
          className="whitespace-pre-wrap break-words text-stone-700 leading-relaxed"
        >
          {preview || "Proposal text unavailable."}
        </p>
        {long && (
          <button
            type="button"
            className="textLink"
            aria-controls={"proposal-" + d.id}
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show less" : "Read full proposal"}
          </button>
        )}
      </section>
      {(d.brief || d.note) && (
        <details className="border-t pt-3">
          <summary className="cursor-pointer text-sm text-stone-600">
            Project brief and internal notes
          </summary>
          {d.brief && (
            <p className="mt-3 whitespace-pre-wrap break-words">{d.brief}</p>
          )}
          {d.note && (
            <div className="mt-3">
              <strong>Internal notes</strong>
              <p className="whitespace-pre-wrap break-words">{d.note}</p>
            </div>
          )}
        </details>
      )}
    </article>
  );
}
const draftKey = (d: Draft) => d.account + "-" + d.id;

export default function ReviewList({
  drafts: incoming,
  today,
  initialTab,
  pending,
  owner,
}: {
  today: string;
  initialTab?: string;
  pending: {
    account: number;
    id: number;
    title: string;
    attemptedAt?: string;
  }[];
  drafts: Draft[];
  owner: boolean;
}) {
  const router = useRouter();
  const { name, account } = useFreelancerIdentity(owner);
  const container = useRef<HTMLElement>(null);
  const [saved, setSaved] = useState<Record<string, Draft>>({});
  // Pagination unmounts editors. Keep local saves until the server catches up.
  const drafts = incoming.map(d => {
    const local = saved[draftKey(d)];
    return local && local.version > d.version && d.stage !== "Submitted" ? local : d;
  });
  function canLeave() {
    const root = container.current;
    if (root?.querySelector("[data-working], [data-applying]")) return false;
    return !root?.querySelector("[data-unsaved]") ||
      window.confirm("Leave this view and discard unsaved bid edits?");
  }
  const [search, filter] = useState("");
  const [tab, show] = useState(
    initialTab === "unconfirmed"
      ? "Unconfirmed"
      : initialTab === "submitted"
      ? "Submitted"
      : "Drafts"
  );
  const onlySent = tab === "Submitted";
  const openDrafts = drafts.filter(
    (d) =>
      d.stage !== "Submitted" &&
      !pending.some((p) => p.id === d.id && p.account === d.account)
  );
  const unresolved = pending
    .filter((p) =>
      (p.title + " " + p.id).toLowerCase().includes(search.trim().toLowerCase())
    )
    .sort((a, b) => (b.attemptedAt ?? "").localeCompare(a.attemptedAt ?? ""));

  const sentCount = drafts.filter((d) => d.stage === "Submitted").length;
  const [selected, selectDay] = useState("");
  const totals = countDays(drafts);
  const active = selected === "today" ? today : selected;
  const days = Array.from({ length: 7 }, (_, i) =>
    new Date(Date.parse(today + "T12:00:00Z") - i * 86400000)
      .toISOString()
      .slice(0, 10)
  ).reverse();
  const [page, setPage] = useState(1);
  function pick(date: string) {
    if (!canLeave()) return;
    setPage(1);
    selectDay(date);
    show("Submitted");
    filter("");
  }
  const visible = (onlySent ? drafts : openDrafts).filter(
    (d) =>
      onlySent === (d.stage === "Submitted") &&
      (!onlySent || !active || dayKey(d.submittedAt ?? "") === active) &&
      [d.title, d.budget, d.description]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase())
  );
  const total = tab === "Unconfirmed" ? unresolved.length : visible.length;
  const { current, pages, start, end } = bidPage(page, total);
  return (
    <main ref={container} className="view space-y-4">
      <span className="eyebrow">Freelancer</span>
      <div className="line">
        <h1>My bids</h1>
        {owner && (
          <Link href="/dashboard/dev/pipeline" className="action">
            Find projects →
          </Link>
        )}
      </div>
      <section
        className="rounded-2xl border bg-white p-5 space-y-4"
        aria-label="Daily bid activity"
      >
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div>
            <h2>Daily bids</h2>
            <small>Confirmed bids only · Pacific time</small>
          </div>
          <div className="flex gap-2 items-center flex-wrap">
            <button
              type="button"
              className="action"
              onClick={() => pick("today")}
            >
              Today · {totals[today] ?? 0}
            </button>
            <input
              type="date"
              aria-label="View bids by date"
              value={onlySent ? active : ""}
              max={today}
              onChange={(e) => pick(e.target.value)}
            />
            <button className="textLink" onClick={() => pick("")}>
              All dates
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {days.map((date) => (
            <button
              key={date}
              type="button"
              aria-pressed={onlySent && date === active}
              className={
                "rounded-lg py-2 text-center " +
                (onlySent && date === active
                  ? "bg-stone-900 text-white"
                  : "bg-[#f7f4eb] hover:bg-[#f3e6ca]")
              }
              onClick={() => pick(date === today ? "today" : date)}
            >
              <span className="block text-xs">
                {date === today ? "Today" : date.slice(5).replace("-", "/")}
              </span>
              <strong className="text-xl">{totals[date] ?? 0}</strong>
            </button>
          ))}
        </div>
      </section>
      <div className="bidToolbar">
        <div role="group" aria-label="Bid status" className="bidTabs">
          {[
            ["Drafts", openDrafts.length],
            ["Submitted", sentCount],
            ["Unconfirmed", pending.length],
          ].map(([label, count]) => (
            <button
              type="button"
              key={label}
              aria-pressed={tab === label}
              onClick={() => {
                if (!canLeave()) return;
                setPage(1);
                show(String(label));
                filter("");
                selectDay("");
              }}
            >
              {label}
              <span>{count}</span>
            </button>
          ))}
        </div>
        <input
          type="search"
          aria-label="Search bids"
          placeholder={
            tab === "Unconfirmed"
              ? "Search project title or ID"
              : "Search projects or proposals"
          }
          value={search}
          onChange={(e) => { if (canLeave()) { setPage(1); filter(e.target.value); } }}
        />
      </div>
      {pages > 1 && (
        <nav aria-label="Bid pages" className="flex items-center gap-3">
          <button className="outlineBtn" disabled={current === 1} onClick={() => { if (canLeave()) setPage(current - 1); }}>Previous</button>
          <span aria-live="polite">{start + 1}–{end} of {total} · Page {current} of {pages}</span>
          <button className="outlineBtn" disabled={current === pages} onClick={() => { if (canLeave()) setPage(current + 1); }}>Next</button>
        </nav>
      )}
      {tab === "Unconfirmed" ? (
        <section className="pendingList" aria-label="Unconfirmed bids">
          <header>
            <h2>Awaiting confirmation</h2>
            <p>
              Check whether Freelancer received each bid. Checking never resends
              a proposal.
            </p>
          </header>
          {unresolved.slice(start, end).map((d) => (
            <article key={d.account + "-" + d.id}>
              <div>
                <strong>{d.title}</strong>
                <small className="block">Freelancer account {d.account}</small>
                <small className="block">
                  {d.attemptedAt ? (
                    <time dateTime={d.attemptedAt}>
                      Attempted{" "}
                      {new Date(d.attemptedAt).toLocaleString("en-US", {
                        timeZone: zone,
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                        timeZoneName: "short",
                      })}
                    </time>
                  ) : (
                    "Attempt time unavailable"
                  )}
                </small>
              </div>
              <ProjectLink id={d.id} />
              {owner &&
                (account === d.account ? (
                  <CheckBid account={d.account} id={d.id} compact />
                ) : (
                  <span>Connect account {d.account} to check</span>
                ))}
            </article>
          ))}
          {!unresolved.length && (
            <p className="p-5">
              {search ? "No matches found." : "No bids need checking."}
            </p>
          )}
        </section>
      ) : (
        <>
          {onlySent && active && (
            <p className="sub">
              {active} · {totals[active] ?? 0} confirmed
            </p>
          )}
          {!onlySent && (
            <small className="block">
              Save a draft as Reviewed to enable bidding. Saving does not send
              it.
            </small>
          )}
          {!visible.length && (
            <p className="sub">
              {search
                ? "No matches found."
                : onlySent
                ? active
                  ? "No confirmed bids on this date."
                  : "No confirmed bids yet."
                : "No drafts yet."}
            </p>
          )}
          {visible.slice(start, end).map((d) =>
            onlySent ? (
              <SubmittedCard key={d.account + "-" + d.id} draft={d} />
            ) : (
              <Editor
                key={d.account + "-" + d.id + "-" + d.version}
                draft={d}
                onSaved={result => setSaved(prev => ({ ...prev, [draftKey(result)]: result }))}
                onSubmitted={() => router.refresh()}
                owner={
                  owner &&
                  (!d.account || d.account === account) &&
                  !pending.some((x) => x.id === d.id && x.account === account)
                }
                name={name}
              />
            )
          )}
        </>
      )}
    </main>
  );
}
