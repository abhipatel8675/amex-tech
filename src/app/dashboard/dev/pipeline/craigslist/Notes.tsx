"use client";
import { useState } from "react";
import { writeEmail } from "../email-feed/writer";
import { type Sender, signed, names } from "../email-feed/sender";
export default function Notes() {
  const [sender, as] = useState<Sender>("person"),
    [notes, set] = useState(""),
    [drafts, save] = useState({ person: "", company: "" }),
    [busy, work] = useState(false),
    [message, say] = useState("");
  const body = drafts[sender];
  async function generate() {
    if (body && !confirm("Replace this draft?")) return;
    work(true);
    say("");
    try {
      const text = await writeEmail(notes, sender);
      if (!text) throw Error();
      save({ ...drafts, [sender]: signed(text, sender) });
    } catch {
      say("Could not draft. Edit your notes and try again.");
    } finally {
      work(false);
    }
  }
  return (
    <fieldset disabled={busy} className="my-6 space-y-3">
      <h2>Email Writer</h2>
      <p>
        Use your own project notes only. Leave out listing text and contact
        information. Hosted drafting uses OpenAI through Vercel.
      </p>
      <textarea
        className="w-full"
        aria-label="Your own notes"
        rows={4}
        placeholder="Describe your proposed approach"
        value={notes}
        onChange={(e) => set(e.target.value)}
      />
      <div className="flex gap-3 flex-wrap">
        {(["person", "company"] as const).map((s) => (
          <button
            key={s}
            className={sender === s ? "action" : "outlineBtn"}
            aria-pressed={s === sender}
            onClick={() => {
              as(s);
              say("");
            }}
          >
            {names[s]}
          </button>
        ))}
        <button
          className="outlineBtn"
          disabled={!notes.trim()}
          onClick={generate}
        >
          {busy ? "Writing…" : "Draft email"}
        </button>
      </div>
      <textarea
        className="w-full"
        aria-label="Editable email"
        rows={10}
        value={body}
        onChange={(e) => save({ ...drafts, [sender]: e.target.value })}
      />
      <button
        className="action"
        disabled={!body.trim()}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(body);
            say("Copied");
          } catch {
            say("Select and copy the text manually.");
          }
        }}
      >
        Copy email
      </button>
      <p role="status">{message}</p>
    </fieldset>
  );
}
