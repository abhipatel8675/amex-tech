import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { serviceIcon } from "@/components/services/serviceIcons";
import s from "./launch-preview.module.css";

const capabilityFlows: Record<string, string[]> = {
  "web-development": ["Design", "Build", "Launch"],
  "mobile-app-development": ["Prototype", "iOS & Android", "Publish"],
  "ai-services": ["Request", "AI assistant", "Human handoff"],
  "saas-development": ["Sign-up", "Product", "Billing"],
  "crm-automation": ["New lead", "Assign", "Follow up"],
  "seo-services": ["Audit", "Improve", "Measure"],
  "aeo-services": ["Research", "Write answers", "Track visibility"],
  "social-media-marketing": ["Plan", "Create & review", "Measure"],
  "ui-ux-design": ["Research", "Prototype", "Test"],
  "devops-deployment": ["Build", "Deploy", "Monitor"],
  "shopify-development": ["Design", "Build store", "Launch"],
};

const homeServices = Object.keys(capabilityFlows).slice(0, 6);

export default function ServiceShowcase({ full = false }: { full?: boolean }) {
  const list = full ? services : homeServices.flatMap((slug) => services.filter((service) => service.slug === slug));

  return (
    <div className={s.serviceCards}>
      {list.map((service) => {
        const Icon = serviceIcon(service.iconName);
        const flow = capabilityFlows[service.slug];
        return (
          <article className={`${s.serviceCard} ${s.reveal}`} id={service.slug} key={service.slug}>
            {service.aliases?.map((alias) => <span className={s.serviceAlias} id={alias} key={alias} />)}
            <Icon className={s.serviceIcon} size={24} aria-hidden="true" />
            <h3>{service.title}</h3>
            <p>{full ? service.description : service.shortDesc}</p>
            {flow && (
              <div className={s.serviceDiagram} aria-hidden="true">
                {flow.map((step) => <span key={step}>{step}</span>)}
              </div>
            )}
            {full && (
              <ul className={s.serviceTags} aria-label="Capabilities">
                {service.technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            )}
            <Link href={`/services/${service.slug}`} className={s.caseLink} aria-label={`Explore ${service.title}`}>
              Explore service <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
