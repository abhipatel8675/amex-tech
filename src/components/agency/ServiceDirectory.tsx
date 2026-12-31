import Link from "next/link";
import {ArrowUpRight, Bot, Code2, Globe, Smartphone, Workflow, Search, Palette, Cloud} from "lucide-react";
import {serviceGroups} from "@/data/serviceCatalog";
import s from "./directory.module.css";
const icons=[Bot,Code2,Globe,Smartphone,Workflow,Search,Palette,Cloud];
export default function ServiceDirectory(){
 return <div className={s.directory} aria-label="Service categories">{serviceGroups.map((group,i)=>{const Icon=icons[i];return <article className={s.group} key={group.title}><Icon size={27} aria-hidden="true"/><h3>{group.title}</h3><p>{group.description}</p><ul>{group.links.map(link=><li key={link.href}><Link href={link.href}>{link.label}<ArrowUpRight size={14} aria-hidden="true"/></Link></li>)}</ul></article>})}</div>;
}
