"use server";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { batchTerms, type Snapshot } from "../batchTerms";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  renameSync,
  readdirSync,
} from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
export type Draft = {
  submittedAt?: string;
  id: number;
  title: string;
  url?: string;
  brief: string;
  budget: string;
  amount: number;
  period: number;
  description: string;
  note: string;
  stage: string;
  version: number;
};
import { hosted, workspace } from "../hosted";
async function access() {
  const user = hosted || localReview ? await currentUser() : null;
  if (
    !user?.email ||
    !(
      user.role === "dev" ||
      (!hosted &&
        user.email.toLowerCase() ===
          process.env.AMEX_BID_REVIEWER_EMAIL?.trim().toLowerCase())
    )
  )
    throw Error("Review access required.");
  return user.role === "dev";
}
export async function listDrafts() {
  const owner = await access();
  return workspace(async ({ dir: root }) => {
    const drafts: Draft[] = readdirSync(root)
      .filter((n) => /^\d+\.json$/.test(n))
      .map((n) => JSON.parse(readFileSync(path.join(root, n), "utf8")));
    const pending = readdirSync(root).flatMap((n) => {
      const match = /^attempt-\d+-(\d+)$/.exec(n);
      if (!match) return [];
      const id = Number(match[1]),
        draft = drafts.find((d) => d.id === id);
      if (draft?.stage === "Submitted") {
        try {
          const receipt = JSON.parse(readFileSync(path.join(root, n), "utf8"));
          if (
            Number.isSafeInteger(receipt.id) &&
            receipt.id > 0 &&
            !receipt.pending &&
            typeof receipt.time === "string" &&
            Number.isFinite(Date.parse(receipt.time))
          )
            draft.submittedAt = receipt.time;
        } catch {
          /* No reliable submission date on older records. */
        }
        return [];
      }
      let title = draft?.title;
      let attemptedAt: string | undefined;
      try {
        const attempt = JSON.parse(readFileSync(path.join(root, n), "utf8"));
        title ||= attempt.title;
        if (
          typeof attempt.time === "string" &&
          Number.isFinite(Date.parse(attempt.time))
        )
          attemptedAt = attempt.time;
      } catch {
        /* legacy receipt */
      }
      return [{ id, attemptedAt, title: title || "Freelancer project " + id }];
    });
    return { owner, drafts, pending, asOf: Date.now() };
  });
}
export async function saveDraft(d: Draft) {
  await access();
  if (
    !Number.isSafeInteger(d.id) ||
    !Number.isFinite(d.amount) ||
    d.amount <= 0 ||
    !Number.isInteger(d.period) ||
    d.period < 1 ||
    d.period > 365 ||
    typeof d.description !== "string" ||
    d.description.trim().length < 100 ||
    d.description.length > 1500 ||
    typeof d.note !== "string" ||
    d.note.length > 1000 ||
    !["Draft", "Needs changes", "Reviewed", "Skip"].includes(d.stage)
  )
    throw Error("Check the fields.");
  return workspace(async ({ dir: root }) => {
    const file = path.join(root, d.id + ".json");
    const current: Draft = JSON.parse(readFileSync(file, "utf8"));
    if (current.version !== d.version || current.stage === "Submitted")
      throw Error("Refresh before editing.");
    const next = {
      ...current,
      amount: d.amount,
      period: d.period,
      description: d.description.trim(),
      note: d.note,
      stage: d.stage,
      version: current.version + 1,
    };
    const temp = file + "." + randomUUID();
    writeFileSync(temp, JSON.stringify(next), { mode: 0o600, flag: "wx" });
    renameSync(temp, file);
    return next;
  });
}

export async function storePreparedDraft(item: {
  id: number;
  title: string;
  brief: string;
  url: string;
  budget: string;
  description: string;
  snapshot: Snapshot | null;
}) {
  if (!(await access())) throw Error("Owner only");
  const terms = batchTerms(item.budget, item.snapshot);
  if (
    !terms ||
    !Number.isSafeInteger(item.id) ||
    item.id <= 0 ||
    !/^https:\/\/www\.freelancer\.com\/projects\/[a-z0-9_-]+\/[a-z0-9_-]+\/?$/i.test(
      item.url
    ) ||
    !item.title.trim() ||
    item.title.length > 250 ||
    item.brief.length > 5000 ||
    item.description.trim().length < 100 ||
    item.description.length > 1500
  )
    throw Error("Invalid draft");
  return workspace(async ({ dir: root }) => {
    mkdirSync(root, { recursive: true, mode: 0o700 });
    const file = path.join(root, item.id + ".json");
    if (
      existsSync(file) ||
      readdirSync(root).some(
        (n) => n.startsWith("attempt-") && n.endsWith("-" + item.id)
      )
    )
      return false;
    const draft: Draft = {
      id: item.id,
      title: item.title,
      url: item.url,
      brief: item.brief,
      budget: item.budget,
      amount: terms.amount,
      period: terms.period,
      description: item.description,
      stage: "Draft",
      version: 1,
      note: terms.period
        ? "Fastest visible estimate. Confirm this deadline against the scope."
        : "No recent delivery comparison. Choose a realistic deadline before review.",
    };
    writeFileSync(file, JSON.stringify(draft), { mode: 0o600, flag: "wx" });
    return true;
  });
}
