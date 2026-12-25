"use client";
import { useState } from "react";
import { compose } from "../compose";
import { save } from "./actions";
import { cover, jobUrl, validate, type Draft } from "./model";
const empty: Draft = {
  id: "",
  version: 0,
  title: "",
  url: "",
  brief: "",
  letter: "",
  notes: "",
};
export default function Editor({ initial }: { initial: Draft[] }) {
  const [rows, list] = useState(initial);
  const [d, set] = useState(empty);
  const [busy, wait] = useState(false);
  const [message, say] = useState("");
  const [dirty, mark] = useState(false);
  function edit(key: keyof Draft, value: string) {
    mark(true);
    say("");
    set({ ...d, [key]: value });
  }
  function select(row: Draft) {
    if (dirty && !confirm("Discard unsaved changes?")) return;
    set(row);
    say("");
    mark(false);
  }
  async function run(action: "generate" | "save" | "copy") {
    if (busy) return;
    if (
      action === "generate" &&
      d.letter.trim() &&
      !confirm("Replace the current cover letter?")
    )
      return;
    wait(true);
    say("");
    try {
      if (action === "generate") {
        const text = cover(
          await compose([d.title, d.brief].filter(Boolean).join("\n"), "upwork")
        );
        if (text) edit("letter", text);
        else
          say(
            "No draft generated. Check the listing instructions and AI connection."
          );
      } else if (action === "save") {
        const result = await save(d);
        if (result.rows) {
          list(result.rows);
          set(result.rows[0]);
          mark(false);
          say("Saved privately. Nothing submitted.");
        } else say(result.error);
      } else {
        await navigator.clipboard.writeText(d.letter);
        say("Cover letter copied.");
      }
    } catch {
      say(
        action === "save"
          ? "Save failed. Keep a copy of your edits and reload for the latest version."
          : action === "copy"
          ? "Select and copy the letter manually."
          : "Generation unavailable. Your draft is unchanged."
      );
    } finally {
      wait(false);
    }
  }
  return (
    <fieldset
      disabled={busy}
      className="grid min-w-0 gap-5 lg:grid-cols-[16rem_1fr]"
    >
      <aside className="panel min-w-0 self-start">
        <button className="outlineBtn" onClick={() => select(empty)}>
          + New draft
        </button>
        <h2>Saved drafts ({rows.length})</h2>
        {!rows.length && (
          <p className="sub">Your saved proposals will appear here.</p>
        )}
        {rows.map((row) => (
          <button
            key={row.id}
            className="block w-full break-words border-t py-2 text-left"
            aria-pressed={d.id === row.id}
            onClick={() => select(row)}
          >
            {row.id === d.id ? "✓ " : ""}
            {row.title}
          </button>
        ))}
      </aside>
      <section className="panel min-w-0">
        <label>
          Job title
          <input
            maxLength={160}
            value={d.title}
            onChange={(e) => edit("title", e.target.value)}
          />
        </label>
        <label>
          Job link (optional)
          <input
            type="url"
            maxLength={1000}
            value={d.url}
            onChange={(e) => edit("url", e.target.value.trim())}
          />
        </label>
        {d.url && !jobUrl(d.url) && (
          <p role="alert">Enter a direct HTTPS job link from Upwork.</p>
        )}
        <label>
          Job brief · {d.brief.length}/3000
          <textarea
            rows={6}
            maxLength={3000}
            placeholder="Paste the public job description without private details."
            value={d.brief}
            onChange={(e) => edit("brief", e.target.value)}
          />
        </label>
        <p className="sub">
          Generate uses the Amex agency skill. Hosted AI sends the brief and
          writing instructions through Vercel to OpenAI. Leave out confidential
          material.
        </p>
        <button
          className="outlineBtn"
          disabled={!d.brief.trim()}
          onClick={() => run("generate")}
        >
          Generate cover letter
        </button>
        <label>
          Cover letter
          <textarea
            rows={10}
            maxLength={5000}
            value={d.letter}
            onChange={(e) => edit("letter", e.target.value)}
          />
        </label>
        {Array.from(
          new Set(d.letter.match(/^https:\/\/[^\s<>]+$/gm) ?? [])
        ).map((url) => (
          <a
            className="textLink block break-all"
            key={url}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {url.startsWith("https://amextechnology.com/portfolio/")
              ? "Case study"
              : "Portfolio"}{" "}
            · {url} ↗
          </a>
        ))}
        <label>
          Private notes
          <textarea
            rows={3}
            maxLength={2000}
            placeholder="Bid, Connects, screening questions and deadlines"
            value={d.notes}
            onChange={(e) => edit("notes", e.target.value)}
          />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button
            className="action"
            disabled={!validate(d) || !dirty}
            onClick={() => run("save")}
          >
            Save draft
          </button>
          <button
            className="outlineBtn"
            disabled={!d.letter.trim()}
            onClick={() => run("copy")}
          >
            Copy letter
          </button>
        </div>
        <p role="status">
          {busy ? "Working…" : message || (dirty ? "Unsaved changes" : "")}
        </p>
      </section>
    </fieldset>
  );
}
