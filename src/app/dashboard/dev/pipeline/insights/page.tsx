import { notFound } from "next/navigation";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { freelancerFeed } from "@/lib/prospects/freelancerCache";
import { qualify } from "../qualify";
import Insights from "./Insights";
import "./insights.css";
export const dynamic = "force-dynamic";
export default async function Page() {
  if (
    (!localReview && process.env.NODE_ENV !== "production") ||
    (await currentUser())?.role !== "dev"
  )
    notFound();
  const feed = await freelancerFeed().catch(() => null);
  const projects =
    feed?.items
      .filter((p) =>
        qualify(
          [p.title, p.budget, p.brief].join(" ").replace(/\s+/g, " ").trim(),
          "Freelancer projects",
          "jobboard",
          p.title
        )
      )
      .map(({ id, title, url, posted }) => ({ id, title, url, posted })) ?? [];
  return <Insights projects={projects} partial={!feed || !!feed.failed} />;
}
