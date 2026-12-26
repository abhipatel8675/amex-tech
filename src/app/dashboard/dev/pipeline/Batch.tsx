"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Layers } from "lucide-react";
import { base } from "./Nav";
import { compose } from "./compose";
import type { Opportunity } from "./Board";
import { batchTerms, comparison, type Snapshot } from "./batchTerms";
import { Editor } from "./review/ReviewList";
import { ProjectLink, useFreelancerAccount } from "./Bid";
import { listDrafts, type Draft, storePreparedDraft } from "./review/actions";

type Item = {
  bidCount?: number | null;
  id: number;
  title: string;
  brief: string;
  url: string;
  budget: string;
  snapshot: Snapshot | null;
};
export default function Batch({
  rows,
  onSent,
  existing,
  account,
}: {
  account?: number;
  onSent: (id: number) => void;
  rows: Opportunity[];
  existing: number[];
}) {
  const [queue, setQueue] = useState<Draft[] | null>(null),
    [feedback, notify] = useState(""),
    [position, move] = useState(0);
  const name = useFreelancerAccount(!!queue);
  async function review() {
    run(true);
    notify("");
    try {
      const { drafts, pending, owner } = await listDrafts();
      if (!owner) throw Error();
      const ids = items
        .filter((i) => results[i.id] === "Saved in Bids")
        .map((i) => i.id);
      const order = ids.length ? ids : rows.map((r) => r.projectId);
      const eligible = drafts
        .filter(
          (d) =>
            (!d.account || d.account === account) &&
            order.includes(d.id) &&
            !pending.some((x) => x.id === d.id && (!account || x.account === account)) &&
            ["Draft", "Reviewed"].includes(d.stage)
        )
        .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
        .slice(0, 30);
      if (!eligible.length) {
        notify(
          "Prepare drafts first or choose another filter. No unsent drafts match this view."
        );
        return;
      }
      setQueue(eligible);
      move(0);
      dialog.current?.scrollTo(0, 0);
    } catch {
      notify("Unable to load saved drafts. Try My bids.");
    } finally {
      run(false);
    }
  }
  const dialog = useRef<HTMLDialogElement>(null),
    stop = useRef(false);
  const created = useRef(new Set<number>());
  const [items, load] = useState<Item[]>([]),
    [selected, pick] = useState<number[]>([]),
    [busy, run] = useState(false),
    [results, report] = useState<Record<number, string>>({});
  useEffect(
    () => () => {
      stop.current = true;
    },
    []
  );
  function open() {
    const seen = new Set([...existing, ...created.current]);
    const available: Item[] = [];
    for (const r of rows) {
      if (
        !r.projectId ||
        !r.budget ||
        !r.heading ||
        !r.brief ||
        seen.has(r.projectId) ||
        !batchTerms(r.budget, null)
      )
        continue;
      seen.add(r.projectId);
      available.push({
        id: r.projectId,
        bidCount: r.bidCount,
        title: r.heading,
        brief: r.brief,
        url: r.url,
        budget: r.budget,
        snapshot: comparison(r.projectId),
      });
    }
    setQueue(null);
    notify("");
    load(available);
    pick([]);
    report({});
    dialog.current?.showModal();
  }
  async function prepare() {
    stop.current = false;
    run(true);
    try {
      for (const item of items.filter((i) => selected.includes(i.id))) {
        if (stop.current) break;
        const status = (text: string) =>
          report((prev) => ({ ...prev, [item.id]: text }));
        status("Writing…");
        try {
          const description = await compose(item.title + "\n" + item.brief);
          if (!description) {
            status("No draft · review manually");
            continue;
          }
          const saved = await storePreparedDraft({ ...item, description, account });
          if (saved) created.current.add(item.id);
          status(saved ? "Saved in Bids" : "Already tracked");
        } catch {
          status("Couldn’t save");
        }
      }
    } finally {
      run(false);
      pick([]);
    }
  }
  const remaining = items.filter((i) => !results[i.id]);
  return (
    <>
      <button type="button" className="action" onClick={open}>
        <Layers size={16} />
        Prepare batch
      </button>
      <dialog
        className="p-5 sm:p-7 w-[min(94vw,740px)] rounded-2xl max-h-[90dvh] text-stone-900 backdrop:bg-stone-950/50"
        ref={dialog}
        aria-label="Prepare batch"
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
      >
        <div className="flex justify-between items-center">
          <h2>{queue ? "Review & bid" : "Prepare proposals"}</h2>
          <button disabled={busy} onClick={() => dialog.current?.close()}>
            Close ×
          </button>
        </div>
        {queue ? (
          <div className="space-y-3 text-stone-900">
            <div className="line">
              <button className="textLink" onClick={() => setQueue(null)}>
                ← Prepare proposals
              </button>
              <span>
                {position < queue.length
                  ? position + 1 + " of " + queue.length
                  : "Review complete"}
              </span>
              <button
                className="outlineBtn"
                disabled={!position}
                onClick={() => move(position - 1)}
              >
                Previous
              </button>
              <button
                className="outlineBtn"
                disabled={position >= queue.length}
                onClick={() => move(position + 1)}
              >
                Skip for now
              </button>
            </div>
            {queue[position] ? (
              <>
                <p>
                  Check the terms, choose Reviewed and save. Confirm each live
                  bid separately to advance.
                </p>
                <Editor
                  key={queue[position].id}
                  draft={queue[position]}
                  owner
                  name={name}
                  expanded
                  onSaved={(updated) =>
                    setQueue(
                      queue.map((d) => (d.id === updated.id ? updated : d))
                    )
                  }
                  onSubmitted={() => {
                    onSent(queue[position].id);
                    setQueue(
                      queue.map((d, i) =>
                        i === position ? { ...d, stage: "Submitted" } : d
                      )
                    );
                    move(position + 1);
                    dialog.current?.scrollTo(0, 0);
                  }}
                />
              </>
            ) : (
              <Link className="action" href={base + "/review"}>
                View my bids →
              </Link>
            )}
          </div>
        ) : (
          <>
            <p className="text-sm my-3">
              Select up to 30 new fixed-price or hourly projects. Amex Proposal
              writes one draft at a time. No bids are sent.
            </p>
            <small>
              Each draft uses the listed minimum. Check bids on a project first
              to use its fastest visible delivery from the last 15 minutes.
              Otherwise the deadline stays blank.
            </small>
            <div className="line">
              <div className="flex gap-3">
                {[20, 30].map((n) => (
                  <button
                    className="outlineBtn"
                    disabled={busy || !remaining.length}
                    key={n}
                    onClick={() => pick(remaining.slice(0, n).map((i) => i.id))}
                  >
                    First {n}
                  </button>
                ))}
                <button
                  className="textLink"
                  disabled={busy}
                  onClick={() => pick([])}
                >
                  Clear
                </button>
              </div>
              <b>{selected.length} selected</b>
            </div>
            <div className="max-h-[38dvh] overflow-y-auto border-y border-stone-200 divide-y divide-stone-100">
              {!items.length && (
                <p className="py-4">
                  No new fixed-price or hourly projects in this view. Existing
                  drafts are in Bids.
                </p>
              )}
              {items.map((item) => {
                const terms = batchTerms(item.budget, item.snapshot)!;
                const checked = selected.includes(item.id);
                return (
                  <div key={item.id}>
                    <label className="flex gap-3 items-center py-3 cursor-pointer">
                      <input
                        type="checkbox"
                        style={{ width: 18, height: 18, flexShrink: 0 }}
                        checked={checked}
                        disabled={
                          busy ||
                          !!results[item.id] ||
                          (!checked && selected.length >= 30)
                        }
                        onChange={() =>
                          pick(
                            checked
                              ? selected.filter((x) => x !== item.id)
                              : [...selected, item.id]
                          )
                        }
                      />
                      <span>
                        {item.title}{" "}
                        {item.bidCount != null && (
                          <strong className="text-[#76551a] text-xs">
                            {" "}
                            · {item.bidCount} bids
                          </strong>
                        )}
                        <small>
                          {terms.amount} {terms.currency}
                          {item.budget.includes("/ hour")
                            ? " / hour"
                            : ""} ·{" "}
                          {terms.period
                            ? terms.period +
                              (terms.period === 1 ? " day" : " days") +
                              " suggested"
                            : "Set delivery in review"}
                        </small>
                      </span>
                      {results[item.id] && (
                        <b className="text-[#76551a] text-sm">
                          {results[item.id]}
                        </b>
                      )}
                    </label>
                    <ProjectLink id={item.id} />
                  </div>
                );
              })}
            </div>
            <div className="line" aria-live="polite">
              <span>
                {
                  Object.values(results).filter((s) => s === "Saved in Bids")
                    .length
                }{" "}
                saved
              </span>
              {busy ? (
                <button
                  className="outlineBtn"
                  onClick={() => {
                    stop.current = true;
                  }}
                >
                  Stop after current draft
                </button>
              ) : (
                <>
                  <button className="action" type="button" onClick={review}>
                    Review &amp; bid →
                  </button>
                  <Link className="textLink" href={base + "/review"}>
                    My bids →
                  </Link>
                  <button
                    className="action"
                    disabled={!selected.length}
                    onClick={prepare}
                  >
                    Prepare drafts
                  </button>
                </>
              )}
            </div>
            <p role="status">{feedback}</p>
          </>
        )}
      </dialog>
    </>
  );
}
