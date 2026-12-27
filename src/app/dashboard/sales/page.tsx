import { portfolioIndex } from "@/lib/prospects/proposal";
export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/access";
import { getProjects } from "@/lib/portfolio/data";
import ProspectFeed from "@/components/dashboard/ProspectFeed";

export const metadata: Metadata = { title: "Buyer requests", robots: { index: false, follow: false } };

export default async function SalesFeedPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (user.role === "client") redirect("/dashboard/client");
  if (user.role === "dev") redirect("/dashboard/dev/linkedin");
  const published = portfolioIndex(await getProjects());
  return <ProspectFeed published={published} isDev={false} />;
}
