"use client";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

type Entry = { id: number; title: string; terms: string; send: () => Promise<boolean> };
export type Selection = {
  register: (entry: Entry) => () => void;
  eligible: boolean;
  checked: boolean;
  toggle: () => void;
  locked: boolean;
};

export function useBidQueue(scope: string) {
  const available = useRef(new Map<number, Entry>());
  const [entries, setEntries] = useState(new Map<number, Entry>());
  const lock = useRef(false);
  const stop = useRef(false);
  const [ids, select] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, report] = useState("");
  const register = useCallback((entry: Entry) => {
    available.current.set(entry.id, entry);
    setEntries(new Map(available.current));
    return () => {
      if (available.current.get(entry.id) === entry) {
        available.current.delete(entry.id);
        setEntries(new Map(available.current));
        select(old => old.includes(entry.id) ? old.filter(i => i !== entry.id) : old);
      }
    };
  }, []);
  useLayoutEffect(() => () => { stop.current = true; }, [scope]);
  const [previous, setPrevious] = useState(scope);
  if (previous !== scope) {
    setPrevious(scope);
    select([]);
    report("");
  }
  function row(id: number): Selection {
    return {
      register, eligible: entries.has(id), checked: ids.includes(id), locked: busy,
      toggle: () => {
        if (lock.current) return;
        report("");
        select(old => old.includes(id) ? old.filter(i => i !== id) : [...old, id]);
      }
    };
  }
  function toolbar(order: number[], approved: boolean) {
    const visible = [...new Set(order)];
    const selected = visible.filter(id => ids.includes(id));
    const blocked = !approved && selected.length > 1;
    async function apply() {
      if (blocked || lock.current || !selected.length || document.querySelector("[data-applying],dialog[open]")) return;
      lock.current = true;
      stop.current = false;
      setBusy(true);
      const jobs = selected.map(id => available.current.get(id));
      let count = 0;
      try {
        for (const job of jobs) {
          if (stop.current || !job || available.current.get(job.id) !== job) {
            report("Stopped. " + count + " confirmed. Check remaining selections.");
            return;
          }
          report("Applying " + (count + 1) + " of " + jobs.length + " · " + job.title);
          if (!(await job.send())) {
            report("Stopped at " + job.title + ". Check the project and My bids before retrying.");
            return;
          }
          count++;
          select(old => old.filter(id => id !== job.id));
        }
        report(count + (count === 1 ? " bid confirmed." : " bids confirmed."));
      } finally {
        lock.current = false;
        setBusy(false);
      }
    }
    return (
      <div className="selectionBar">
        <button type="button" className="outlineBtn" disabled={busy || !entries.size} onClick={() => {
          report("");
          select(visible.filter(id => available.current.has(id)));
        }}>Select all eligible</button>
        <button type="button" className="textLink" disabled={busy || !selected.length} onClick={() => select([])}>Clear</button>
        <strong className="tag">{selected.length} selected</strong>
        <button type="button" className="action" disabled={busy || blocked || !selected.length} onClick={apply}>
          {busy ? "Applying…" : "Apply All (" + selected.length + ")"}
        </button>
        {busy && approved && <button type="button" className="outlineBtn" onClick={() => { stop.current = true; }}>Stop after current</button>}
        <small className="w-full">{blocked
          ? "Apply All requires Freelancer approval for multiple bids. Select one project or use Apply directly on a row."
          : "Sends live bids for checked projects in list order. New bids use AI and the fastest visible delivery."}</small>
        {!busy && selected.length === 1 && <small className="w-full">Selected · {entries.get(selected[0])?.title} · {entries.get(selected[0])?.terms}</small>}
        {status && <span role="status">{status}</span>}
      </div>
    );
  }
  return {row, toolbar};
}
