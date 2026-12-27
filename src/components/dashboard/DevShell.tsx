"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Compass, Send, Plug, LayoutDashboard, Users, Mail, Package, LogOut, Radar, BookOpen, Settings, Menu, X, ContactRound, ChartNoAxesCombined } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { createClient } from "@/lib/supabase/client";

const salesMenu = {
  title: "Sales",
  links: [
    { href: "/dashboard/sales", label: "Buyer requests", icon: Radar },
    { href: "/dashboard/sales/sources", label: "Lead sources", icon: ContactRound },
    { href: "/dashboard/sales/playbook", label: "Playbook", icon: BookOpen },
  ],
};

const GROUPS = {
  dev: [
    { title: "Workspace", links: [
      { href: "/dashboard/dev", label: "Overview", icon: LayoutDashboard },
      { href: "/dashboard/dev/leads", label: "Inquiries", icon: Users },
      { href: "/dashboard/dev/orders", label: "Orders", icon: Package },
    ] },
    {title:"Freelancer",links:[
    {href:"/dashboard/dev/pipeline",label:"Find projects",icon:Compass},
    {href:"/dashboard/dev/pipeline/insights",label:"Bid dashboard",icon:ChartNoAxesCombined},
    {href:"/dashboard/dev/pipeline/review",label:"My bids",icon:Send},
    {href:"/dashboard/dev/pipeline/connections",label:"Connections",icon:Plug}
     ]},{title:"WordPress",links:[{href:"/dashboard/dev/pipeline/wordpress",label:"WordPress Jobs",icon:Mail}]},
    {title:"Hacker News",links:[{href:"/dashboard/dev/pipeline/hacker-news",label:"Hacker News feed",icon:Mail}]},
    {title:"Bluesky",links:[{href:"/dashboard/dev/pipeline/bluesky",label:"Bluesky feed",icon:Mail}]},
    {title:"LinkedIn",links:[{href:"/dashboard/dev/linkedin",label:"LinkedIn leads",icon:ContactRound}]},
    {title:"Craigslist",links:[{href:"/dashboard/dev/pipeline/craigslist",label:"Search & drafts",icon:Compass}]},
    {...salesMenu,links:salesMenu.links.filter(link=>link.href!=="/dashboard/sales")},
    { title: "Email", links: [
      { href: "/dashboard/dev/cold-leads", label: "Cold leads", icon: ContactRound },
      { href: "/dashboard/dev/queue", label: "Review emails", icon: Mail },
      { href: "/dashboard/dev/outreach", label: "Outreach results", icon: ChartNoAxesCombined },
    ] },
    { title: "Settings", links: [
      { href: "/dashboard/dev/prospecting/settings", label: "Search settings", icon: Settings },
    ] },
  ],
  sales: [salesMenu],
};

export default function DevShell({ children, variant = "dev" }: { children: React.ReactNode; variant?: "dev" | "sales" }) {
  const groups = GROUPS[variant];
  const pathname = usePathname();
  const router = useRouter();
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();
  const selectedPath = pathname === "/dashboard/dev/prospecting" ? "/dashboard/sales"
    : pathname === "/dashboard/dev/sources" ? "/dashboard/sales/sources" : pathname;
  const current = groups.flatMap(group => group.links)
    .filter(link => selectedPath === link.href || selectedPath.startsWith(link.href + "/"))
    .sort((a, b) => b.href.length - a.href.length)[0];

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => { if (desktop.matches) close(); };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);
  useEffect(close, [pathname]);

  async function signOut() {
    close();
    await createClient().auth.signOut();
    router.push("/");
  }


  const menu = (
    <div className="flex h-full flex-col overflow-y-auto overscroll-contain bg-white text-slate-900">
      <div className="flex min-h-20 items-center justify-between gap-2 border-b border-slate-100 px-5">
        <Link href="/" onClick={close} aria-label="Amex Technology home"><Logo markSize={32} textClassName="text-base" /></Link>
        <button onClick={close} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" aria-label="Close menu"><X size={20} /></button>
      </div>
      <nav className="flex-1 space-y-4 px-3 py-4" aria-label="Dashboard pages">
        {groups.map(group => (
          <section key={group.title}>
            <h2 className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">{group.title}</h2>
            <ul className="space-y-1">
              {group.links.map(({ href, label, icon: Icon }) => {
                const active = current?.href === href;
                return (
                  <li key={href}>
                    <Link href={href} onClick={close} aria-current={active ? "page" : undefined}
                      className={"flex min-h-11 lg:min-h-9 items-center gap-3 rounded-xl px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-amber-700 " +
                        (active ? "bg-[#fbf2da] font-semibold text-[#72500b]" : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950")}>
                      <Icon size={18} aria-hidden="true" />{label}
                      {active && <span className="ml-auto size-1.5 rounded-full bg-[#a5760e]" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </nav>
      <div className="border-t border-slate-100 p-3">
        <button onClick={signOut} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-600 hover:bg-slate-100">
          <LogOut size={18} /> Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:pl-64">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 lg:block">{menu}</aside>
      <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-slate-200 bg-white px-3 lg:hidden">
        <button aria-label="Open menu" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()} className="rounded-lg p-2 hover:bg-slate-100"><Menu size={22} /></button>
        <span className="font-semibold">{current?.label ?? "Dashboard"}</span>
      </header>
      <dialog ref={drawer} aria-label="Dashboard navigation" onClick={event => { if (event.target === event.currentTarget) close(); }}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-72 max-w-[92vw] border-0 p-0 shadow-xl backdrop:bg-slate-950/40">
        {menu}
      </dialog>
      {children}
    </div>
  );
}
