"use client";
import { useEffect, useRef, useState } from "react";
import {
  applicationDetails,
  connectMailbox,
  disconnectMailbox,
  sendApplication,
  type jobBoard,
} from "./actions";
import { mailbox, manualReason, applicationChecks } from "./listing";
import { writeEmail } from "../email-feed/writer";
import type { Draft } from "./Applications";
type Job = Awaited<ReturnType<typeof jobBoard>>["jobs"][number];

export function Connection({ direct }: { direct: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const field = useRef<HTMLInputElement>(null);
  return (
    <div className="rounded-xl bg-[#f7f4eb] px-4 py-3 flex flex-wrap items-center gap-3 text-sm">
      <strong>
        {mailbox} · {direct ? "Connected" : "Connect Zoho to apply directly"}
      </strong>
      <div className="flex flex-wrap items-center gap-2">
        {!direct && process.env.NODE_ENV !== "production" && (
          <input
            ref={field}
            type="password"
            autoComplete="new-password"
            aria-label="Zoho app password"
            placeholder="Zoho app password"
            maxLength={256}
            disabled={busy}
          />
        )}
        <button
          className="outlineBtn"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setError("");
            try {
              if (direct) await disconnectMailbox();
              else if (!(await connectMailbox(field.current?.value ?? "")))
                setError(
                  "Connection failed. Check the configured Zoho mailbox and SMTP access."
                );
            } catch {
              setError(
                "Could not update the connection. Refresh and try again."
              );
            } finally {
              if (field.current) field.current.value = "";
              setBusy(false);
            }
          }}
        >
          {busy ? "Updating…" : direct ? "Disconnect" : "Connect Zoho"}
        </button>
      </div>
      <small>
        Browser session for up to one hour. Connecting sends no email.
      </small>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
type Entry = {
  job: Job;
  draft: Draft;
  to?: string;
  note?: string;
  selected?: boolean;
  locked?: boolean;
};
export function ApplyAll({
  jobs,
  saved,
  direct,
  save,
  done,
}: {
  jobs: Job[];
  saved: Record<string, Draft>;
  direct: boolean;
  save: (d: Draft, url: string) => void;
  done: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [items, set] = useState<Entry[]>(() =>
    jobs.map((job) => ({
      job,
      draft: saved[job.url] ?? {
        subject: "Application for " + job.title + " — Amex Technology",
        body: "",
      },
    }))
  );
  const [progress, show] = useState("");
  const [message, tell] = useState("");
  const running = useRef(false);
  const [prepared, ready] = useState(false);
  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
    return () => node?.close();
  }, []);
  function patch(item: Entry, changes: Partial<Entry>) {
    set((old) =>
      old.map((row) =>
        row.job.url === item.job.url ? { ...row, ...changes } : row
      )
    );
    if (changes.draft) save(changes.draft, item.job.url);
  }
  async function prepare() {
    if (running.current) return;
    running.current = true;
    const seen = new Set<string>();
    try {
      for (const [i, item] of items.entries()) {
        show("Preparing " + (i + 1) + " of " + items.length + "…");
        const { job, draft } = item;
        const reason = manualReason(job.brief);
        if (reason) {
          patch(item, { note: reason });
          continue;
        }
        try {
          const target = await applicationDetails(job.url);
          if (target?.kind !== "email") {
            patch(item, {
              note:
                target?.kind === "form"
                  ? "Use the employer form."
                  : "Check the listing for instructions.",
            });
            continue;
          }
          if (seen.has(target.to.toLowerCase())) {
            patch(item, {
              note: "Same recipient as another job. Review separately.",
            });
            continue;
          }
          seen.add(target.to.toLowerCase());
          const body = draft.body.trim()
            ? draft.body
            : await writeEmail(job.title + "\n" + job.brief, "company", true);
          if (!body) {
            patch(item, {
              note: "Draft unavailable. Open this job individually.",
            });
            continue;
          }
          const next = { ...draft, body };
          if (!draft.body.trim() && draft.answers?.trim())
            next.body = body.replace(
              "\n\nAbhi Patel · Amex Technology",
              "\n\n" + draft.answers.trim() + "\n\nAbhi Patel · Amex Technology"
            );
          patch(item, {
            to: target.to,
            draft: next,
            selected: !applicationChecks(job.brief).length,
          });
        } catch {
          patch(item, {
            note: "Could not prepare this job. Review separately.",
          });
        }
      }
      ready(true);
    } finally {
      show("");
      running.current = false;
    }
  }
  const chosen = items.filter((i) => i.selected && i.to && !i.locked);
  async function send() {
    if (running.current || !direct || !chosen.length) return;
    if (
      !window.confirm(
        "Send " +
          chosen.length +
          " reviewed applications from " +
          mailbox +
          " to the selected recipients?"
      )
    )
      return;
    running.current = true;
    let count = 0;
    try {
      for (const item of chosen) {
        show("Sending " + (count + 1) + " of " + chosen.length + "…");
        let result = "Check sent mail";
        try {
          result = await sendApplication(
            item.job.url,
            item.to!,
            item.draft.subject,
            item.draft.body
          );
        } catch {}
        const sent = result === "Sent";
        patch(item, {
          note: result,
          selected: false,
          locked: true,
          ...(sent ? { draft: { ...item.draft, applied: true } } : {}),
        });
        if (!sent) {
          tell(
            count +
              " sent. Batch stopped. " +
              result +
              ". Remaining applications were not sent."
          );
          return;
        }
        count++;
      }
      tell(count + " applications sent.");
    } finally {
      show("");
      running.current = false;
    }
  }
  return (
    <dialog
      ref={dialog}
      aria-label="Apply all"
      className="w-[min(94vw,850px)] max-h-[90dvh] bg-white rounded-2xl p-5 space-y-4 backdrop:bg-black/50"
      onCancel={(e) => {
        e.preventDefault();
        if (!running.current) done();
      }}
    >
      <div className="line">
        <h2>Apply all · {items.length}</h2>
        <button disabled={!!progress} onClick={done}>
          Close ×
        </button>
      </div>
      <p>
        Open jobs and saved drafts. Review each email before sending. Jobs with
        special requests start unchecked.
      </p>
      <Connection direct={direct} />
      {items.map((item) => (
        <article key={item.job.url} className="border rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-3">
            {item.to && !item.locked && (
              <input
                type="checkbox"
                aria-label={"Include " + item.job.title}
                checked={!!item.selected}
                disabled={!!progress}
                onChange={(e) => patch(item, { selected: e.target.checked })}
              />
            )}
            <details className="min-w-0 flex-1">
              <summary className="cursor-pointer font-semibold">
                {item.job.title} · View requirements
              </summary>
              <p className="whitespace-pre-wrap break-words mt-3 text-sm">
                {item.job.brief}
              </p>
            </details>
          </div>
          {item.note && <strong>{item.note}</strong>}
          {item.to && <p className="text-sm break-all">To {item.to}</p>}
          {item.to && !item.locked && (
            <>
              {applicationChecks(item.job.brief).map((c) => (
                <p key={c} className="text-sm text-amber-900">
                  {c}
                </p>
              ))}
              <input
                className="w-full"
                aria-label="Subject"
                maxLength={180}
                value={item.draft.subject}
                disabled={!!progress}
                onChange={(e) =>
                  patch(item, {
                    draft: { ...item.draft, subject: e.target.value },
                  })
                }
              />
              <textarea
                className="w-full"
                aria-label="Application"
                rows={7}
                maxLength={5000}
                disabled={!!progress}
                value={item.draft.body}
                onChange={(e) =>
                  patch(item, {
                    draft: { ...item.draft, body: e.target.value },
                  })
                }
              />
            </>
          )}
        </article>
      ))}
      <div className="sticky bottom-0 bg-white border-t py-3 flex flex-wrap items-center gap-3">
        <span role="status">
          {progress ||
            message ||
            (prepared
              ? "From " + mailbox
              : "Existing drafts are preserved. Preparing sends nothing.")}
        </span>
        {!prepared ? (
          <button className="action" disabled={!!progress} onClick={prepare}>
            Prepare all
          </button>
        ) : (
          <button
            className="action"
            disabled={
              !!progress ||
              !direct ||
              !chosen.length ||
              chosen.some(
                (i) =>
                  !i.draft.subject.trim() ||
                  i.draft.body.trim().length < 80 ||
                  i.draft.body.length > 5000
              )
            }
            onClick={send}
          >
            Send selected · {chosen.length}
          </button>
        )}
      </div>
    </dialog>
  );
}
