"use client";
import { useState } from "react";
import { writeEmail } from "../email-feed/writer";
import { type Sender, signed, names } from "../email-feed/sender";
import { type Lead, saveNote } from "./actions";
const blank: Lead = {
  id: "",
  revision: "",
  label: "",
  city: "Los Angeles",
  category: "Computer gigs",
  stage: "New",
  due: "",
  notes: "",
  person: "",
  company: "",
};
export default function Notes({ initial }: { initial: Lead[] | null }) {
  const [items, list] = useState(initial ?? []);
  const [entry, update] = useState(blank);
  const [sender, as] = useState<Sender>("person");
  const [busy, work] = useState(false),
    [message, say] = useState("");
  const notes = entry.notes,
    body = entry[sender];
  const change = (patch: Partial<Lead>) => {
    update({ ...entry, ...patch });
    say("");
  };
  function open(next: Lead) {
    if (
      JSON.stringify(entry) !==
        JSON.stringify(items.find((x) => x.id === entry.id) ?? blank) &&
      !confirm("Discard unsaved changes?")
    )
      return;
    update(next);
    say("");
  }
  async function persist() {
    work(true);
    try {
      const saved = await saveNote(entry);
      list([saved, ...items.filter((x) => x.id !== saved.id)]);
      update(saved);
      say("Saved privately in Amex.");
    } catch {
      say(
        "Could not save. Copy your changes and reload to check for edits on another device."
      );
    } finally {
      work(false);
    }
  }
  async function generate() {
    if (body && !confirm("Replace this draft?")) return;
    work(true);
    say("");
    try {
      const text = await writeEmail(notes, sender);
      if (!text) throw Error();
      change({ [sender]: signed(text, sender) });
    } catch {
      say("Could not draft. Edit your notes and try again.");
    } finally {
      work(false);
    }
  }
  return (
    <fieldset disabled={busy} className="my-6 space-y-3">
      {initial === null && (
        <p role="alert">
          Private records are unavailable. Refresh before saving.
        </p>
      )}
      <div className="flex items-center gap-3 flex-wrap">
        <h2>My leads ({items.length})</h2>
        <button className="outlineBtn" onClick={() => open(blank)}>
          New lead
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        {items.map((item) => (
          <button
            className="bg-white text-left p-4 rounded-xl border border-stone-200 break-words"
            key={item.id}
            onClick={() => open(item)}
          >
            <strong>{item.label}</strong>
            <br />
            {item.city} · {item.category} · {item.stage}{" "}
            {item.due && "· Follow up " + item.due}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-stone-200 bg-white p-5 grid gap-3 md:grid-cols-2">
        <label className="md:col-span-2">
          Lead name
          <input
            placeholder="Your own project label"
            maxLength={120}
            value={entry.label}
            onChange={(e) => change({ label: e.target.value })}
          />
        </label>
        {(
          [
            [
              "city",
              "Region",
              [
                "Los Angeles",
                "Orange County",
                "Inland Empire",
                "San Diego",
                "SF Bay Area",
                "Other",
              ],
            ],
            [
              "category",
              "Category",
              ["Computer gigs", "Web design", "Software", "Other"],
            ],
            [
              "stage",
              "Status",
              ["New", "Draft ready", "Contacted", "Replied", "Won", "Closed"],
            ],
          ] as const
        ).map(([key, label, options]) => (
          <label key={key}>
            {label}
            <select
              value={entry[key]}
              onChange={(e) => change({ [key]: e.target.value })}
            >
              {options.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        ))}
        <label>
          Follow up
          <input
            type="date"
            value={entry.due}
            onChange={(e) => change({ due: e.target.value })}
          />
        </label>
      </div>
      <h2>Email Writer</h2>
      <p>
        Use your own project notes only. Leave out listing text and contact
        information. Hosted drafting uses OpenAI through Vercel.
      </p>
      <textarea
        className="w-full"
        aria-label="Your own notes"
        maxLength={5000}
        rows={4}
        placeholder="Describe your proposed approach"
        value={notes}
        onChange={(e) => change({ notes: e.target.value })}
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
        maxLength={5000}
        rows={10}
        value={body}
        onChange={(e) => change({ [sender]: e.target.value })}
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
      <button
        className="outlineBtn ml-2"
        disabled={!initial || !entry.label.trim()}
        onClick={persist}
      >
        Save lead and drafts
      </button>
      <p role="status">{message}</p>
    </fieldset>
  );
}
