"use client";
import { useRef, useState } from "react";
import { sendPost, type emailBoard } from "../wordpress/actions";
import { applicationChecks, mailbox } from "../wordpress/listing";
import { names, signed, signatures, type Sender } from "./sender";
import { writeEmail } from "./writer";
import type { Feed } from "./selection";
import css from "./feed.module.css";
type Job = Awaited<ReturnType<typeof emailBoard>>["jobs"][number];
type Draft = { subject: string; body: string };
type Entry = { job: Job; draft: Draft };
export default function Composer({
  jobs,
  feed,
  direct,
}: {
  jobs: Job[];
  feed: Feed;
  direct: boolean;
}) {
  const [sender, as] = useState<Sender>("person");
  const [selected, select] = useState<string[]>([]);
  const [drafts, save] = useState<Record<string, Draft>>({});
  const [receipts, record] = useState<Record<string, string>>({});
  const [busy, work] = useState(false);
  const [note, say] = useState("");
  const [batch, review] = useState<Entry[]>([]);
  const preparing = useRef(false);
  const cards = useRef(new Map<string, HTMLDetailsElement>());
  const modal = useRef<HTMLDialogElement>(null);
  const key = (j: Job) => sender + j.url + j.version;
  const status = (j: Job) => receipts[j.url] || j.status;
  const available = jobs.filter((j) => !status(j));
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
  async function preview(list: Job[], prepare = false) {
    if (!list.length || busy || preparing.current || list.some(status)) return;
    if (new Set(list.map((j) => j.to.toLowerCase())).size !== list.length)
      return say("Select only one application per recipient.");
    preparing.current = true;
    work(true);
    try {
      const entries: Entry[] = [];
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
        if (!d.subject.trim() || d.body.trim().length < 80 || body.length > 5000) {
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
      say("");
      review(entries);
      modal.current?.showModal();
    } finally {
      preparing.current = false;
      work(false);
    }
  }
  async function send() {
    if (busy || !direct || !batch.length) return;
    work(true);
    let count = 0;
    for (const { job, draft: d } of batch) {
      say("Sending " + (count + 1) + " of " + batch.length + "…");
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
      if (result === "Sent" || result === "Check sent mail")
        record((prev) => ({ ...prev, [job.url]: result }));
      if (result !== "Sent") {
        say(count + " sent. Stopped at " + job.to + ". " + result);
        break;
      }
      count++;
    }
    if (count === batch.length) say(count + " sent via Zoho.");
    work(false);
    review([]);
    modal.current?.close();
  }
  const missing = picked.filter((j) => !draft(j).body.trim());
  return (
    <div className={css.wrap}>
      <fieldset disabled={busy}>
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
            onClick={() => preview(picked)}
          >
            Review batch ({picked.length})
          </button>
          <button
            type="button"
            className="action"
            disabled={!available.length}
            onClick={() => preview(available, true)}
          >
            Apply all ({available.length})
          </button>
        </div>
        <p className="sub">
          Apply all includes unchecked posts. It keeps your edits and prepares
          missing drafts for review.{" "}
          {direct ? "Confirm once to send via Zoho." : "Connect Zoho above to send."}
        </p>
        <p role="status">{note}</p>
        {!jobs.length && <p>No eligible posts right now.</p>}
        {jobs.map((j) => {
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
                      <p>{signatures[sender]}</p>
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
                          className="action"
                          disabled={!d.body.trim()}
                          onClick={() => preview([j])}
                        >
                          Review email
                        </button>
                      </div>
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
          <button className="action" disabled={busy || !direct} onClick={send}>
            Confirm and send ({batch.length})
          </button>
        </div>
      </dialog>
    </div>
  );
}
