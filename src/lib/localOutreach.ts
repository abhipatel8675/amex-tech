import "server-only";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { OutreachSnapshot } from "./outreach";

export type Review = OutreachSnapshot & {
  picks: {
    id: string;
    business: string;
    category: string;
    city: string;
    website: string;
  }[];
  hold: string;
  approvals: number;
};
export const localReview =
  process.env.NODE_ENV === "development" &&
  process.env.AMEX_LOCAL_REVIEW === "1";
export async function readReview(): Promise<Review | null> {
  if (!localReview || process.env.NODE_ENV==="production") return null;
  try {
    const { stdout } = await promisify(execFile)(
      process.execPath,
      ["../review.mjs"],
      {
        timeout: 35000,
        maxBuffer: 16000000,
        encoding: "utf8",
      }
    );
    return JSON.parse(stdout);
  } catch {
    console.warn(
      "Local outreach report unavailable. Check GitHub CLI access and review.mjs."
    );
    return null;
  }
}
