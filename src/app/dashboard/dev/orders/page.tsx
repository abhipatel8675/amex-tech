export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { currentUser } from "@/lib/access";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import DevDashboard from "@/components/dashboard/DevDashboard";

export const metadata: Metadata = {
  title: "Orders",
  robots: { index: false, follow: false },
};

export default async function DevDashboardPage() {
  const supabase = await createClient();
  const user = await currentUser();
  if (!user) redirect("/login");

  if (user.role !== "dev") redirect("/dashboard/client");

  const { data: orders, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return <main role="alert" className="mx-auto max-w-5xl p-6">Orders could not be loaded. Refresh to retry.</main>;
  return <DevDashboard orders={orders || []} />;
}
