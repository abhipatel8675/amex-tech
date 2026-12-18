import { portfolioIndex } from "@/lib/prospects/proposal";
export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/access";
import { getProjects } from "@/lib/portfolio/data";
import ProspectFeed from "@/components/dashboard/ProspectFeed";

export const metadata: Metadata = { title: "Buyer requests", robots: { index: false, follow: false } };

export default async function DevProspectingPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (user.role !== "dev") redirect("/dashboard");
  const published = portfolioIndex(await getProjects());
  return <ProspectFeed published={published} isDev />;
}
