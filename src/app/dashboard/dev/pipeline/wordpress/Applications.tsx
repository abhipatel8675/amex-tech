"use client";
import { useState, useTransition, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { applicationDetails, sendApplication, type jobBoard } from "./actions";
import { writeEmail } from "../email-feed/writer";
import { ApplyAll, Connection } from "./ApplyAll";
import {
  profile,
  applicationChecks,
  mailbox,
  eligibleForReview,
} from "./listing";
import { RefreshCw, Mail } from "lucide-react";
type Board = Awaited<ReturnType<typeof jobBoard>>;
type Job = Board["jobs"][number];
export type Draft = {
  answers?: string;
  subject: string;
  body: string;
  applied?: boolean;
};
function Editor({
  job,
  email,
  direct,
  done,
  save,
  saved,
}: {
  job: Job;
  email: string;
  direct: boolean;
  done: () => void;
  save: (d: Draft) => void;
  saved?: Draft;
}) {
  const [draft, set] = useState<Draft>(
    saved ?? {
      subject: "Application for " + job.title + " — Amex Technology",
      body: "",
    }
  );
  const [target, load] =
    useState<Awaited<ReturnType<typeof applicationDetails>>>();
  const [status, say] = useState(job.status);
  const [connecting, connect] = useState(false);
  const [notice, tell] = useState("");
  const [busy, run] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    let active = true;
    applicationDetails(job.url)
      .then((t) => {
        if (active) load(t);
      })
      .catch(() => {
        if (active) load(null);
      });
    return () => {
      active = false;
      el?.close();
    };
  }, [job.url]);
  function change(d: Draft) {
    set(d);
    save(d);
  }
  const checks = applicationChecks(job.brief);
  const locked = busy || !!status || draft.applied;
  async function generate() {
    run(true);
    tell("");
    try {
      const text = await writeEmail(job.title + "\n" + job.brief, "company", true);
      if (!text) throw Error();
      const answers = draft.answers?.trim();
      const signature = text.lastIndexOf("\n\nAbhi Patel · Amex Technology");
      const body =
        answers && signature > 0
          ? text.slice(0, signature) + "\n\n" + answers + text.slice(signature)
          : text;
      change({ ...draft, body });
    } catch {
      tell(
        "No verified draft returned. Your text is unchanged. You can write the application below."
      );
    } finally {
      run(false);
    }
  }
  async function send() {
    if (target?.kind !== "email" || locked) return;
    if (
      !window.confirm(
        "Send this reviewed application to " +
          target.to +
          " from " +
          mailbox +
          "?"
      )
    )
      return;
    run(true);
    tell("");
    try {
      const result = await sendApplication(
        job.url,
        target.to,
        draft.subject,
        draft.body
      );
      if (result === "Sent" || result === "Check sent mail") {
        say(result);
        if (result === "Sent") change({ ...draft, applied: true });
      } else tell(result);
    } catch {
      say("Check sent mail");
    } finally {
      run(false);
    }
  }
  return (
    <dialog
      ref={dialog}
      aria-label="WordPress application"
      className="w-[min(94vw,780px)] max-h-[90dvh] bg-white rounded-2xl p-6 space-y-4 backdrop:bg-black/50"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) done();
      }}
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow">WordPress Jobs</span>
        <button disabled={busy} onClick={done}>
          Close ×
        </button>
      </div>
      <h2>{job.title}</h2>
      <details open className="rounded-xl border p-4">
        <summary className="cursor-pointer font-semibold">
          Job requirements
        </summary>
        <div
          tabIndex={0}
          role="region"
          aria-label="Job requirements"
          className="max-h-60 overflow-y-auto whitespace-pre-wrap break-words mt-3 text-sm"
        >
          {job.brief || "No description provided."}
        </div>
      </details>
      <div className="rounded-xl p-4 bg-[#f7f4eb] break-words">
        {target === undefined ? (
          "Checking application method…"
        ) : target?.kind === "email" ? (
          <>
            To <strong>{target.to}</strong>
            <br />
            Direct sender · {mailbox}
          </>
        ) : target?.kind === "form" ? (
          "Apply on " + new URL(target.to).hostname
        ) : (
          <a
            href={job.url}
            target="_blank"
            rel="noreferrer"
            className="textLink"
          >
            No email available · Check employer instructions ↗
          </a>
        )}
      </div>
      <label className="block">
        Subject
        <input
          className="w-full"
          disabled={locked}
          maxLength={180}
          value={draft.subject}
          onChange={(e) => change({ ...draft, subject: e.target.value })}
        />
      </label>
      <aside className="rounded-xl border border-[#dfd4bc] bg-[#fbf8f0] p-4 text-sm">
        <strong>Company application · Amex Technology</strong>
        <p>Los Angeles, CA · Nearly five years of experience</p>
        {checks.length > 0 && (
          <div className="mt-2">
            <strong>Check before sending</strong>
            <ul className="list-disc pl-5">
              {checks.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        )}
      </aside>
      {!locked && (
        <label className="block">
          Your answers for the client
          <textarea
            className="w-full"
            rows={3}
            maxLength={1500}
            value={draft.answers ?? ""}
            placeholder="Optional · Add your estimate, availability or requested details."
            onChange={(e) => change({ ...draft, answers: e.target.value })}
          />
          <small>
            Included exactly as written when you generate a draft. Only the
            application below is sent.
          </small>
        </label>
      )}
      <label className="block">
        Application
        <textarea
          rows={13}
          className="w-full"
          disabled={locked}
          value={draft.body}
          maxLength={5000}
          placeholder="Write your application or generate a company draft."
          onChange={(e) => change({ ...draft, body: e.target.value })}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        {!locked && (
          <button
            className="outlineBtn"
            onClick={() => {
              if (
                !draft.body ||
                confirm("Replace the current text with a new draft?")
              )
                void generate();
            }}
          >
            {busy
              ? "Working…"
              : draft.body
              ? "Rewrite as Amex Technology"
              : "Email Writer · Amex Technology"}
          </button>
        )}
        <button
          className="textLink"
          disabled={!draft.body}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(draft.body);
              tell("Application copied.");
            } catch {
              tell("Select and copy the text manually.");
            }
          }}
        >
          Copy text
        </button>
      </div>
      {!locked && target?.kind === "email" && (
        <>
          <small className="block">
            Check the client’s requirements, portfolio links and any requested
            rates before sending.{" "}
            {direct
              ? "Apply directly sends this email immediately."
              : "Connect Zoho to send directly or open a Gmail draft."}
          </small>
          {!direct && connecting && <Connection direct={direct} />}
          <button
            className="action"
            disabled={
              direct
                ? !draft.subject.trim() || draft.body.trim().length < 80
                : connecting
            }
            onClick={() => (direct ? void send() : connect(true))}
          >
            Apply directly
          </button>
          {!direct && draft.body.trim() && draft.subject.trim() ? (
            <a
              className="textLink ml-4"
              target="_blank"
              rel="noreferrer"
              href={
                "https://mail.google.com/mail/?" +
                new URLSearchParams({
                  authuser: email,
                  view: "cm",
                  fs: "1",
                  to: target.to,
                  su: draft.subject,
                  body: draft.body,
                })
              }
            >
              Open draft in Gmail ↗
            </a>
          ) : null}
        </>
      )}
      {!locked && target?.kind === "form" && (
        <a className="action" target="_blank" rel="noreferrer" href={target.to}>
          Open employer form ↗
        </a>
      )}
      <p role="status">
        {busy
          ? "Working…"
          : status === "Check sent mail"
          ? "Submission unconfirmed. Check your Sent folder before taking any further action."
          : status || notice}
      </p>
      {!busy && !status && (
        <button
          className="textLink"
          onClick={() => change({ ...draft, applied: !draft.applied })}
        >
          {draft.applied ? "Undo applied mark" : "Mark as applied externally"}
        </button>
      )}
    </dialog>
  );
}
const key = "amex.wordpress.applications.v1";
export default function Applications({
  jobs,
  email,
  direct,
  selected,
}: Board & { selected?: string }) {
  const router = useRouter(),
    [loading, start] = useTransition();
  const [saved, set] = useState<Record<string, Draft>>({});
  const [error, warn] = useState("");
  const [tab, choose] = useState("Open");
  const [current, open] = useState<Job>();
  const [batch, batchOpen] = useState(false);
  const [hydrated, hydrate] = useState(false);
  const cache = useRef<Record<string, Draft>>({});
  const opened = useRef("");
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        cache.current = JSON.parse(localStorage.getItem(key) || "{}");
        set(cache.current);
        hydrate(true);
      } catch {
        warn("Browser storage is unavailable.");
      }
      if (selected && opened.current !== selected) {
        opened.current = selected;
        open(jobs.find((j) => j.url === selected));
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [selected, jobs]);
  function save(d: Draft, url = current?.url) {
    if (!url) return;
    const next = { ...cache.current, [url]: d };
    cache.current = next;
    set(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      warn("Unable to save locally.");
    }
  }
  const state = (j: Job) =>
    j.status === "Sent" || saved[j.url]?.applied
      ? "Applied"
      : j.status
      ? "Check sent mail"
      : saved[j.url]?.body
      ? "Drafts"
      : j.companyEligible ? "Open" : "Excluded";
  const candidates = jobs.filter((j) =>
    j.companyEligible && eligibleForReview(j.status, saved[j.url]?.applied)
  );
  const rows = jobs.filter((j) => state(j) === tab);
  return (
    <main className="view space-y-4">
      <span className="eyebrow">Company applications</span>
      <div className="line">
        <h1>WordPress Jobs</h1>
        <div className="flex flex-wrap gap-2">
          {" "}
          <button
            className="action"
            disabled={loading || !hydrated || !candidates.length}
            onClick={() => batchOpen(true)}
          >
            Apply all · {candidates.length}
          </button>
          <button
            className="outlineBtn"
            disabled={loading}
            onClick={() => start(() => router.refresh())}
          >
            <RefreshCw size={15} />
            {loading ? "Refreshing…" : "Refresh jobs"}
          </button>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#191816] p-5 text-white">
        <div>
          <strong>Amex Technology</strong> · Abhi Patel
          <p className="text-sm text-[#f2d292]">
            Web, mobile, design and automation ·{" "}
            {direct ? mailbox : "Zoho disconnected"}
          </p>
        </div>
        <a
          href={profile}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          WordPress profile ↗
        </a>
      </div>
      <div className="flex flex-wrap gap-2">
        {["Open", "Drafts", "Applied", "Check sent mail"].map((t) => {
          const count = jobs.filter((j) => state(j) === t).length;
          return t === "Check sent mail" && !count ? null : (
            <button
              key={t}
              className={tab === t ? "action" : "outlineBtn"}
              aria-pressed={tab === t}
              onClick={() => choose(t)}
            >
              {t} · {count}
            </button>
          );
        })}
      </div>
      <small className="block">
        Company projects from the last 24 hours · Drafts and manual marks are saved in this
        browser.
      </small>
      {error && <p role="alert">{error}</p>}
      {selected && !jobs.some((j) => j.url === selected) && (
        <p>That listing is no longer in this feed.</p>
      )}
      {!rows.length && <p>No listings in this view.</p>}
      {rows.map((j) => (
        <article
          key={j.url}
          className="border bg-white rounded-2xl p-5 space-y-3"
        >
          <small>{j.date}</small>
          <h2>{j.title}</h2>
          <p className="line-clamp-3 text-stone-600">{j.brief}</p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button className="textLink" onClick={() => open(j)}>
              View requirements
            </button>
            <button className="action" onClick={() => open(j)}>
              <Mail size={16} />
              {tab === "Open"
                ? "Apply in Amex"
                : tab === "Drafts"
                ? "Continue draft"
                : "View application"}
            </button>
          </div>
        </article>
      ))}
      {direct && <Connection direct={direct} />}
      {batch && (
        <ApplyAll
          jobs={candidates}
          saved={saved}
          direct={direct}
          save={save}
          done={() => {
            batchOpen(false);
            router.refresh();
          }}
        />
      )}
      {current && (
        <Editor
          key={current.url}
          job={current}
          email={email}
          direct={direct}
          save={save}
          saved={saved[current.url]}
          done={() => {
            if (current) choose(state(current));
            open(undefined);
            router.refresh();
          }}
        />
      )}
    </main>
  );
}
