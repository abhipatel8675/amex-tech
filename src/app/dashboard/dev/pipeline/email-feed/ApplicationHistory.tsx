"use client";
import { useState } from "react";
import { saveFollowUp, type ApplicationReceipt } from "../wordpress/actions";
import type { Feed } from "./selection";
import { names } from "./sender";
import css from "./feed.module.css";

export default function ApplicationHistory({ item, feed, onSave }: {
  item: ApplicationReceipt;
  feed: Feed;
  onSave: (item: ApplicationReceipt) => void;
}) {
  const [due, setDue] = useState(item.due);
  const [stage, setStage] = useState(item.stage);
  const [note, report] = useState("");
  const [busy, setBusy] = useState(false);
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
        <form className={css.bar} onSubmit={async event => {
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
          <label>Follow up
            <input type="date" disabled={busy} value={due} onChange={e => { setDue(e.target.value); report(""); }}/>
          </label>
          <button className="outlineBtn" disabled={busy}>{busy ? "Saving…" : "Save follow-up"}</button>
          {item.due && item.due <= today && item.stage !== "Closed" && <strong className="tag">Follow-up due</strong>}
          <span role="status">{note}</span>
        </form>}
    </article>
  );
}
