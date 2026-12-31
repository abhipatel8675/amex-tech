"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import { WHATSAPP_BUSINESS_URL } from "@/data/company";
import s from "./navbar.module.css";
import {serviceGroups} from "@/data/serviceCatalog";
const links = [
  ["Services", "/services"],
  ["Solutions", "/solutions"],
  ["Technologies", "/#technologies"],
  ["Hire Developers", "/hire-developers"],
  ["Our Work", "/portfolio"],
  ["About", "/about"],
  ["Blog", "/blog"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen,setServicesOpen]=useState(false);
  const [obstructedPath, setObstructedPath] = useState<string | null>(null);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (event.key === "Tab") {
        const focusables = [
          toggle.current,
          ...Array.from(
            panel.current?.querySelectorAll<HTMLElement>("a,summary,button") ?? [],
          ),
        ].filter((item):item is HTMLElement=>Boolean(item&&item.getClientRects().length));
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }
    function onResize() {
      if (window.innerWidth > 1240) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    // Browser Back should not leave the menu open over the previous page.
    const onPop = () => setOpen(false);
    window.addEventListener("popstate", onPop);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setObstructedPath(visible.size ? pathname : null);
    });
    document.querySelectorAll("#start-project, [data-portfolio-phone], [data-chat-clear], #fairpour-trailer, #technologies, #services-overview, #footer-mobile-apps + ul")
      .forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);
  const active = (href: string) =>
    pathname === href ||
    (pathname.startsWith(href + "/") &&
      !links.some(([, other]) => other !== href && other.startsWith(href + "/") && pathname.startsWith(other)));
  return (
    <>
      <a href="#main-content" className={s.skip}>
        Skip to content
      </a>
      <header className={s.header}>
        <nav className={s.nav} aria-label="Main navigation">
          <Link
            className={s.logo}
            href="/"
            onClick={() => setOpen(false)}
            aria-label="Amex Technology home"
          >
            <LogoMark size={36} />
            <span className={s.wordmark}>
              Amex Technology<small>Ideas into impact</small>
            </span>
          </Link>
          <div className={s.links}>
            {links.map(([label, href]) => (
              href==="/services"?<div key={href} className={s.serviceNav} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setServicesOpen(false);}} onKeyDown={event=>{if(event.key==="Escape"){setServicesOpen(false);event.currentTarget.querySelector("button")?.focus();}}}>
                <Link href={href} onClick={()=>setServicesOpen(false)} aria-current={active(href)?"page":undefined}>{label}</Link>
                <button aria-label="Show service categories" aria-expanded={servicesOpen} aria-controls="service-mega-menu" onClick={()=>setServicesOpen(v=>!v)}><ChevronDown size={16}/></button>
                {servicesOpen&&<div id="service-mega-menu" className={s.mega}>{serviceGroups.map(group=><section key={group.title}><h3>{group.title}</h3>{group.links.map(link=><Link key={link.href} href={link.href} onClick={()=>setServicesOpen(false)}>{link.label}</Link>)}</section>)}</div>}
              </div> : pathname === "/" && href === "/#technologies" ? (
                <a key={href} href="#technologies" onClick={() => setServicesOpen(false)}>{label}</a>
              ) : <Link key={href} href={href} onClick={()=>setServicesOpen(false)} aria-current={active(href)?"page":undefined}>{label}</Link>
            ))}
          </div>
          <Link className={s.cta} href="/contact">
            Let&apos;s talk <ArrowUpRight size={15} />
          </Link>
          <button
            ref={toggle}
            className={s.toggle}
            aria-controls="mobile-navigation"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
        {open && (
          <nav
            className={s.mobile}
            ref={panel}
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
            {[
              ["Home", "/"],
              ...links,
              ["Free App Check", "/tools/app-checker"],
              ["Free Website Grader", "/tools/website-grader"],
            ].map(([label, href]) => pathname === "/" && href === "/#technologies" ? (
              <a key={href} href="#technologies" onClick={() => setOpen(false)}>{label}</a>
            ) : (
              <Link
                key={href}
                href={href}
                aria-current={active(href) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
            <details className={s.mobileServices}><summary>Explore service categories <ChevronDown size={18} aria-hidden="true" /></summary>{serviceGroups.map(group=><section key={group.title}><h3>{group.title}</h3>{group.links.map(link=><Link key={link.href} href={link.href} onClick={()=>setOpen(false)}>{link.label}</Link>)}</section>)}</details>
            <Link
              className={s.cta}
              href="/contact"
              onClick={() => setOpen(false)}
            >
              Tell us about your project <ArrowUpRight size={17} />
            </Link>
          </nav>
        )}
      </header>
      {!open && (
        <a
          href={WHATSAPP_BUSINESS_URL}
          className={s.whatsapp}
          data-obstructs-content={obstructedPath === pathname}
          aria-label="Chat with Amex Technology on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={22} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      )}
    </>
  );
}
