"use server";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { batchTerms, type Snapshot } from "../batchTerms";
import {
  existsSync,
  mkdirSync,
  writeFileSync,
  renameSync,
  readdirSync,
} from "node:fs";
import { draftFile, records } from "./records";
import { randomUUID } from "node:crypto";
export type Draft = {
  account?: number;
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
    const { entries, pending } = records(root);
    const drafts = entries.map((e) => e.draft);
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
    const entry = records(root, d.id).entries.find(
      (e) => e.draft.account === d.account
    );
    if (!entry)
      throw Error("Account or draft changed. Refresh before editing.");
    const { file, draft: current } = entry;
    if (current.version !== d.version || current.stage === "Submitted")
      throw Error("Refresh before editing.");
    const next = {
      ...current,
      account: d.account,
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
  account?: number;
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
    // Disconnected batches cannot claim a project already assigned to any account.
    if (item.account === undefined && records(root, item.id).entries.length)
      return false;
    const file = draftFile(root, item.id, item.account);
    if (
      existsSync(file) ||
      readdirSync(root).some((n) =>
        item.account
          ? n === "attempt-" + item.account + "-" + item.id
          : n.startsWith("attempt-") && n.endsWith("-" + item.id)
      )
    )
      return false;
    const draft: Draft = {
      id: item.id,
      account: item.account,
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
