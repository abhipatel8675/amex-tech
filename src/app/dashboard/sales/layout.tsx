import DevShell from "@/components/dashboard/DevShell";
import { currentUser } from "@/lib/access";
import { redirect } from "next/navigation";

export default async function SalesLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (user.role === "client") redirect("/dashboard/client");
  return <DevShell variant={user.role}>{children}</DevShell>;
}
