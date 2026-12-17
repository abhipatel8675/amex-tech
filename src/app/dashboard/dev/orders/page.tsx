export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { currentUser } from "@/lib/access";
import { leadsDb } from "@/lib/leads";
import { redirect } from "next/navigation";
import DevDashboard from "@/components/dashboard/DevDashboard";

export const metadata: Metadata = {
  title: "Orders",
  robots: { index: false, follow: false },
};

export default async function DevDashboardPage() {

  const user = await currentUser();
  if (!user) redirect("/login");

  if (user.role !== "dev") redirect("/dashboard/client");

  const supabase = leadsDb();
  if (!supabase) return <p role="alert">Order storage is unavailable.</p>;
  const { data: orders, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return <main role="alert" className="mx-auto max-w-5xl p-6">Orders could not be loaded ({error.code}). {error.code === "PGRST205" ? "The orders table is missing from the database API." : "Check the order database configuration."}</main>;
  return <DevDashboard orders={(orders || []).map(({ id, client_email, service, package_name, price, status, project_details, deliverable_url, created_at }) => ({ id: String(id), client_email, service, package_name, price: Number(price), status, project_details, deliverable_url, created_at }))} />;
}
