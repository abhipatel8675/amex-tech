"use server";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { freelancerFeed } from "@/lib/prospects/freelancerCache";
export async function refreshProjects() {
  if (!localReview || (await currentUser())?.role !== "dev")
    throw Error("Developer sign-in required.");
  const result = await freelancerFeed(true);
  return { failed: result.failed, total: result.total };
}
