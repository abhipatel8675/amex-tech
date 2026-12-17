"use server";

import { keepDraft } from "@/lib/privateDrafts";
import { revalidatePath } from "next/cache";
import { currentUser } from "@/lib/access";
import { addToQueue, draftOneLead } from "@/lib/outreachWorker";

async function requireDev() {
  const user = await currentUser();
  if (!user || user.role !== "dev") throw new Error("Unauthorized");
}

type Result = { ok: true; message: string } | { ok: false; message: string };
const fail = (e: unknown): Result => ({ ok: false, message: e instanceof Error ? e.message : String(e) });

export async function aiDraftLead(id: string): Promise<Result> {
  await requireDev();
  try {
    const r = await draftOneLead(id);
    if (r.skip) return { ok: false, message: `No email written: ${r.skip}.` };
    revalidatePath("/dashboard/dev/cold-leads");
    revalidatePath("/dashboard/dev/queue");
    return { ok: true, message: `Added to the Queue as a draft: "${r.subject}".` };
  } catch (e) {
    return fail(e);
  }
}

export async function writeToQueue(input: { id: string; subject: string; body: string }): Promise<Result> {
  await requireDev();
  try {
    if (!input.subject.trim() || /[\r\n]/.test(input.subject) || !input.body.trim()) return { ok: false, message: "Enter a one-line subject and a message." };
    await addToQueue({ id: input.id, subject: input.subject, body: input.body, approved: false });
    revalidatePath("/dashboard/dev/cold-leads");
    revalidatePath("/dashboard/dev/queue");
    return { ok: true, message: "Added to the Queue as a draft." };
  } catch (e) {
    return fail(e);
  }
}

export async function saveWorkingCopy(input: { id: string; subject: string; body: string }): Promise<Result> {
  await requireDev();
  try {
    await keepDraft(input.id, input.subject, input.body);
    revalidatePath("/dashboard/dev/queue");
    return { ok: true, message: "Private copy saved. Nothing queued for delivery." };
  } catch {
    return { ok: false, message: "Could not save a private copy. Copy your text before leaving." };
  }
}
