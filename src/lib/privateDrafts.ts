import "server-only";
import { leadsDb } from "./leads";
import { loadOutreachSnapshot } from "./outreach";

type Draft = { business: string; subject: string; body: string; created: string };
const folder = "outreach/private-drafts";

async function storage() {
  const db = leadsDb();
  if (!db) throw new Error("Storage unavailable.");
  const { data } = await db.storage.getBucket("internal");
  if (!data || data.public !== false) throw new Error("Private storage unavailable.");
  return { db, bucket: db.storage.from("internal") };
}

// Private working copies never enter the sender queue. Preserve each revision.
export async function keepDraft(id: string, subject: string, body: string) {
  const { db, bucket } = await storage();
  const snapshot = await loadOutreachSnapshot(db);
  const lead = snapshot?.contacts.find(c => c.id === id && c.status === "new");
  if (!lead || !subject.trim() || /[\r\n]/.test(subject) || subject.length > 200 || !body.trim() || body.length > 5000)
    throw new Error("Invalid draft.");
  const draft: Draft = { business: lead.business, subject, body, created: new Date().toISOString() };
  const { error } = await bucket.upload(folder + "/" + crypto.randomUUID() + ".json", JSON.stringify(draft), { contentType: "application/json", upsert: false });
  if (error) throw new Error("Save failed.");
}

export async function recentDrafts() {
  try {
    const { bucket } = await storage();
    const { data, error } = await bucket.list(folder, { limit: 10, sortBy: { column: "created_at", order: "desc" } });
    if (error) return null;
    return await Promise.all(data.map(async file => {
      const { data } = await bucket.download(folder + "/" + file.name);
      if (!data) throw new Error("Read failed.");
      return JSON.parse(await data.text()) as Draft;
    }));
  } catch {
    return null;
  }
}
