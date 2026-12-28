"use client";
import { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { RefreshCw, Bell, CalendarDays } from "lucide-react";
import { ProjectLink, request } from "../Bid";
import { base } from "../Nav";
import type { Overview } from "./service";
type Data = Overview & { name: string };
type Project = { id: number; title: string; url: string; posted: number };
type Reminder = { title: string; due: string };
type Saved = Reminder & { heading?: string; stage: string };
const date = (ms: number) =>
  ms
    ? new Date(ms).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Date unknown";
const money = (n: number) =>
  n.toLocaleString("en-US", { maximumFractionDigits: 2 });
const followKey = (id: number) => "amex.follow." + id;
const readKey = (id: number) => "amex.seen." + id;
function local<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}
export default function Insights({
  projects,
  partial,
}: {
  projects: Project[];
  partial: boolean;
}) {
  const router = useRouter();
  const [data, setData] = useState<Data>();
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");
  const [seen, setSeen] = useState(0);
  const [saved, setSaved] = useState<Saved[]>([]);
  const [dates, setDates] = useState<Record<string, Reminder>>({});
  const [query, search] = useState("");
  const [limit, show] = useState(10);
  const [note, notify] = useState("");
  type Check = { title?: string; message: string; url?: string };
  const [checks, setChecks] = useState<{
    account: number;
    results: Record<number, Check>;
  }>();
  const active = useRef(false);
  const sync = useCallback(
    async (manual = false) => {
      if (active.current) return;
      active.current = true;
      setBusy(true);
      setError("");
      setSummary("");
      try {
        let d: Data = await request({ action: "overview" });
        const pending = d.pending.filter(
          (p) =>
            manual ||
            d.bids.some(
              (b) => b.project === p.project && b.status !== "Withdrawn"
            )
        );
        const results: Record<number, Check> = {};
        let confirmed = 0,
          failed = 0;
        for (const p of pending) {
          try {
            const result = await request({
              action: "verify",
              account: d.id,
              id: p.project,
            });
            if (result.found) confirmed++;
            else results[p.project] = result;
          } catch {
            results[p.project] = {
              message: "Check failed. Try again in My bids.",
            };
            failed++;
          }
        }
        if (confirmed) d = await request({ action: "overview", account: d.id });
        if (failed)
          setError(
            failed + " status checks failed. Review unresolved bids in My bids."
          );
        if (manual) {
          setChecks({ account: d.id, results });
          setSummary([
            d.incomplete ? "History unavailable" : d.bids.length + " recent bids",
            pending.length + " checked",
            confirmed + " confirmed",
            d.pending.length + " unresolved",
          ].join(" · "));
        }
        setData(d);
        setSeen(local(readKey(d.id), 0));
        setSaved(local("amex.review.v1", []));
        setDates(local(followKey(d.id), {}));
        router.refresh();
      } catch (e) {
        setData(undefined);
        setError(e instanceof Error ? e.message : "Sync failed. Try again.");
      } finally {
        active.current = false;
        setBusy(false);
      }
    },
    [router]
  );
  useEffect(() => {
    let next = 0;
    function check() {
      if (
        document.hidden ||
        Date.now() < next ||
        document.activeElement?.matches("input,select,textarea")
      )
        return;
      next = Date.now() + 180000;
      void sync();
    }
    const first = setTimeout(check, 0);
    const timer = setInterval(check, 15000);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [sync]);
  const header = (
    <div className="line">
      <div>
        <h1>Bid dashboard</h1>
        <small role="status">
          {busy
            ? "Syncing Freelancer…"
            : data?.incomplete
            ? "Sync incomplete · Bid history unavailable"
            : data
            ? "@" +
              data.name +
              " · Updated " +
              new Date(data.checked).toLocaleTimeString() +
              " · Bids every 3 min while visible"
            : "Freelancer"}
        </small>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link className="outlineBtn" href={base}>
          Find projects
        </Link>
        <button className="action" disabled={busy} onClick={() => sync(true)}>
          <RefreshCw size={15} /> Sync now
        </button>
      </div>
    </div>
  );
  if (!data)
    return (
      <main className="view insight">
        {header}
        {error && (
          <div role="alert">
            {error}{" "}
            <Link className="textLink" href={base + "/connections"}>
              Connections →
            </Link>
          </div>
        )}
      </main>
    );
  const { id, bids, limits, unread, declines, pending, paid } = data;
  const today = new Date().toLocaleDateString("en-CA");
  const fresh = projects.filter(
    (p) =>
      p.posted > seen &&
      !bids.some((b) => b.project === p.id) &&
      !pending.some((b) => b.project === p.id)
  );
  const due = Object.entries(dates).sort((a, b) =>
    a[1].due.localeCompare(b[1].due)
  );
  const leads = saved.filter(
    (c) =>
      c.due &&
      c.due <= today &&
      !["Won", "Lost", "Do not contact"].includes(c.stage)
  );
  const wins = bids.filter((b) => b.won).length;
  const filtered = bids.filter((b) =>
    (b.title + " " + b.project + " " + b.status + " " + b.currency)
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );
  function remind(project: string, title: string, due: string) {
    const next = local<Record<string, Reminder>>(followKey(id), {});
    if (due) next[project] = { title, due };
    else delete next[project];
    try {
      localStorage.setItem(followKey(id), JSON.stringify(next));
      setDates(next);
      notify(due ? "Reminder saved on this browser." : "Reminder cleared.");
    } catch {
      notify("Could not save reminder. Check browser storage.");
    }
  }
  return (
    <main className="view insight">
      {header}
      {summary && <p role="status">{summary}</p>}
      {error && <p role="alert">{error}</p>}
      {data.incomplete && (
        <p role="alert">
          Bid history unavailable.{" "}
          <Link href={base + "/connections"}>Check connection →</Link>
        </p>
      )}
      <div className="insMetrics">
        {[
          [
            "Amex bids today",
            data.today + (limits.cap === null ? "" : " / " + limits.cap),
            "Pacific time · includes pending",
          ],
          [
            "Bid credits",
            data.remaining === null ? "—" : "≈ " + data.remaining,
            (data.plan || "Plan") +
              " · " +
              (data.allowance ?? "Unknown") +
              " allowance",
          ],
          [
            "Accepted bids",
            bids.length ? ((100 * wins) / bids.length).toFixed(1) + "%" : "—",
            wins + " of " + bids.length + " recent bids",
          ],
          [
            "Reported payments",
            Object.entries(paid)
              .map(([code, n]) => money(n) + " " + code)
              .join(" · ") || "—",
            bids.filter((b) => b.paid !== null && b.currency).length +
              " bids with paid amounts",
          ],
        ].map(([label, value, sub]) => (
          <div key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <small>{sub}</small>
          </div>
        ))}
      </div>
      <details className="insBox">
        <summary>Bid limits & credit balance</summary>
        <p>
          Set a daily cap for bids sent from Amex. Zero pauses bidding. Leave
          blank for no cap.
        </p>
        <p>
          Freelancer supplies the plan allowance. Enter your current balance to
          estimate credits after known bids. Refresh it after refills or
          refunds.{" "}
          {limits.asOf > 0 &&
            limits.balance !== null &&
            "Last set " + date(limits.asOf) + "."}
        </p>
        <form
          className="flex flex-wrap items-end gap-3"
          key={id + "-" + limits.cap + "-" + limits.asOf}
          onSubmit={async (e) => {
            e.preventDefault();
            const fields = new FormData(e.currentTarget);
            try {
              await request({
                action: "limits",
                account: id,
                cap: fields.get("cap") ? Number(fields.get("cap")) : null,
                balance: fields.has("reset")
                  ? null
                  : fields.get("balance")
                  ? Number(fields.get("balance"))
                  : undefined,
              });
              notify("Limits saved.");
              await sync();
            } catch {
              notify("Could not save limits. Check your connection.");
            }
          }}
        >
          <label>
            Daily cap
            <input
              name="cap"
              type="number"
              min={0}
              max={100000}
              defaultValue={limits.cap ?? ""}
              placeholder="Unlimited"
            />
          </label>
          <label>
            Credits left now
            <input
              name="balance"
              type="number"
              min={0}
              max={100000}
              placeholder="Keep current"
            />
          </label>
          <label>
            <input name="reset" type="checkbox" /> Clear estimate
          </label>
          <button className="outlineBtn" disabled={busy}>
            Save limits
          </button>
        </form>
      </details>
      <div role="status">{note}</div>
      <div className="insSplit">
        <section className="insBox">
          <h2>
            <Bell size={17} /> Alerts
          </h2>
          <a
            className="textLink"
            href="https://www.freelancer.com/messages"
            target="_blank"
            rel="noreferrer"
          >
            {unread === null
              ? "Inbox unavailable"
              : unread.reduce((n, t) => n + t.count, 0) +
                " unread project messages"}{" "}
            ↗
          </a>
          <small>Latest 50 conversations · muted threads excluded</small>
          {unread?.slice(0, 4).map((t, i) => (
            <p key={i}>
              {bids.find((b) => b.project === t.project)?.title ||
                "Project #" + t.project}{" "}
              · {t.count} unread
            </p>
          ))}
          <div className="line">
            <b>
              {fresh.length} {seen ? "new" : "recent"} projects
            </b>
            {!!fresh.length && (
              <button
                className="textLink"
                onClick={() => {
                  try {
                    const now = Math.max(...fresh.map((p) => p.posted));
                    localStorage.setItem(readKey(id), String(now));
                    setSeen(now);
                  } catch {
                    notify("Could not save read status.");
                  }
                }}
              >
                Mark all seen
              </button>
            )}
          </div>
          {partial && <small>Some searches unavailable.</small>}
          {fresh.slice(0, 4).map((p) => (
            <a
              className="insItem"
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noreferrer"
            >
              {p.title} ↗
            </a>
          ))}
          <Link className="textLink" href={base}>
            Browse projects →
          </Link>
        </section>
        <section className="insBox">
          <h2>
            <CalendarDays size={17} /> Follow-ups
          </h2>
          <small>
            Set a date in bid history. Reminders stay in this browser.
          </small>
          {!due.length && !leads.length && <p>No follow-ups scheduled.</p>}
          {leads.map((c, i) => (
            <Link className="insItem" key={i} href={base + "?view=saved"}>
              {c.heading || c.title} · Due {c.due} →
            </Link>
          ))}
          {due.map(([key, r]) => (
            <div className="insItem" key={key}>
              {r.title}
              <div className="flex gap-2 flex-wrap items-center">
                {r.due <= today && <b>Due</b>}
                <input
                  aria-label={"Reschedule " + r.title}
                  type="date"
                  value={r.due}
                  onChange={(e) => remind(key, r.title, e.target.value)}
                />
                <button
                  className="textLink"
                  onClick={() => remind(key, r.title, "")}
                >
                  Done
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
      {!!pending.length && (
        <section className="insBox">
          <h2>{pending.length} unconfirmed</h2>
          <p>
            New matches sync automatically. Sync now checks each project
            directly. Resubmission stays blocked until resolved.
          </p>
          {pending.map((p) => {
            const check =
              checks?.account === id ? checks.results[p.project] : undefined;
            return (
              <div className="insItem" key={p.project}>
                <div className="flex flex-wrap gap-3 justify-between">
                  <b>
                    {check?.title ||
                      projects.find((item) => item.id === p.project)?.title ||
                      p.title}
                  </b>
                  <ProjectLink
                    id={p.project}
                    url={
                      check?.url ||
                      projects.find((item) => item.id === p.project)?.url
                    }
                  />
                </div>
                {check && <small>{check.message}</small>}
              </div>
            );
          })}
          <Link href={base + "/review?tab=unconfirmed"} className="textLink">
            Review attempts →
          </Link>
        </section>
      )}
      <section className="insBox">
        <div className="line">
          <h2>Bid history</h2>
          <input
            aria-label="Search bids"
            placeholder="Project, currency or status"
            value={query}
            onChange={(e) => {
              search(e.target.value);
              show(10);
            }}
          />
        </div>
        <small>
          Latest 100 Freelancer bids · Reported amounts exclude bids with
          missing payment or currency data. Quotes are separate.
        </small>
        {!!data.missingProjects && (
          <small>{data.missingProjects} project details unavailable.</small>
        )}
        <details>
          <summary>Declined submissions · {declines.length}</summary>
          {!declines.length && (
            <small>No declines recorded since tracking started.</small>
          )}
          {declines.map((d, i) => (
            <div key={i} className="insItem">
              {date(d.time)} · {d.title}
              <p>{d.reason}</p>
            </div>
          ))}
        </details>
        {!filtered.length && <p>No matching bids.</p>}
        {filtered.slice(0, limit).map((b) => (
          <div key={b.id} className="insBid">
            <div>
              <a
                className="textLink"
                href={b.url}
                target="_blank"
                rel="noreferrer"
              >
                {b.title} ↗
              </a>
              <small>
                {date(b.time)} · #{b.project}
              </small>
            </div>
            <div>
              <b>{b.status}</b>
              <small>
                {money(b.amount)} {b.currency}
                {b.hourly ? " / hour" : ""} · {b.period} days
              </small>
              {b.paid !== null && (
                <small>
                  Paid {money(b.paid)} {b.currency}
                </small>
              )}
            </div>
            <label>
              Follow up
              <input
                type="date"
                aria-label={"Follow up " + b.title}
                value={dates[b.project]?.due ?? ""}
                onChange={(e) =>
                  remind(String(b.project), b.title, e.target.value)
                }
              />
            </label>
          </div>
        ))}
        {filtered.length > limit && (
          <button className="outlineBtn" onClick={() => show(limit + 20)}>
            Show more
          </button>
        )}
      </section>
    </main>
  );
}
