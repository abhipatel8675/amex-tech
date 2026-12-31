import type {Metadata} from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {AgencyCTA} from "@/components/agency/AgencySections";
import {solutions} from "@/data/solutions";
import {ArrowUpRight, ChartNoAxesCombined, Factory, Scissors, BookOpen, Gamepad2, Video, Users} from "lucide-react";
import s from "@/components/agency/agency.module.css";
import d from "@/components/agency/directory.module.css";
export const metadata:Metadata={title:"Solutions & Products",description:"Explore Amex Technology’s application showcases and product workstreams across finance, industrial discovery, salon operations, notary workflows, games, content and sales.",alternates:{canonical:"https://amextechnology.com/solutions"}};
const icons=[ChartNoAxesCombined,Factory,Scissors,BookOpen,Gamepad2,Video,Users];
export default function SolutionsPage(){
 return <div className={s.site}><Navbar/><main id="main-content">
 <section className={s.pageHero}><div className={s.wrap}><p className={s.eyebrow}>Product showcases</p><h1>Software for real needs.<br/><em>Explore our solutions.</em></h1><p className={s.intro}>Discover the applications and product workstreams we develop. Explore public experiences or ask us for a demonstration of our internal software.</p><div className={s.actions}><Link href="#solutions" className={s.button}>Explore solutions <ArrowUpRight size={17}/></Link><Link href="/services" className={s.textLink}>Explore development services <ArrowUpRight size={17}/></Link></div></div></section>
 <section id="solutions" className={s.section}><div className={s.wrap}><div className={d.solutions}>{solutions.map((product,i)=>{const Icon=icons[i];return <article className={d.product} key={product.name}><Icon size={30} aria-hidden="true"/><small>{product.category} · {product.status}</small><h2>{product.name}</h2><p>{product.description}</p><Link href={product.href}>{product.label}<ArrowUpRight size={16}/></Link></article>})}</div></div></section>
 <AgencyCTA/></main><Footer/></div>;
}
