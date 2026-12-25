"use server";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { execFile } from "node:child_process";
import path from "node:path";
let running = false;
export async function compose(
  brief: string,
  mode: "agency" | "individual" = "agency"
) {
  if (
    !localReview ||
    process.platform !== "darwin" ||
    typeof brief !== "string" ||
    !brief.trim() ||
    running ||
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
          ...(mode === "individual" ? ["--individual"] : []),
        ],
        { timeout: 45000, maxBuffer: 16384 },
        (error, output) => {
          const text = output.trim();
          resolve(
            !error && text.length >= 100 && text.length <= 1500 ? text : ""
          );
        }
      );
      task.stdin?.on("error", () => resolve(""));
      task.stdin?.end(brief.slice(0, mode === "individual" ? 14000 : 3000));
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
        { timeout: 42000, maxBuffer: 16384 },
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
      task.stdin?.end(brief.slice(0, 3000));
    });
  } finally {
    running = false;
  }
}
