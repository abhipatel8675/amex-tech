"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/access";
import { aiDraft, outreachQueue, setDelivery } from "@/lib/outreachWorker";

async function requireDev() {
  const user = await currentUser();
  if (!user || user.role !== "dev") throw new Error("Unauthorized");
}

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

async function change(formData: FormData | null, body: Record<string, unknown>) {
  await requireDev();
  const tab = formData ? str(formData.get("tab")) : "";
  let error = "";
  try {
    if (!body.remove && (!String(body.subject).trim() || !String(body.body).trim() || /[\r\n]/.test(String(body.subject)))) {
      throw new Error("Enter a one-line subject and a message.");
    }
    if (body.approved && !(await outreachQueue()).individual_review) {
      throw new Error("The sender needs an update before approvals are available.");
    }
    await outreachQueue(body);
    revalidatePath("/dashboard/dev/cold-leads");
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
  }
  revalidatePath("/dashboard/dev/queue");
  if (error) redirect(`/dashboard/dev/queue?${new URLSearchParams({ ...(tab ? { tab } : {}), error: `Not saved: ${error}. Try again.` })}`);
}

export async function saveEmail(formData: FormData) {
  await change(formData, { id: str(formData.get("id")), subject: str(formData.get("subject")), body: str(formData.get("body")), approved: formData.get("approved") === "on" });
}

export async function removeEmail(formData: FormData) {
  await change(formData, { id: str(formData.get("id")), remove: true });
}

export async function aiRewrite(input: { business: string; first_name: string; problem: string; subject: string; body: string; note: string }): Promise<{ ok: true; subject: string; body: string; warnings: string[] } | { ok: false; error: string }> {
  await requireDev();
  try {
    const d = (await aiDraft({ mode: "cold", lead: { business: input.business, first_name: input.first_name, problem: input.problem }, current: { subject: input.subject, body: input.body }, note: input.note })) as { subject: string; body: string; warnings?: string[] };
    return { ok: true, subject: d.subject, body: d.body, warnings: d.warnings ?? [] };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function approveSelected(items: {id:string; email:string; subject:string; body:string; kind?:string; thread?:string}[]) {
  await requireDev();
  if (!Array.isArray(items) || !items.length || items.length>10) return "Choose one to ten drafts.";
  try {
    if (!(await outreachQueue()).selected_review) return "Batch approval unavailable.";
    const state = await outreachQueue({reviewed_items:items});
    revalidatePath("/dashboard/dev/queue");
    return items.length+" approved. "+(state.enabled?"Scheduled sending is on.":"Sending remains paused.");
  } catch {return "Could not confirm approval. Review the refreshed recipients and waiting list before retrying."}
}

export async function changeSending(enabled:boolean){
  await requireDev();
  if(typeof enabled!=="boolean") throw new Error("Invalid setting");
  try {
    if(enabled){
      const state=await outreachQueue();
      if(!state.selected_review||!state.followup_review||!state.queue.some(q=>q.approved&&!q.sent&&!q.skipped))
        return "Review the waiting list before enabling delivery.";
    }
    const result=await setDelivery(enabled);
    revalidatePath("/dashboard/dev/queue");
    return result.enabled?"Scheduled sending enabled.":"Sending paused.";
  } catch {return "Could not confirm delivery settings. Check the sender connection and business address."}
}
