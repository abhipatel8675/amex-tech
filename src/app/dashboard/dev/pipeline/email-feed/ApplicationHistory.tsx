"use client";
import { useState } from "react";
import { sendFollowUp, saveFollowUp, type ApplicationReceipt } from "../wordpress/actions";
import type { Feed } from "./selection";
import { names } from "./sender";
import css from "./feed.module.css";

export default function ApplicationHistory({ item, feed, direct, onSave }: {
  direct: boolean;
  item: ApplicationReceipt;
  feed: Feed;
  onSave: (item: ApplicationReceipt) => void;
}) {
  const [due, setDue] = useState(item.due);
  const [stage, setStage] = useState(item.stage);
  const [note, report] = useState("");
  const [busy, setBusy] = useState(false);
  const [editing, edit] = useState(false);
  const [sending, setSending] = useState(false);
  const [blocked, block] = useState(false);
  const [message, write] = useState(
    "Hi,\n\nI wanted to follow up on my application. Are you still considering candidates? I’d be happy to answer questions or share a relevant example of my work.\n\nBest,\n" +
    (item.sender === "company" ? "Abhi Patel · Amex Technology" : names.person)
  );
  const eligible = item.sent && item.stage === "Waiting" && stage === "Waiting" && !item.followUp && !blocked;
  async function send() {
    if (!eligible || !direct || busy || !message.trim()) return;
    setBusy(true);
    setSending(true);
    report("");
    try {
      const result = await sendFollowUp(feed, item.url, message);
      if ("error" in result) return report(result.error);
      const {followUp} = result;
      if (followUp.sent) {
        setStage("Followed up");
        setDue("");
        onSave({...item, followUp, stage: "Followed up", due: ""});
      } else onSave({...item, followUp});
      edit(false);
    } catch {
      block(true);
      report("Could not confirm delivery. Refresh Sent and check Zoho before retrying.");
    } finally {
      setSending(false);
      setBusy(false);
    }
  }
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Los_Angeles" });
  return (
    <article className={css.card}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong>{item.subject}</strong>
        <a className="textLink" href={item.url} target="_blank" rel="noreferrer">Original post ↗</a>
      </div>
      <p>{item.to} · {names[item.sender]}</p>
      <p className="sub">
        {item.sent ? "Sent" : "Unconfirmed"} · {new Date(item.time).toLocaleString("en-US", {
          dateStyle: "medium", timeStyle: "short", timeZone: "America/Los_Angeles"
        })} PT
      </p>
      <details>
        <summary>{item.sent ? "View sent email" : "View attempted email"}</summary>
        <p className="whitespace-pre-wrap">{item.body}</p>
      </details>
      {!item.sent ? <p>Check Zoho Sent before following up. Resending is blocked.</p> :
        <form className={css.tracking} onSubmit={async event => {
          event.preventDefault();
          if (busy) return;
          setBusy(true);
          report("");
          try {
            await saveFollowUp(feed, item.url, due, stage);
            onSave({...item, due, stage});
            report("Saved");
          } catch { report("Could not save. Refresh and try again."); }
          finally { setBusy(false); }
        }}>
          <label>Status
            <select disabled={busy} value={stage} onChange={e => { setStage(e.target.value); report(""); }}>
              {["Waiting", "Followed up", "Replied", "Closed"].map(s => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Reminder date
            <input type="date" disabled={busy} value={due} onChange={e => { setDue(e.target.value); report(""); }}/>
          </label>
          <button className="outlineBtn" disabled={busy || blocked}>{busy && !sending ? "Saving…" : "Save reminder"}</button>
          {eligible && <button type="button" className="action" disabled={busy}
            aria-expanded={editing} onClick={() => {edit(!editing); report("");}}>
            {editing ? "Cancel" : "Follow Up"}
          </button>}
          {item.due && item.due <= today && item.stage !== "Closed" && <strong className="tag">Follow-up due</strong>}
        </form>}
      {eligible && editing && (
        <div className={css.followEditor}>
          <strong>To {item.to} · From {names[item.sender]}</strong>
          <p>Re: {item.subject}</p>
          <label>Follow-up email
            <textarea rows={7} value={message} maxLength={5000} disabled={busy}
              onChange={e => write(e.target.value)} />
          </label>
          <button type="button" className="action" disabled={!direct || busy || !message.trim()} onClick={send}>
            {sending ? "Sending…" : "Send Follow-Up"}
          </button>
          {!direct && <small>Connect Zoho at the top of this page to send.</small>}
        </div>
      )}
      {item.followUp && (
        <details>
          <summary>{item.followUp.sent ? "Follow-up sent" : "Follow-up unconfirmed · Check Zoho Sent"} · {
            new Date(item.followUp.time).toLocaleString("en-US", {timeZone: "America/Los_Angeles"})
          } PT</summary>
          <p className="whitespace-pre-wrap">{item.followUp.body}</p>
        </details>
      )}
      <p role="status">{note}</p>
    </article>
  );
}
