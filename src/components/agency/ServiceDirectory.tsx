import Link from "next/link";
import { ArrowUpRight, Bot, Code2, Globe, Smartphone, Workflow, Search, Palette, Cloud, Plus } from "lucide-react";
import { serviceGroups } from "@/data/serviceCatalog";
import s from "./directory.module.css";

const icons = [Bot, Code2, Globe, Smartphone, Workflow, Search, Palette, Cloud];

export default function ServiceDirectory({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? s.choices : s.directory}>
      {serviceGroups.map((group, i) => {
        const Icon = icons[i];
        const content = (
          <>
            <p>{group.description}</p>
            <ul>
              {group.links.map(link => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>
                </li>
              ))}
            </ul>
          </>
        );
        return compact ? (
          <details key={group.title} className={s.choice}>
            <summary>
              <Icon size={22} aria-hidden="true" />
              {group.title}
              <Plus size={20} aria-hidden="true" />
            </summary>
            {content}
          </details>
        ) : (
          <article className={s.group} key={group.title}>
            <Icon size={27} aria-hidden="true" />
            <h3>{group.title}</h3>
            {content}
          </article>
        );
      })}
    </div>
  );
}
