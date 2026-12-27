import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ProspectFeed from "@/components/dashboard/ProspectFeed";
import { currentUser } from "@/lib/access";
import { getProjects } from "@/lib/portfolio/data";
import { portfolioIndex } from "@/lib/prospects/proposal";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "LinkedIn leads",
  robots: { index: false, follow: false },
};

export default async function LinkedInLeadsPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (user.role !== "dev") redirect("/dashboard");

  return <ProspectFeed published={portfolioIndex(await getProjects())} isDev linkedinOnly />;
}
