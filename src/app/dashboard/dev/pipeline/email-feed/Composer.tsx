"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import ApplicationHistory from "./ApplicationHistory";
import { sendPost, type ApplicationReceipt, type emailBoard } from "../wordpress/actions";
import { applicationChecks, mailbox } from "../wordpress/listing";
import { names, signed, signatures, type Sender } from "./sender";
import { writeEmail } from "./writer";
import type { Feed } from "./selection";
import css from "./feed.module.css";
type Job = Awaited<ReturnType<typeof emailBoard>>["jobs"][number];
type Draft = { subject: string; body: string };
type Entry = { job: Job; draft: Draft };
function watchRemoved(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("amex-feed-change", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("amex-feed-change", update);
  };
}

export default function Composer({
  jobs,
  records = [],
  feed,
  direct,
}: {
  jobs: Job[];
  records?: ApplicationReceipt[];
  feed: Feed;
  direct: boolean;
}) {
  const [sender, as] = useState<Sender>("company");
  const [selected, select] = useState<string[]>([]);
  const [drafts, save] = useState<Record<string, Draft>>({});
  const [updates, record] = useState<Record<string, ApplicationReceipt>>({});
  const receipts = new Map([...records, ...Object.values(updates),
    ...records.filter(r => r.sent && updates[r.url]?.sent === false)
  ].map(r => [r.url, r]));
  const history = [...receipts.values()]
    .sort((a,b) => b.time.localeCompare(a.time));
  const sent = history.filter(r => r.sent);
  const uncertain = history.filter(r => !r.sent);
  const sending = useRef(false);
  const [busy, work] = useState(false);
  const [note, say] = useState("");
  const [batch, review] = useState<Entry[]>([]);
  const preparing = useRef(false);
  const cards = useRef(new Map<string, HTMLDetailsElement>());
  const modal = useRef<HTMLDialogElement>(null);
  const key = (j: Job) => sender + j.url + j.version;
  const status = (j: Job) => {
    const receipt = receipts.get(j.url);
    return receipt ? (receipt.sent ? "Sent" : "Check sent mail") : j.status;
  };
  const storageKey = "amex:removed:" + feed + ":";
  const open = jobs.filter(j => !status(j));
  function snapshot() {
    try {
      return open.map(j => localStorage.getItem(storageKey + j.url) === "1" ? "1" : "0").join("");
    } catch { return ""; }
  }
  const hidden = useSyncExternalStore(watchRemoved, snapshot, () => "");
  const removed = open.filter((_, i) => hidden[i] === "1");
  const available = open.filter((_, i) => hidden[i] !== "1");
  function remove(job: Job, hide: boolean) {
    try {
      if (hide) localStorage.setItem(storageKey + job.url, "1");
      else localStorage.removeItem(storageKey + job.url);
      window.dispatchEvent(new Event("amex-feed-change"));
      select(prev => prev.filter(k => k !== key(job)));
      say(hide ? "Removed on this browser. Restore it from Removed." : "Restored to Open.");
      show("Open");
    } catch { say("Browser storage unavailable. No changes made."); }
  }
  const [tab, show] = useState(
    available.length ? "Open" : uncertain.length ? "Unconfirmed" : sent.length ? "Sent" : "Open"
  );
  const picked = available.filter((j) => selected.includes(key(j)));
  const draft = (j: Job): Draft =>
    drafts[key(j)] ?? {
      subject: ("Application · " + j.title.replace(/[\r\n]+/g, " ")).slice(
        0,
        180
      ),
      body: "",
    };
  function edit(j: Job, d: Draft) {
    save((prev) => ({ ...prev, [key(j)]: d }));
  }
  function choose(next: string[]) {
    select(next);
    say("");
  }
  async function generate(list: Job[]) {
    if (busy) return;
    work(true);
    let count = 0;
    for (const [i, j] of list.entries()) {
      say("Drafting " + (i + 1) + " of " + list.length + "…");
      try {
        const body = await writeEmail(j.title + "\n" + j.brief, sender);
        if (body) {
          edit(j, { ...draft(j), body });
          count++;
        }
      } catch {
        continue;
      }
    }
    say(
      count +
        " drafts ready. " +
        (list.length - count
          ? "Check the remaining posts and write those messages manually."
          : "Review before sending.")
    );
    work(false);
  }
  async function preview(list: Job[], prepare = false, immediate = false) {
    if (immediate && !direct) return;
    if (!list.length || busy || preparing.current || list.some(status)) return;
    if (new Set(list.map((j) => j.to.toLowerCase())).size !== list.length)
      return say("Select only one application per recipient.");
    preparing.current = true;
    work(true);
    try {
      const entries: Entry[] = [];
      const skipped: Job[] = [];
      for (const [i, job] of list.entries()) {
        const d = { ...draft(job) };
        if (prepare && !d.body.trim()) {
          say("Preparing application " + (i + 1) + " of " + list.length + "…");
          try {
            d.body = await writeEmail(job.title + "\n" + job.brief, sender);
          } catch {
            d.body = "";
          }
          if (d.body.trim()) edit(job, d);
        }
        const body = signed(d.body, sender);
        if (!d.subject.trim() || d.subject.length > 180 || /[\r\n]/.test(d.subject) || d.body.trim().length < 80 || body.length > 5000) {
          if (immediate && list.length > 1) {
            skipped.push(job);
            continue;
          }
          say("Nothing sent. Check the subject and message (80–5000 characters) for " + job.title);
          const card = cards.current.get(key(job));
          if (card) {
            card.open = true;
            requestAnimationFrame(() => {
              card.querySelector(d.subject.trim() ? "textarea" : "input")?.focus();
            });
          }
          return;
        }
        entries.push({ job, draft: { ...d, body } });
      }
      if (!entries.length) {
        say("Nothing sent. " + skipped.length + " skipped. Check the subjects and messages in Open.");
        return;
      }
      say("");
      if (immediate) { await send(entries, skipped); return; }
      review(entries);
      modal.current?.showModal();
    } finally {
      preparing.current = false;
      work(false);
    }
  }
  async function send(entries: Entry[], skipped: Job[] = []) {
    if (sending.current || !direct || !entries.length) return;
    sending.current = true;
    work(true);
    let count = 0;
    let stopped = "";
    for (const [index, { job, draft: d }] of entries.entries()) {
      say("Sending " + (index + 1) + " of " + entries.length + "…");
      if (snapshot()[open.indexOf(job)] === "1") {
        skipped.push(job);
        continue;
      }
      let result;
      try {
        result = await sendPost(
          feed,
          job.url,
          job.version,
          job.to,
          d.subject,
          d.body,
          sender
        );
      } catch {
        result = "Check sent mail";
      }
      if (result === "Sent" || result === "Check sent mail") {
        const receipt = {
          url: job.url, to: job.to, subject: d.subject, body: d.body, sender,
          time: new Date().toISOString(), sent: result === "Sent", due: "", stage: "Waiting",
        };
        record(prev => ({...prev, [job.url]: receipt}));
      }
      if (result !== "Sent") {
        if (result === "Listing changed. Refresh before applying." || result === "Check the subject and message.") {
          skipped.push(job);
          continue;
        }
        stopped = " Stopped at " + job.to + ". " + result;
        break;
      }
      count++;
    }
    const summary = skipped.length
      ? " Skipped " + skipped.length + ". Check Open or Removed: " + skipped.map(j => j.title).join(", ")
      : "";
    say(count + " sent via Zoho." + stopped + summary);
    if (count && !stopped) show("Sent");
    if (stopped && !selected.length) select(entries.map(e => key(e.job)));
    else if (!stopped) {
      const completed = new Set(entries.filter(e => !skipped.includes(e.job)).map(e => key(e.job)));
      select(prev => prev.filter(k => !completed.has(k)));
    }
    sending.current = false;
    work(false);
    review([]);
    modal.current?.close();
  }
  const targets = selected.length ? picked : available;
  const missing = picked.filter((j) => !draft(j).body.trim());
  return (
    <div className={css.wrap}>
      <div className={css.bar}>
        {[["Open", available.length], ["Sent", sent.length], ["Unconfirmed", uncertain.length], ["Removed", removed.length]].map(([label,count]) =>
          <button key={label} disabled={busy} aria-pressed={tab === label}
            className={tab === label ? "action" : "outlineBtn"} onClick={() => show(String(label))}>
            {label} ({count})
          </button>)}
      </div>
      {tab === "Removed" && <>
        <p role="status">{note}</p>
        <p className="sub">Hidden on this browser while the post is in the feed.</p>
        {removed.map(j => <article key={j.url} className={css.card}>
          <strong>{j.title}</strong>
          <button type="button" className="outlineBtn" aria-label={"Restore " + j.title}
            onClick={() => remove(j, false)}>Restore</button>
        </article>)}
      </>}
      {(tab === "Sent" || tab === "Unconfirmed") && <>
        <p role="status">{note}</p>
        <p className="sub">{tab === "Sent" ? "Zoho accepted these emails. Save a reminder or choose Follow Up to write an email." : "These sends have no confirmation. Check Zoho Sent before contacting anyone."}</p>
        {(tab === "Sent" ? sent : uncertain).map(item =>
          <ApplicationHistory key={item.url} item={item} feed={feed} direct={direct}
            onSave={saved => record(prev => ({...prev, [saved.url]: saved}))} />)}
      </>}
      <fieldset disabled={busy} hidden={tab !== "Open"}>
        <div className={css.bar}>
          <strong>Send as</strong>
          {(["person", "company"] as const).map((s) => (
            <button
              key={s}
              aria-pressed={s === sender}
              className={sender === s ? "action" : "outlineBtn"}
              onClick={() => {
                as(s);
                choose([]);
              }}
            >
              {s === "person" ? "Personal" : "Company"} · {names[s]}
            </button>
          ))}
        </div>
        <p className="sub">
          Both use {mailbox}. Drafts stay separate on this page. AI uses OpenAI
          through Vercel. Text only, no attachments.
        </p>
        <div className={css.bar}>
          <label>
            <input
              type="checkbox"
              disabled={!available.length}
              checked={!!available.length && picked.length === available.length}
              onChange={(e) =>
                choose(e.target.checked ? available.map(key) : [])
              }
            />{" "}
            Select all ({available.length})
          </label>
          <button
            className="outlineBtn"
            disabled={!missing.length}
            onClick={() => generate(missing)}
          >
            Draft selected ({missing.length})
          </button>
          <button
            className="outlineBtn"
            disabled={!picked.length}
            onClick={() => preview(picked, true)}
          >
            Review batch ({picked.length})
          </button>
          <button
            type="button"
            className="action"
            disabled={busy || !direct || !targets.length}
            onClick={() => preview(targets, true, true)}
          >
            {targets.length === available.length ? "Apply and Send All" : "Apply and Send Selected"} ({targets.length})
          </button>
        </div>
        <p className="sub">
          {direct ? "With no selection, all open posts are included. Invalid drafts are skipped. This sends immediately via Zoho, generating missing drafts and keeping your edits. Use Review batch to preview first." : "Connect Zoho above to send. Select posts to draft or review them first."}
        </p>
        <p role="status">{note}</p>
        {!available.length && <p>No eligible posts right now.</p>}
        {available.map((j) => {
          const d = draft(j),
            checks = applicationChecks(j.brief),
            checked = picked.includes(j);
          const [heading, ...tags] = j.title.split(/\s+\|\s+/);
          return (
            <article key={key(j)} className={css.card} data-selected={checked}>
              <div className={css.row}>
                <input
                  aria-label={"Select " + j.title}
                  type="checkbox"
                  disabled={!!status(j)}
                  checked={checked}
                  onChange={() =>
                    choose(
                      checked
                        ? selected.filter((k) => k !== key(j))
                        : [...selected, key(j)]
                    )
                  }
                />
                <div>
                  <strong className={css.title}>
                    {[heading, tags.shift()].filter(Boolean).join(" · ")}
                  </strong>
                  {tags.length > 0 && (
                    <div className={css.tags}>
                      {tags.map((t, i) => (
                        <span key={i}>{t}</span>
                      ))}
                    </div>
                  )}
                  <div className="sub">
                    {j.to} · {j.date}
                    <button type="button" className="outlineBtn" aria-label={"Remove " + j.title}
                      onClick={() => remove(j, true)}>Remove</button>
                  </div>
                </div>
                <a
                  href={j.url}
                  target="_blank"
                  rel="noreferrer"
                  className="textLink"
                >
                  Original post ↗
                </a>
              </div>
              <details ref={(node) => {
                if (node) cards.current.set(key(j), node);
                else cards.current.delete(key(j));
              }}>
                <summary>
                  {status(j) ||
                    (d.body ? "Edit draft" : "Read post & write email")}
                </summary>
                <div className={css.grid}>
                  <div className="whitespace-pre-wrap">{j.brief}</div>
                  {!status(j) && (
                    <div>
                      {checks.map((c) => (
                        <p key={c} className="font-semibold">
                          {c}
                        </p>
                      ))}
                      <label>
                        Subject
                        <input
                          maxLength={180}
                          value={d.subject}
                          onChange={(e) =>
                            edit(j, { ...d, subject: e.target.value })
                          }
                        />
                      </label>
                      <label>
                        Message
                        <textarea
                          rows={12}
                          maxLength={5000}
                          value={d.body}
                          onChange={(e) =>
                            edit(j, { ...d, body: e.target.value })
                          }
                        />
                      </label>
                      <p className="whitespace-pre-line">{signatures[sender]}</p>
                      <div className={css.bar}>
                        <button
                          className="outlineBtn"
                          onClick={() => {
                            if (
                              !d.body.trim() ||
                              confirm("Replace this draft?")
                            )
                              generate([j]);
                          }}
                        >
                          Draft with Email Writer
                        </button>
                        <button
                          className="outlineBtn"
                          disabled={!d.body.trim()}
                          onClick={() => preview([j])}
                        >
                          Review email
                        </button>
                        <button
                          type="button"
                          className="action"
                          aria-label={"Apply and Send to " + j.to}
                          disabled={busy || !direct || !d.subject.trim()}
                          onClick={() => preview([j], true, true)}
                        >
                          Apply and Send
                        </button>
                      </div>
                      <p className="sub">
                        {!direct ? "Connect Zoho above to enable Apply and Send."
                          : !d.subject.trim() ? "Add a subject to enable Apply and Send."
                          : !d.body.trim() ? "Generates a personalized email and sends it immediately to " + j.to + "."
                          : "Sends this draft immediately to " + j.to + " only."}
                      </p>
                      <p role="status">{note}</p>
                    </div>
                  )}
                </div>
              </details>
            </article>
          );
        })}
      </fieldset>
      <dialog
        className={css.dialog}
        ref={modal}
        aria-label="Review emails"
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
      >
        <h2>
          Review {batch.length} {batch.length === 1 ? "email" : "emails"}
        </h2>
        <p>
          From {names[sender]} · {mailbox}
        </p>
        {batch.map(({ job, draft: d }) => (
          <section className={css.card} key={job.url}>
            <strong>To {job.to}</strong>
            {applicationChecks(job.brief).map((c) => (
              <p key={c}>{c}</p>
            ))}
            <h3 className="my-3 font-semibold">{d.subject}</h3>
            <div className="whitespace-pre-wrap">{d.body}</div>
          </section>
        ))}
        <p role="status">
          {direct ? note : "Connect Zoho above the feed to send."}
        </p>
        <div className={css.bar}>
          <button
            className="outlineBtn"
            disabled={busy}
            onClick={() => modal.current?.close()}
          >
            Back to edit
          </button>
          <button className="action" disabled={busy || !direct} onClick={() => void send(batch)}>
            Confirm and send ({batch.length})
          </button>
        </div>
      </dialog>
    </div>
  );
}
