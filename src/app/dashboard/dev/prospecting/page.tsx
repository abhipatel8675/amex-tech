import { redirect } from "next/navigation";
import { currentUser } from "@/lib/access";

export const dynamic = "force-dynamic";

export default async function DevProspectingPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (user.role !== "dev") redirect("/dashboard");
  redirect("/dashboard/dev/linkedin");
}
