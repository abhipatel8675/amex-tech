"use client";
import { useState } from "react";
import { compose } from "../compose";
import { type emailBoard, sendPost } from "../wordpress/actions";
import { mailbox, applicationChecks } from "../wordpress/listing";
import type { Feed } from "./selection";
type Job = Awaited<ReturnType<typeof emailBoard>>["jobs"][number];
export default function Composer({
  job,
  feed,
  direct,
}: {
  job: Job;
  feed: Feed;
  direct: boolean;
}) {
  const [subject, title] = useState(
    "Application · " + job.title.replace(/[\r\n]+/g, " ")
  );
  const [body, write] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, lock] = useState(job.status);
  const [message, say] = useState("");
  const blocked = status || job.status;
  async function generate() {
    if (busy || (body.trim() && !confirm("Replace your current draft?")))
      return;
    setBusy(true);
    say("Preparing draft…");
    try {
      const letter = await compose(
        job.brief.replaceAll(job.to, "[application address]"),
        "agency"
      );
      if (letter) {
        write(letter);
        say("Draft ready. Review the details and required qualifications.");
      } else
        say(
          "No draft generated. Check the posting requirements and AI connection."
        );
    } catch {
      say("Draft unavailable. You can still write an email.");
    } finally {
      setBusy(false);
    }
  }
  async function send() {
    if (
      !direct ||
      busy ||
      blocked ||
      !confirm(
        "Send one email from " +
          mailbox +
          " to " +
          job.to +
          " now?\n\n" +
          subject +
          "\n\n" +
          body
      )
    )
      return;
    setBusy(true);
    say("Checking the listing and sending…");
    try {
      const result = await sendPost(
        feed,
        job.url,
        job.version,
        job.to,
        subject,
        body
      );
      if (result === "Sent" || result === "Check sent mail") {
        lock(result);
        say("");
      } else say(result);
    } catch {
      lock("Check sent mail");
      say("");
    } finally {
      setBusy(false);
    }
  }
  return (
    <article className="panel break-words">
      <div className="flex flex-wrap justify-between gap-2">
        <span className="sub">{job.date}</span>
        <a href={job.url} className="textLink" target="_blank" rel="noreferrer">
          Original post ↗
        </a>
      </div>
      <h2>{job.title}</h2>
      <p className="sub">To · {job.to}</p>
      <details>
        <summary className="cursor-pointer font-semibold">
          Read post and review email
        </summary>
        <p className="my-4 whitespace-pre-wrap">{job.brief}</p>
        {applicationChecks(job.brief).map((x) => (
          <p className="my-2 font-semibold" key={x}>
            {x}
          </p>
        ))}
        {!blocked && (
          <fieldset className="min-w-0 space-y-3" disabled={busy}>
            <label>
              Subject
              <input
                value={subject}
                maxLength={180}
                onChange={(e) => title(e.target.value)}
              />
            </label>
            <label>
              Message · {body.length}/5000
              <textarea
                rows={10}
                maxLength={5000}
                value={body}
                placeholder="Write at least 80 characters or generate a draft."
                onChange={(e) => write(e.target.value)}
              />
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <button className="outlineBtn" onClick={generate}>
                Draft with AI
              </button>
              <button
                className="action"
                onClick={send}
                disabled={!direct || !subject.trim() || body.trim().length < 80}
              >
                Review and send
              </button>
            </div>
            <p className="sub">
              Hosted drafting uses OpenAI through Vercel. Review your message
              before confirming.{" "}
              {direct ? "From " + mailbox : "Connect Zoho above to send."}
            </p>
          </fieldset>
        )}
      </details>
      <p role="status">
        {blocked === "Sent"
          ? "Sent via Zoho"
          : blocked
          ? "Delivery unconfirmed. Check Zoho Sent before any retry."
          : message}
      </p>
    </article>
  );
}
