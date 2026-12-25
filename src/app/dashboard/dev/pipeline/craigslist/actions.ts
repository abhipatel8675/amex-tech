"use server";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { hosted, workspace } from "../hosted";
export type Lead = {
  id: string;
  revision: string;
  label: string;
  city: string;
  category: string;
  stage: string;
  due: string;
  notes: string;
  person: string;
  company: string;
};
async function check() {
  if ((!hosted && !localReview) || (await currentUser())?.role !== "dev")
    throw Error("Developer only");
}
export async function readNotes() {
  await check();
  return workspace(async ({ dir }) => {
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    return readdirSync(dir)
      .filter((n) => n.endsWith(".json"))
      .map((n) => JSON.parse(readFileSync(path.join(dir, n), "utf8")) as Lead)
      .sort((a, b) => a.label.localeCompare(b.label));
  }, "manual");
}
export async function saveNote(input: Lead) {
  await check();
  const {
    id,
    revision,
    label,
    city,
    category,
    stage,
    due,
    notes,
    person,
    company,
  } = input;
  if (
    ![
      id,
      revision,
      label,
      city,
      category,
      stage,
      due,
      notes,
      person,
      company,
    ].every((v) => typeof v === "string" && v.length <= 5000) ||
    !label.trim() ||
    label.length > 120 ||
    (id && !/^[a-f0-9-]{36}$/.test(id))
  )
    throw Error("Check fields");
  return workspace(async ({ dir }) => {
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    const record = {
      id: id || randomUUID(),
      revision: randomUUID(),
      label,
      city,
      category,
      stage,
      due,
      notes,
      person,
      company,
    };
    const filename = path.join(dir, record.id + ".json");
    if (id && JSON.parse(readFileSync(filename, "utf8")).revision !== revision)
      throw Error("Stale edit");
    writeFileSync(filename, JSON.stringify(record), {
      mode: 0o600,
      flag: id ? "w" : "wx",
    });
    return record;
  }, "manual");
}
