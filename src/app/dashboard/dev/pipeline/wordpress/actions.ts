"use server";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { destination, validJob, mailbox } from "./listing";
import { wordpressJobs } from "@/lib/prospects/sources";
import nodemailer from "nodemailer";
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { cookies, headers } from "next/headers";
import { randomUUID } from "node:crypto";
const cookie = "amex_wp_mail";
const scope = "/dashboard/dev/pipeline/wordpress";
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
  const session = id && sessions.get(id);
  if (session && session.owner === owner && session.expires > Date.now())
    return session.pass;
}
export async function connectMailbox(pass: string) {
  const owner = await access();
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
  const id = randomUUID();
  sessions.set(id, { owner, pass: pass.trim(), expires: Date.now() + 3600000 });
  setTimeout(() => sessions.delete(id), 3600000).unref();
  jar.set(cookie, id, {
    httpOnly: true,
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
    sameSite: "strict",
    path: scope,
    maxAge: 0,
  });
}
const root = path.resolve(process.cwd(), "../.wordpress-applications");
function file(url: string) {
  if (!validJob(url)) throw Error("Invalid listing");
  return path.join(root, url.split("/")[4] + ".json");
}
async function access() {
  if (
    !/^(localhost|127[.]0[.]0[.]1)(:[0-9]+)?$/.test(
      (await headers()).get("host") ?? ""
    )
  )
    throw Error("Local access only");
  const user = localReview ? await currentUser() : null;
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
  const jobs = (await wordpressJobs(true))
    .filter((j) => validJob(j.url))
    .map((j) => {
      const f = file(j.url);
      let status = "";
      if (existsSync(f)) {
        status = "Check sent mail";
        try {
          if (JSON.parse(readFileSync(f, "utf8")).sent) status = "Sent";
        } catch {}
      }
      return {
        title: j.title || "WordPress project",
        url: j.url,
        brief: j.body || "",
        date: j.posted_at?.slice(0, 10),
        status,
      };
    });
  return { jobs, email, direct };
}
export async function sendApplication(
  url: string,
  to: string,
  subject: string,
  body: string
) {
  const from = mailbox,
    pass = await credentials(await access());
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
  const transport = transportFor(pass);
  try {
    await transport.verify();
  } catch {
    return "Mailbox unavailable. No application sent.";
  }
  mkdirSync(root, { recursive: true, mode: 0o700 });
  const f = file(url),
    record = { from, to, subject, body, url, time: new Date().toISOString() };
  try {
    writeFileSync(f, JSON.stringify(record), { flag: "wx", mode: 0o600 });
  } catch {
    return "Check sent mail";
  }
  try {
    const info = await transport.sendMail({
      from: { name: "Abhi Patel", address: from },
      to: { name: "", address: to },
      subject,
      text: body,
      disableUrlAccess: true,
      disableFileAccess: true,
    });
    if (
      info.accepted.some((a) => String(a).toLowerCase() === to.toLowerCase())
    ) {
      writeFileSync(f, JSON.stringify({ ...record, sent: true }), {
        mode: 0o600,
      });
      return "Sent";
    }
  } catch {}
  return "Check sent mail";
}
