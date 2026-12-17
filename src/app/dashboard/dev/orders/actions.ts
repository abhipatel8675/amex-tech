"use server";

import { currentUser } from "@/lib/access";
import { leadsDb } from "@/lib/leads";
import { revalidatePath } from "next/cache";

export async function updateOrder(id: string, status: string, url: string) {
  if ((await currentUser())?.role !== "dev") throw new Error("Unauthorized");
  const db = leadsDb();
  if (!db || typeof id !== "string" || !id || typeof url !== "string" || url.length > 2048 ||
      (url && (!URL.canParse(url) || new URL(url).protocol !== "https:")) ||
      !["pending", "in_progress", "completed", "cancelled"].includes(status)) throw new Error("Invalid order.");
  const { error } = await db.from("orders").update({ status, deliverable_url: url || null }).eq("id", id).select("id").single();
  if (error) throw new Error("Order update failed.");
  revalidatePath("/dashboard/dev/orders");
  revalidatePath("/dashboard/dev");
}
