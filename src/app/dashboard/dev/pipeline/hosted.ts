import "server-only";
import { leadsDb } from "@/lib/leads";
import { createHash, hkdfSync } from "node:crypto";
import { CompactEncrypt, compactDecrypt } from "jose";
import {
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
export const hosted = process.env.NODE_ENV === "production";
const owner = () =>
  createHash("sha256")
    .update(process.env.DEVELOPER_EMAIL?.trim().toLowerCase() || "")
    .digest("hex");
function secret(kind: string) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key || !process.env.DEVELOPER_EMAIL)
    throw Error("Private storage unavailable.");
  return new Uint8Array(
    hkdfSync("sha256", key, owner(), "amex-bids-v1/" + kind, 32)
  );
}
export async function seal(kind: string, value: unknown) {
  return new CompactEncrypt(new TextEncoder().encode(JSON.stringify(value)))
    .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
    .encrypt(secret(kind));
}
export async function open<T>(kind: string, encoded: string): Promise<T> {
  const { plaintext } = await compactDecrypt(encoded, secret(kind), {
    keyManagementAlgorithms: ["dir"],
    contentEncryptionAlgorithms: ["A256GCM"],
  });
  return JSON.parse(new TextDecoder().decode(plaintext));
}
type Files = Record<string, { text: string; mtime: number }>;
export class RevisionConflict extends Error {}
type Workspace = { dir: string; commit: () => Promise<void> };
export async function workspace<T>(
  run: (space: Workspace) => Promise<T>,
  scope: "bids" | "wordpress" | "upwork" | "manual" = "bids"
): Promise<T> {
  if (!hosted)
    return run({
      dir: path.resolve(process.cwd(), scope === "manual" ? "../.manual-review" : scope === "upwork" ? "../.upwork-review" : "../.bid-review"),
      commit: async () => {},
    });
  const db = leadsDb();
  if (!db) throw Error("Private storage unavailable.");
  const { data } = await db.storage.getBucket("internal");
  if (!data || data.public !== false)
    throw Error("Private storage unavailable.");
  const bucket = db.storage.from("internal"),
    folder =
      (scope === "manual" ? "manual-review/v1/" : scope === "upwork" ? "upwork-review/v1/" : scope === "wordpress" ? "wp-review/v1/" : "bid-review/v1/") + owner();
  const prefix = scope === "manual" ? "manual-revision/" : scope === "upwork" ? "upwork-revision/" : scope === "wordpress" ? "wp-revision/" : "revision/";
  const listing = await bucket.list(folder, {
    limit: 1,
    sortBy: { column: "name", order: "desc" },
  });
  if (listing.error || !listing.data)
    throw Error("Could not load bid history.");
  const current = listing.data[0]?.name;
  if (current && !/^\d{12}\.json$/.test(current))
    throw Error("Unexpected bid revision.");
  let version = current ? Number(current.slice(0, 12)) : 0;
  let files: Files = {};
  if (current) {
    const { data } = await bucket.download(folder + "/" + current);
    if (!data) throw Error("Refresh bid history.");
    files = await open<Files>(prefix + version, JSON.parse(await data.text()));
  }
  // Existing file-based validators run inside a fresh private request directory.
  const dir = mkdtempSync(path.join(tmpdir(), "amex-review-"));
  try {
    for (const [name, file] of Object.entries(files)) {
      if (!/^[a-zA-Z0-9][a-zA-Z0-9.-]*$/.test(name))
        throw Error("Invalid record.");
      const full = path.join(dir, name);
      writeFileSync(full, file.text, { mode: 0o600, flag: "wx" });
      utimesSync(full, file.mtime / 1000, file.mtime / 1000);
    }
    let reserved = false;
    async function commit(final = false) {
      const next: Files = {};
      for (const name of readdirSync(dir)) {
        const full = path.join(dir, name);
        const text = readFileSync(full, "utf8");
        next[name] =
          files[name]?.text === text
            ? files[name]
            : { text, mtime: statSync(full).mtimeMs };
      }
      if (
        Object.keys(files).length === Object.keys(next).length &&
        Object.keys(next).every((k) => files[k] === next[k])
      )
        return;
      const changed = [...new Set([...Object.keys(files), ...Object.keys(next)])]
        .filter((name) => files[name] !== next[name]);
      let candidate = next;
      for (let retry = 0; ; retry++) {
        const key = folder + "/" + String(version + 1).padStart(12, "0") + ".json";
        const result = await bucket.upload(
          key,
          JSON.stringify(await seal(prefix + (version + 1), candidate)),
          { contentType: "application/json", upsert: false, cacheControl: "0" }
        );
        if (!result.error) {
          files = candidate;
          version++;
          return;
        }
        const err = result.error as { statusCode?: string | number; status?: number; code?: string; error?: string };
        if (Number(err.statusCode ?? err.status) !== 409 && err.code !== "Duplicate" && err.error !== "Duplicate")
          throw Error("Could not save bid changes.");
        // A reservation must recheck limits, receipts and drafts on a fresh snapshot.
        // Only merge a completed bid's disjoint receipt changes. Never replay the send.
        if (!final || !reserved || scope !== "bids" || retry >= 4)
          throw new RevisionConflict();
        const { data } = await bucket.download(key);
        if (!data) throw Error("Could not read concurrent revision.");
        const latest = await open<Files>(prefix + (++version), JSON.parse(await data.text()));
        for (const name of changed) {
          if (latest[name]?.text !== files[name]?.text || latest[name]?.mtime !== files[name]?.mtime)
            throw new RevisionConflict();
          if (next[name]) latest[name] = next[name];
          else delete latest[name];
        }
        candidate = latest;
      }
    }
    const result = await run({ dir, commit: async () => {
      await commit();
      reserved = true;
    } });
    await commit(true);
    return result;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
