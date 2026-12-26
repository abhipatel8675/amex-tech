import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { Draft } from "./actions";

type Attempt = {
  account: number;
  id: number;
  confirmed: boolean;
  title?: string;
  time?: string;
};

function attempt(root: string, name: string): Attempt[] {
  const match = /^attempt-(\d+)-(\d+)$/.exec(name);
  if (!match) return [];
  const key = { account: Number(match[1]), id: Number(match[2]) };
  try {
    const row = JSON.parse(readFileSync(join(root, name), "utf8"));
    return [
      {
        ...key,
        confirmed: Number.isSafeInteger(row.id) && row.id > 0 && !row.pending,
        title: typeof row.title === "string" ? row.title : undefined,
        time:
          typeof row.time === "string" && Number.isFinite(Date.parse(row.time))
            ? row.time
            : undefined,
      },
    ];
  } catch {
    // Legacy "Unconfirmed" and unreadable receipts must still block retries.
    return [{ ...key, confirmed: false }];
  }
}

export function records(root: string, project?: number) {
  const names = existsSync(root) ? readdirSync(root) : [];
  const attempts = names.flatMap((n) =>
    project && !n.endsWith("-" + project) ? [] : attempt(root, n)
  );
  const entries = names.flatMap((name) => {
    const match = /^(?:bid-(\d+)-)?(\d+)\.json$/.exec(name);
    if (!match) return [];
    const id = Number(match[2]);
    if (project && id !== project) return [];
    const file = join(root, name);
    const draft: Draft = JSON.parse(readFileSync(file, "utf8"));
    const submitted = draft.stage === "Submitted";
    // Old numeric filenames predate account ownership. Never infer ownership
    // from a pending receipt for a submitted proposal, or vice versa.
    const candidates = attempts.filter(
      (a) =>
        a.id === id &&
        a.confirmed === submitted &&
        !names.includes("bid-" + a.account + "-" + id + ".json")
    );
    const account = match[1]
      ? Number(match[1])
      : draft.account ??
        (candidates.length === 1 ? candidates[0].account : undefined);
    const receipt = attempts.find((a) => a.account === account && a.id === id);
    return [
      {
        file,
        draft: {
          ...draft,
          account,
          submittedAt:
            submitted && receipt?.confirmed ? receipt.time : undefined,
        },
      },
    ];
  });
  const pending = attempts.flatMap((a) => {
    const d = entries.find(
      (e) => e.draft.id === a.id && e.draft.account === a.account
    )?.draft;
    if (a.confirmed && d?.stage === "Submitted") return [];
    return [
      {
        account: a.account,
        id: a.id,
        attemptedAt: a.time,
        title: a.title || d?.title || "Freelancer project " + a.id,
      },
    ];
  });
  return { entries, pending };
}

export function draftFile(root: string, id: number, account?: number) {
  if (account !== undefined && (!Number.isSafeInteger(account) || account <= 0))
    throw Error("Invalid Freelancer account.");
  const { entries, pending } = records(root, id);
  const own = entries.find((e) => e.draft.account === account);
  const legacy = entries.find((e) => e.draft.account === undefined);
  if (own) return own.file;
  // An ambiguous legacy row must not be overwritten during reconciliation.
  // Keep it as a submission guard for accounts without an existing receipt.
  if (legacy && !pending.some((a) => a.account === account)) return legacy.file;
  return join(
    root,
    account ? "bid-" + account + "-" + id + ".json" : id + ".json"
  );
}
