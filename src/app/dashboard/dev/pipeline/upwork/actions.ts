"use server";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { hosted, workspace } from "../hosted";
import { randomUUID } from "node:crypto";
import {
  existsSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  renameSync,
} from "node:fs";
import path from "node:path";
import { validate, jobUrl, type Draft } from "./model";
async function access() {
  if ((!hosted && !localReview) || (await currentUser())?.role !== "dev")
    throw Error("Developer sign-in required.");
}
function read(dir: string): Draft[] {
  const file = path.join(dir, "drafts.json");
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : [];
}
export async function drafts() {
  await access();
  return workspace(async ({ dir }) => read(dir), "upwork");
}
export async function save(d: Draft) {
  await access();
  if (!validate(d)) throw Error("Invalid draft");
  return workspace(async ({ dir }) => {
    const rows = read(dir);
    if (d.id && rows.find((r) => r.id === d.id)?.version !== d.version)
      throw Error("Version conflict");
    if (!d.id && rows.length >= 100) throw Error("Full");
    const url = jobUrl(d.url);
    if (url && rows.some((r) => r.url === url && r.id !== d.id))
      return {
        error: "This job already has a draft. Open the saved version.",
      } as const;
    const item = {
      id: d.id || randomUUID(),
      version: d.version + 1,
      title: d.title.trim(),
      brief: d.brief,
      letter: d.letter,
      notes: d.notes,
      url,
    };
    const next = [item, ...rows.filter((r) => r.id !== item.id)];
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    const tmp = path.join(dir, randomUUID());
    writeFileSync(tmp, JSON.stringify(next), { flag: "wx", mode: 0o600 });
    renameSync(tmp, path.join(dir, "drafts.json"));
    return { rows: next } as const;
  }, "upwork");
}
