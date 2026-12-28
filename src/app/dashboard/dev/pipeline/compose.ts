"use server";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { execFile } from "node:child_process";
import path from "node:path";
import { freelancerIntro } from "./freelancerIntro";
import { loadSkill, liveMatches } from "./skillCore";
import { hostedDraft } from "./hostedDraft";
let running = false;
export async function compose(
  brief: string,
  mode:
    | "agency"
    | "upwork"
    | "individual"
    | "person-email"
    | "company-email" = "agency"
) {
  const email = mode === "person-email" || mode === "company-email";
  if (process.env.NODE_ENV === "production") {
    if (
      typeof brief !== "string" ||
      !brief.trim() ||
      (await currentUser())?.role !== "dev"
    )
      return "";
    if (
      !email &&
      mode !== "agency" &&
      mode !== "upwork" &&
      mode !== "individual"
    )
      return "";
    return hostedDraft(
      brief,
      mode === "individual" || mode === "person-email",
      email,
      mode === "upwork"
    );
  }
  if (
    !localReview ||
    process.platform !== "darwin" ||
    typeof brief !== "string" ||
    !brief.trim() ||
    (await currentUser())?.role !== "dev" ||
    running
  )
    return "";
  running = true;
  try {
    return await new Promise<string>((resolve) => {
      const task = execFile(
        "/usr/bin/python3",
        [
          "-IB",
          path.resolve(process.cwd(), "scripts/amex_proposal.py"),
          ...(mode === "individual"
            ? ["--individual"]
            : email || mode === "upwork"
            ? ["--" + mode]
            : []),
        ],
        { timeout: 45000, maxBuffer: 65536 },
        (error, output) => {
          const text = output.trim();
          resolve(
            !error && text.length >= 100 && text.length <= 1500 ? text : ""
          );
        }
      );
      task.stdin?.on("error", () => resolve(""));
      task.stdin?.end(brief.slice(0, mode === "individual" ? 14000 : 5400));
    });
  } finally {
    running = false;
  }
}

type Matches = {
  ranked: boolean;
  items: { name: string; url: string; stack: string }[];
};
export async function portfolioMatch(brief: string): Promise<Matches | null> {
  if (process.env.NODE_ENV === "production") {
    if (
      typeof brief !== "string" ||
      !brief.trim() ||
      (await currentUser())?.role !== "dev"
    )
      return null;
    const skill = loadSkill();
    if (!skill) return null;
    const items = await liveMatches(brief.slice(0, 5400), skill);
    return {
      ranked: false,
      items: items.map(({ name, stack, url }) => ({
        name:
          name +
          (url.startsWith("https://amextechnology.com/portfolio/")
            ? " (case study)"
            : ""),
        stack,
        url,
      })),
    };
  }
  if (
    !localReview ||
    process.platform !== "darwin" ||
    typeof brief !== "string" ||
    !brief.trim() ||
    (await currentUser())?.role !== "dev" ||
    running
  )
    return null;
  running = true;
  try {
    return await new Promise<Matches | null>((resolve) => {
      const task = execFile(
        "/usr/bin/python3",
        [
          "-IB",
          path.resolve(process.cwd(), "scripts/amex_proposal.py"),
          "--match",
        ],
        { timeout: 42000, maxBuffer: 65536 },
        (err, out) => {
          if (err) return resolve(null);
          try {
            resolve(JSON.parse(out));
          } catch {
            resolve(null);
          }
        }
      );
      task.stdin?.on("error", () => resolve(null));
      task.stdin?.end(brief.slice(0, 5400));
    });
  } finally {
    running = false;
  }
}

// Keep the introduction specific to Freelancer across all draft entry points.
export async function composeFreelancer(brief: string) {
  if (typeof brief !== "string" || !brief.trim())
    return { text: "", reason: "This project has no brief." };
  if (process.env.NODE_ENV !== "production") {
    const body = await compose(brief);
    const text = freelancerIntro(body);
    return { text, reason: body && !text ? "Proposal exceeds 1,500 characters with the introduction." : "Local drafting is unavailable." };
  }
  if ((await currentUser())?.role !== "dev")
    return { text: "", reason: "Sign in to Amex again." };
  let reason = "The hosted proposal skill could not load.";
  try {
    const body = await hostedDraft(brief, false, false, false, (value) => { reason = value; });
    const text = freelancerIntro(body);
    return { text, reason: body && !text ? "Proposal exceeds 1,500 characters with the introduction." : reason };
  } catch {
    return { text: "", reason };
  }
}
