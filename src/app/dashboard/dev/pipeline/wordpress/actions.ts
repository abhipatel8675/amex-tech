"use server";
import { companyFit, freshPost } from "@/lib/prospects/companyFit.mjs";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { destination, validJob, mailbox } from "./listing";
import { wordpressJobs } from "@/lib/prospects/sources";
import nodemailer from "nodemailer";
import {
  readdirSync,
  renameSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  existsSync,
} from "node:fs";
import path from "node:path";
import { cookies, headers } from "next/headers";
import { names, type Sender } from "../email-feed/sender";
import { listings } from "../email-feed/source";
import type { Feed } from "../email-feed/selection";
import { createHash, randomUUID } from "node:crypto";
import { hosted, workspace, seal, open } from "../hosted";
const cookie = hosted
  ? "__Secure-amex-applications-mail"
  : "amex_applications_mail";
const scope = "/dashboard/dev/pipeline";
type Session = { owner: string; pass: string; expires: number };
const memory = globalThis as typeof globalThis & {
  wpSessions?: Map<string, Session>;
};
const sessions = (memory.wpSessions ??= new Map<string, Session>());
function transportFor(pass: string) {
  return nodemailer.createTransport({
    host: "smtppro.zoho.in",
    port: 465,
    secure: true,
    auth: { user: mailbox, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 20000,
  });
}
async function credentials(owner: string) {
  const id = (await cookies()).get(cookie)?.value;
  if (hosted && id) {
    const session = await open<{ owner: string; expires: number }>(
      "wp-mail",
      id
    ).catch(() => null);
    if (session?.owner === owner && session.expires > Date.now())
      return process.env.BUYER_ZOHO_APP_PASSWORD;
    return;
  }
  const session = id && sessions.get(id);
  if (session && session.owner === owner && session.expires > Date.now())
    return session.pass;
}
export async function connectMailbox(pass: string) {
  const owner = await access();
  if (hosted) pass = process.env.BUYER_ZOHO_APP_PASSWORD || "";
  if (typeof pass !== "string" || !pass.trim() || pass.length > 256)
    return false;
  try {
    await transportFor(pass.trim()).verify();
  } catch {
    return false;
  }
  const jar = await cookies();
  const old = jar.get(cookie)?.value;
  if (old) sessions.delete(old);
  const id = hosted
    ? await seal("wp-mail", { owner, expires: Date.now() + 3600000 })
    : randomUUID();
  if (!hosted)
    sessions.set(id, {
      owner,
      pass: pass.trim(),
      expires: Date.now() + 3600000,
    });
  if (!hosted) setTimeout(() => sessions.delete(id), 3600000).unref();
  jar.set(cookie, id, {
    httpOnly: true,
    secure: hosted,
    sameSite: "strict",
    path: scope,
    maxAge: 3600,
  });
  return true;
}
export async function disconnectMailbox() {
  await access();
  const jar = await cookies();
  sessions.delete(jar.get(cookie)?.value ?? "");
  jar.set(cookie, "", {
    httpOnly: true,
    secure: hosted,
    sameSite: "strict",
    path: scope,
    maxAge: 0,
  });
}
const root = path.resolve(process.cwd(), "../.wordpress-applications");
function file(url: string, dir: string) {
  if (!validJob(url)) throw Error("Invalid listing");
  return path.join(dir, (hosted ? "wp-" : "") + url.split("/")[4] + ".json");
}
async function access() {
  const host = (await headers()).get("host") ?? "";
  if (
    hosted
      ? !["amextechnology.com", "www.amextechnology.com"].includes(host)
      : !/^(localhost|127[.]0[.]0[.]1)(:[0-9]+)?$/.test(host)
  )
    throw Error("Invalid host");
  const user = localReview || hosted ? await currentUser() : null;
  if (user?.role !== "dev" || !user.email) throw Error("Sign in to Amex.");
  return user.email;
}
async function lookup(url: string) {
  if (!validJob(url)) throw Error("Invalid listing.");
  const r = await fetch(url, {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
  if (!r.ok) throw Error("Listing unavailable");
  return destination(await r.text());
}
export async function applicationDetails(url: string) {
  await access();
  return lookup(url);
}
export async function jobBoard() {
  const email = await access();
  const direct = !!(await credentials(email));
  const listings = await wordpressJobs(true);
  const list = async (dir: string) =>
    listings
      .filter((j) => validJob(j.url))
      .map((j) => {
        const f = file(j.url, dir);
        let status = "";
        if (existsSync(f)) {
          status = "Check sent mail";
          try {
            if (JSON.parse(readFileSync(f, "utf8")).sent) status = "Sent";
          } catch {}
        }
        return {
          companyEligible: freshPost(j.posted_at) && companyFit([j.title,j.body].join("\n")),
          title: j.title || "WordPress project",
          url: j.url,
          brief: j.body || "",
          date: j.posted_at?.slice(0, 10),
          status,
        };
      });
  const jobs = hosted
    ? await workspace(({ dir }) => list(dir), "wordpress")
    : await list(root);
  return { jobs, email, direct };
}
export async function sendApplication(
  url: string,
  to: string,
  subject: string,
  body: string
) {
  const pass = await credentials(await access());
  if (!pass) return "Reconnect Zoho before sending.";
  if (
    !validJob(url) ||
    typeof subject !== "string" ||
    !subject.trim() ||
    subject.length > 180 ||
    /[\r\n]/.test(subject) ||
    typeof body !== "string" ||
    body.trim().length < 80 ||
    body.length > 5000
  )
    return "Check the subject and application.";
  const target = await lookup(url);
  if (
    target?.kind !== "email" ||
    target.to !== to ||
    !(await wordpressJobs(true)).some((j) => j.url === url)
  )
    return "Listing changed. Check the original before applying.";
  return deliverEmail(pass, url, to, subject, body);
}
function postFile(url: string, dir: string) {
  return path.join(
    dir,
    "post-" + createHash("sha256").update(url).digest("hex") + ".json"
  );
}
function revision(brief: string) {
  return createHash("sha256").update(brief).digest("hex");
}
function matchesFeed(feed: Feed, url: string) {
  return feed === "hacker-news"
    ? /^https:\/\/news\.ycombinator\.com\/item\?id=\d+$/.test(url)
    : feed === "bluesky" && /^https:\/\/bsky\.app\/profile\/[\w.-]+\/post\/[\w-]+$/.test(url);
}
export type ApplicationReceipt = {
  url: string; to: string; subject: string; body: string; time: string;
  followUp?: { body: string; time: string; sent: boolean };
  sender: Sender; sent: boolean; due: string; stage: string;
};
function history(dir: string, feed: Feed) {
  const records: ApplicationReceipt[] = [];
  if (!existsSync(dir)) return records;
  for (const name of readdirSync(dir)) {
    if (!/^post-[a-f0-9]{64}\.json$/.test(name)) continue;
    const f = path.join(dir, name);
    try {
      const r = JSON.parse(readFileSync(f, "utf8"));
      if (!matchesFeed(feed, r.url) || postFile(r.url, dir) !== f) continue;
      records.push({
        url: r.url, to: r.to, subject: r.subject, body: r.body, time: r.time,
        followUp: r.followUp, sender: r.sender, sent: r.sent === true, due: r.due || "", stage: r.stage || "Waiting",
      });
    } catch { /* An unreadable reservation still blocks the matching post below. */ }
  }
  return records.sort((a,b) => b.time.localeCompare(a.time));
}
export async function saveFollowUp(feed: Feed, url: string, due: string, stage: string) {
  await access();
  if (!matchesFeed(feed, url) || !["Waiting", "Followed up", "Replied", "Closed"].includes(stage) ||
      typeof due !== "string" || (due && (!/^\d{4}-\d{2}-\d{2}$/.test(due) ||
      !Number.isFinite(Date.parse(due)) || new Date(due).toISOString().slice(0,10) !== due)))
    throw Error("Invalid follow-up.");
  const update = (dir: string) => {
    const f = postFile(url, dir);
    const r = JSON.parse(readFileSync(f, "utf8"));
    if (r.url !== url || r.sent !== true) throw Error("Verify the application first.");
    replaceReceipt(f, {...r, due, stage});
  };
  if (hosted) await workspace(async ({dir}) => update(dir), "wordpress");
  else update(root);
}
function replaceReceipt(f: string, record: object) {
  const temp = f + "." + randomUUID();
  writeFileSync(temp, JSON.stringify(record), {flag: "wx", mode: 0o600});
  renameSync(temp, f);
}

type FollowResult = { error: string } | { followUp: NonNullable<ApplicationReceipt["followUp"]> };
export async function sendFollowUp(feed: Feed, url: string, body: string): Promise<FollowResult> {
  const pass = await credentials(await access());
  if (!pass) return {error: "Connect Zoho before sending."};
  if (typeof url !== "string" || !matchesFeed(feed, url) ||
      typeof body !== "string" || !body.trim() || body.length > 5000)
    return {error: "Check the application and follow-up message."};

  const transport = transportFor(pass);
  try { await transport.verify(); }
  catch { return {error: "Zoho unavailable. No follow-up sent."}; }

  const deliver = async (dir: string, commit: () => Promise<void>): Promise<FollowResult> => {
    const file = postFile(url, dir);
    if (!existsSync(file)) return {error: "Application missing. Refresh Sent."};
    const original = JSON.parse(readFileSync(file, "utf8"));
    if (original.url !== url || original.sent !== true || original.from !== mailbox ||
        !["person","company"].includes(original.sender) ||
        !/^[^\s,;<>@]+@[^\s,;<>@]+$/.test(original.to) || /[\r\n]/.test(original.subject))
      return {error: "Original email could not be verified."};
    if (original.followUp) return {followUp: original.followUp};
    if (original.stage && original.stage !== "Waiting")
      return {error: "Only waiting applications can receive a follow-up."};

    const followUp = {body: body.trim(), time: new Date().toISOString(), sent: false};
    // Persist the reservation before SMTP. Never replay an uncertain delivery.
    replaceReceipt(file, {...original, followUp});
    await commit();
    try {
      const info = await transport.sendMail({
        from: {name: names[original.sender as Sender], address: mailbox},
        to: {name: "", address: original.to},
        subject: "Re: " + original.subject,
        ...(original.messageId ? {inReplyTo: original.messageId, references: original.messageId} : {}),
        text: followUp.body, disableUrlAccess: true, disableFileAccess: true,
      });
      if (info.accepted.some(a => String(a).toLowerCase() === original.to.toLowerCase())) {
        const current = JSON.parse(readFileSync(file, "utf8"));
        const sent = {...followUp, sent: true};
        replaceReceipt(file, {...current, followUp: sent,
          ...(!current.stage || current.stage === "Waiting" ? {stage: "Followed up", due: ""} : {})});
        return {followUp: sent};
      }
    } catch { /* Keep the reservation visible when delivery is uncertain. */ }
    return {followUp};
  };
  return hosted ? workspace(({dir, commit}) => deliver(dir, commit), "wordpress")
    : deliver(root, async () => {});
}

export async function emailBoard(feed: Feed) {
  const direct = !!(await credentials(await access()));
  const rows = await listings(feed).catch(() => null);
  const load = (dir: string) => {
    const records = history(dir, feed);
    const byUrl = new Map(records.map(r => [r.url, r]));
    const jobs = (rows ?? []).map(row => {
      const status = byUrl.get(row.url)?.sent ? "Sent" :
        existsSync(postFile(row.url, dir)) ? "Check sent mail" : "";
      return { ...row, status, version: revision(row.brief) };
    });
    return { jobs, records, direct, unavailable: !rows };
  };
  return hosted ? workspace(async ({dir}) => load(dir), "wordpress") : load(root);
}
export async function sendPost(
  feed: Feed,
  url: string,
  version: string,
  to: string,
  subject: string,
  body: string,
  sender: Sender
) {
  const pass = await credentials(await access());
  if (!pass) return "Reconnect Zoho before sending.";
  if (
    typeof subject !== "string" ||
    !subject.trim() ||
    subject.length > 180 ||
    /[\r\n]/.test(subject) ||
    typeof body !== "string" ||
    body.trim().length < 80 ||
    body.length > 5000
  )
    return "Check the subject and message.";
  if (sender !== "person" && sender !== "company") return "Choose a sender.";
  const row = (await listings(feed)).find((x) => x.url === url);
  if (!row || row.to !== to || version !== revision(row.brief))
    return "Listing changed. Refresh before applying.";
  return deliverEmail(pass, url, to, subject, body, sender);
}
async function deliverEmail(
  pass: string,
  url: string,
  to: string,
  subject: string,
  body: string,
  sender?: Sender
) {
  const from = mailbox;
  const transport = transportFor(pass);
  try {
    await transport.verify();
  } catch {
    return "Mailbox unavailable. No application sent.";
  }
  const deliver = async (dir: string, commit: () => Promise<void>) => {
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    const f = sender ? postFile(url, dir) : file(url, dir),
      record = {
        from,
        sender,
        to,
        subject,
        body,
        url,
        time: new Date().toISOString(),
      };
    try {
      writeFileSync(f, JSON.stringify(record), { flag: "wx", mode: 0o600 });
    } catch {
      return "Check sent mail";
    }
    try {
      await commit();
      const info = await transport.sendMail({
        from: { name: names[sender ?? "person"], address: from },
        to: { name: "", address: to },
        subject,
        text: body,
        disableUrlAccess: true,
        disableFileAccess: true,
      });
      if (
        info.accepted.some((a) => String(a).toLowerCase() === to.toLowerCase())
      ) {
        writeFileSync(f, JSON.stringify({ ...record, sent: true, messageId: info.messageId }), {
          mode: 0o600,
        });
        return "Sent";
      }
    } catch {}
    return "Check sent mail";
  };
  if (!hosted) return deliver(root, async () => {});
  try {
    return await workspace(
      ({ dir, commit }) => deliver(dir, commit),
      "wordpress"
    );
  } catch {
    return "Check sent mail";
  }
}

export async function mailCounts() {
  await access();
  const load = (dir: string) => {
    const totals = { sent: 0, pending: 0 };
    if (!existsSync(dir)) return totals;
    for (const f of readdirSync(dir)) {
      if (!f.endsWith(".json") || (hosted && !/^(wp-|post-)/.test(f))) continue;
      try {
        if (JSON.parse(readFileSync(path.join(dir, f), "utf8")).sent)
          totals.sent++;
        else totals.pending++;
      } catch {
        totals.pending++;
      }
    }
    return totals;
  };
  return hosted
    ? workspace(async ({ dir }) => load(dir), "wordpress")
    : load(root);
}
